<?php
require_once __DIR__ . '/../../includes/Auth.php';
requireUserType('Faculty');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Grade Entry - Faculty Portal</title>
    <link rel="stylesheet" href="../../assets/css/style.css">
    <link rel="stylesheet" href="../../assets/css/faculty-dashboard.css">
</head>
<body>
    <div class="dashboard-container">
        <main class="content">
            <h1>Grade Entry</h1>
            <input type="text" id="crn-input" placeholder="Enter CRN">
            <button onclick="loadStudents()">Load Students</button>
            <table id="grade-table">
                <thead><tr><th>Student</th><th>Grade</th><th>Action</th></tr></thead>
                <tbody id="grade-body"></tbody>
            </table>
        </main>
    </div>
    <script>
        function loadStudents() {
            const crn = document.getElementById('crn-input').value;
            fetch('../../api/faculty/grades-action.php?crn=' + crn)
                .then(res => res.json())
                .then(data => {
                    const body = document.getElementById('grade-body');
                    body.innerHTML = '';
                    data.forEach(item => {
                        body.innerHTML += `<tr>
                            <td>${item.firstName} ${item.lastName}</td>
                            <td><input type="text" id="g-${item.enrollmentID}" value="${item.grade || ''}"></td>
                            <td><button onclick="saveGrade(${item.enrollmentID})">Save</button></td>
                        </tr>`;
                    });
                });
        }
        function saveGrade(enrollmentID) {
            const grade = document.getElementById('g-' + enrollmentID).value;
            fetch('../../api/faculty/grades-action.php', {
                method: 'POST',
                headers: {'Content-Type': 'application/x-www-form-urlencoded'},
                body: `enrollmentID=${enrollmentID}&grade=${grade}`
            }).then(() => alert('Saved!'));
        }
    </script>
</body>
</html>
