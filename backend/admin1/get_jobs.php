<?php
include '../db.php';
header('Content-Type: application/json');

$jobs = [];
$sql = "SELECT id, title, Date, company, category FROM jobs ORDER BY post_date DESC ";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $jobs[] = $row;
    }
}

echo json_encode($jobs);
$conn->close();
?>