<?php
declare(strict_types=1);

// Public endpoint: accepts one application. No login, no session.
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function fail(int $code, string $msg): never
{
    http_response_code($code);
    echo json_encode(['ok' => false, 'error' => $msg], JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    fail(405, 'method_not_allowed');
}

$cfg = require __DIR__ . '/config.php';
require __DIR__ . '/db.php';

// --- spam traps -------------------------------------------------------------
// Honeypot: a field no human sees, so anything in it is a bot.
if (trim((string)($_POST['website'] ?? '')) !== '') {
    // Answer 200 so the bot thinks it worked and does not retry.
    echo json_encode(['ok' => true]);
    exit;
}
// Forms filled in under three seconds were not read.
if ((int)($_POST['elapsed'] ?? 0) < 3) {
    fail(422, 'too_fast');
}

// --- input ------------------------------------------------------------------
function field(string $key, int $max): string
{
    $v = trim((string)($_POST[$key] ?? ''));
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/u', '', $v) ?? '';
    return mb_substr($v, 0, $max);
}

$course     = field('course', 80);
$name       = field('name', 120);
$email      = field('email', 190);
$phone      = field('phone', 40);
$city       = field('city', 80);
$background = field('background', 80);
$experience = field('experience', 80);
$why        = field('why', 4000);
$heard      = field('heard', 190);
$lang       = ($_POST['lang'] ?? 'en') === 'ar' ? 'ar' : 'en';

if ($name === '' || $phone === '' || $why === '') {
    fail(422, 'missing_fields');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    fail(422, 'bad_email');
}
if (!preg_match('/^[0-9+()\s\-]{7,40}$/', $phone)) {
    fail(422, 'bad_phone');
}

// --- database ---------------------------------------------------------------
try {
    $pdo = academy_db($cfg);
} catch (Throwable $e) {
    error_log('academy db connect: ' . $e->getMessage());
    fail(500, 'server_error');
}

$ipHash = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . $cfg['ip_salt']);

// Rate limit per IP per hour.
$seen = $pdo->prepare('SELECT COUNT(*) FROM submit_log WHERE ip_hash = ? AND created_at > ?');
$seen->execute([$ipHash, gmdate('Y-m-d H:i:s', time() - 3600)]);
if ((int)$seen->fetchColumn() >= (int)$cfg['rate_limit']) {
    fail(429, 'rate_limited');
}

try {
    $pdo->prepare(
        'INSERT INTO applications
            (course, name, email, phone, city, background, experience, why, heard, lang, ip_hash, user_agent)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    )->execute([
        $course, $name, $email, $phone, $city, $background, $experience, $why, $heard, $lang,
        $ipHash, mb_substr((string)($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 255),
    ]);
    $pdo->prepare('INSERT INTO submit_log (ip_hash) VALUES (?)')->execute([$ipHash]);
} catch (Throwable $e) {
    error_log('academy insert: ' . $e->getMessage());
    fail(500, 'server_error');
}

// --- notification (best effort, never blocks the response) ------------------
if (!empty($cfg['notify_to'])) {
    $subject = '=?UTF-8?B?' . base64_encode('New academy application: ' . $name) . '?=';
    $body = "A new application was submitted.\n\n"
        . "Name: $name\nEmail: $email\nPhone: $phone\nCity: $city\n"
        . "Background: $background\nExperience: $experience\nHeard via: $heard\nLanguage: $lang\n\n"
        . "Why:\n$why\n\n"
        . "Open the dashboard: https://academy.codebluebusiness.com/admin/\n";
    @mail(
        $cfg['notify_to'],
        $subject,
        $body,
        "From: Code Blue Academy <{$cfg['notify_from']}>\r\nContent-Type: text/plain; charset=UTF-8\r\n"
    );
}

echo json_encode(['ok' => true], JSON_UNESCAPED_UNICODE);
