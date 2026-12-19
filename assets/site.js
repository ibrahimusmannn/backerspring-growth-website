
const toggle=document.querySelector('.mobile-toggle');
const menu=document.querySelector('.mobile-menu');
if(toggle&&menu){toggle.addEventListener('click',()=>{menu.classList.toggle('open');toggle.setAttribute('aria-expanded',menu.classList.contains('open')?'true':'false')})}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const form=document.querySelector('#quote-form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();const status=document.querySelector('#form-status');status.textContent='Thank you. Your enquiry has been captured in this page preview. Before launch, connect this form to your business inbox or website form service so submissions are delivered to your team.';status.scrollIntoView({behavior:'smooth',block:'nearest'});form.reset();})}
