
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>New ELIOS Enquiry</title>
</head>
<body style="font-family: Arial, sans-serif; color: #26364a; line-height: 1.6;">

    <h2 style="color: #102b50;">ELIOS GROUP LIMITED</h2>

    <h3>New Website Enquiry</h3>

    <p>A new enquiry has been submitted through the ELIOS website.</p>

    <p><strong>Name:</strong> {{ $enquiry->name }}</p>
    <p><strong>Email:</strong> {{ $enquiry->email }}</p>
    <p><strong>Phone:</strong> {{ $enquiry->phone ?? 'Not provided' }}</p>
    <p><strong>Division:</strong> {{ $enquiry->division }}</p>
    <p><strong>Subject:</strong> {{ $enquiry->subject ?? 'No subject' }}</p>

    <h3>Message</h3>
    <p>{{ $enquiry->message }}</p>

    <hr>

    <p style="color: #777;">
        This message was submitted through www.eliosgroups.com.
    </p>

</body>
</html>
