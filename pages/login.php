<?php
require_once __DIR__ . '/../includes/Auth.php';
if (isLoggedIn()) {
    header('Location: ' . auth()->getRedirectUrl($_SESSION['user_type']));
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head><title>Portal Login</title><link rel="stylesheet" href="../assets/css/style.css"></head>
<body>
    <nav><a href="../index.php">Home</a></nav>
    <main>
        <h1>Portal Login</h1>
        <form action="../api/login.php" method="POST">
            <input type="email" name="email" placeholder="Email" required>
            <input type="password" name="password" placeholder="Password" required>
            <button type="submit">Login</button>
        </form>
    </main>
</body>
</html>
