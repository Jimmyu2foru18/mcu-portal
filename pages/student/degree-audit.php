<?php
require_once __DIR__ . '/../../includes/Auth.php';
requireUserType('Student');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Degree Audit</title>
    <link rel="stylesheet" href="../../assets/css/style.css">
</head>
<body>
    <div class="dashboard-container">
        <main class="content">
            <h1>Degree Audit</h1>
            <div id="audit-result">Loading...</div>
        </main>
    </div>
    <script>
        fetch('../../api/student/audit-data.php')
            .then(res => res.json())
            .then(data => {
                document.getElementById('audit-result').innerHTML = `Total Credits Earned: ${data.earnedCredits || 0}`;
            });
    </script>
</body>
</html>
