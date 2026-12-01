
<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Content-Type: application/json");

include 'db.php';

$requester_id = 1;

$sql = "SELECT 
            book_requests.request_id,
            book_requests.book_id,
            book_requests.request_status,
            book_requests.created_at,
            books.title,
            books.author,
            books.category,
            books.book_type,
            books.price,
            books.image
        FROM book_requests
        INNER JOIN books
        ON book_requests.book_id = books.book_id
        WHERE book_requests.requester_id = ?
        ORDER BY book_requests.created_at DESC";

$stmt = mysqli_prepare($conn, $sql);
mysqli_stmt_bind_param($stmt, "i", $requester_id);
mysqli_stmt_execute($stmt);

$result = mysqli_stmt_get_result($stmt);

$requests = [];

while ($row = mysqli_fetch_assoc($result)) {
    $requests[] = $row;
}

echo json_encode($requests);

mysqli_stmt_close($stmt);
mysqli_close($conn);

?>
