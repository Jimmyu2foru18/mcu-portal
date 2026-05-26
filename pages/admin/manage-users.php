<?php
require_once __DIR__ . '/../../includes/Auth.php';
requireUserType('Admin');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Admin Dashboard</title>
    <link rel="stylesheet" href="../../assets/css/style.css">
    <link rel="stylesheet" href="../../assets/css/admin-dashboard.css">
</head>
<body>
    <div class="dashboard-container">
        <main class="content">
            <h1>Admin Management</h1>
            <section>
                <h2>Manage Users</h2>
                <div id="user-list"></div>
            </section>
        </main>
    </div>
    <script>
        fetch('../../api/admin/user-manager.php')
            .then(res => res.json())
            .then(data => {
                const list = document.getElementById('user-list');
                data.forEach(user => {
                    list.innerHTML += `<div>${user.email} (${user.userType})</div>`;
                });
            });
    </script>
</body>
</html>
