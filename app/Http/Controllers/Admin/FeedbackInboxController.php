<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\FeedbackMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

/** Caixa de reclamações e sugestões (só administradores). */
class FeedbackInboxController extends Controller
{
    public function index(Request $request): Response
    {
        $status = in_array($request->query('status'), FeedbackMessage::STATUSES, true) ? $request->query('status') : null;
        $type = in_array($request->query('type'), FeedbackMessage::TYPES, true) ? $request->query('type') : null;
        $counts = FeedbackMessage::selectRaw('status, count(*) as n')->groupBy('status')->pluck('n', 'status');

        return Inertia::render('admin/feedback/index', [
            'messages' => FeedbackMessage::when($status, fn ($q) => $q->where('status', $status))->when($type, fn ($q) => $q->where('type', $type))->latest()->limit(300)->get()->map->toAdmin()->values(),
            'filters' => ['status' => $status, 'type' => $type],
            'counts' => ['all' => (int) $counts->sum(), 'new' => (int) ($counts['new'] ?? 0), 'in_progress' => (int) ($counts['in_progress'] ?? 0), 'resolved' => (int) ($counts['resolved'] ?? 0)],
        ]);
    }

    public function update(Request $request, FeedbackMessage $message): RedirectResponse
    {
        $data = $request->validate([
            'status' => ['sometimes', Rule::in(FeedbackMessage::STATUSES)],
            'admin_notes' => ['nullable', 'string', 'max:4000'],
        ]);
        if (($data['status'] ?? null) === 'resolved' && $message->status !== 'resolved') {
            $data['resolved_at'] = now();
        }
        $message->update($data);

        return back()->with('success', 'Guardado.');
    }

    public function destroy(FeedbackMessage $message): RedirectResponse
    {
        $message->delete();

        return back()->with('success', 'Mensagem apagada.');
    }
}
