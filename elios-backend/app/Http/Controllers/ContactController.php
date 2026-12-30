<?php

namespace App\Http\Controllers;

use App\Mail\ContactEnquiryMail;
use App\Models\ContactEnquiry;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\Rule;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        // 1. Validate submitted information
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:30'],

            'division' => [
                'required',
                Rule::in([
                    'general',
                    'technology',
                    'trade',
                    'energy',
                    'real-estate',
                ]),
            ],

            'subject' => ['nullable', 'string', 'max:255'],
            'message' => ['required', 'string', 'max:5000'],
        ]);

        // 2. Map divisions to their official email addresses
$recipients = [
    'general' => 'info@eliosgroups.com',
    'technology' => 'technology@eliosgroups.com',
    'trade' => 'supply@eliosgroups.com',
    'energy' => 'energy@eliosgroups.com',
    'real-estate' => 'estate@eliosgroups.com',
];

        // 3. Save enquiry in database
        $enquiry = ContactEnquiry::create($validated);

        // 4. Send email to the appropriate department
        try {
            Mail::to($recipients[$validated['division']])
                ->send(new ContactEnquiryMail($enquiry));

            return response()->json([
                'success' => true,
                'message' => 'Your enquiry has been submitted successfully.',
                'data' => [
                    'id' => $enquiry->id,
                ],
            ], 201);

        } catch (\Throwable $e) {

            report($e);

            return response()->json([
                'success' => false,
                'message' => 'Your enquiry was saved, but email delivery failed. Please contact us directly.',
                'data' => [
                    'id' => $enquiry->id,
                ],
            ], 500);
        }
    }
}
