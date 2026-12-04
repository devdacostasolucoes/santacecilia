<!DOCTYPE html>
<html lang="pt-PT">
<body style="margin:0;background:#fbf7f1;font-family:Arial,Helvetica,sans-serif;color:#1d2b2a">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:16px;padding:32px">
        <tr><td>
          <p style="margin:0 0 4px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#02796a;font-weight:bold">Clínica Santa Cecília</p>
          <h1 style="margin:0 0 16px;font-size:24px;color:#0a3b38">Olá, {{ explode(' ', $user->name)[0] }}</h1>
          @if ($user->activated_at)
            <p style="line-height:1.6">Recebemos um pedido para repor a palavra-passe da sua conta na área reservada do site.</p>
          @else
            <p style="line-height:1.6">Foi convidado(a) para a área reservada do site da Clínica Santa Cecília, onde pode gerir a galeria e as notícias.</p>
          @endif
          <p style="line-height:1.6">Escolha a sua palavra-passe no botão abaixo. A ligação é pessoal e válida durante {{ $days }} dias.</p>
          <p style="margin:28px 0">
            <a href="{{ $url }}" style="background:#02796a;color:#ffffff;text-decoration:none;font-weight:bold;padding:14px 24px;border-radius:999px;display:inline-block">Definir palavra-passe</a>
          </p>
          <p style="font-size:13px;color:#5b6b69;line-height:1.5">Se o botão não funcionar, copie este endereço para o navegador:<br><span style="word-break:break-all">{{ $url }}</span></p>
          <p style="font-size:13px;color:#5b6b69;line-height:1.5">Se não estava à espera deste email, ignore-o: nada acontece sem abrir a ligação.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>
