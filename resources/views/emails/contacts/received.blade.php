
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>New Consultation Inquiry</title>
</head>
<body style="margin:0; padding:30px 15px; background:#f4f5f7; font-family:Arial,sans-serif; color:#333;">

    <table width="100%" cellpadding="0" cellspacing="0"
        style="max-width:650px; margin:auto; background:#ffffff; border-collapse:collapse;">

        <tr>
            <td style="padding:30px; background:#172b4d; color:#ffffff;">
                <h2 style="margin:0;">W+B Advisory Group</h2>
                <p style="margin:8px 0 0;">New Consultation Inquiry</p>
            </td>
        </tr>

        <tr>
            <td style="padding:30px;">
                <h2 style="margin-top:0;">New inquiry received</h2>

                <p>
                    A visitor has submitted a consultation request
                    through the W+B Advisory Group website.
                </p>

                <h3>Contact Information</h3>

                <table width="100%" cellpadding="8" cellspacing="0">
                    <tr>
                        <td><strong>Full Name</strong></td>
                        <td>{{ $inquiry->full_name }}</td>
                    </tr>
                    <tr>
                        <td><strong>Company</strong></td>
                        <td>{{ $inquiry->company }}</td>
                    </tr>
                    <tr>
                        <td><strong>Email</strong></td>
                        <td>{{ $inquiry->email }}</td>
                    </tr>
                </table>

                <h3>Consultation Details</h3>

                <table width="100%" cellpadding="8" cellspacing="0">
                    <tr>
                        <td><strong>Arrangement</strong></td>
                        <td>{{ $inquiry->consultation_arrangement }}</td>
                    </tr>
                    <tr>
                        <td><strong>Preferred Date</strong></td>
                        <td>{{ $inquiry->preferred_date->format('F d, Y') }}</td>
                    </tr>
                    <tr>
                        <td><strong>Preferred Time</strong></td>
                        <td>{{ $inquiry->preferred_time }}</td>
                    </tr>
                    <tr>
                        <td><strong>Area of Interest</strong></td>
                        <td>{{ $inquiry->area_of_interest ?: 'Not specified' }}</td>
                    </tr>
                </table>

                <h3>Concerns / Message</h3>

                <div style="padding:15px; background:#f4f5f7; line-height:1.6;">
                    {!! nl2br(e($inquiry->concerns ?: 'No additional details provided.')) !!}
                </div>

                <p style="margin-top:25px;">
                    Please review this inquiry and contact the visitor
                    to confirm consultant availability and scheduling.
                </p>
            </td>
        </tr>

        <tr>
            <td style="padding:20px 30px; background:#f4f5f7; color:#777; font-size:12px;">
                This is an automated notification from the W+B Advisory Group website.
            </td>
        </tr>

    </table>

</body>
</html>
