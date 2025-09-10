<?php
include '../db.php';
header('Content-Type: application/json');

$categories = [];
$sql = "SELECT category_name FROM categories ORDER BY category_name ASC";
$result = $conn->query($sql);

if ($result) {
    while ($row = $result->fetch_assoc()) {
        $categories[] = $row['category_name'];
    }
}

echo json_encode($categories);
$conn->close();
?>