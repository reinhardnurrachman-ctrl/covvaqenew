'use strict'
const popup=$('#popup')
let modalOpener=null
function modal(html){
 if(!popup.open)modalOpener=document.activeElement
 popup.innerHTML=`<button class="close circle" data-act="close" aria-label="Tutup">${icon('close')}</button>${html}`
 popup.setAttribute('aria-label',popup.querySelector('h2').textContent)
 popup.showModal()
}
function route(){
 popup.close()
 let [k,arg,src]=location.hash.slice(1).split('/')
 if(arg){try{arg=decodeURIComponent(arg)}catch{}}
 if(!Object.hasOwn(pages,k))k='beranda'
 const routes={beranda:home,layanan:()=>catalog(arg),portofolio:()=>portfolio(arg),tentang:about,proses:processPage,faq,kontak:contact,penawaran:()=>quote(arg,src),lacak:tracking}
 shell(k)
 $('main').innerHTML=routes[k]()
 document.title=pages[k]+' · Covvaqe'
 $('main').focus({preventScroll:true})
 window.scrollTo(0,0)
}
document.addEventListener('invalid',e=>{
 const details=e.target.closest('details.extras')
 if(details)details.open=true
},true)
document.addEventListener('change',e=>{
 if(e.target.matches('.filePicker input'))e.target.parentElement.lastElementChild.textContent=e.target.files[0]?.name||'Belum ada file'
})
document.addEventListener('submit',async e=>{
 if(e.target.id!=='quote')return
 e.preventDefault()
  const form=e.target,submit=form.querySelector('button:not([type="button"])')
 if(submit.getAttribute('aria-disabled')==='true')return
 submit.setAttribute('aria-disabled','true')
 form.querySelector('[role=alert]').textContent=''
 try{await review(form)}
 catch(error){form.querySelector('[role=alert]').textContent=error.message}
 finally{submit.removeAttribute('aria-disabled')}
})
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-act]'),nav=$('nav'),menu=$('.burger')
 if(!nav)return
 if(!e.target.closest('.more')||e.target.closest('a'))$('.more').open=false
 if(!e.target.closest('.burger')){
  nav.classList.remove('open');menu.setAttribute('aria-expanded',false);menu.innerHTML=icon('menu')
 }
 const a=e.target.closest('a')
 if(a?.classList.contains("skip")){e.preventDefault();$("main").focus();return}
 if(a?.hash===location.hash&&a.hash){e.preventDefault();route();return}
 if(!btn)return
 const {act,index,group}=btn.dataset
 switch(act){
 case 'menu':{
  const flag=nav.classList.toggle('open')
   menu.setAttribute('aria-expanded',flag);menu.innerHTML=icon(flag?'close':'menu')
   if(flag)nav.querySelector('a').focus()
   else menu.focus()
   break
 }
 case 'slide':changeSlide(btn);break
 case 'indigo':e.preventDefault();designPhoto('jaket',0,jacketGroups[0].items.findIndex(j=>j.src===indigoSrc));break
 case 'variant':selectVariant(btn);break
 case 'design':designPhoto(btn.dataset.slug,Number(group),+index,btn.dataset.view);break
 case 'size-guide':modal(sizeGuide());break
 case 'size-table':{
  const table=popup.querySelector('.tableScroll')
  table.focus({preventScroll:true})
  table.scrollIntoView({block:'center'})
  break
 }
 case 'close':popup.close();break
 }
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('nav.open'))$('.burger').click()
 if(e.key==='Escape'&&$('.more[open]')){
  $('.more').open=false
  $('.more summary').focus()
 }
})
document.addEventListener('DOMContentLoaded',()=>{
 window.addEventListener('hashchange',route)
 popup.addEventListener('close',()=>{
  if(popup.open)return
  popup.replaceChildren()
  if(modalOpener?.isConnected)modalOpener.focus({preventScroll:true})
  modalOpener=null
 })
 route()
})
