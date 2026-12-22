(function(){
const host=document.getElementById('site-nav'),foot=document.getElementById('site-footer');if(!host)return;
const current=location.pathname.split('/').pop()||'index.html';
host.innerHTML=`<nav class="site-nav"><a class="brand" href="index.html">SAVOR<i>✳</i></a><div class="nav-links" id="nav-links"><a href="index.html">Home</a><a href="about.html">Our Story</a><a href="menu.html">Menu</a><a href="experiences.html">Experiences</a><a href="reservations.html">Reservations</a><a href="contact.html">Contact</a><a href="admin/login.html">Admin</a></div><div class="nav-actions"><a class="cart-trigger" id="cart-trigger" href="bag.html" aria-label="Your bag"><i data-lucide="shopping-bag"></i><span class="cart-count" id="cart-count">0</span></a><a class="nav-reserve" href="reservations.html">RESERVE A TABLE ↗</a><button class="menu-toggle" id="menu-toggle" aria-label="Open menu"><i data-lucide="menu"></i></button></div></nav>`;

const bar = host.querySelector('.site-nav');

function updateStickyNavbar() {
    const isSticky = window.scrollY > 30;

    bar.classList.toggle('scrolled', isSticky);
}

window.addEventListener(
    'scroll',
    updateStickyNavbar,
    { passive: true }
);

updateStickyNavbar();

document.querySelector('#menu-toggle').onclick=()=>{let links=document.querySelector('#nav-links'),open=links.classList.toggle('open');document.querySelector('#menu-toggle').innerHTML=`<i data-lucide="${open?'x':'menu'}"></i>`;if(window.lucide)lucide.createIcons()};
document.querySelectorAll('.nav-links a').forEach(a=>{if(a.getAttribute('href')===current)a.classList.add('active')});
function updateCount(){document.querySelector('#cart-count').textContent=Savor.cart().reduce((n,x)=>n+x.qty,0)}
window.addEventListener('savor:cart',updateCount);window.addEventListener('storage',updateCount);updateCount();
if(foot)foot.innerHTML=`<footer class="site-footer"><div class="footer-top"><div><a class="footer-brand" href="index.html">SAVOR<i>✳</i></a><p>Season-led cooking, honest ingredients,<br>and moments worth slowing down for.</p></div><div><h4>EXPLORE</h4><a href="about.html">Our story</a><br><a href="menu.html">Our menu</a><br><a href="experiences.html">Experiences</a><br><a href="reservations.html">Reservations</a></div><div><h4>FIND US</h4><span>14 Garden Street<br>Kabul, Afghanistan</span><br><a href="tel:+93700123456">+93 700 123 456</a><br><a href="mailto:hello@savor.example">hello@savor.example</a></div><div><h4>OPENING HOURS</h4><span>Every day<br>12:00 PM — 11:00 PM</span><br><a href="admin/login.html">Admin portal ↗</a></div></div><div class="footer-bottom"><span>© 2026 SAVOR RESTAURANT. MADE WITH CARE.</span><span>GOOD FOOD. GOOD COMPANY.</span><a href="#top" onclick="window.scrollTo({top:0,behavior:'smooth'});return false">BACK TO TOP ↑</a></div></footer>`;
if(window.lucide)lucide.createIcons();
document.addEventListener('error',function(event){
 const img=event.target;
 if(img&&img.tagName==='IMG'&&!img.dataset.savorFallback){
   img.dataset.savorFallback='1';
   img.src='https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=80';
 }
},true);
})();