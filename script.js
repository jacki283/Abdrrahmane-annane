// public/script.js
// Ce fichier contient le JavaScript pour les interactions côté client.

document.addEventListener('DOMContentLoaded', () => {
    // Sélectionne tous les liens de navigation qui pointent vers une section de la page
    const navLinks = document.querySelectorAll('nav ul li a');

    // Ajoute un écouteur d'événements de clic à chaque lien de navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            // Empêche le comportement de lien par défaut (qui ferait un saut direct)
            event.preventDefault();

            // Récupère l'ID de la section cible à partir de l'attribut href du lien
            const targetId = event.currentTarget.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            // Vérifie si la section cible existe
            if (targetSection) {
                // Fait défiler la page jusqu'à la section cible avec un comportement fluide
                window.scrollTo({
                    top: targetSection.offsetTop - (document.querySelector('header').offsetHeight), // Ajuste pour la hauteur de l'en-tête fixe
                    behavior: 'smooth'
                });
            }
        });
    });

    // Optionnel: Ajouter un effet au défilement pour l'en-tête (par exemple, le rendre plus petit)
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) { // Si le défilement est supérieur à 50px
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    // Ajoutez le style CSS suivant à votre fichier style.css pour cet effet:
    /*
    header.scrolled {
        padding: 0.5rem 0;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
    }
    header.scrolled .logo {
        font-size: 1.5rem;
    }
    header.scrolled nav ul li a {
        font-size: 0.9rem;
    }
    */
});
