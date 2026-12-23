const menuButton=document.querySelector('.menu');
const nav=document.querySelector('.header nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
if(window.AOS)AOS.init({duration:850,easing:'ease-out-cubic',once:true,offset:70,disable:window.matchMedia('(prefers-reduced-motion: reduce)').matches});