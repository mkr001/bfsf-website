    // Page navigation
    function showPage(pageId) {
      const targetPage = document.getElementById('page-' + pageId);
      if (!targetPage) return;

      // Animate out
      document.querySelectorAll('.page').forEach(p => {
        p.style.opacity = '0';
        p.style.transform = 'translateY(10px)';
      });

      setTimeout(() => {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        targetPage.classList.add('active');
        
        // Reset styles for active page
        targetPage.style.opacity = '1';
        targetPage.style.transform = 'translateY(0)';

        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
        document.querySelector('[data-page="' + pageId + '"]')?.classList.add('active');

        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Close mobile menu
        document.getElementById('navLinks').classList.remove('open');

        // Re-trigger reveal animations
        setTimeout(initReveal, 50);
      }, 300);
    }

    // Mobile toggle
    function toggleMobile() {
      document.getElementById('navLinks').classList.toggle('open');
    }

    // Scroll to contact form
    function scrollToForm() {
      document.getElementById('contactForm').scrollIntoView({ behavior: 'smooth' });
    }

    // Form submit handler with Web3Forms
    function initContactForm() {
      const form = document.getElementById('contact-form');
      if (!form) return;

      const result = document.getElementById('form-result');

      form.addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(form);
        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        result.innerHTML = "Submitting...";
        result.style.color = "var(--clr-gold)";

        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: json
        })
        .then(async (response) => {
            let json = await response.json();
            if (response.status == 200) {
                result.innerHTML = "Thank you! Your message has been sent successfully. ✅";
                result.style.color = "#4CAF50";
                form.reset();
            } else {
                console.log(response);
                result.innerHTML = json.message;
                result.style.color = "#f44336";
            }
        })
        .catch(error => {
            console.log(error);
            result.innerHTML = "Something went wrong! Please try again later.";
            result.style.color = "#f44336";
        })
        .then(function() {
            setTimeout(() => {
                result.innerHTML = "";
            }, 5000);
        });
      });
    }

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
      const nav = document.getElementById('navbar');
      nav.classList.toggle('scrolled', window.scrollY > 20);
    });

    // Intersection Observer for reveal animations
    function initReveal() {
      const reveals = document.querySelectorAll('.reveal');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

      reveals.forEach(el => {
        el.classList.remove('visible');
        observer.observe(el);
      });
    }

    // Init
    document.addEventListener('DOMContentLoaded', () => {
      initReveal();
      initContactForm();
    });
