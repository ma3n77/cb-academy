<?php
declare(strict_types=1);

// Shared bootstrap for every admin page: config, database, session, CSRF.

$cfg = require dirname(__DIR__) . '/api/config.php';

ini_set('session.cookie_httponly', '1');
ini_set('session.cookie_samesite', 'Lax');
ini_set('session.use_strict_mode', '1');
if (!empty($_SERVER['HTTPS'])) {
    ini_set('session.cookie_secure', '1');
}
session_name('cba_admin');
session_start();

header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');

function db(): PDO
{
    $cfg = require dirname(__DIR__) . '/api/config.php';
    require_once dirname(__DIR__) . '/api/db.php';
    return academy_db($cfg);
}

function logged_in(): bool
{
    return !empty($_SESSION['admin_id']);
}

function require_login(): void
{
    if (!logged_in()) {
        header('Location: login.php');
        exit;
    }
}

function csrf_token(): string
{
    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf'];
}

function check_csrf(): void
{
    $sent = (string)($_POST['csrf'] ?? '');
    if (!hash_equals($_SESSION['csrf'] ?? '', $sent)) {
        http_response_code(400);
        exit('Bad CSRF token. Go back, reload the page and try again.');
    }
}

function e(?string $s): string
{
    return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
}

const STATUSES = ['new', 'contacted', 'accepted', 'rejected'];

function head(string $title): void
{
    ?><!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title><?= e($title) ?> — Code Blue Academy</title>
<style>
  :root { --ink:#0B1B33; --blue:#0047AB; --sky:#00A3E0; --flame:#FF4500; --paper:#F7F4EF; --rule:#D8D2C6; }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--paper); color:var(--ink);
         font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; }
  a { color:var(--blue); }
  header.bar { background:var(--ink); color:#fff; padding:14px 20px; display:flex; align-items:center; gap:18px; }
  header.bar strong { font-size:15px; letter-spacing:.04em; text-transform:uppercase; }
  header.bar a { color:rgba(255,255,255,.7); text-decoration:none; font-size:13px; }
  header.bar a:hover { color:#fff; }
  header.bar .right { margin-left:auto; display:flex; gap:16px; align-items:center; }
  main { max-width:1100px; margin:0 auto; padding:28px 20px 60px; }
  h1 { font-size:22px; margin:0 0 4px; }
  .muted { color:rgba(11,27,51,.55); font-size:13px; }
  .cards { display:flex; flex-wrap:wrap; gap:10px; margin:20px 0 24px; }
  .card { background:#fff; border:1px solid var(--rule); padding:12px 16px; min-width:110px; }
  .card b { display:block; font-size:24px; }
  table { width:100%; border-collapse:collapse; background:#fff; border:1px solid var(--rule); font-size:14px; }
  th, td { text-align:left; padding:10px 12px; border-bottom:1px solid var(--rule); vertical-align:top; }
  th { font-size:11px; letter-spacing:.1em; text-transform:uppercase; color:rgba(11,27,51,.5); background:#fbfaf7; }
  tr:last-child td { border-bottom:0; }
  .pill { display:inline-block; padding:2px 8px; font-size:11px; letter-spacing:.06em;
          text-transform:uppercase; border:1px solid currentColor; }
  .s-new { color:var(--flame); } .s-contacted { color:var(--blue); }
  .s-accepted { color:#117a3d; } .s-rejected { color:rgba(11,27,51,.45); }
  form.filters { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px; }
  input[type=text], input[type=password], select, textarea {
    font:inherit; padding:8px 10px; border:1px solid var(--rule); background:#fff; color:inherit; }
  textarea { width:100%; }
  button { font:inherit; padding:8px 16px; border:0; background:var(--ink); color:#fff; cursor:pointer; }
  button.primary { background:var(--flame); }
  .box { background:#fff; border:1px solid var(--rule); padding:20px; }
  dl.kv { margin:0; display:grid; grid-template-columns:150px 1fr; }
  dl.kv dt { font-size:11px; letter-spacing:.1em; text-transform:uppercase;
             color:rgba(11,27,51,.5); padding:9px 0; border-top:1px solid var(--rule); }
  dl.kv dd { margin:0; padding:9px 0; border-top:1px solid var(--rule); }
  .pager { margin-top:16px; display:flex; gap:12px; font-size:14px; }
</style>
</head>
<body>
<?php if (logged_in()): ?>
<header class="bar">
  <strong>Code Blue Academy</strong>
  <a href="index.php">Applications</a>
  <span class="right">
    <a href="export.php">Export CSV</a>
    <a href="logout.php">Sign out</a>
  </span>
</header>
<?php endif; ?>
<?php
}
