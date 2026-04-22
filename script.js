document.addEventListener("DOMContentLoaded", () => {
    
    // === MENU MOBILE ===
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");
    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("show");
        });
    }

    // === LÓGICA DO CARROSSEL (VERSÃO ESTÁVEL) ===
    let slideIndex = 1;
    let autoPlayTimer;
    const slides = document.getElementsByClassName("carousel-slide");

    function showSlides(n) {
        // Se o carrossel estiver vazio, para o processo aqui para não quebrar o site
        if (!slides || slides.length === 0) return;

        // Looping Infinito: Garante que o índice nunca saia do intervalo válido
        if (n > slides.length) { slideIndex = 1; }
        if (n < 1) { slideIndex = slides.length; }

        // Esconde todos com segurança
        Array.from(slides).forEach(slide => {
            slide.style.display = "none";
        });

        // Mostra o slide atual com efeito de fade (opcional)
        if (slides[slideIndex - 1]) {
            slides[slideIndex - 1].style.display = "block";
        }
    }

    // Função de Troca Automática
    function startAutoPlay() {
        // Limpa qualquer timer existente antes de criar um novo (evita aceleração)
        stopAutoPlay(); 
        autoPlayTimer = setInterval(() => {
            slideIndex++;
            showSlides(slideIndex);
        }, 5000);
    }

    function stopAutoPlay() {
        if (autoPlayTimer) clearInterval(autoPlayTimer);
    }

    function resetTimer() {
        stopAutoPlay();
        startAutoPlay();
    }

    // Inicialização segura
    if (slides.length > 0) {
        showSlides(slideIndex);
        startAutoPlay();
    }

    // Botões Prev e Next
    const prevBtn = document.querySelector(".prev");
    const nextBtn = document.querySelector(".next");

    if (prevBtn) {
        prevBtn.addEventListener("click", (e) => {
            e.preventDefault(); // Evita que a página suba ao clicar
            showSlides(slideIndex -= 1);
            resetTimer();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", (e) => {
            e.preventDefault(); // Evita que a página suba ao clicar
            showSlides(slideIndex += 1);
            resetTimer();
        });
    }

    // === ANIMAÇÃO DOS CARDS ===
    const cards = document.querySelectorAll(".card");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach((card) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
        observer.observe(card);
    });
});