<?php
// Exercício visual: este endereço não processa mensagens nem envia email.
http_response_code(410);
header('Content-Type: text/plain; charset=UTF-8');
header('Cache-Control: no-store');
echo 'Este formulário é apenas uma demonstração. Nenhum email foi enviado.';
