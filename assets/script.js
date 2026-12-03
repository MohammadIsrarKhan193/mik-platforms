
(function(){var b=document.getElementById('menu'),l=document.getElementById('navlist');if(b){b.addEventListener('click',function(){var o=l.classList.toggle('open');b.setAttribute('aria-expanded',o)});l.addEventListener('click',function(e){if(e.target.tagName==='A'){l.classList.remove('open');b.setAttribute('aria-expanded','false')}})}
var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
var r=document.querySelectorAll('.rv');if('IntersectionObserver' in window){var io=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});r.forEach(function(e){io.observe(e)})}else{r.forEach(function(e){e.classList.add('in')})}})();
