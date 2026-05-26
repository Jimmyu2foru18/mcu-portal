<?php
require_once __DIR__ . '/../../includes/Auth.php';
requireUserType('Faculty');

$db = DB::getInstance();
$facultyID = $_SESSION['user_id'];

// Fetch sections taught by this faculty member
$stmt = $db->prepare("
    SELECT cs.*, c.courseName 
    FROM CourseSection cs
    JOIN Course c ON cs.courseID = c.courseID
    WHERE cs.instructorID = ? AND cs.isActive = 1
");
$stmt->execute([$facultyID]);
$sections = $stmt->fetchAll();

header('Content-Type: application/json');
echo json_encode($sections);
?>
