
document.addEventListener('DOMContentLoaded', ()=>{
  const b=document.querySelector('.hamburger'); const m=document.querySelector('.mnav');
  if(b && m){ b.addEventListener('click', ()=> m.classList.toggle('open')); }
});
