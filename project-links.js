/* Menjadikan kartu proyek di halaman Creative Strategy bisa diklik menuju halaman detailnya.
   Cara pakai: tambahkan <script src="project-links.js" defer></script> sebelum </body> di creative-strategy.html */
(function(){
var P={'m-rooster denim':'m-rooster-denim','exsaverse':'exsaverse','temankain ads':'temankain-ads','aa brand':'aa-brand','sembaqo sayur':'sembaqo-sayur','shakti hotel':'shakti-hotel'};
var heads=[].slice.call(document.querySelectorAll('h2,h3,h4')).filter(function(h){return P[h.textContent.trim().toLowerCase()]});
if(!heads.length)return;
var st=document.createElement('style');
st.textContent='.proj-card{position:relative;cursor:pointer;transition:transform .25s,border-color .25s}.proj-card:hover{transform:translateY(-4px);border-color:var(--red)}.proj-card:focus-within{outline:3px solid var(--red);outline-offset:3px}.proj-card a.proj-a{color:inherit;text-decoration:none}.proj-card a.proj-a::after{content:"";position:absolute;inset:0}@media (prefers-reduced-motion:reduce){.proj-card{transition:none}.proj-card:hover{transform:none}}';
document.head.appendChild(st);
function count(el){return heads.filter(function(h){return el.contains(h)}).length}
heads.forEach(function(h){
 if(h.querySelector('a'))return;
 var card=h;while(card.parentElement&&count(card.parentElement)===1)card=card.parentElement;
 var a=document.createElement('a');a.className='proj-a';a.href='project-'+P[h.textContent.trim().toLowerCase()]+'.html';
 while(h.firstChild)a.appendChild(h.firstChild);h.appendChild(a);card.classList.add('proj-card');
});
})();
