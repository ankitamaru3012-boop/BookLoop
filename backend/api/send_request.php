
<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

include 'db.php';

// Get form data
$book_id = $_POST['book_id'] ?? '';
$requester_id = 1; // Demo user

if (empty($book_id)) {
    echo json_encode([
        "success" => false,
        "message" => "Book ID is required."
    ]);
    exit;
}

// Check book availability and owner
$sql = "SELECT user_id, status FROM books WHERE book_id = ?";
$stmt = mysqli_prepare($conn, $sql);
mysqli_stmt_bind_param($stmt, "i", $book_id);
mysqli_stmt_execute($stmt);

$result = mysqli_stmt_get_result($stmt);
$book = mysqli_fetch_assoc($result);

if (!$book) {
    echo json_encode([
        "success" => false,
        "message" => "Book not found."
    ]);
    exit;
}

// Prevent requesting your own book
if ($book['user_id'] == $requester_id) {
    echo json_encode([
        "success" => false,
        "message" => "You cannot request your own book."
    ]);
    exit;
}

// Check availability
if ($book['status'] !== 'Available') {
    echo json_encode([
        "success" => false,
        "message" => "This book is not available."
    ]);
    exit;
}

// Insert request
$sql = "INSERT INTO book_requests (book_id, requester_id)
        VALUES (?, ?)";

$stmt = mysqli_prepare($conn, $sql);
mysqli_stmt_bind_param($stmt, "ii", $book_id, $requester_id);

if (mysqli_stmt_execute($stmt)) {
    echo json_encode([
        "success" => true,
        "message" => "Request sent successfully!"
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Unable to send request."
    ]);
}

mysqli_stmt_close($stmt);
mysqli_close($conn);

?>
