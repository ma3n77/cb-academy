<?php
declare(strict_types=1);
require __DIR__ . '/_boot.php';
require_login();

$status = in_array($_GET['status'] ?? '', STATUSES, true) ? $_GET['status'] : '';
$q      = trim((string)($_GET['q'] ?? ''));
$page   = max(1, (int)($_GET['p'] ?? 1));
$per    = 25;

$where = [];
$args  = [];
if ($status !== '') {
    $where[] = 'status = ?';
    $args[]  = $status;
}
if ($q !== '') {
    $where[] = '(name LIKE ? OR email LIKE ? OR phone LIKE ? OR city LIKE ? OR course LIKE ?)';
    array_push($args, "%$q%", "%$q%", "%$q%", "%$q%", "%$q%");
}
$sql = $where ? ' WHERE ' . implode(' AND ', $where) : '';

$count = db()->prepare("SELECT COUNT(*) FROM applications$sql");
$count->execute($args);
$total = (int)$count->fetchColumn();
$pages = max(1, (int)ceil($total / $per));
$page  = min($page, $pages);

$rows = db()->prepare(
    "SELECT id, created_at, course, name, email, phone, city, background, status, lang
     FROM applications$sql ORDER BY created_at DESC LIMIT $per OFFSET " . (($page - 1) * $per)
);
$rows->execute($args);
$apps = $rows->fetchAll();

$byStatus = [];
foreach (db()->query('SELECT status, COUNT(*) n FROM applications GROUP BY status') as $r) {
    $byStatus[$r['status']] = (int)$r['n'];
}
$weekQ = db()->prepare('SELECT COUNT(*) FROM applications WHERE created_at > ?');
$weekQ->execute([gmdate('Y-m-d H:i:s', time() - 7 * 86400)]);
$week = (int)$weekQ->fetchColumn();

head('Applications');
?>
<main>
  <h1>Applications</h1>
  <p class="muted"><?= array_sum($byStatus) ?> in total · <?= $week ?> in the last 7 days</p>

  <div class="cards">
    <?php foreach (STATUSES as $s): ?>
      <a class="card" href="?status=<?= e($s) ?>" style="text-decoration:none;color:inherit">
        <b><?= (int)($byStatus[$s] ?? 0) ?></b>
        <span class="pill s-<?= e($s) ?>"><?= e($s) ?></span>
      </a>
    <?php endforeach; ?>
  </div>

  <form class="filters" method="get">
    <input type="text" name="q" value="<?= e($q) ?>" placeholder="Name, email, phone, city, course">
    <select name="status">
      <option value="">Any status</option>
      <?php foreach (STATUSES as $s): ?>
        <option value="<?= e($s) ?>" <?= $status === $s ? 'selected' : '' ?>><?= e($s) ?></option>
      <?php endforeach; ?>
    </select>
    <button type="submit">Filter</button>
    <?php if ($q !== '' || $status !== ''): ?><a href="index.php" style="align-self:center">Clear</a><?php endif; ?>
  </form>

  <?php if (!$apps): ?>
    <div class="box"><p class="muted" style="margin:0">Nothing here yet.</p></div>
  <?php else: ?>
    <table>
      <thead>
        <tr><th>Received</th><th>Name</th><th>Course</th><th>Contact</th><th>Background</th><th>Status</th><th></th></tr>
      </thead>
      <tbody>
      <?php foreach ($apps as $a): ?>
        <tr>
          <td class="muted" style="white-space:nowrap"><?= e(date('d M Y, H:i', strtotime($a['created_at']))) ?></td>
          <td>
            <a href="view.php?id=<?= (int)$a['id'] ?>"><?= e($a['name']) ?></a>
            <?php if ($a['lang'] === 'ar'): ?><span class="muted"> · AR</span><?php endif; ?>
            <?php if ($a['city']): ?><div class="muted"><?= e($a['city']) ?></div><?php endif; ?>
          </td>
          <td><?= e($a['course']) ?: '<span class="muted">—</span>' ?></td>
          <td>
            <a href="mailto:<?= e($a['email']) ?>"><?= e($a['email']) ?></a>
            <div class="muted" dir="ltr"><?= e($a['phone']) ?></div>
          </td>
          <td><?= e($a['background']) ?></td>
          <td><span class="pill s-<?= e($a['status']) ?>"><?= e($a['status']) ?></span></td>
          <td><a href="view.php?id=<?= (int)$a['id'] ?>">Open</a></td>
        </tr>
      <?php endforeach; ?>
      </tbody>
    </table>

    <?php if ($pages > 1): ?>
      <div class="pager">
        <?php $qs = fn(int $p) => '?' . http_build_query(['q' => $q, 'status' => $status, 'p' => $p]); ?>
        <?php if ($page > 1): ?><a href="<?= e($qs($page - 1)) ?>">← Newer</a><?php endif; ?>
        <span class="muted">Page <?= $page ?> of <?= $pages ?></span>
        <?php if ($page < $pages): ?><a href="<?= e($qs($page + 1)) ?>">Older →</a><?php endif; ?>
      </div>
    <?php endif; ?>
  <?php endif; ?>
</main>
</body></html>
