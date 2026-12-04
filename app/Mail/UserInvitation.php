<?php

namespace App\Mail;

use App\Models\User;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

class UserInvitation extends Mailable
{
    public function __construct(public User $user, public string $url, public int $days)
    {
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: $this->user->activated_at
                ? 'Reponha a sua palavra-passe · Clínica Santa Cecília'
                : 'Convite para a área reservada · Clínica Santa Cecília',
        );
    }

    public function content(): Content
    {
        return new Content(view: 'emails.invitation');
    }
}
