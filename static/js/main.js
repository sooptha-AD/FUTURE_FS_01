// Simple JS for nav toggle and small UI niceties
document.addEventListener('DOMContentLoaded',function(){
  // Prevent default touch highlight on ALL elements
  document.addEventListener('touchstart', function(e){
    e.target.style.backgroundColor = 'transparent';
    e.target.style.background = 'transparent';
    e.target.style.outline = 'none';
  }, {passive: false, capture: true});
  
  document.addEventListener('touchend', function(e){
    e.target.style.backgroundColor = 'transparent';
    e.target.style.background = 'transparent';
    e.target.style.outline = 'none';
  }, {passive: false, capture: true});

  document.addEventListener('pointerdown', function(e){
    e.target.style.backgroundColor = 'transparent';
    e.target.style.background = 'transparent';
    e.target.style.outline = 'none';
  }, {passive: false, capture: true});

  document.addEventListener('pointerup', function(e){
    e.target.style.backgroundColor = 'transparent';
    e.target.style.background = 'transparent';
    e.target.style.outline = 'none';
  }, {passive: false, capture: true});

  // Prevent focus styling from showing blue
  document.addEventListener('focus', function(e){
    e.target.style.outline = 'none';
    e.target.style.boxShadow = 'none';
  }, {passive: false, capture: true});

  // year
  const y = new Date().getFullYear(); document.getElementById('year').textContent = y;

  // nav toggle for small screens
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');
  if(toggle && nav){
    toggle.addEventListener('click',function(){
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !expanded);
      nav.classList.toggle('open');
    });
  }

  // smooth scroll for in-page links and close mobile nav when used
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',function(e){
      const targetId = this.getAttribute('href').slice(1);
      if(!targetId) return;
      const target = document.getElementById(targetId);
      if(target){
        e.preventDefault();

        // Close all sections and set aria-hidden on their bodies
        sections.forEach(s=>{
          s.classList.remove('open');
          s.querySelector('.section-body')?.setAttribute('aria-hidden','true');
        });

        // Open the targeted section and mark it visible
        target.classList.add('open');
        target.querySelector('.section-body')?.setAttribute('aria-hidden','false');

        // Update nav link active state to match target if there is a nav link
        navLinks.forEach(n=>{
          const isActive = n.getAttribute('href') === '#'+targetId;
          n.classList.toggle('active', isActive);
          if(isActive){ n.setAttribute('aria-current','true'); } else { n.removeAttribute('aria-current'); }
        });

        // Scroll into view and update the URL hash
        target.scrollIntoView({behavior:'smooth',block:'start'});
        history.replaceState(null,'', '#'+targetId);

        // close mobile nav if open
        if(nav && nav.classList.contains('open')){
          nav.classList.remove('open');
          if(toggle) toggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // mark nav links as active based on scroll position and set aria-current
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
  function setActiveLink(){
    const scrollPos = window.scrollY + (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 64) + 10;
    let currentId = sections[0] && sections[0].id;
    for(const sec of sections){
      if(sec.offsetTop <= scrollPos){ currentId = sec.id; }
    }
    navLinks.forEach(a=>{
      const isActive = a.getAttribute('href') === '#'+currentId;
      a.classList.toggle('active', isActive);
      if(isActive){ a.setAttribute('aria-current','true'); } else { a.removeAttribute('aria-current'); }
    });
  }
  setActiveLink();
  window.addEventListener('scroll', setActiveLink);

  // observe sections and add 'in-view' when they enter the viewport
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){ 
        entry.target.classList.add('in-view');
        // animate skill bars when Skills section enters view
        if(entry.target.id === 'skills'){
          const skillBars = Array.from(entry.target.querySelectorAll('.skill-progress > i'));
          skillBars.forEach(i => {
            const target = i.style.width || i.getAttribute('data-width') || '0%';
            i.style.transition = 'width .9s ease';
            // ensure starting from 0 in case CSS applied earlier
            i.style.width = '0%';
            // trigger animation on next frame
            requestAnimationFrame(()=>{ i.style.width = target; });
          });
        }
      }
    });
  },{threshold:0.15});
  sections.forEach(s=>observer.observe(s));

  // Show only the clicked section and hide others. Also update active link immediately.
  document.querySelectorAll('.site-nav a').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href') || '';
      if(href.startsWith('#')){
        e.preventDefault();
        // hide all sections
        sections.forEach(s=>{ s.classList.remove('open'); s.querySelector('.section-body')?.setAttribute('aria-hidden','true'); });
        // remove active state from links
        navLinks.forEach(n=>{ n.classList.remove('active'); n.removeAttribute('aria-current'); });
        // open target section
        const targetId = href.slice(1);
        const target = document.getElementById(targetId);
        if(target){
          target.classList.add('open');
          target.querySelector('.section-body')?.setAttribute('aria-hidden','false');
          // scroll to it
          target.scrollIntoView({behavior:'smooth',block:'start'});
          // mark link active
          this.classList.add('active');
          this.setAttribute('aria-current','true');
        }
        // close mobile nav if open
        if(nav && nav.classList.contains('open')){
          nav.classList.remove('open');
          if(toggle) toggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // On load: collapse all sections except if a hash is present, open that one
  window.addEventListener('load', function(){
    const hash = location.hash.slice(1);
    if(hash){
      const t = document.getElementById(hash);
      if(t){ t.classList.add('open'); t.querySelector('.section-body')?.setAttribute('aria-hidden','false'); document.querySelector('.site-nav a[href="#'+hash+'"]')?.classList.add('active'); }
    } else {
      // open Home by default
      const home = document.getElementById('home');
      if(home){ home.classList.add('open'); home.querySelector('.section-body')?.setAttribute('aria-hidden','false'); document.querySelector('.site-nav a[href="#home"]')?.classList.add('active'); }
      // collapse others
      sections.filter(s=>s.id!=='home').forEach(s=> s.querySelector('.section-body')?.setAttribute('aria-hidden','true'));
    }

    // ---- Project modal handlers ----
    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('project-modal-body');
    const modalTitle = document.getElementById('project-modal-title');
    const modalDownload = document.getElementById('project-modal-download');
    const modalRepo = document.getElementById('project-modal-repo');
    const modalClose = modal.querySelector('.modal-close');

    function openModal(title, bodyHtml, downloadHref, repoHref){
      modalTitle.textContent = title || 'Project';
      modalBody.innerHTML = bodyHtml || '';
      if(downloadHref){ modalDownload.href = downloadHref; modalDownload.style.display = 'inline-block'; } else { modalDownload.style.display = 'none'; }
      if(repoHref){ modalRepo.href = repoHref; modalRepo.style.display = 'inline-block'; } else { modalRepo.style.display = 'none'; }
      modal.setAttribute('aria-hidden','false');
      // focus trap: focus close button
      modalClose?.focus();
    }

    function closeModal(){ modal.setAttribute('aria-hidden','true'); }
    modalClose?.addEventListener('click', closeModal);
    modal.addEventListener('click', function(e){ if(e.target === modal) closeModal(); });

    document.querySelectorAll('.view-code').forEach(b=>{
      b.addEventListener('click', function(){
        const repo = this.dataset.repo || '';
        const name = this.dataset.name || 'Project';
        if(repo){
          openModal(name, '<p>You can download the project code here.</p>', repo, '');
        } else {
          openModal(name, '<p>Repository not available yet. Contact me to get the source code.</p>', '', '');
        }
      });
    });

    document.querySelectorAll('.live-demo').forEach(b=>{
      b.addEventListener('click', function(){
        const demo = this.dataset.demo || '';
        const name = this.dataset.name || 'Demo';
        if(demo){
          // open demo in new tab
          window.open(demo, '_blank');
        } else {
          openModal(name, '<p>Live demo is not available yet. You can run this project locally using the repository download.</p>', '', '');
        }
      });
    });

    // ---- Theme toggle ----
    const themeToggle = document.getElementById('theme-toggle');
    function applyTheme(theme){
      if(theme === 'dark'){ document.body.classList.add('dark-theme'); themeToggle.textContent = '☀️'; }
      else { document.body.classList.remove('dark-theme'); themeToggle.textContent = '🌙'; }
      try{ localStorage.setItem('theme', theme); }catch(e){}
    }
    // Initialize theme
    const stored = (()=>{ try{return localStorage.getItem('theme')}catch(e){return null}})();
    applyTheme(stored === 'dark' ? 'dark' : 'light');
    themeToggle?.addEventListener('click', function(){ applyTheme(document.body.classList.contains('dark-theme') ? 'light' : 'dark'); });

    // ---- Vintage toggle (Old look across site) ----
    const vintageToggle = document.getElementById('vintage-toggle');
    // Apply vintage mode site-wide by toggling a class on <body>
    function applyVintage(on){
      document.body.classList.toggle('vintage-mode', !!on);
      if(on){ vintageToggle?.setAttribute('aria-pressed','true'); vintageToggle?.classList.add('active'); }
      else{ vintageToggle?.setAttribute('aria-pressed','false'); vintageToggle?.classList.remove('active'); }
      try{ localStorage.setItem('vintage', on ? '1' : '0'); }catch(e){}

      // Add headline typewriter when turning on
      const heading = document.querySelector('.hero-title');
      if(heading){
        if(on){ heading.classList.add('vintage-type','typing'); setTimeout(()=> heading.classList.remove('typing'), 3600); }
        else{ heading.classList.remove('vintage-type','typing'); }
      }
    }
    // Initialize vintage from storage
    const vstored = (()=>{ try{return localStorage.getItem('vintage')}catch(e){return null}})();
    applyVintage(vstored === '1');
    vintageToggle?.addEventListener('click', function(){ applyVintage(!document.body.classList.contains('vintage-mode')); });

    // If vintage is active on load, ensure typewriter runs
    if(document.body.classList.contains('vintage-mode')){
      const heading = document.querySelector('.hero-title');
      if(heading){ heading.classList.add('vintage-type','typing'); setTimeout(()=> heading.classList.remove('typing'), 3600); }
    }

    // ---- Animate skill bars and stats when in view ----
    const skillsSection = document.getElementById('skills');
    const skillBars = Array.from(document.querySelectorAll('.skill-progress > i'));
    const stats = Array.from(document.querySelectorAll('.stat strong[data-count]'));
    const introCards = Array.from(document.querySelectorAll('.home-intro-cards .intro-card'));

    const animObserver = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          // skills
          if(entry.target.id === 'skills'){
            skillBars.forEach((el,idx)=>{
              const percent = parseInt(el.dataset.percent || '0',10);
              setTimeout(()=>{ el.style.width = percent + '%'; }, idx * 120);
            });
          }

          // stats
          if(entry.target.id === 'home'){
            stats.forEach((s, i)=>{
              const target = parseInt(s.dataset.count || s.textContent.replace(/\ /g,''),10) || 0;
              let start = 0; const dur = 700; const step = Math.max(1, Math.round(target / (dur/30)));
              const tid = setInterval(()=>{ start += step; if(start >= target){ s.textContent = target; clearInterval(tid); } else { s.textContent = start; } }, 30 + i*10);
            });
            // intro card reveal
            introCards.forEach((c,idx)=> setTimeout(()=> c.classList.add('reveal'), idx*110));
          }

          animObserver.unobserve(entry.target);
        }
      });
    },{threshold:0.2});

    if(skillsSection) animObserver.observe(skillsSection);
    const homeSection = document.getElementById('home'); if(homeSection) animObserver.observe(homeSection);

  });
});