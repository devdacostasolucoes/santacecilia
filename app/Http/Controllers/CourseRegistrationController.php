<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\CourseRegistration;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CourseRegistrationController extends Controller
{
    public function store(Request $request, int $course): JsonResponse
    {
        $c = Course::published()->findOrFail($course);

        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'string', 'min:9', 'max:40'],
            'email' => ['nullable', 'email', 'max:150'],
            'notes' => ['nullable', 'string', 'max:500'],
            'consent' => ['accepted'],
            'website' => ['nullable', 'max:0'],
        ], [
            'name.required' => 'Indique o seu nome.',
            'phone.required' => 'Indique um telefone ou WhatsApp para o contactarmos.',
            'phone.min' => 'Número de telefone demasiado curto.',
            'email.email' => 'Email inválido.',
            'consent.accepted' => 'Precisamos da sua autorização para guardar estes dados.',
        ]);

        // Inscrições fechadas ou turma cheia entram como lista de espera («avisem-me da próxima turma»).
        $confirmed = $c->registrations()->where('waitlist', false)->where('status', '!=', 'cancelled')->count();
        $waitlist = ! $c->registration_open || ($c->seats !== null && $confirmed >= $c->seats);

        CourseRegistration::create([
            'course_id' => $c->id,
            'name' => strip_tags($data['name']),
            'phone' => strip_tags($data['phone']),
            'email' => $data['email'] ?? null,
            'notes' => isset($data['notes']) ? strip_tags($data['notes']) : null,
            'waitlist' => $waitlist,
        ]);

        return response()->json([
            'message' => $waitlist
                ? 'Registámos o seu interesse. Avisamos assim que houver nova turma ou vaga.'
                : 'Inscrição recebida! A nossa equipa vai contactá-lo(a) para confirmar.',
            'waitlist' => $waitlist,
        ], 201);
    }
}
