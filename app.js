(() => {
  let language = 'ml';
  let sponsorData = null;
  const languageButton = document.querySelector('.language');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navigation');
  // Reuse each page's own navigation links, including its page-relative URLs.
  menuButton.removeAttribute('data-ml');
  menuButton.removeAttribute('data-en');
  menuButton.innerHTML = '<span></span><span></span><span></span>';
  menuButton.type = 'button';
  menuButton.setAttribute('aria-label', '???? ????????');
  menuButton.setAttribute('data-bs-toggle', 'offcanvas');
  menuButton.setAttribute('data-bs-target', '#mobile-navigation');
  menuButton.setAttribute('aria-controls', 'mobile-navigation');
  const panel = document.createElement('div');
  panel.className = 'offcanvas offcanvas-end mobile-navigation';
  panel.id = 'mobile-navigation';
  panel.tabIndex = -1;
  panel.setAttribute('aria-labelledby', 'mobile-navigation-title');
  panel.innerHTML = '<div class="offcanvas-header"><h2 id="mobile-navigation-title">????</h2><button type="button" class="mobile-close" data-bs-dismiss="offcanvas" aria-label="???? ?????????">&times;</button></div><div class="offcanvas-body"></div>';
  const mobileNav = navigation.cloneNode(true);
  mobileNav.removeAttribute('id');
  mobileNav.className = 'mobile-links';
  const mobileLanguage = languageButton.cloneNode(true);
  panel.querySelector('.offcanvas-body').append(mobileNav, mobileLanguage);
  document.body.append(panel);
  panel.addEventListener('click', e => {
    if (e.target.closest('a') && window.bootstrap) bootstrap.Offcanvas.getInstance(panel)?.hide();
  });
  panel.addEventListener('shown.bs.offcanvas', () => menuButton.setAttribute('aria-expanded', 'true'));
  panel.addEventListener('hidden.bs.offcanvas', () => menuButton.setAttribute('aria-expanded', 'false'));
  window.matchMedia('(min-width: 992px)').addEventListener('change', e => {
    if (e.matches && window.bootstrap) bootstrap.Offcanvas.getInstance(panel)?.hide();
  });
  const safeLink = (value, protocols = ['https:', 'http:']) => {
    try { const url = new URL(value, window.location.href); return protocols.includes(url.protocol) ? url.href : ''; } catch { return ''; }
  };
  function renderSponsor() {
    const container = document.querySelector('#sponsor');
    const developer = document.querySelector('#developer');
    container.replaceChildren(); developer.replaceChildren();
    if (!sponsorData) return;
    const data = sponsorData;
    container.hidden = !data.visible;
    if (data.visible) {
      const img = document.createElement('img');
      img.src = data.logo || 'assets/sponsor-logo.svg';
      img.alt = language === 'ml' ? 'സ്പോൺസർ ലോഗോ' : 'Sponsor logo';
      const info = document.createElement('div');
      const heading = document.createElement('h3'); heading.textContent = language === 'ml' ? 'ഈ വെബ്‌സൈറ്റിന്റെ സ്പോൺസർ' : 'Website Sponsored By'; info.append(heading);
      const name = document.createElement('strong'); name.textContent = data.name?.[language] || ''; info.append(name);
      for (const value of [data.description?.[language], data.address?.[language], data.is_demo ? (language === 'ml' ? 'മാതൃകാ സ്പോൺസർ വിവരങ്ങൾ · സ്ഥിരീകരിച്ചിട്ടില്ല' : 'Sample sponsor information · unverified') : '']) {
        if (value) { const p = document.createElement('p'); p.textContent = value; info.append(p); }
      }
      const links = document.createElement('p');
      const addLink = (label, href) => { if (!href) return; const a = document.createElement('a'); a.textContent = label; a.href = href; if (/^https?:/.test(href)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } links.append(a); };
      if (data.phone) addLink((language === 'ml' ? 'ഫോൺ: ' : 'Phone: ') + data.phone, 'tel:' + data.phone.replace(/[^+\d]/g, ''));
      if (data.whatsapp) { const number = data.whatsapp.replace(/\D/g, ''); if (number) addLink((language === 'ml' ? 'വാട്‌സ്ആപ്പ്: ' : 'WhatsApp: ') + data.whatsapp, 'https://wa.me/' + number); }
      if (data.website) addLink(language === 'ml' ? 'വെബ്‌സൈറ്റ്' : 'Website', safeLink(data.website));
      for (const link of data.social_links || []) addLink(link.label?.[language] || link.label || '', safeLink(link.url));
      info.append(links); container.append(img, info);
    }
    if (data.developer?.visible && data.developer.name) {
      developer.append(document.createTextNode(language === 'ml' ? 'വെബ്‌സൈറ്റ് നിർമ്മാണം: ' : 'Website developed by: '));
      const href = safeLink(data.developer.website);
      if (href) { const a = document.createElement('a'); a.href = href; a.textContent = data.developer.name; a.target = '_blank'; a.rel = 'noopener noreferrer'; developer.append(a); }
      else developer.append(document.createTextNode(data.developer.name));
    }
  }
  function translate() {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-ml][data-en]').forEach(el => { el.textContent = el.dataset[language]; });
    document.title = language === 'ml' ? 'ശ്രീ ദേവീക്ഷേത്രം | ഭക്തജനങ്ങൾക്ക് സ്വാഗതം' : 'Sree Devi Temple | Welcome';
    navigation.setAttribute('aria-label', language === 'ml' ? 'പ്രധാന മെനു' : 'Main navigation');
    languageButton.textContent = language === 'ml' ? 'English' : 'മലയാളം';
    languageButton.setAttribute('aria-label', language === 'ml' ? 'Switch to English' : 'മലയാളത്തിലേക്ക് മാറ്റുക');
    renderSponsor();
  }
  [languageButton, mobileLanguage].forEach(button => button.addEventListener('click', () => { language = language === 'ml' ? 'en' : 'ml'; translate(); }));
  fetch('data/sponsor.json').then(response => { if (!response.ok) throw new Error('Sponsor data unavailable'); return response.json(); }).then(data => { sponsorData = data; renderSponsor(); }).catch(() => { document.querySelector('#sponsor').hidden = true; });
})();
