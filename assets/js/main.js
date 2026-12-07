(function(){
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var ar=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function num(n){return String(n).split('').map(function(d){return ar[+d]}).join('')}

  /* gallery: one step per press, no autoplay */
  var frames=$$('.gal__i'), next=$('#galNext'), count=$('#galCount'), i=0;
  function show(n){
    i=(n+frames.length)%frames.length;
    frames.forEach(function(f,j){ f.classList.toggle('is-on', j===i); });
    count.textContent=num(i+1)+' من '+num(frames.length);
  }
  next.addEventListener('click',function(){ show(i+1); });
  show(0);

  /* consultation panel: composes a WhatsApp message, sends nothing itself */
  var panel=$('#panel'), open=$('#openForm'), close=$('#closeForm'), frm=$('#frm'), msg=$('#frmMsg');
  open.addEventListener('click',function(){
    panel.hidden=false;
    panel.scrollIntoView({block:'start',behavior:'smooth'});
    var f=$('input[name=name]',frm); if(f) setTimeout(function(){f.focus()},400);
  });
  close.addEventListener('click',function(){ panel.hidden=true; open.focus(); });
  frm.addEventListener('submit',function(e){
    e.preventDefault();
    var d=new FormData(frm);
    var name=(d.get('name')||'').toString().trim();
    var phone=(d.get('phone')||'').toString().trim();
    if(!name||!phone){ msg.textContent='اكتب الاسم والموبايل الأول.'; return; }
    var text='طلب استشارة — ديرما زون\nالاسم: '+name+'\nالموبايل: '+phone+'\nالخدمة: '+(d.get('service')||'')+'\nملاحظات: '+((d.get('note')||'').toString().trim()||'لا يوجد');
    var url='https://wa.me/201113339196?text='+encodeURIComponent(text);
    msg.textContent='الرسالة جاهزة، وهنفتح واتساب على رقم فرع المهندسين المنشور. مفيش حاجة اتبعتت من الصفحة.';
    window.open(url,'_blank','noopener');
  });

  /* fades */
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{rootMargin:'0px 0px -8% 0px',threshold:.05});
    $$('.hero__col,.facts__g,.svc__i,.q,.br__l,.hd,.band').forEach(function(e){ e.classList.add('rv'); io.observe(e); });
  }
})();
