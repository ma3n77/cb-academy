<?php
// One-time helper. Run it once from the browser, copy the SQL it prints into
// phpMyAdmin, then DELETE THIS FILE from the server.
declare(strict_types=1);

$user = $_GET['user'] ?? '';
$pass = $_GET['pass'] ?? '';

header('Content-Type: text/plain; charset=utf-8');

if ($user === '' || $pass === '') {
    exit("Call this as create-admin.php?user=USERNAME&pass=YOUR-PASSWORD\n");
}
if (strlen($pass) < 12) {
    exit("Use a password of at least 12 characters.\n");
}

$hash = password_hash($pass, PASSWORD_DEFAULT);
echo "Run this in phpMyAdmin, then delete create-admin.php:\n\n";
echo "INSERT INTO admins (username, password_hash) VALUES ("
   . "'" . addslashes($user) . "', '" . $hash . "');\n";
