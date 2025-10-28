
(function () {
    const form = document.getElementById('formFeedback');
    const starsWrap = form.querySelector('.estrelas');
    const stars = [...form.querySelectorAll('.star')];
    const notaHidden = document.getElementById('fb-nota');
    const msg = document.getElementById('fb-mensagem');
    const count = document.getElementById('fb-count');
    const okBox = document.getElementById('fb-sucesso');
    const errBox = document.getElementById('fb-erro');

    function setRating(val) {
        stars.forEach((s) => s.classList.toggle('is-active', Number(s.dataset.value) <= val));
        starsWrap.dataset.rating = String(val);
        notaHidden.value = val || '';
    }

    stars.forEach((btn) => {
        btn.addEventListener('mouseenter', () => {
            const v = Number(btn.dataset.value);
            stars.forEach((s) => s.classList.toggle('is-hover', Number(s.dataset.value) <= v));
        });
        btn.addEventListener('mouseleave', () => {
            stars.forEach((s) => s.classList.remove('is-hover'));
        });
        btn.addEventListener('click', () => setRating(Number(btn.dataset.value)));
    });

    msg?.addEventListener('input', () => {
        count.textContent = (msg.value || '').length;
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // validação simples
        if (!form.checkValidity() || !notaHidden.value) {
            errBox.hidden = false;
            errBox.textContent = '⚠️ Preencha os campos obrigatórios e a nota.';
            okBox.hidden = true;
            return;
        }

        // 👉 Envio: substitua pelo que você usa (fetch para sua API/Google Forms/FormSubmit/EmailJS)
        // Exemplo “fake” para demonstrar:
        try {
            // await fetch('/api/feedback', { method:'POST', body: new FormData(form) });
            okBox.hidden = false;
            errBox.hidden = true;
            form.reset();
            setRating(0);
            count.textContent = '0';
        } catch (_) {
            okBox.hidden = true;
            errBox.hidden = false;
        }
    });
})();

