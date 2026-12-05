(function(){
var nav=document.getElementById('sitenav');
var btn=document.getElementById('menubtn');
if(btn&&nav){
btn.addEventListener('click',function(){
var open=nav.classList.toggle('navopen');
btn.setAttribute('aria-expanded',open?'true':'false');
btn.textContent=open?'Close':'Menu';
});
}
var dd=document.querySelector('.hasdrop > .navbtn');
if(dd){
dd.addEventListener('click',function(){
var li=dd.parentNode;var o=li.classList.toggle('open');
dd.setAttribute('aria-expanded',o?'true':'false');
});
}
document.addEventListener('keydown',function(e){
if(e.key==='Escape'&&nav){nav.classList.remove('navopen');if(btn){btn.setAttribute('aria-expanded','false');btn.textContent='Menu';}}
});
})();
