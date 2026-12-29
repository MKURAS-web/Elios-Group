<?php

namespace App\Mail;

use App\Models\ContactEnquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ContactEnquiryMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public ContactEnquiry $enquiry
    ) {}

    public function build()
    {
        $e = $this->enquiry;

        $html = '
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
        </head>
        <body style="font-family:Arial,sans-serif;background:#f4f6f9;padding:30px;">
            <div style="max-width:650px;margin:auto;background:#fff;padding:30px;border-radius:8px;">

                <h2 style="color:#102b50;">ELIOS GROUP LIMITED</h2>

                <p>A new enquiry has been submitted through the company website.</p>

                <hr>

                <p><strong>Name:</strong> ' . e($e->name) . '</p>
                <p><strong>Email:</strong> ' . e($e->email) . '</p>
                <p><strong>Phone:</strong> ' . e($e->phone ?? 'Not provided') . '</p>
                <p><strong>Division:</strong> ' . e($e->division) . '</p>
                <p><strong>Subject:</strong> ' . e($e->subject ?? 'General Enquiry') . '</p>

                <h3>Message</h3>

                <div style="background:#f4f6f9;padding:15px;line-height:1.6;">
                    ' . nl2br(e($e->message)) . '
                </div>

                <hr>

                <p style="font-size:12px;color:#777;">
                    Automatically generated from www.eliosgroups.com
                </p>

            </div>
        </body>
        </html>';

        return $this->subject('New Website Enquiry - ELIOS GROUP')
                    ->html($html);
    }
}
