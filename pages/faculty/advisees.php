<?php
require_once __DIR__ . '/../../includes/Auth.php';
requireUserType('Faculty');
$currentUser = getCurrentUser();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Advisees - Faculty Portal</title>
    <link rel="stylesheet" href="../../assets/css/style.css">
    <link rel="stylesheet" href="../../assets/css/faculty-dashboard.css">
</head>
<body>
    <div class="dashboard-container">
        <nav class="sidebar">
            <h2>Faculty Portal</h2>
            <ul>
                <li><a href="dashboard.php">Dashboard</a></li>
                <li><a href="schedule.php">Teaching Schedule</a></li>
                <li><a href="advisees.php" class="active">Advisees</a></li>
            </ul>
        </nav>
        <main class="content">
            <h1>My Advisees</h1>
            <table id="advisee-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Student ID</th>
                        <th>Major</th>
                        <th>GPA</th>
                    </tr>
                </thead>
                <tbody id="advisee-body">
                    <!-- Data will be populated via JS -->
                </tbody>
            </table>
        </main>
    </div>
    <script>
        fetch('../../api/faculty/advisees-data.php')
            .then(res => res.json())
            .then(data => {
                const body = document.getElementById('advisee-body');
                data.forEach(item => {
                    body.innerHTML += `<tr>
                        <td>${item.firstName} ${item.lastName}</td>
                        <td>${item.studentID}</td>
                        <td>${item.major}</td>
                        <td>${item.gpa}</td>
                    </tr>`;
                });
            });
    </script>
</body>
</html>
