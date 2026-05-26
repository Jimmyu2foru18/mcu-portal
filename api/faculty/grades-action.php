<?php
require_once __DIR__ . '/../../includes/Auth.php';
requireUserType('Faculty');

$db = DB::getInstance();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $enrollmentID = $_POST['enrollmentID'];
    $grade = $_POST['grade'];

    $stmt = $db->prepare("UPDATE Enrollment SET grade = ?, status = 'Completed' WHERE enrollmentID = ?");
    $stmt->execute([$grade, $enrollmentID]);
    
    echo json_encode(['success' => true]);
} else {
    // GET: Fetch students in a course section
    $crn = $_GET['crn'];
    $stmt = $db->prepare("
        SELECT e.enrollmentID, s.firstName, s.lastName, e.grade 
        FROM Enrollment e
        JOIN Student s ON e.studentID = s.studentID
        WHERE e.CRN = ?
    ");
    $stmt->execute([$crn]);
    echo json_encode($stmt->fetchAll());
}
?>
