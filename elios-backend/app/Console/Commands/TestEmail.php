<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

class TestEmail extends Command
{
    protected $signature = 'email:test';

    protected $description = 'Test Elios Group SMTP email configuration';

    public function handle()
    {
        try {
            Mail::raw(
                'Congratulations! Elios Group Laravel SMTP email is working successfully.',
                function ($message) {
                    $message
                        ->to('eliudevelian@gmail.com')
                        ->subject('ELIOS GROUP - SMTP Test');
                }
            );

            $this->info('Email sent successfully!');

        } catch (\Throwable $e) {
            $this->error('Email sending failed: ' . $e->getMessage());

            return self::FAILURE;
        }

        return self::SUCCESS;
    }
}
