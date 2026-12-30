
document.documentElement.classList.add('js');
document.querySelectorAll('.burger').forEach(function(b){b.addEventListener('click',function(){var h=b.closest('.hd');var o=h.classList.toggle('open');b.setAttribute('aria-expanded',o)})});
(function(){var els=document.querySelectorAll('.rv');if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('on')});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});els.forEach(function(e){io.observe(e)})})();

(function(){function fill(){document.querySelectorAll('.g3,.casebig').forEach(function(g){var k=[].filter.call(g.children,function(c){c.style.gridColumn='';c.classList.remove('fillw');return true}).filter(function(c){return getComputedStyle(c).display!='none'});
 var n=getComputedStyle(g).gridTemplateColumns.split(' ').length;if(n<2||!k.length)return;var r=k.length%n;if(!r)return;var l=k[k.length-1];l.style.gridColumn='span '+(n-r+1);l.classList.add('fillw')})}
fill();window.addEventListener('resize',fill);document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-f],.chips'))setTimeout(fill,0)})})();

(function(){var P={'독서교육':'reading.html','부모교육':'parenting.html','교사연수':'teaching.html','ESG교육':'esg.html','AI교육':'ai.html'};
function empt(){var gs=document.querySelectorAll('.casebig');if(!gs.length)return;setTimeout(function(){window.dispatchEvent(new Event('resize'))},0);var any=0;
 gs.forEach(function(g){var n=[].filter.call(g.children,function(c){return getComputedStyle(c).display!='none'}).length;var h=g.previousElementSibling;var show=n>0;
  g.style.display=show?'':'none';if(h&&h.tagName=='H2')h.style.display=show?'':'none';if(show)any=1});
 var m=document.querySelector('.cb-empty'),on=document.querySelector('[data-ff].on'),f=on?on.dataset.ff:'';
 if(any){if(m)m.style.display='none';return}
 if(!m){m=document.createElement('p');m.className='cb-empty';gs[0].parentNode.insertBefore(m,gs[0].previousElementSibling&&gs[0].previousElementSibling.tagName=='H2'?gs[0].previousElementSibling:gs[0])}
 m.innerHTML='';m.appendChild(document.createTextNode('이 분야 사례는 준비 중입니다'));if(P[f]){var a=document.createElement('a');a.href=P[f];a.textContent=f+' 안내 보기 →';m.appendChild(a)}m.style.display=''}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-ff]'))setTimeout(empt,0)});empt()})();
