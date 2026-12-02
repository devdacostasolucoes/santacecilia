# Clínica Santa Cecília — frontend + backend (Laravel 13 + Inertia + React 19 + Tailwind 4)

## O que vem aqui
| Pasta / ficheiro | O que é | Onde pôr no seu projecto |
|---|---|---|
| `resources/js/` | Todo o frontend (páginas, componentes, layouts, tipos) | copiar para `resources/js/` |
| `resources/css/app.css` | Tema (cores, tipos de letra, animações) | copiar (ou fundir com o seu) |
| `resources/images/brand`, `resources/images/parceiros` | Logótipo, símbolo, parceiros | copiar |
| `laravel/` | Backend: migrações, modelos, controladores, rotas, seeders, vista Blade | copiar o conteúdo para a raiz do projecto |
| `tsconfig.json`, `package.json` | Referência (não substitua o seu `package.json` às cegas) | ver passo 1 |
| `preview/` + `vite.preview.config.ts` | Pré-visualização sem Laravel (servidor simulado) | opcional |

**Não** substitua a sua pasta `resources/images/csc`: é a sua. A galeria inicial é criada a partir dela (passo 5).

## Passos
1. **TypeScript** (o seu `package.json` ainda não o tem):
   `npm i -D typescript @types/react @types/react-dom @types/node` e copie `tsconfig.json` (alias `@/*` → `resources/js/*`).
   O seu `vite.config.ts` precisa do mesmo alias: `resolve: { alias: { '@': '/resources/js' } }` (ou `fileURLToPath`).
   Dependência extra usada: `lucide-react` (ver `package.json` desta pasta).
2. **`resources/js/app.tsx`** (já incluído) resolve `./pages/**/*.tsx`. A vista é `laravel/resources/views/app.blade.php`.
3. **`bootstrap/app.php`** — registar middleware:
```php
->withMiddleware(function (Middleware $middleware) {
    $middleware->web(append: [\App\Http\Middleware\HandleInertiaRequests::class]);
    $middleware->alias(['role' => \App\Http\Middleware\EnsureRole::class]);
})
```
   Se já tem um `HandleInertiaRequests`, funda apenas o método `share()`.
4. **`app/Models/User.php`**: acrescente `'role'` ao `$fillable`.
5. **`.env`**: `APP_TIMEZONE=Africa/Luanda`, `APP_LOCALE=pt`, e (opcional) `SEED_ADMIN_PASSWORD=` / `SEED_COMERCIAL_PASSWORD=`.
   Depois:
```bash
php artisan migrate
php artisan storage:link
php artisan db:seed --class=UserSeeder      # cria admin e comercial (mostra a palavra-passe se não a definir)
php artisan db:seed --class=GallerySeeder   # importa resources/images/csc para a galeria
npm run dev
```
6. Entrar em `/entrar`. Perfis: `admin` e `comercial` (ambos gerem galeria e notícias).

## Como funciona (sem mexer no código)
- **Galeria** (`/admin/galeria`): adicionar, editar, publicar/despublicar, apagar; título, descrição, categoria, destaque. Aparece na página inicial e em `/galeria`.
- **Notícias** (`/admin/noticias`): texto formatado (Markdown com barra de ferramentas), capa, rascunho, publicar já ou **agendar** (data futura = publica-se sozinha, sem tarefas agendadas no servidor), destaque.
- **Contactos, horário, equipa, especialidades**: `resources/js/lib/site.ts`, `team.ts`, `specialties.ts`. O horário está vazio de propósito (por confirmar) e a secção esconde-se.

## A confirmar com a clínica
- O número de WhatsApp (usado o +244 943 671 347, o único conhecido), o horário, os nomes da equipa e a autorização para os publicar.
- As notícias de demonstração são exemplos; apague-as.

## Estado dos testes
- Frontend: `tsc --noEmit` sem erros; build e fluxos testados com a pré-visualização (`npm run preview:demo`; entrar com `admin@santacecilia.ao` / `password` — **só na pré-visualização**).
- **Backend: NÃO foi executado** (o Composer estava bloqueado no ambiente de desenvolvimento). Só passou `php -l`. Espere pequenos ajustes ao correr `migrate` e testar os formulários.
