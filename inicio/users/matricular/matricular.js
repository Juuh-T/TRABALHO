document.addEventListener('DOMContentLoaded', () => {
    const slidesContainer = document.querySelector('.carrossel-slides');
    let slides = document.querySelectorAll('.carrossel-item');
    const prevBtn = document.querySelector('.btn-carrossel.prev');
    const nextBtn = document.querySelector('.btn-carrossel.next');

    const firstClone = slides[0].cloneNode(true);
    const lastClone = slides[slides.length - 1].cloneNode(true);

    firstClone.id = 'first-clone';
    lastClone.id = 'last-clone';

    slidesContainer.appendChild(firstClone);
    slidesContainer.insertBefore(lastClone, slides[0]);

    slides = document.querySelectorAll('.carrossel-item');
    const realSlidesCount = slides.length - 2;

    let currentIndex = 1;
    let isTransitioning = false;

    // --- FUNÇÃO MOSTRARSLIDE ATUALIZADA ---
    function mostrarSlide(index) {
        const slideAtivo = slides[index];
        const offset = (slidesContainer.offsetWidth / 2) - (slideAtivo.offsetLeft + slideAtivo.offsetWidth / 2);
        slidesContainer.style.transform = `translateX(${offset}px)`;
    }
    
    // --- FUNÇÃO PARA ATUALIZAR CLASSES (MAIS INTELIGENTE) ---
    function updateActiveClasses(targetIndex) {
        slides.forEach((slide, i) => {
            // Remove a classe de todos primeiro
            slide.classList.remove('active');
            
            // Lógica para aplicar a classe no slide correto, incluindo os clones
            if (targetIndex === 1 && i === slides.length - 1) { // Indo para o clone do Futebol
                slides[1].classList.add('active');
            } else if (targetIndex === realSlidesCount && i === 0) { // Indo para o clone do Vôlei
                slides[realSlidesCount].classList.add('active');
            } else if (i === targetIndex) {
                slide.classList.add('active');
            }
        });
    }

    // Posicionamento inicial
    slidesContainer.classList.add('no-transition');
    mostrarSlide(currentIndex);
    slides[currentIndex].classList.add('active'); // Aplica a classe inicial
    slidesContainer.offsetHeight;
    slidesContainer.classList.remove('no-transition');

    // Listeners de clique
    nextBtn.addEventListener('click', () => {
        if (isTransitioning) return;
        isTransitioning = true;
        
        currentIndex++;
        mostrarSlide(currentIndex);
        updateActiveClasses(currentIndex);
    });

    prevBtn.addEventListener('click', () => {
        if (isTransitioning) return;
        isTransitioning = true;

        currentIndex--;
        mostrarSlide(currentIndex);
        updateActiveClasses(currentIndex);
    });
    
    slidesContainer.addEventListener('transitionend', () => {
        // Se a animação terminou em um clone, fazemos o pulo silencioso
        if (slides[currentIndex].id === 'first-clone') {
            slidesContainer.classList.add('no-transition');
            currentIndex = 1;
            mostrarSlide(currentIndex);
            slidesContainer.offsetHeight;
            slidesContainer.classList.remove('no-transition');
        }

        if (slides[currentIndex].id === 'last-clone') {
            slidesContainer.classList.add('no-transition');
            currentIndex = realSlidesCount;
            mostrarSlide(currentIndex);
            slidesContainer.offsetHeight;
            slidesContainer.classList.remove('no-transition');
        }

        isTransitioning = false;
    });
});

//document.addEventListener('DOMContentLoaded', () => {
  //const slides = document.querySelectorAll('.carrossel-item');

  //slides.forEach(slide => {
    //const legends = slide.querySelectorAll('[class^="legenda-"]');
    //if (legends.length === 0) return;

    //let current = 0;
    //legends[current].classList.add('ativa');

    //setInterval(() => {
      //legends[current].classList.remove('ativa');
      //current = (current + 1) % legends.length;
      //legends[current].classList.add('ativa');
    //}, 4000); // troca a cada 4s
  //});
//});
