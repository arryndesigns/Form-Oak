// Shared HTML components. Change these once to update every page.
window.renderShell = function() {
  const page = document.body.dataset.page;
  const links = [
    ['Home','index.html','home'],['Shop','shop.html','shop'],
    ['Design services','services.html','services'],['About','about.html','about'],
    ['Contact','contact.html','contact']
  ];
  const isActive = key => page === key || (page==='product'&&key==='shop');
  document.getElementById('site-header').innerHTML = `
    <a href="#main" class="skip-link">Skip to content</a>
    <div class="announcement">Interactive design concept · Furniture, lighting &amp; interiors</div>
    <header class="site-header"><div class="container nav-wrap">
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <a class="logo" href="index.html" aria-label="Form and Oak home">form<span>&amp;</span>oak.</a>
      <nav class="site-nav" id="site-nav" aria-label="Main navigation">${links.map(([label,url,key])=>`<a href="${url}" ${isActive(key)?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
      <div class="nav-actions"><a class="bag-link" href="basket.html"><span class="bag-icon" aria-hidden="true"></span><span class="bag-text">Basket</span><span class="cart-count" aria-label="0 items">0</span></a></div>
    </div></header>`;
  document.getElementById('site-footer').innerHTML = `
    <footer class="footer"><div class="container">
      <div class="footer-grid">
        <div><a class="logo" href="index.html">form<span>&amp;</span>oak.</a><p>Considered pieces and personal design services for the place you call home.</p></div>
        <div><h3>Explore</h3><a href="shop.html">All products</a><a href="services.html">Interior design</a><a href="about.html">Our approach</a></div>
        <div><h3>Help</h3><a href="contact.html">Contact & FAQs</a><a href="basket.html">Your basket</a><a href="services.html#booking">Book a consultation</a></div>
      </div>
      <div class="footer-bottom"><span>© <span id="year"></span> Form &amp; Oak</span><p>Fictional company and interactive design concept. Products, services, orders and bookings are simulated. No real payments or personal details are collected.</p></div>
    </div></footer>`;
  document.getElementById('year').textContent = new Date().getFullYear();
  const toggle=document.querySelector('.menu-toggle'), nav=document.getElementById('site-nav');
  toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close':'Menu';});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='Menu';toggle.focus();}});
  document.body.insertAdjacentHTML('beforeend','<div class="toast" role="status" aria-live="polite"></div>');
};
