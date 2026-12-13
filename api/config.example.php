<?php
// Copy to config.php on the server and fill in. config.php is never committed.
return [
    'db' => [
        'host' => 'localhost',
        'name' => 'uXXXXXX_academy',
        'user' => 'uXXXXXX_academy',
        'pass' => '',
    ],
    // Any long random string. Used to hash IPs so raw addresses are never stored.
    'ip_salt' => 'change-me-to-32-random-characters',
    // Leave empty to switch the notification email off.
    'notify_to' => 'info@codebluebusiness.com',
    'notify_from' => 'no-reply@academy.codebluebusiness.com',
    // Max submissions per IP per hour.
    'rate_limit' => 5,
];
