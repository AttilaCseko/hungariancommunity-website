/* Hungarian Community Ltd site script */
(function(){
  // year
  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

  // mobile menu
  var b = document.getElementById('burger'), m = document.getElementById('mnav');
  if (b && m) {
    b.addEventListener('click', function(){ var o = m.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
    m.addEventListener('click', function(e){ if (e.target.tagName === 'A') { m.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); } });
  }

  // reveal on scroll
  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, {rootMargin:'0px 0px -8% 0px', threshold:.08});
    els.forEach(function(el){ io.observe(el); });
  } else els.forEach(function(el){ el.classList.add('in'); });
})();

/* ===== Contact form (Web3Forms, central Submitandgo account) ===== */
var WEB3FORMS_KEY = 'ce20b875-e19d-4248-94bd-5bbaf136de31';
(function(){
  var f = document.getElementById('cform'); if (!f) return;
  document.getElementById('cfKey').value = WEB3FORMS_KEY;
  var st = document.getElementById('cfStatus');
  var fail = 'Sorry, something went wrong. Please try again in a moment.';
  document.getElementById('cfAgain').onclick = function(){ document.getElementById('cfDone').hidden = true; f.hidden = false; f.querySelector('input[name=name]').focus(); };
  f.addEventListener('submit', async function(e){
    e.preventDefault(); st.textContent = 'Sending…';
    var data = new FormData(f);
    try {
      var r = await fetch('https://api.web3forms.com/submit', {method:'POST', headers:{'Accept':'application/json'}, body:data});
      var j = await r.json();
      if (j.success) {
        var nm = (data.get('name') || '').toString().trim().split(' ')[0];
        f.reset(); st.textContent = '';
        document.getElementById('cfDoneTitle').textContent = nm ? 'Thank you, ' + nm + '!' : 'Thank you!';
        f.hidden = true; var d = document.getElementById('cfDone'); d.hidden = false; d.focus();
      } else st.textContent = fail;
    } catch (err) { st.textContent = fail; }
  });
})();

/* ===== Domain portfolio list ===== */
(function(){
  var data = window.DOMS || [], box = document.getElementById('dlist'), q = document.getElementById('dq'), c = document.getElementById('dcount');
  if (!box) return;
  var tag = {'In use':['u','In use'],'Redirects':['r','Redirects'],'Available':['a','Available']};
  function esc(s){return s.replace(/[&<>"]/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]})}
  function draw(){
    var t = (q.value||'').toLowerCase().trim(), groups = {}, n = 0;
    data.forEach(function(d){ if (t && d[0].indexOf(t) < 0) return; (groups[d[1]] = groups[d[1]] || []).push(d); n++; });
    var live = function(k){return groups[k].some(function(d){return d[2]!=='Available'})?1:0};
    var keys = Object.keys(groups).sort(function(a,b){return (live(b)-live(a)) || (groups[b].length-groups[a].length)});
    keys.forEach(function(k){groups[k].sort(function(a,b){return (a[2]==='Available')-(b[2]==='Available')})});
    box.innerHTML = keys.map(function(k){
      return '<div class="dgroup"><h4>'+esc(k)+' · '+groups[k].length+'</h4><div class="dchips">'+groups[k].map(function(d){
        var s = tag[d[2]] || ['a',d[2]], name = d[2]==='In use' ? '<a href="https://www.'+d[0]+'" target="_blank" rel="noopener">'+esc(d[0])+'</a>' : esc(d[0]);
        return '<span class="dchip">'+name+'<i class="'+s[0]+'">'+s[1]+'</i></span>';
      }).join('')+'</div></div>';
    }).join('') || '<p style="color:var(--muted)">No domains match your search.</p>';
    c.textContent = n + ' of ' + data.length;
  }
  q.addEventListener('input', draw); draw();
})();
