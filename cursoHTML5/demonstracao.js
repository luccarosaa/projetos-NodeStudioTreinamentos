// Os controles continuam validando no navegador. Nenhum dado sai da página.
document.querySelectorAll('form[data-demonstracao]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        const acao = event.submitter?.value || 'Enviar';
        form.querySelector('output').textContent = acao + ': simulação concluída. Nada foi enviado ou salvo no servidor.';
    });
});
