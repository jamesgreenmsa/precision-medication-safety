/* Opens and closes the main menu on small screens. The menu itself is plain HTML and works without this file. */
(function(){
  document.documentElement.classList.add('js');
  var b=document.querySelector('.bar-menu'),l=document.getElementById('mainnav');
  if(!b||!l)return;
  function set(open){b.setAttribute('aria-expanded',String(open));l.classList.toggle('open',open);}
  b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true');});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&b.getAttribute('aria-expanded')==='true'){set(false);b.focus();}});
})();
