<?php
declare(strict_types=1);

/**
 * One place that opens the database, used by the public endpoint and the admin.
 * Production uses MySQL; a preview can set `dsn` in config.php to use SQLite.
 */
function academy_db(array $cfg): PDO
{
    static $pdo = null;
    if ($pdo !== null) {
        return $pdo;
    }

    $dsn = $cfg['db']['dsn']
        ?? "mysql:host={$cfg['db']['host']};dbname={$cfg['db']['name']};charset=utf8mb4";

    $pdo = new PDO($dsn, $cfg['db']['user'] ?? null, $cfg['db']['pass'] ?? null, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);

    return $pdo;
}
