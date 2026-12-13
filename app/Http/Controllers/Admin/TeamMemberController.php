<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\TeamMemberRequest;
use App\Models\TeamMember;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class TeamMemberController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/team/index', [
            'members' => TeamMember::orderBy('sort_order')->orderBy('name')->get()->map->toFront()->values(),
            'departments' => collect(TeamMember::DEPARTMENTS)->merge(TeamMember::distinct()->pluck('department'))->unique()->values(),
        ]);
    }

    public function store(TeamMemberRequest $request): RedirectResponse
    {
        $data = $request->safe()->except(['photo', 'cv', 'remove_photo', 'remove_cv']);
        $data['slug'] = TeamMember::uniqueSlug($data['name']);

        if ($request->hasFile('photo')) {
            $data['photo_path'] = $request->file('photo')->store('equipa', 'public');
        }
        if ($request->hasFile('cv')) {
            $data['cv_path'] = $request->file('cv')->store('equipa/cv', 'public');
        }

        TeamMember::create($data);

        return redirect()->route('admin.team')->with('success', 'Profissional adicionado.');
    }

    public function update(TeamMemberRequest $request, TeamMember $member): RedirectResponse
    {
        $data = $request->safe()->except(['photo', 'cv', 'remove_photo', 'remove_cv']);

        if (isset($data['name']) && $data['name'] !== $member->name) {
            $data['slug'] = TeamMember::uniqueSlug($data['name'], $member->id);
        }

        if ($request->hasFile('photo')) {
            $this->forget($member->photo_path);
            $data['photo_path'] = $request->file('photo')->store('equipa', 'public');
        } elseif ($request->boolean('remove_photo')) {
            $this->forget($member->photo_path);
            $data['photo_path'] = null;
        }

        if ($request->hasFile('cv')) {
            $this->forget($member->cv_path);
            $data['cv_path'] = $request->file('cv')->store('equipa/cv', 'public');
        } elseif ($request->boolean('remove_cv')) {
            $this->forget($member->cv_path);
            $data['cv_path'] = null;
        }

        $member->update($data);

        return redirect()->route('admin.team')->with('success', 'Alterações guardadas.');
    }

    public function destroy(TeamMember $member): RedirectResponse
    {
        $this->forget($member->photo_path);
        $this->forget($member->cv_path);
        $member->delete();

        return redirect()->route('admin.team')->with('success', 'Profissional removido.');
    }

    private function forget(?string $path): void
    {
        if ($path) {
            Storage::disk('public')->delete($path);
        }
    }
}
