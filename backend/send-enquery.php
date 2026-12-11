<?php

define("RECIPIENT_EMAIL", "kkarniuniverse@gmail.com");

// Only allow POST requests
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    exit("Invalid request.");
}

// Get form data
$name      = trim($_POST["name"] ?? "");
$mobile    = trim($_POST["mobile"] ?? "");
$email     = trim($_POST["email"] ?? "");
$programme = trim($_POST["programme"] ?? "");
$message   = trim($_POST["message"] ?? "");

// Validate required fields
if (
    empty($name) ||
    empty($mobile) ||
    empty($email) ||
    empty($programme)
) {
    echo "<script>
        alert('Please fill all required fields.');
        history.back();
    </script>";
    exit;
}

// Validate mobile and email
if (
    !preg_match("/^[0-9]{10}$/", $mobile) ||
    !filter_var($email, FILTER_VALIDATE_EMAIL)
) {
    echo "<script>
        alert('Please enter valid details.');
        history.back();
    </script>";
    exit;
}

// Email subject
$subject = "New College Enquiry - " . $programme;

// Email body
$body = "
NEW COLLEGE WEBSITE ENQUIRY

Full Name: $name

Mobile Number: $mobile

Email Address: $email

Interested Programme: $programme

Message:
$message
";

// Email headers
$headers  = "From: " . RECIPIENT_EMAIL . "\r\n";
$headers .= "Reply-To: " . $email . "\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// Send email
$success = mail(
    RECIPIENT_EMAIL,
    $subject,
    $body,
    $headers
);

// Response
if ($success) {

    echo "<script>
        alert('Your enquiry has been submitted successfully!');
        window.location.href = 'index.html';
    </script>";

} else {

    echo "<script>
        alert('Unable to send enquiry. Please try again.');
        history.back();
    </script>";

}

?>