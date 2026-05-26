<?php
require_once __DIR__ . '/includes/Auth.php';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>University Homepage</title>
    <link rel="stylesheet" href="assets/css/style.css">
    <style>
        .hero { padding: 50px; text-align: center; background: #f4f4f4; }
        .stats-banner { display: flex; justify-content: space-around; padding: 30px; background: #004a99; color: white; }
        nav { display: flex; justify-content: space-between; padding: 20px; border-bottom: 1px solid #ccc; }
    </style>
</head>
<body>
    <nav>
        <h1>University Portal</h1>
        <ul>
            <a href="index.php">Home</a> | 
            <a href="pages/programs.php">Our Programs</a> | 
            <a href="pages/admissions.php">Admissions</a> | 
            <a href="pages/login.php">Portal</a>
        </ul>
    </nav>
    <div class="hero">
        <h1>Welcome to the University</h1>
        <a href="pages/apply.php" class="btn">Apply Now!</a>
    </div>

    <div class="stats-banner">
        <div><h3>45</h3><p>Undergraduate majors</p></div>
        <div><h3>60+</h3><p>Student organizations</p></div>
        <div><h3>13</h3><p>NCAA teams</p></div>
    </div>

    <?php include 'includes/footer.php'; ?>
</body>
</html>
