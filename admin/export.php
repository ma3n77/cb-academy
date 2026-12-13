<?php
declare(strict_types=1);
require __DIR__ . '/_boot.php';
require_login();

header('Content-Type: text/csv; charset=utf-8');
header('Content-Disposition: attachment; filename="academy-applications-' . date('Y-m-d') . '.csv"');

$out = fopen('php://output', 'w');
fwrite($out, "\xEF\xBB\xBF"); // BOM, so Excel reads the Arabic correctly
fputcsv($out, ['id', 'received', 'course', 'name', 'email', 'phone', 'city', 'background',
               'experience', 'why', 'heard', 'language', 'status', 'note']);

$rows = db()->query(
    'SELECT id, created_at, course, name, email, phone, city, background, experience, why, heard, lang, status, admin_note
     FROM applications ORDER BY created_at DESC'
);
foreach ($rows as $r) {
    fputcsv($out, array_values($r));
}
fclose($out);
