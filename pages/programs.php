<?php
require_once __DIR__ . '/../includes/Auth.php';
$db = DB::getInstance();

$programs = $db->query("SELECT programName, description, totalCredits FROM Program WHERE isActive = 1")->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head><title>Programs & Degrees</title><link rel="stylesheet" href="../assets/css/style.css"></head>
<body>
    <main>
        <h1>Our Programs</h1>
        <div class="program-grid">
            <?php foreach ($programs as $p): ?>
                <div class="card">
                    <h3><?php echo htmlspecialchars($p['programName']); ?></h3>
                    <p><?php echo htmlspecialchars($p['description']); ?></p>
                    <small>Credits: <?php echo $p['totalCredits']; ?></small>
                </div>
            <?php endforeach; ?>
        </div>
    </main>
</body>
</html>
