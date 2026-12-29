// Année du pied de page
document.getElementById('annee').textContent = new Date().getFullYear();

// Le formulaire prépare un e-mail dans l'application de messagerie du visiteur.
const formulaireContact = document.getElementById('contact-form');
if (formulaireContact) {
  formulaireContact.addEventListener('submit', (event) => {
    event.preventDefault();
    const donnees = new FormData(formulaireContact);
    const nom = String(donnees.get('name') || '').trim();
    const email = String(donnees.get('email') || '').trim();
    const message = String(donnees.get('message') || '').trim();
    const sujet = encodeURIComponent(`Contact portfolio — ${nom}`);
    const corps = encodeURIComponent(`Nom : ${nom}\nE-mail : ${email}\n\n${message}`);
    document.getElementById('contact-status').textContent = 'Votre application e-mail va s’ouvrir avec le message préparé.';
    window.location.href = `mailto:mohamadtinguieri@gmail.com?subject=${sujet}&body=${corps}`;
  });
}

// Apparition des blocs au défilement, en léger décalage dans une même rangée
// (accueil et pages projet)
const blocs = document.querySelectorAll(
  '.section-head, .project, .about-text > *, .skills, .contact-card, .contact-list, ' +
  '.figure, .split-text, .panel, .terminal, .block-head, .layer, .pipeline, .feature, .method-step, .link-card, .pn, .cta'
);
if ('IntersectionObserver' in window) {
  const observateur = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (entree.isIntersecting) {
        entree.target.classList.add('visible');
        observateur.unobserve(entree.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll('.project').forEach((carte, i) => {
    carte.style.setProperty('--delay', `${(i % 2) * 0.1}s`);
  });
  // Cartes en rangée : chacune apparaît un peu après sa voisine
  document.querySelectorAll('.figures, .layers, .features, .links, .method-steps').forEach((rangee) => {
    [...rangee.children].forEach((carte, i) => carte.style.setProperty('--delay', `${i * 0.08}s`));
  });
  blocs.forEach((bloc) => {
    bloc.classList.add('reveal');
    observateur.observe(bloc);
  });
}

// Lien du menu actif selon la section affichée (seulement les liens internes « #… »)
const liens = [...document.querySelectorAll('.menu a')].filter((a) => a.getAttribute('href').startsWith('#'));
const cibles = liens.map((a) => document.querySelector(a.getAttribute('href')));
if ('IntersectionObserver' in window && liens.length) {
  const suivi = new IntersectionObserver((entrees) => {
    entrees.forEach((entree) => {
      if (!entree.isIntersecting) return;
      liens.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${entree.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  cibles.forEach((c) => c && suivi.observe(c));
}

// Visionneuse des captures : agrandit l'image dans la page et se ferme au clic extérieur ou avec Échap.
const lienCapture = (url) => /\.(?:avif|gif|jpe?g|png|webp)$/i.test(new URL(url, window.location.href).pathname);
let visionneuseCapture;

document.addEventListener('click', (event) => {
  const lien = event.target.closest('a[href]');
  if (!lien || !lienCapture(lien.href) || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();

  const capture = lien.querySelector('img');
  const alt = capture?.alt || lien.getAttribute('aria-label') || 'Capture agrandie';
  if (!visionneuseCapture) {
    visionneuseCapture = document.createElement('dialog');
    visionneuseCapture.className = 'capture-lightbox';
    visionneuseCapture.innerHTML = '<button class="capture-lightbox-close" type="button" aria-label="Fermer la capture agrandie">×</button><img class="capture-lightbox-image">';
    visionneuseCapture.addEventListener('click', (clickEvent) => {
      if (clickEvent.target === visionneuseCapture) visionneuseCapture.close();
    });
    visionneuseCapture.querySelector('.capture-lightbox-close').addEventListener('click', () => visionneuseCapture.close());
    document.body.append(visionneuseCapture);
  }

  const image = visionneuseCapture.querySelector('.capture-lightbox-image');
  image.src = lien.href;
  image.alt = alt;
  visionneuseCapture.setAttribute('aria-label', alt);
  if (!visionneuseCapture.open) visionneuseCapture.showModal();
});
