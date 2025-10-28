// Personalização opcional vinda do back-end/cadastro:
const aluno = {
    email: "{{EMAIL_DO_ALUNO}}",           // substitua dinamicamente
    areaAlunoUrl: "/area-do-aluno",        // ajuste se já tiver a rota
    emailProviderUrl: null                 // 'https://mail.google.com' | 'https://outlook.live.com'
};

const emailSpan = document.getElementById('email-destino');
const btnArea = document.getElementById('btn-area-aluno');
const btnEmail = document.getElementById('btn-abrir-email');
const sr = document.getElementById('sr-feedback');

if (aluno.email && aluno.email !== "{{EMAIL_DO_ALUNO}}") {
    emailSpan.textContent = aluno.email;
    btnEmail.setAttribute('href', aluno.emailProviderUrl || ('mailto:' + aluno.email));
}
if (aluno.areaAlunoUrl) btnArea.setAttribute('href', aluno.areaAlunoUrl);

sr.textContent = 'Matrícula confirmada. Verifique seu e-mail com as instruções das aulas.';