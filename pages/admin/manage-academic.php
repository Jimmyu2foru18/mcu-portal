<?php
require_once __DIR__ . '/../../includes/Auth.php';
requireUserType('Admin');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Academic Management</title>
    <link rel="stylesheet" href="../../assets/css/style.css">
</head>
<body>
    <div class="dashboard-container">
        <main class="content">
            <h1>Course Management</h1>
            <div id="course-list"></div>
        </main>
    </div>
    <script>
        fetch('../../api/admin/academic-manager.php')
            .then(res => res.json())
            .then(data => {
                const list = document.getElementById('course-list');
                data.forEach(c => {
                    list.innerHTML += `<div>${c.courseID}: ${c.courseName}</div>`;
                });
            });
    </script>
</body>
</html>
