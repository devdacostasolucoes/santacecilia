<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class TestimonialModerationController extends Controller
{
    public function index(Request $request): Response
    {
        $status = in_array($request->query('status'), ['pending', 'approved', 'rejected'], true) ? $request->query('status') : 'pending';
        $counts = Testimonial::selectRaw('status, count(*) as n')->groupBy('status')->pluck('n', 'status');

        return Inertia::render('admin/testimonials/index', [
            'testimonials' => Testimonial::where('status', $status)->latest()->limit(200)->get()->map->toAdmin()->values(),
            'filters' => ['status' => $status],
            'counts' => ['pending' => (int) ($counts['pending'] ?? 0), 'approved' => (int) ($counts['approved'] ?? 0), 'rejected' => (int) ($counts['rejected'] ?? 0)],
        ]);
    }

    public function update(Request $request, Testimonial $testimonial): RedirectResponse
    {
        $data = $request->validate([
            'status' => ['sometimes', Rule::in(['pending', 'approved', 'rejected'])],
            'featured' => ['sometimes', 'boolean'],
        ]);
        $testimonial->update($data);

        return back()->with('success', 'Testemunho actualizado.');
    }

    public function destroy(Testimonial $testimonial): RedirectResponse
    {
        $testimonial->delete();

        return back()->with('success', 'Testemunho apagado.');
    }
}
