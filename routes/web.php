<?php

use App\Http\Controllers\Admin\AccountController;
use App\Http\Controllers\Admin\ArticleController;
use App\Http\Controllers\Admin\ArticleImageController;
use App\Http\Controllers\Admin\CommentModerationController;
use App\Http\Controllers\Admin\CourseController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\FeedbackInboxController;
use App\Http\Controllers\Admin\PhotoController;
use App\Http\Controllers\Admin\RegistrationController;
use App\Http\Controllers\Admin\TeamMemberController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\TestimonialModerationController;
use App\Http\Controllers\Auth\InvitationController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\CommentController;
use App\Http\Controllers\CommunityController;
use App\Http\Controllers\CourseRegistrationController;
use App\Http\Controllers\FeedbackController;
use App\Http\Controllers\GalleryController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\NewsController;
use App\Http\Controllers\PageController;
use App\Http\Controllers\TeamController;
use App\Http\Controllers\TrainingController;
use Illuminate\Support\Facades\Route;

/* Site público (URLs iguais às de resources/js/lib/routes.ts) */
Route::get('/', HomeController::class)->name('home');
Route::get('/especialidades', [PageController::class, 'specialties'])->name('specialties');
Route::get('/sobre', [PageController::class, 'about'])->name('about');
Route::get('/equipa', TeamController::class)->name('team');
Route::get('/formacao', [TrainingController::class, 'index'])->name('training');
Route::get('/formacao/{slug}', [TrainingController::class, 'show'])->name('training.show');
Route::get('/galeria', GalleryController::class)->name('gallery');
Route::get('/noticias', [NewsController::class, 'index'])->name('news');
Route::get('/noticias/{slug}', [NewsController::class, 'show'])->name('news.show');

/* Interacção do público: comunidade, reclamações/sugestões, comentários, inscrições (tudo moderado) */
Route::get('/comunidade', [CommunityController::class, 'index'])->name('community');
Route::get('/reclamacoes-e-sugestoes', [FeedbackController::class, 'show'])->name('feedback');
Route::prefix('api')->group(function () {
    Route::get('comentarios/{type}/{id}', [CommentController::class, 'index'])->whereNumber('id');
    Route::middleware('throttle:6,10')->group(function () {
        Route::post('comentarios/{type}/{id}', [CommentController::class, 'store'])->whereNumber('id');
        Route::post('testemunhos', [CommunityController::class, 'store']);
        Route::post('feedback', [FeedbackController::class, 'store']);
        Route::post('inscricoes/{course}', [CourseRegistrationController::class, 'store'])->whereNumber('course');
    });
});

/* Autenticação */
Route::middleware('guest')->group(function () {
    Route::get('/entrar', [LoginController::class, 'create'])->name('login');
    Route::post('/entrar', [LoginController::class, 'store'])->middleware('throttle:6,1');
});
// Convite por email: a pessoa escolhe a sua palavra-passe (não existe registo público)
Route::get('/convite/{token}', [InvitationController::class, 'show'])->name('invitation.show');
Route::post('/convite/{token}', [InvitationController::class, 'store'])->middleware('throttle:10,1');
Route::post('/sair', [LoginController::class, 'destroy'])->middleware('auth')->name('logout');

/* Administração: perfis admin e comercial */
Route::middleware(['auth', 'role:admin,comercial'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', DashboardController::class)->name('dashboard');

    Route::get('galeria', [PhotoController::class, 'index'])->name('gallery');
    Route::post('galeria', [PhotoController::class, 'store']);
    Route::put('galeria/{photo}', [PhotoController::class, 'update']);
    Route::delete('galeria/{photo}', [PhotoController::class, 'destroy']);

    Route::get('noticias', [ArticleController::class, 'index'])->name('news');
    Route::get('noticias/criar', [ArticleController::class, 'create']);
    Route::post('noticias/imagem', ArticleImageController::class)->name('news.image');
    Route::post('noticias', [ArticleController::class, 'store']);
    Route::get('noticias/{article}/editar', [ArticleController::class, 'edit']);
    Route::put('noticias/{article}', [ArticleController::class, 'update']);
    Route::delete('noticias/{article}', [ArticleController::class, 'destroy']);

    Route::get('formacao', [CourseController::class, 'index'])->name('courses');
    Route::post('formacao', [CourseController::class, 'store']);
    Route::put('formacao/{course}', [CourseController::class, 'update']);
    Route::delete('formacao/{course}', [CourseController::class, 'destroy']);

    Route::get('equipa', [TeamMemberController::class, 'index'])->name('team');
    Route::post('equipa', [TeamMemberController::class, 'store']);
    Route::put('equipa/{member}', [TeamMemberController::class, 'update']);
    Route::delete('equipa/{member}', [TeamMemberController::class, 'destroy']);

    Route::get('comentarios', [CommentModerationController::class, 'index'])->name('comments');
    Route::put('comentarios/{comment}', [CommentModerationController::class, 'update']);
    Route::delete('comentarios/{comment}', [CommentModerationController::class, 'destroy']);

    Route::get('testemunhos', [TestimonialModerationController::class, 'index'])->name('testimonials');
    Route::put('testemunhos/{testimonial}', [TestimonialModerationController::class, 'update']);
    Route::delete('testemunhos/{testimonial}', [TestimonialModerationController::class, 'destroy']);

    Route::get('inscricoes', [RegistrationController::class, 'index'])->name('registrations');
    Route::get('inscricoes/exportar', [RegistrationController::class, 'export']);
    Route::put('inscricoes/{registration}', [RegistrationController::class, 'update']);
    Route::delete('inscricoes/{registration}', [RegistrationController::class, 'destroy']);

    Route::get('conta', [AccountController::class, 'show'])->name('account');
    Route::put('conta', [AccountController::class, 'update']);

    // Só administradores
    Route::middleware('role:admin')->group(function () {
        Route::get('reclamacoes', [FeedbackInboxController::class, 'index'])->name('feedback');
        Route::put('reclamacoes/{message}', [FeedbackInboxController::class, 'update']);
        Route::delete('reclamacoes/{message}', [FeedbackInboxController::class, 'destroy']);

        Route::get('utilizadores', [UserController::class, 'index'])->name('users');
        Route::post('utilizadores', [UserController::class, 'store']);
        Route::put('utilizadores/{user}', [UserController::class, 'update']);
        Route::post('utilizadores/{user}/convite', [UserController::class, 'invite']);
    });
});
