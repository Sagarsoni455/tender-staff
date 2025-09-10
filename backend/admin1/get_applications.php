<?php
include '../db.php';
header('Content-Type: application/json');

$applications = [];
// UPDATED: This SQL query now selects all the necessary fields for the admin panel
$sql = "SELECT id, full_name, email, phone, job_title, resume_path, application_date FROM job_applications ORDER BY application_date DESC";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        // This line removes the '../..' from the path, creating a clean, root-relative path
        $row['resume_path'] = str_replace('../../', '', $row['resume_path']);
        $applications[] = $row;
    }
}

echo json_encode($applications);
$conn->close();
?>