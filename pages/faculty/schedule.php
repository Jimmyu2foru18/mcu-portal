<?php
require_once __DIR__ . '/../../includes/Auth.php';
requireUserType('Faculty');
$currentUser = getCurrentUser();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Teaching Schedule - Faculty Portal</title>
    <link rel="stylesheet" href="../../assets/css/style.css">
    <link rel="stylesheet" href="../../assets/css/faculty-dashboard.css">
</head>
<body>
    <div class="dashboard-container">
        <nav class="sidebar">
            <h2>Faculty Portal</h2>
            <ul>
                <li><a href="dashboard.php">Dashboard</a></li>
                <li><a href="schedule.php" class="active">Teaching Schedule</a></li>
            </ul>
        </nav>
        <main class="content">
            <h1>Teaching Schedule</h1>
            <table id="schedule-table">
                <thead>
                    <tr>
                        <th>Course</th>
                        <th>CRN</th>
                        <th>Schedule</th>
                        <th>Location</th>
                    </tr>
                </thead>
                <tbody id="schedule-body">
                    <!-- Data will be populated via JS -->
                </tbody>
            </table>
        </main>
    </div>
    <script src="../../assets/js/faculty-dashboard.js"></script>
    <script>
        fetch('../../api/faculty/schedule-data.php')
            .then(res => res.json())
            .then(data => {
                const body = document.getElementById('schedule-body');
                data.forEach(item => {
                    body.innerHTML += `<tr>
                        <td>${item.courseName}</td>
                        <td>${item.CRN}</td>
                        <td>${item.days} ${item.startTime}-${item.endTime}</td>
                        <td>${item.location}</td>
                    </tr>`;
                });
            });
    </script>
</body>
</html>
