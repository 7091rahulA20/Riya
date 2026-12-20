/* Shared site configuration — update links and contact details here */
const RIYA_CONFIG = {
  instagramUrl: "https://instagram.com/",
  email: "[Add Email Address]",
  phone: "[Add Phone / WhatsApp]"
};

const navPages = [
  ["index.html","Home"],["about.html","About"],["fashion.html","Fashion"],["gallery.html","Gallery"],
  ["collaborations.html","Collaborations"],["media-kit.html","Media Kit"],["contact.html","Contact"]
];

function buildSharedLayout(){
  const header=document.querySelector("[data-site-header]");
  if(header){
    const current=(location.pathname.split('/').pop()||'index.html').toLowerCase();
    const links=navPages.map(([file,label])=>`<a class="${current===file?'active':''}" href="${file}">${label}</a>`).join('');
    header.innerHTML=`<div class="nav-wrap"><a class="brand" href="index.html" aria-label="Riya home">RIYA</a><button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button><nav class="nav-links" aria-label="Main navigation">${links}<a class="nav-instagram" href="${RIYA_CONFIG.instagramUrl}" target="_blank" rel="noopener" aria-label="Instagram">IG</a></nav></div>`;
  }
  const footer=document.querySelector("[data-site-footer]");
  if(footer){
    footer.innerHTML=`<div class="container"><div class="footer-grid"><div><div class="footer-brand">RIYA</div><p class="footer-copy">Fashion, lifestyle and beauty content with an elegant editorial perspective.</p></div><div><p class="section-kicker">Explore</p><nav class="footer-links">${navPages.slice(0,5).map(([f,l])=>`<a href="${f}">${l}</a>`).join('')}</nav></div><div><p class="section-kicker">Connect</p><nav class="footer-links"><a href="${RIYA_CONFIG.instagramUrl}" target="_blank" rel="noopener">Instagram</a><a href="contact.html">Contact</a><a href="media-kit.html">Media Kit</a></nav></div></div><div class="footer-bottom">© ${new Date().getFullYear()} Riya. All rights reserved.</div></div>`;
  }
}

document.addEventListener('DOMContentLoaded',()=>{
  buildSharedLayout();
  if(window.lucide) lucide.createIcons({strokeWidth:1.5});
  const header=document.querySelector('.site-header');
  const toggle=document.querySelector('.nav-toggle');
  const menu=document.querySelector('.nav-links');
  const setHeader=()=>header?.classList.toggle('scrolled',window.scrollY>35);
  setHeader();window.addEventListener('scroll',setHeader,{passive:true});
  toggle?.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu')});
  menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}));
  document.querySelectorAll('.reveal').forEach(el=>el.classList.remove('visible'));
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  const back=document.querySelector('.back-top');
  window.addEventListener('scroll',()=>back?.classList.toggle('visible',window.scrollY>600),{passive:true});
  back?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
});
