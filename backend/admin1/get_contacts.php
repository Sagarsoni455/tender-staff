<?php
include '../db.php';
header('Content-Type: application/json');

$contacts = [];
$sql = "SELECT id, name, email, subject, message, submission_date FROM contact_submissions ORDER BY submission_date DESC";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $contacts[] = $row;
    }
}

echo json_encode($contacts);
$conn->close();
?>