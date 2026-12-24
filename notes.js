(function(){
  var K='mfml-notes',s={};
  try{s=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
  s.done=s.done||{};
  function save(){try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}}
  function show(){
    document.querySelectorAll('#side a[data-l]').forEach(function(a){a.classList.toggle('fin',!!s.done[a.dataset.l])});
    document.querySelectorAll('[data-state]').forEach(function(x){x.textContent=s.done[x.dataset.state]?'Finished ✓':'Not finished'});
  }
  document.querySelectorAll('[data-done]').forEach(function(c){
    c.checked=!!s.done[c.dataset.done];
    c.addEventListener('change',function(){if(c.checked)s.done[c.dataset.done]=1;else delete s.done[c.dataset.done];save();show()});
    s.last=c.dataset.done;save();
  });
  show();
  var r=document.getElementById('resume');
  if(r&&s.last){var a=document.createElement('a');a.href='lecture'+s.last+'.html';a.textContent='Continue with Lecture '+s.last;r.appendChild(a);r.hidden=false}
  var b=document.getElementById('menu'),n=document.getElementById('side');
  b.addEventListener('click',function(){b.setAttribute('aria-expanded',n.classList.toggle('open'))});
  document.querySelectorAll('.ans').forEach(function(d){d.addEventListener('toggle',function(){d.firstChild.textContent=d.open?'Hide answer':'Show answer'})});
  var links=[].slice.call(document.querySelectorAll('.toc a')),heads=links.map(function(a){return document.getElementById(a.hash.slice(1))});
  function mark(){var k=0;heads.forEach(function(h,i){if(h.getBoundingClientRect().top<140)k=i});links.forEach(function(a,i){a.classList.toggle('on',i===k)})}
  if(links.length){addEventListener('scroll',mark,{passive:true});mark()}
})();
