<?php
require_once __DIR__ . '/../../includes/Auth.php';
requireUserType('Faculty');
$currentUser = getCurrentUser();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Attendance - Faculty Portal</title>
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
                <li><a href="advisees.php">Advisees</a></li>
                <li><a href="attendance.php" class="active">Attendance</a></li>
            </ul>
        </nav>
        <main class="content">
            <h1>Class Attendance</h1>
            <input type="text" id="crn-input" placeholder="Enter CRN">
            <button onclick="loadAttendance()">Load Attendance</button>
            <table id="attendance-table">
                <thead>
                    <tr>
                        <th>Student</th>
                        <th>Date</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody id="attendance-body"></tbody>
            </table>
        </main>
    </div>
    <script>
        function loadAttendance() {
            const crn = document.getElementById('crn-input').value;
            fetch('../../api/faculty/attendance-action.php?crn=' + crn)
                .then(res => res.json())
                .then(data => {
                    const body = document.getElementById('attendance-body');
                    body.innerHTML = '';
                    data.forEach(item => {
                        body.innerHTML += `<tr>
                            <td>${item.firstName} ${item.lastName}</td>
                            <td>${item.classDate}</td>
                            <td>${item.status}</td>
                        </tr>`;
                    });
                });
        }
    </script>
</body>
</html>
