
const $=s=>document.querySelector(s),hero=$('.hero'),dialog=$('dialog'),motion=matchMedia('(prefers-reduced-motion:reduce)')
function asset(path) {
  return typeof path === 'string' && /^assets\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.(?:webp|jpe?g|png)$/i.test(path)
    ? path : 'assets/logo.webp'
}
function social(value, host) {
  if (!value) return null
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && !url.username && !url.password && !url.port &&
        (url.hostname === host || url.hostname === 'www.' + host)) return url.href
  } catch { /* Omit invalid optional links. */ }
  return null
}
for (const id of ['#logo','#seal','#footseal','#joinseal']) $(id).src=asset(data.logo)
for (const id of ['#crest','#footcrest']) $(id).src=asset(data.crest)
hero.style.setProperty('--img','url('+new URL(asset(data.campus),document.baseURI).href+')')

function menuOpen(v){$('nav').classList.toggle('open',v);$('#menu').setAttribute('aria-expanded',v);$('#menu').setAttribute('aria-label',v?'Close menu':'Open menu')}
$('#menu').onclick=()=>menuOpen(!$('nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menuOpen(false)})


let timer
function lens(e){if(e.target.closest('a,button')||motion.matches)return;let r=$('.clear').getBoundingClientRect();hero.style.setProperty('--x',e.clientX-r.left+'px');hero.style.setProperty('--y',e.clientY-r.top+'px');hero.classList.add('touch');clearTimeout(timer);timer=setTimeout(()=>hero.classList.remove('touch'),950)}
hero.onpointerdown=lens;hero.onpointermove=lens;hero.onpointerleave=e=>{if(e.pointerType==='mouse')hero.classList.remove('touch')}
let list,index
function view(items,i){list=items;index=(i+list.length)%list.length;let a=list[index],v=$('.viewer');v.className='viewer '+(a.cls||'');v.replaceChildren(a.picture.cloneNode(true));$('.controls b').textContent=a.name;if(!dialog.open)dialog.showModal();if(!motion.matches&&v.animate)v.animate([{opacity:.45,scale:.97},{opacity:1,scale:1}],{duration:235})}
const controls=document.querySelectorAll('.controls button');controls[0].onclick=()=>view(list,index-1);controls[1].onclick=()=>view(list,index+1);controls[2].onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
document.addEventListener('keydown',e=>{if(dialog.open){if(e.key==='ArrowLeft')view(list,index-1);if(e.key==='ArrowRight')view(list,index+1)}else if(e.key==='Escape'){if($('nav').classList.contains('open'))$('#menu').focus();menuOpen(false);}})
function element(tag, label, cls) {
  const node=document.createElement(tag)
  if (label != null) node.textContent=label
  if (cls) node.className=cls
  return node
}
function picture(src, alt) {
  const img=element('img')
  img.src=asset(src)
  img.alt=alt
  return img
}
function itemButton(items, index, cls, label) {
  const button=element('button',label,cls)
  button.type='button'
  button.onclick=()=>view(items,index)
  return button
}
const recap=data.recap
const records=[...data.events].sort((a,b)=>b.date.localeCompare(a.date))
const events=records.map(e=>({
  name:e.title, picture:picture(e.poster,e.title+' poster'), cls:e.posterCrop?'ai':''
}))
records.forEach((e,i)=>{
  const article=element('article',null,'story')
  const poster=itemButton(events,i,'poster '+events[i].cls)
  poster.append(events[i].picture)
  const info=element('div')
  const date=new Date(e.date+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})
  info.append(element('time',date+(e.time?' · '+e.time:'')),element('h3',e.title),document.createTextNode(e.description))
  if(e.venue) info.append(element('div',e.venue,'venue'))
  if(Array.isArray(e.speakers)){
    const dl=element('dl')
    for(const speaker of e.speakers) dl.append(element('dt',speaker.name),element('dd',speaker.role))
    info.append(dl)
  }
  const expand=itemButton(events,i,'','View poster ↗')
  const reel=social(e.reel,'instagram.com')
  if(reel){
    const actions=element('div',null,'actions')
    const link=element('a','Watch reel ↗')
    link.href=reel
    link.target='_blank'
    link.rel='noopener noreferrer'
    actions.append(expand,link)
    info.append(actions)
  } else info.append(expand)
  article.append(poster,info)
  $('.stories').append(article)
})
const portraits=data.team.map(t=>({name:t.name+' · '+t.role,picture:picture(t.photo,t.name)}))
data.team.forEach((t,i)=>{
  const button=itemButton(portraits,i,'person')
  const avatar=element('span',null,'avatar')
  avatar.append(picture(t.photo,''))
  const arrow=element('i','↗')
  arrow.setAttribute('aria-hidden','true')
  button.append(avatar,t.name,element('small',t.role),arrow)
  $(t.leadership?'.grid':'.more').append(button)
})
const photos=['Welcome address','Presentation','Guests on stage','On stage','Chapter group photograph','Faculty and students','Orientation audience','Outside the college','At the lectern'].map((name,i)=>{
  const img=picture(recap,name)
  img.style.setProperty('--l',(-[35,380,727][i%3]*100/317)+'%')
  img.style.setProperty('--t',(-[269,614,962][Math.floor(i/3)]*100/317)+'%')
  return {name,cls:'square',picture:img}
})
photos.forEach((photo,i)=>{
  const tile=itemButton(photos,i,'tile')
  tile.append(photo.picture)
  $('.photos').append(tile)
})






if('IntersectionObserver'in window){let io=new IntersectionObserver(entries=>{let n=0;for(let e of entries)if(e.isIntersecting){io.unobserve(e.target);if(!motion.matches&&e.target.animate)e.target.animate([{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:470,delay:n++*70,fill:'backwards'})}});document.querySelectorAll('.person,.tile,.story').forEach(a=>io.observe(a))}

const linkedInURL=social(data.linkedInURL,'linkedin.com')
if(linkedInURL){const a=document.createElement('a');a.href=linkedInURL;a.textContent='LinkedIn ↗';a.target='_blank';a.rel='noopener noreferrer';$('#linkedin').replaceWith(a)}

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

