(() => {
 const filters = document.querySelectorAll('[data-filter]');
 const cards = document.querySelectorAll('.gallery-card');
 filters.forEach(button => button.addEventListener('click', () => {
   filters.forEach(b => { const active = b === button; b.classList.toggle('active', active); b.setAttribute('aria-pressed', String(active)); });
   cards.forEach(card => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; });
 }));
 const dialog = document.querySelector('.lightbox');
 const image = dialog.querySelector('img');
 const caption = dialog.querySelector('p');
 cards.forEach(card => card.addEventListener('click', () => {
   const text = document.documentElement.lang === 'en' ? card.dataset.captionEn : card.dataset.captionMl;
   image.src = card.dataset.src; image.alt = text; caption.textContent = text; dialog.showModal();
 }));
 dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
 dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
 const toggle = document.querySelector('.slideshow-toggle');
 const slide = document.querySelector('.slideshow-frame img');
 const slides = ['assets/temple-hero.png','assets/temple-lamp.png','assets/temple-offerings.png','assets/temple-festival.png'];
 let timer = null, index = 0;
 toggle.addEventListener('click', () => {
   if (timer) { clearInterval(timer); timer = null; toggle.dataset.ml = 'പ്രദർശനം തുടങ്ങുക'; toggle.dataset.en = 'Play slideshow'; }
   else { timer = setInterval(() => { index = (index + 1) % slides.length; slide.src = slides[index]; }, 3000); toggle.dataset.ml = 'പ്രദർശനം നിർത്തുക'; toggle.dataset.en = 'Pause slideshow'; }
   toggle.textContent = toggle.dataset[document.documentElement.lang];
 });
})();
