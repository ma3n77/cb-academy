<?php
declare(strict_types=1);
require __DIR__ . '/_boot.php';
require_login();

$id = (int)($_GET['id'] ?? 0);

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    check_csrf();
    $id     = (int)($_POST['id'] ?? 0);
    $status = in_array($_POST['status'] ?? '', STATUSES, true) ? $_POST['status'] : 'new';
    $note   = mb_substr(trim((string)($_POST['admin_note'] ?? '')), 0, 4000);
    db()->prepare('UPDATE applications SET status = ?, admin_note = ? WHERE id = ?')
        ->execute([$status, $note, $id]);
    header('Location: view.php?id=' . $id . '&saved=1');
    exit;
}

$row = db()->prepare('SELECT * FROM applications WHERE id = ? LIMIT 1');
$row->execute([$id]);
$a = $row->fetch();

if (!$a) {
    http_response_code(404);
    head('Not found');
    echo '<main><h1>Not found</h1><p><a href="index.php">Back to applications</a></p></main></body></html>';
    exit;
}

head($a['name']);
?>
<main>
  <p class="muted"><a href="index.php">← All applications</a></p>
  <h1><?= e($a['name']) ?></h1>
  <p class="muted">
    Received <?= e(date('d M Y, H:i', strtotime($a['created_at']))) ?>
    · applied in <?= $a['lang'] === 'ar' ? 'Arabic' : 'English' ?>
  </p>

  <?php if (!empty($_GET['saved'])): ?>
    <p style="color:#117a3d;font-size:14px">Saved.</p>
  <?php endif; ?>

  <div class="box" style="margin-top:18px">
    <dl class="kv">
      <dt>Course</dt><dd><?= e($a['course']) ?: '<span class="muted">—</span>' ?></dd>
      <dt>Email</dt><dd><a href="mailto:<?= e($a['email']) ?>"><?= e($a['email']) ?></a></dd>
      <dt>Phone</dt>
      <dd dir="ltr">
        <a href="https://wa.me/<?= e(preg_replace('/\D/', '', $a['phone'])) ?>"><?= e($a['phone']) ?></a>
      </dd>
      <dt>City</dt><dd><?= e($a['city']) ?: '<span class="muted">—</span>' ?></dd>
      <dt>Background</dt><dd><?= e($a['background']) ?></dd>
      <dt>Experience</dt><dd><?= e($a['experience']) ?></dd>
      <dt>Heard via</dt><dd><?= e($a['heard']) ?: '<span class="muted">—</span>' ?></dd>
      <dt>Why this course</dt>
      <dd style="white-space:pre-wrap"<?= $a['lang'] === 'ar' ? ' dir="rtl"' : '' ?>><?= e($a['why']) ?></dd>
    </dl>
  </div>

  <form method="post" class="box" style="margin-top:18px;display:grid;gap:14px;max-width:560px">
    <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
    <input type="hidden" name="id" value="<?= (int)$a['id'] ?>">
    <label>Status<br>
      <select name="status">
        <?php foreach (STATUSES as $s): ?>
          <option value="<?= e($s) ?>" <?= $a['status'] === $s ? 'selected' : '' ?>><?= e($s) ?></option>
        <?php endforeach; ?>
      </select>
    </label>
    <label>Note<br><textarea name="admin_note" rows="4"><?= e($a['admin_note']) ?></textarea></label>
    <div><button class="primary" type="submit">Save</button></div>
  </form>
</main>
</body></html>
