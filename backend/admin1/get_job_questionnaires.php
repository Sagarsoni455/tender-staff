<?php
include '../db.php';
header('Content-Type: application/json');

$applications = [];
$sql = "SELECT id, first_name, last_name, email, phone, age, expected_package, resume_path, submission_date FROM job_questionnaires ORDER BY submission_date DESC";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $applications[] = $row;
    }
}

echo json_encode($applications);
$conn->close();
?>