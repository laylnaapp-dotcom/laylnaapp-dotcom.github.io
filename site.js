(function(){
var d=document,R=matchMedia('(prefers-reduced-motion:reduce)').matches,$=function(s,r){return(r||d).querySelector(s)},$$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
var q=new URLSearchParams(location.search),STORE='https://play.google.com/store/apps/details?id=com.laylna.app',ua=navigator.userAgent;

/* الزرار: بيشيل معاه كود الدعوة أو اسم الإعلان لجوجل بلاي */
var rx=/^LAYLNA-[0-9]{1,12}$/,c=(q.get('c')||'').toUpperCase();
try{if(rx.test(c))localStorage.setItem('laylna.inv',c);else c=localStorage.getItem('laylna.inv')||''}catch(e){}
if(!rx.test(c))c='';
var ref=c?'inv='+c:['utm_source','utm_medium','utm_campaign'].map(function(k){var v=q.get(k);return v?k+'='+encodeURIComponent(v.slice(0,60)):k=='utm_source'?'utm_source=laylna.com':''}).filter(Boolean).join('&');
var ios=/iPhone|iPad|iPod/.test(ua);
$$('[data-get]').forEach(function(a){a.href=STORE+'&referrer='+encodeURIComponent(ref)});

/* المشاركة */
function toast(t){var e=d.createElement('div');e.className='toast';e.setAttribute('role','status');e.textContent=t;d.body.appendChild(e);setTimeout(function(){e.remove()},2200)}
function share(e){if(e)e.preventDefault();var u=location.origin+'/'+(c?'i/?c='+c:''),o={title:'ليلنا',text:'تعالى نسهر على ليلنا: غرف صوتية وألعاب مع ناس بتتكلم.',url:u};
 if(navigator.share)navigator.share(o).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){toast('اللينك اتنسخ')},function(){prompt('انسخ اللينك',u)});else prompt('انسخ اللينك',u)}
$$('[data-share]').forEach(function(b){b.addEventListener('click',share)});
if(ios){$$('[data-get]').forEach(function(a){a.textContent='ابعته لصاحبك اللي معاه أندرويد';a.addEventListener('click',share)});$$('[data-note]').forEach(function(n){n.textContent='ليلنا شغال على أندرويد دلوقتي، ولسه مش على الآيفون.'})}

/* السما والقمر والساعة */
var ks=$$('.sky i[class^=k]'),moon=$('.track svg'),clock=$('.clock'),top=$('.top'),hs=$$('[data-t]'),raf=0;
function hm(m){m=Math.round(m/5)*5;var h=Math.floor(m/60)%24,x=m%60,n=h%12||12;return n+':'+(x<10?'0':'')+x+(h>=12?' بالليل':h<4?' بعد نص الليل':' الفجر')}
function sky(){raf=0;var y=scrollY,vh=innerHeight,H=d.documentElement.scrollHeight-vh,p=H>0?Math.min(1,Math.max(0,y/H)):0;
 if(top)top.classList.toggle('on',y>12);
 if(hs.length){var mid=y+vh*Math.min(.55,y/vh),i=0,pos=hs.map(function(s){return s.offsetTop});while(i<hs.length-1&&pos[i+1]<=mid)i++;
  var a=hs[i],b=hs[i+1],f=b?Math.min(1,Math.max(0,(mid-pos[i])/(pos[i+1]-pos[i]))):0,ta=+a.dataset.t,tb=b?+b.dataset.t:ta,t=ta+(tb-ta)*f;if(p>.995)t=+hs[hs.length-1].dataset.t;
  if(clock)clock.textContent=hm(t);
  var ka=+a.dataset.k,kb=b?+b.dataset.k:ka;ks.forEach(function(k,n){k.style.opacity=n==0?1:n<=ka?1:n==kb?Math.max(0,(f-.45)/.55):0})}
 if(moon){var w=innerWidth;moon.style.transform='translate3d('+Math.round(w-34-(w-54)*p)+'px,0,0)'}}
function ask(){if(!raf)raf=requestAnimationFrame(sky)}
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('load',ask);sky();

/* شريط الموبايل: يظهر بس لما زرار التحميل مايبقاش باين */
var bar=$('.bar');
if(bar&&'IntersectionObserver'in window){var seen=new Set(),io=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?seen.add(e.target):seen.delete(e.target)});bar.classList.toggle('on',!seen.size)});$$('main [data-get]').forEach(function(a){io.observe(a)})}

/* الغرفة: كلام بيوصل، والزائر ياخد المايك */
var room=$('.room');
if(room){var chat=$('.chat',room),btn=$('.ask',room),spot=$('[data-spot]',room),n=$('[data-n]',room),busy=0;
 function say(p,name,t){var li=d.createElement('li'),im=d.createElement('img'),b=d.createElement('div'),h=d.createElement('b');im.src='/img/p-'+p+'.webp';im.alt='';h.textContent=name;b.appendChild(h);b.appendChild(d.createTextNode(t));li.appendChild(im);li.appendChild(b);chat.appendChild(li);while(chat.children.length>3)chat.firstChild.remove()}
 var L=[['jood','جود','مساء الفل على أحلى ناس'],['karim','كريم','حد يلعب لودو بعد الأغنية؟'],['nour','نور','أنا معاك، بس هكسبك']];
 if(R)L.forEach(function(x){say.apply(null,x)});else{L.forEach(function(x,i){setTimeout(function(){if(!busy)say.apply(null,x)},700+i*1500)})}
 btn.addEventListener('click',function(){if(busy)return;busy=1;btn.className='btn ask wait';btn.textContent='أبو يوسف شايف إيدك…';
  setTimeout(function(){say('abuyousef','أبو يوسف','اتفضل، المايك معاك. نوّرت');spot.innerHTML='<div class="av talk"><div class="you">إنت</div></div><b>إنت</b>';n.textContent='8 هنا دلوقتي';btn.className='btn ask done';btn.textContent='إنت على المايك دلوقتي';
   setTimeout(function(){say('nour','نور','أهلًا بيك، صوتك واضح')},1500)},R?0:1400)});
 if('IntersectionObserver'in window)new IntersectionObserver(function(e){room.classList.toggle('off',!e[0].isIntersecting)}).observe(room)}

/* إكس أو: بيتلعب بجد ضد الكمبيوتر */
$$('.xo').forEach(function(x){var b=Array(9).fill(''),C=$$('.bd button',x),m=$('p',x),again=$('.btn2',x),lock=0,W=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
 var S={x:'<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M10 10l40 40M50 10L10 50"/></svg>',o:'<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="21"/></svg>'};
 function win(v){return W.find(function(w){return w.every(function(i){return b[i]===v})})}
 function put(i,v){b[i]=v;C[i].dataset.v=v;C[i].innerHTML=S[v];C[i].setAttribute('aria-label','خانة '+(i+1)+(v=='x'?'، إنت':'، الكمبيوتر'))}
 function end(){var w=win('x')||win('o'),f=!b.includes('');if(!w&&!f)return 0;lock=1;if(w)w.forEach(function(i){C[i].classList.add('hit')});m.textContent=!w?'تعادل! تاني؟':b[w[0]]=='x'?'كسبت! جرّبها مع حد حقيقي':'الكمبيوتر كسبها. تاني؟';again.hidden=false;return 1}
 function find(v){for(var k=0;k<8;k++){var w=W[k],e=w.filter(function(i){return!b[i]});if(e.length==1&&w.filter(function(i){return b[i]==v}).length==2)return e[0]}return-1}
 function cpu(){var e=b.map(function(v,i){return v?-1:i}).filter(function(i){return i>=0}),i=find('o');if(i<0&&Math.random()<.55)i=find('x');if(i<0&&!b[4]&&Math.random()<.6)i=4;if(i<0)i=e[Math.floor(Math.random()*e.length)];put(i,'o');if(!end()){m.textContent='دورك';lock=0}}
 C.forEach(function(t,i){t.addEventListener('click',function(){if(lock||b[i])return;put(i,'x');if(end())return;lock=1;m.textContent='الكمبيوتر بيفكر…';setTimeout(cpu,R?0:480)})});
 again.addEventListener('click',function(){b.fill('');C.forEach(function(t,i){delete t.dataset.v;t.innerHTML='';t.classList.remove('hit');t.setAttribute('aria-label','خانة '+(i+1)+' فاضية')});again.hidden=true;lock=0;m.textContent='إنت X، ابدأ'})});

/* اللحظات والإطارات */
$$('.like').forEach(function(l){l.addEventListener('click',function(){var on=l.getAttribute('aria-pressed')!='true',s=$('span',l);l.setAttribute('aria-pressed',on);s.textContent=+s.textContent+(on?1:-1)})});
var look=$('.look');
if(look&&$('.nm',look)){var B=$('.fb',look),F=$('.ff',look),nm=$('.nm',look),out=$('[data-name]',look);
 $$('.pick button',look).forEach(function(p){p.addEventListener('click',function(){$$('.pick button',look).forEach(function(o){o.setAttribute('aria-pressed',o===p)});B.src='/img/f-'+p.dataset.f+'-b.webp';F.src='/img/f-'+p.dataset.f+'-f.webp'})});
 nm.addEventListener('input',function(){out.textContent=nm.value.trim()||'ليلى'})}

/* صفحات اللينكات: غرفة، دعوة، لحظة */
var go=$('[data-go]');
if(go){var kind=go.dataset.go,id=(q.get('id')||location.pathname.split('/')[2]||'').replace(/[^0-9]/g,'').slice(0,12),what=kind=='r'?'room':kind=='m'?'moment':'invite',enter=$('[data-enter]'),have=$('[data-have]');
 var ref2=[ref,id&&kind!='i'?what+'='+id:''].filter(Boolean).join('&'),store=STORE+'&referrer='+encodeURIComponent(ref2),deep=what+(id&&kind!='i'?'/'+id:'')+(c?'?c='+c:'');
 var android=/Android/.test(ua),inapp=/FBAN|FBAV|FB_IAB|Instagram|musical_ly|BytedanceWebview|Snapchat|Line\//.test(ua);
 if(!ios)enter.href=android&&!inapp&&kind!='i'?'intent://'+deep+'#Intent;scheme=laylna;package=com.laylna.app;S.browser_fallback_url='+encodeURIComponent(store)+';end':store;
 if(android&&(inapp||kind=='i')){have.hidden=false;$('a',have).href=inapp?'laylna://'+deep:'intent://'+deep+'#Intent;scheme=laylna;package=com.laylna.app;S.browser_fallback_url='+encodeURIComponent(store)+';end'}
 var ask2=function(fn,body){return fetch(LY[0]+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:LY[1],'content-type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.ok?r.json():null})};
 var room2=function(r){var t=$('[data-title]'),l=$('[data-live]');if(!r||!t)return;t.textContent=r.title;if(r.n>0){$('span',l).textContent=r.n+(r.n==1?' هنا مستني حد':' هنا دلوقتي');l.hidden=false}};
 if(window.LY)ask2('link_card',{p_room:kind=='r'&&id?+id:null,p_code:c||null}).then(function(x){if(!x)return;var b=$('[data-by]');if(x.by){$('b',b).textContent=x.by;b.hidden=false}if(x.room)room2(x.room);else if(kind!='m')return ask2('login_live',{}).then(room2)}).catch(function(){})}
})();
