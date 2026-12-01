
<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

include 'db.php';

$request_id = $_POST['request_id'] ?? '';
$status = $_POST['status'] ?? '';
$owner_id = 2;

if (empty($request_id) || !in_array($status, ['Accepted', 'Rejected'])) {
    echo json_encode([
        "success" => false,
        "message" => "Invalid request."
    ]);
    exit;
}

$sql = "UPDATE book_requests
        INNER JOIN books ON book_requests.book_id = books.book_id
        SET book_requests.request_status = ?
        WHERE book_requests.request_id = ?
        AND books.user_id = ?
        AND book_requests.request_status = 'Pending'";

$stmt = mysqli_prepare($conn, $sql);
mysqli_stmt_bind_param($stmt, "sii", $status, $request_id, $owner_id);

if (mysqli_stmt_execute($stmt) && mysqli_stmt_affected_rows($stmt) > 0) {
    echo json_encode([
        "success" => true,
        "message" => "Request " . strtolower($status) . " successfully!"
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Request could not be updated."
    ]);
}

mysqli_stmt_close($stmt);
mysqli_close($conn);

?>
