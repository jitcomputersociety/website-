
const $=s=>document.querySelector(s),hero=$('.hero'),dialog=$('dialog'),motion=matchMedia('(prefers-reduced-motion:reduce)')
$('#logo').src=$('#seal').src=data.logo;$('#crest').src=data.crest
hero.style.setProperty('--img','url('+new URL(data.campus,document.baseURI).href+')')

function menuOpen(v){$('nav').classList.toggle('open',v);$('#menu').setAttribute('aria-expanded',v);$('#menu').setAttribute('aria-label',v?'Close menu':'Open menu')}
$('#menu').onclick=()=>menuOpen(!$('nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menuOpen(false)})
$('#footseal').src=data.logo;$('#footcrest').src=data.crest

let timer
function lens(e){if(e.target.closest('a,button')||motion.matches)return;let r=$('.clear').getBoundingClientRect();hero.style.setProperty('--x',e.clientX-r.left+'px');hero.style.setProperty('--y',e.clientY-r.top+'px');hero.classList.add('touch');clearTimeout(timer);timer=setTimeout(()=>hero.classList.remove('touch'),950)}
hero.onpointerdown=lens;hero.onpointermove=lens;hero.onpointerleave=e=>{if(e.pointerType==='mouse')hero.classList.remove('touch')}
let list,index
function view(items,i){list=items;index=(i+list.length)%list.length;let a=list[index],v=$('.viewer');v.className='viewer '+(a.cls||'');v.innerHTML=a.html;$('.controls b').textContent=a.name;if(!dialog.open)dialog.showModal();if(!motion.matches&&v.animate)v.animate([{opacity:.45,scale:.97},{opacity:1,scale:1}],{duration:235})}
const controls=document.querySelectorAll('.controls button');controls[0].onclick=()=>view(list,index-1);controls[1].onclick=()=>view(list,index+1);controls[2].onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
document.addEventListener('keydown',e=>{if(dialog.open){if(e.key==='ArrowLeft')view(list,index-1);if(e.key==='ArrowRight')view(list,index+1)}else if(e.key==='Escape'){if($('nav').classList.contains('open'))$('#menu').focus();menuOpen(false);}})
function image(src,name){return '<img alt="'+name+'" src="'+src+'">'}
const recap=data.recap
const records=[...data.events].sort((a,b)=>b.date.localeCompare(a.date))
let events=records.map(e=>({name:e.title,html:image(e.poster,e.title+" poster"),cls:e.posterCrop?'ai':''}))
records.forEach((e,i)=>{let a=document.createElement('article');a.className='story';a.innerHTML='<button class="poster '+events[i].cls+'">'+events[i].html+'</button><div><time>'+new Date(e.date+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})+(e.time?' · '+e.time:'')+'</time><h3>'+e.title+'</h3>'+e.description+(e.venue?'<div class=venue>'+e.venue+'</div>':'')+(e.speakers||'')+(e.reel?'<div class=actions><button>View poster ↗</button><a target=_blank rel=noopener href="'+e.reel+'">Watch reel ↗</a></div>':'<button>View poster ↗</button>')+'</div>';a.querySelectorAll('button').forEach(b=>b.onclick=()=>view(events,i));$('.stories').append(a)})

let portraits=data.team.map(t=>({name:t.name+' · '+t.role,html:image(t.photo,t.name)}))
data.team.forEach((t,i)=>{let a=document.createElement('button');a.className='person';a.innerHTML='<span class=avatar>'+image(t.photo,'')+'</span>'+t.name+'<small>'+t.role+'</small><i aria-hidden=true>↗</i>';a.onclick=()=>view(portraits,i);$(t.leadership?'.grid':'.more').append(a)})
let photos=['Welcome address','Presentation','Guests on stage','On stage','Chapter group photograph','Faculty and students','Orientation audience','Outside the college','At the lectern'].map((name,i)=>({name,cls:'square',html:'<img alt="'+name+'" style="--l:-'+[35,380,727][i%3]*100/317+'%;--t:-'+[269,614,962][Math.floor(i/3)]*100/317+'%" src="'+recap+'">'}))
photos.forEach((a,i)=>{let b=document.createElement('button');b.className='tile';b.innerHTML=a.html;b.onclick=()=>view(photos,i);$('.photos').append(b)})
if('IntersectionObserver'in window){let io=new IntersectionObserver(entries=>{let n=0;for(let e of entries)if(e.isIntersecting){io.unobserve(e.target);if(!motion.matches&&e.target.animate)e.target.animate([{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:470,delay:n++*70,fill:'backwards'})}});document.querySelectorAll('.person,.tile,.story').forEach(a=>io.observe(a))}

const linkedInURL = data.linkedInURL;
if(linkedInURL){const a=document.createElement('a');a.href=linkedInURL;a.textContent='LinkedIn ↗';a.target='_blank';a.rel='noopener noreferrer';$('#linkedin').replaceWith(a)}
$('#joinseal').src=data.logo
const chapterTitle=document.title
function pageChange(){
menuOpen(false);if(dialog.open)dialog.close();
const joining=location.hash==='#join'
const team=location.hash==='#team'
if(team) $('.links a[href="#team"]').setAttribute('aria-current','page')
else $('.links a[href="#team"]').removeAttribute('aria-current')
document.title=team?'ExeCom 2026–27 · CSI JCMCSIIT':joining?'Membership · CSI JCMCSIIT':chapterTitle
if(team){window.scrollTo(0,0);$('#team').focus({preventScroll:true})}
else if(joining){window.scrollTo(0,0);$('#join-title').focus({preventScroll:true})}
else if(location.hash){const el=document.getElementById(location.hash.slice(1));if(el)el.scrollIntoView()}
}
window.addEventListener('hashchange',pageChange)
if(location.hash)pageChange()
const mobileMenu=matchMedia('(max-width:760px)')
mobileMenu.addEventListener('change',()=>menuOpen(false))
$('#menu').addEventListener('keydown',e=>{
 if(e.key==='Tab'&&!e.shiftKey&&$('nav').classList.contains('open')){e.preventDefault();$('.links a').focus()}
})
$('.links').addEventListener('keydown',e=>{
 if(e.key==='Tab'&&e.shiftKey&&e.target===$('.links a')){e.preventDefault();$('#menu').focus();menuOpen(false)}
})
document.addEventListener('focusin',e=>{if(!e.target.closest('.links,#menu'))menuOpen(false)})
motion.addEventListener('change',()=>{
 if(motion.matches){hero.classList.remove('touch');document.getAnimations().forEach(a=>a.cancel())}
})

