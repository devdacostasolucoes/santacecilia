<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class FeedbackMessage extends Model
{
    public const TYPES = ['reclamacao', 'sugestao', 'elogio'];
    public const STATUSES = ['new', 'in_progress', 'resolved'];

    protected $fillable = ['reference', 'type', 'name', 'contact', 'subject', 'message', 'status', 'admin_notes', 'resolved_at', 'ip_hash'];

    protected function casts(): array
    {
        return ['resolved_at' => 'datetime'];
    }

    public static function newReference(): string
    {
        do {
            $ref = 'SC-'.strtoupper(Str::random(6));
        } while (static::where('reference', $ref)->exists());

        return $ref;
    }

    public function toAdmin(): array
    {
        return [
            'id' => $this->id, 'reference' => $this->reference, 'type' => $this->type, 'name' => $this->name,
            'contact' => $this->contact, 'subject' => $this->subject, 'message' => $this->message,
            'status' => $this->status, 'admin_notes' => $this->admin_notes, 'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}
