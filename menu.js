// init WOW animations
if (window.WOW) { new WOW().init(); }

// simple category filter
const cards = Array.from(document.querySelectorAll('.card'));
const btnAll = document.getElementById('allBtn');
const btnCoffee = document.getElementById('coffeeBtn');
const btnCakes = document.getElementById('cakesBtn');
const btnSweets = document.getElementById('sweetsBtn');
const btns = [btnAll, btnCoffee, btnCakes, btnSweets];

function setActive(btn){
  btns.forEach(b => b.classList.remove('active'));
  if(btn) btn.classList.add('active');
}

function filterCategory(cat){
  cards.forEach(card=>{
    const c = card.getAttribute('data-cat');
    if(cat === 'all' || c === cat) {
      card.style.display = 'block';
      card.classList.add('wow','zoomIn');
    } else {
      card.style.display = 'none';
    }
  });
}

// event listeners
btnAll.addEventListener('click', ()=>{ filterCategory('all'); setActive(btnAll); });
btnCoffee.addEventListener('click', ()=>{ filterCategory('coffee'); setActive(btnCoffee); });
btnCakes.addEventListener('click', ()=>{ filterCategory('cakes'); setActive(btnCakes); });
btnSweets.addEventListener('click', ()=>{ filterCategory('sweets'); setActive(btnSweets); });

// on load ensure all visible
window.addEventListener('load', ()=>{ filterCategory('all'); setActive(btnAll); });