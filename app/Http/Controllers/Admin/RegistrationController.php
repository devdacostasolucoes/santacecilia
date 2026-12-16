<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\CourseRegistration;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class RegistrationController extends Controller
{
    private function filtered(Request $request)
    {
        $status = in_array($request->query('status'), CourseRegistration::STATUSES, true) ? $request->query('status') : null;
        $course = $request->integer('course') ?: null;

        return [
            CourseRegistration::with('course')->when($status, fn ($q) => $q->where('status', $status))->when($course, fn ($q) => $q->where('course_id', $course))->latest(),
            $status, $course,
        ];
    }

    public function index(Request $request): Response
    {
        [$query, $status, $course] = $this->filtered($request);
        $counts = CourseRegistration::selectRaw('status, count(*) as n')->groupBy('status')->pluck('n', 'status');

        return Inertia::render('admin/registrations/index', [
            'registrations' => $query->limit(300)->get()->map->toAdmin()->values(),
            'filters' => ['status' => $status, 'course' => $course],
            'counts' => ['all' => (int) $counts->sum(), 'new' => (int) ($counts['new'] ?? 0), 'contacted' => (int) ($counts['contacted'] ?? 0), 'confirmed' => (int) ($counts['confirmed'] ?? 0), 'cancelled' => (int) ($counts['cancelled'] ?? 0)],
            'courses' => Course::orderBy('title')->get(['id', 'title'])->map(fn ($c) => ['id' => $c->id, 'title' => $c->title])->values(),
        ]);
    }

    public function update(Request $request, CourseRegistration $registration): RedirectResponse
    {
        $data = $request->validate(['status' => ['required', Rule::in(CourseRegistration::STATUSES)]]);
        $registration->update($data);

        return back()->with('success', 'Inscrição actualizada.');
    }

    public function destroy(CourseRegistration $registration): RedirectResponse
    {
        $registration->delete();

        return back()->with('success', 'Inscrição apagada.');
    }

    /** CSV (abre no Excel) com os filtros actuais. */
    public function export(Request $request): StreamedResponse
    {
        [$query] = $this->filtered($request);

        return response()->streamDownload(function () use ($query) {
            $out = fopen('php://output', 'w');
            fwrite($out, "\xEF\xBB\xBF"); // BOM para o Excel ler acentos
            fputcsv($out, ['Data', 'Formação', 'Nome', 'Telefone', 'Email', 'Lista de espera', 'Estado', 'Notas'], ';');
            foreach ($query->get() as $r) {
                fputcsv($out, [$r->created_at?->format('Y-m-d H:i'), $r->course?->title, $r->name, $r->phone, $r->email, $r->waitlist ? 'sim' : 'não', $r->status, $r->notes], ';');
            }
            fclose($out);
        }, 'inscricoes-'.now()->format('Y-m-d').'.csv', ['Content-Type' => 'text/csv; charset=UTF-8']);
    }
}
