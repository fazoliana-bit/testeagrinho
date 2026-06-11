document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Menu Mobile (Hamburguer)
    const mobileMenu = document.getElementById("mobile-menu");
    const navLinks = document.querySelector(".nav-links");

    mobileMenu.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    // Fecha o menu ao clicar em qualquer link (melhor usabilidade)
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });


    // 2. Animação de Números Subindo (Contadores)
    const counters = document.querySelectorAll(".counter");
    const speed = 100; // Quanto menor, mais rápido a animação roda

    const startCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute("data-target");
                const count = +counter.innerText;
                const increment = Math.ceil(target / speed);

                if (count < target) {
                    counter.innerText = count + increment;
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Ativar o contador apenas quando o usuário rolar a tela até ele
    const impactSection = document.getElementById("impacto");
    const observerOptions = {
        root: null,
        threshold: 0.4 // Ativa quando 40% da seção estiver visível
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounters();
                observer.unobserve(entry.target); // Roda a animação apenas uma vez
            }
        });
    }, observerOptions);

    observer.observe(impactSection);


    // 3. Validação e Feedback do Formulário de Contato
    const contactForm = document.getElementById("contact-form");
    const formResponse = document.getElementById("form-response");

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault(); // Impede a página de recarregar

        const name = document.getElementById("name").value;

        // Exibe mensagem de sucesso fictícia na tela
        formResponse.textContent = `Obrigado pelo contato, ${name}! Nossa equipe de sustentabilidade retornará em breve.`;
        formResponse.className = "success"; // Aplica classe CSS de sucesso
        
        // Limpa o formulário
        contactForm.reset();

        // Esconde a mensagem após 5 segundos
        setTimeout(() => {
            formResponse.className = "hidden";
        }, 5000);
    });
});
