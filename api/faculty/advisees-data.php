<?php
require_once __DIR__ . '/../../includes/Auth.php';
requireUserType('Faculty');

$db = DB::getInstance();
$facultyID = $_SESSION['user_id'];

// Fetch advisees for this faculty member
$stmt = $db->prepare("
    SELECT s.firstName, s.lastName, s.studentID, s.major, s.gpa 
    FROM Student s
    JOIN AdvisorAdvisee aa ON s.studentID = aa.studentID
    WHERE aa.facultyID = ?
");
$stmt->execute([$facultyID]);
$advisees = $stmt->fetchAll();

header('Content-Type: application/json');
echo json_encode($advisees);
?>
