<?php
require_once __DIR__ . '/../../includes/Auth.php';
requireUserType('Student');

$db = DB::getInstance();
$studentID = $_SESSION['user_id'];

// Get degree audit: sum credits for completed courses
$stmt = $db->prepare("
    SELECT SUM(c.credits) as earnedCredits
    FROM Enrollment e
    JOIN CourseSection cs ON e.CRN = cs.CRN
    JOIN Course c ON cs.courseID = c.courseID
    WHERE e.studentID = ? AND e.status = 'Completed'
");
$stmt->execute([$studentID]);
$audit = $stmt->fetch();

header('Content-Type: application/json');
echo json_encode($audit);
?>
