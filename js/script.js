// Shared by all eight pages. Content is maintained in data.js.
const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
function node(tag, text = '', cls = '') {
  const n = document.createElement(tag)
  n.textContent = text
  n.className = cls
  return n
}
function image(src, alt) {
  const img = node('img')
  img.src = src
  img.alt = alt
  return img
}
function link(href, text) {
  const a = node('a',text)
  a.href = href
  a.append(node('span','↗'))
  return a
}
const home = !!$('.opening')
const menu = $('#menu')
function toggle(open) {
  $('header').classList.toggle('open',open)
  menu.setAttribute('aria-expanded',String(open))
  menu.textContent = open ? 'Close ×' : 'Menu +'
}
menu.onclick = () => toggle(!$('header').classList.contains('open'))
$('#nav').onclick = () => toggle(false)
document.querySelectorAll('header a').forEach(a=>a.addEventListener('click',()=>toggle(false)))
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('header').classList.contains('open')) {
    toggle(false)
    menu.focus()
  }
})
for (const type of ['focusin','click']) document.addEventListener(type,e=>{
  if (!$('header').contains(e.target) && $('header').classList.contains('open')) toggle(false)
})
if ($('.apply') && chapter.registration) {
  $('.apply').href = chapter.registration
  $('.apply').textContent = 'Register for CSI ↗'
  $('.apply').previousElementSibling.textContent = 'Complete the chapter registration form to apply.'
}

// A date stays upcoming through the end of the day in Kerala.
function renderEvents(past = false) {
  const items = chapter.events.filter(e => (Date.parse(e.date+'T23:59:59.999+05:30') < Date.now()) === past)
    .sort((a,b) => a.date.localeCompare(b.date)*(past?-1:1))
  const output = $('#events')
  output.replaceChildren()
  if (!items.length) output.append(node('p',past?'No past events are listed yet.':'No upcoming events are listed yet.'))
  items.forEach((event,i)=>{
    const row = node('article')
    if (event.poster && (!i || !home)) row.append(image(event.poster,event.title+' poster'))
    const date = node('time',new Date(event.date+'T12:00:00+05:30').toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kolkata'}))
    date.dateTime = event.date
    row.append(date,node('h3',event.title))
    if (event.category) row.append(node('p',event.category,'meta'))
    if (event.venue) row.append(node('p',event.venue))
    if (event.description) row.append(node('p',event.description))
    if (!past && !event.registration) row.append(node('p','No registration link listed.'))
    if (!past && event.registration) row.append(link(event.registration,'Register'))
    output.append(row)
  })
}
if ($('#events')) {
  renderEvents()
  const filters = all('.filters button')
  if(filters.length && !chapter.events.some(e=>Date.parse(e.date+'T23:59:59.999+05:30')<Date.now())) $('.filters').hidden=true
  filters.forEach((button,i)=>button.onclick=()=>{
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
    renderEvents(i===1)
  })
}
if ($('#projects')) {
  if (home) $('.row.projects').hidden = !chapter.projects.length
  else if (!chapter.projects.length) $('#projects').append(node('p','No student projects have been published yet.'))
  chapter.projects.forEach((item,i)=>{
    const row = node('article')
    row.append(node('span',String(i+1).padStart(2,'0'),'meta'),node('h3',item.title),node('p',item.description))
    if (item.contributors?.length) row.append(node('p',item.contributors.join(', ')))
    if (item.image || item.notes || item.technologies?.length) {
      const detail = node('details')
      detail.setAttribute('name','work')
      detail.append(node('summary','Project notes'))
      if (item.image) detail.append(image(item.image,item.title+' screenshot'))
      if (item.notes) detail.append(node('p',item.notes))
      if (item.technologies?.length) detail.append(node('p',item.technologies.join(' · '),'meta'))
      detail.ontoggle=()=>{if(detail.open) all('#projects details[open]').forEach(d=>{if(d!==detail)d.open=false})}
      row.append(detail)
    }
    if (item.url) row.append(link(item.url,'View project'))
    $('#projects').append(row)
  })
}
if ($('#team')) {
  $('#team').className='portraits'
  if(!chapter.team.length) $('#team').append(node('p','Meet the students behind the chapter in the committee announcement.'))
  for (const person of chapter.team) {
    const row=node('article')
    if(person.photo) row.append(image(person.photo,person.name))
    row.append(node('h3',person.name),node('p',person.role))
    $('#team').append(row)
  }
}
if ($('#topics')) for (const [title,description] of chapter.topics) {
  const detail=node('details')
  detail.append(node('summary',title),node('p',description))
  $('#topics').append(detail)
}
if ($('#gallery')) {
  const photos=chapter.gallery.filter(p=>!home || p.src!=='assets/campus.webp')
  if(home) $('.row.gallery').hidden=!photos.length
  const dialog=$('dialog')
  const controls=all('.controls button')
  let current=0
  function show(i){
    current=(i+photos.length)%photos.length
    const p=photos[current]
    $('dialog img').src=p.src
    $('dialog img').alt=$('.controls p').textContent=p.caption
  }
  photos.forEach((p,i)=>{
    const b=node('button')
    b.append(image(p.src,p.caption),node('span',p.caption+' ↗'))
    b.onclick=()=>{show(i);dialog.showModal()}
    $('#gallery').append(b)
  })
  controls.forEach((b,i)=>{b.hidden=photos.length<2;b.onclick=()=>show(current+(i?1:-1))})
  $('.close').onclick=()=>dialog.close()
  dialog.onkeydown=e=>{
    if(e.key==='ArrowLeft')show(current-1)
    if(e.key==='ArrowRight')show(current+1)
  }
}

if (home) {
  const actions = $('.actions')
  if (chapter.events.some(e => Date.parse(e.date+'T23:59:59.999+05:30')>=Date.now())) {
    const explore=link('#events-section','Explore events')
    explore.className='primary'
    explore.lastChild.textContent='↓'
    actions.replaceChildren(explore,link('team.html','Meet the team'))
  } else if (chapter.registration) {
    actions.firstElementChild.href=chapter.registration
    actions.firstElementChild.firstChild.textContent='Register for CSI '
  }
  actions.addEventListener('click',e=>{
    if(e.target.closest('a[href="#events-section"]')){
      e.preventDefault()
      const events=$('#events-section')
      events.tabIndex=-1
      events.focus({preventScroll:true})
      events.scrollIntoView()
    }
  })
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger)
    const media=gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)',()=>{
      const clouds=all('.cloud')
      const phone=()=>innerWidth<=740
      // Shorter travel on phones keeps both drawings in the gap above the title.
      const sky=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{
        start:0,end:()=>phone()?130:360,scrub:true,invalidateOnRefresh:true
      }})
      sky.to(clouds[0],{
        '--cx':()=>Math.min(innerWidth*(phone()?.28:.09),165)+'px',
        '--cy':()=>phone()?'14px':'125px',duration:1
      },0).to(clouds[1],{
        '--cx':()=>-Math.min(innerWidth*(phone()?.22:.075),125)+'px',
        '--cy':()=>phone()?'3px':'168px',duration:1
      },0)
    })
  }
}
