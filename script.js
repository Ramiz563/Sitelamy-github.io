document.addEventListener('DOMContentLoaded', ()=>{
  const openBtn = document.getElementById('openBtn');
  const cardInside = document.getElementById('cardInside');
  const closeBtn = document.getElementById('closeBtn');

  openBtn.addEventListener('click', ()=>{
    cardInside.classList.add('show');
    cardInside.setAttribute('aria-hidden','false');
  });
  closeBtn.addEventListener('click', ()=>{
    cardInside.classList.remove('show');
    cardInside.setAttribute('aria-hidden','true');
  });




  cardInside.addEventListener('click', (e)=>{
    if(e.target === cardInside) closeBtn.click();
  });


  const hearts = document.querySelector('.hearts');
  for(let i=0;i<12;i++){
    const el = document.createElement('i');
    el.className = 'heart'+((i%4)+1);
    el.style.left = (5 + Math.random()*90)+'%';
    el.style.bottom = (Math.random()*10)+'%';
    el.style.width = (12+Math.random()*18)+'px';
    el.style.height = el.style.width;
    el.style.opacity = (0.6+Math.random()*0.4).toFixed(2);
    hearts.appendChild(el);
  }
});

