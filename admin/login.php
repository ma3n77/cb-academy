<?php
declare(strict_types=1);
require __DIR__ . '/_boot.php';

if (logged_in()) {
    header('Location: index.php');
    exit;
}

$error = '';

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    check_csrf();

    // Slow brute force down: five tries, then a minute's wait.
    $tries = (int)($_SESSION['tries'] ?? 0);
    $last  = (int)($_SESSION['last_try'] ?? 0);
    if ($tries >= 5 && time() - $last < 60) {
        $error = 'Too many attempts. Wait a minute.';
    } else {
        $user = trim((string)($_POST['username'] ?? ''));
        $pass = (string)($_POST['password'] ?? '');

        $row = db()->prepare('SELECT id, password_hash FROM admins WHERE username = ? LIMIT 1');
        $row->execute([$user]);
        $admin = $row->fetch();

        if ($admin && password_verify($pass, $admin['password_hash'])) {
            session_regenerate_id(true);
            $_SESSION['admin_id'] = (int)$admin['id'];
            unset($_SESSION['tries'], $_SESSION['last_try']);
            db()->prepare('UPDATE admins SET last_login = NOW() WHERE id = ?')->execute([$admin['id']]);
            header('Location: index.php');
            exit;
        }

        $_SESSION['tries'] = $tries + 1;
        $_SESSION['last_try'] = time();
        $error = 'Wrong username or password.';
    }
}

head('Sign in');
?>
<main style="max-width:380px;padding-top:80px">
  <h1>Sign in</h1>
  <p class="muted">Code Blue Academy applications</p>

  <?php if ($error): ?>
    <p style="color:var(--flame);font-size:14px"><?= e($error) ?></p>
  <?php endif; ?>

  <form method="post" class="box" style="margin-top:18px;display:grid;gap:14px">
    <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
    <label>Username<br><input type="text" name="username" required autofocus style="width:100%"></label>
    <label>Password<br><input type="password" name="password" required style="width:100%"></label>
    <button class="primary" type="submit">Sign in</button>
  </form>
</main>
</body></html>
