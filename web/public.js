'use strict'
const pages={beranda:'Beranda',layanan:'Layanan',portofolio:'Portofolio',proses:'Proses Pemesanan',tentang:'Tentang Covvaqe',faq:'FAQ',kontak:'Kontak',lacak:'Tanya Status',penawaran:'Minta Penawaran'}
const addressBlock=(address=businessAddress)=>address.trim()?`<address><strong>Alamat Covvaqe</strong><br>${esc(address)}</address>`:''
const link=(key,current)=>`<a href="#${key}" ${current===key?'aria-current="page"':''}>${pages[key]}</a>`
function shell(current){
 $('header').innerHTML=`<div class="wrap bar">${brand}<nav id="navigation" aria-label="Menu utama">
 ${['beranda','layanan','portofolio','proses'].map(k=>link(k,current)).join('')}
 <details class="more"><summary>Tentang ${icon('down')}</summary><div>${['tentang','faq'].map(k=>link(k,current)).join('')}</div></details>
 ${link('kontak',current)}
 <div class="mobileNav">${['tentang','faq','lacak','penawaran'].map(k=>link(k,current)).join('')}</div></nav>
 <div class="barActions"><a class="track" href="#lacak">${icon('box')}Tanya Status</a><a class="btn" href="#penawaran">Minta Penawaran</a>
 <button class="burger" aria-label="Menu" aria-expanded="false" aria-controls="navigation" data-act="menu">${icon('menu')}</button></div></div>`
 $('footer').innerHTML=`<div class="wrap"><div class="foot"><div>${footerBrand}<p>Konveksi pakaian pesanan partai untuk perusahaan, organisasi, dan komunitas.</p>${addressBlock()}</div>
 <div><b>Covvaqe</b>${['tentang','layanan','portofolio','proses'].map(k=>link(k)).join('')}</div>
 <div><b>Bantuan</b>${['penawaran','lacak','faq','kontak'].map(k=>link(k)).join('')}</div>
 <div><b>WhatsApp</b>${whatsapp('+62 831-8471-7786',undefined,'textlink')}</div></div>
 <div class="bottom">© 2026 Covvaqe</div></div>`
}
const cutting=()=>img('bapak-covvaqe','Pemotongan kain dengan gunting mengikuti garis pola di meja kerja')
function photo(key,hero=false){
 const [path,w,h,alt]=photos[key],base='media/documentation/'+path
 return `<img class="documentPhoto ${key}" src="${base}-900.webp" srcset="${[540,900,w].map(n=>`${base}-${n}.webp ${n}w`).join(', ')}" sizes="(max-width: 740px) 100vw, ${hero?'52vw':'min(45vw, 680px)'}" width="${w}" height="${h}" alt="${esc(alt)}" ${hero?'fetchpriority="high"':'loading="lazy"'}>`
}
const tataHeading='Sosok di balik Covvaqe'
const tataIntro='Tata Rachman adalah sosok yang menjaga mutu pengerjaan pakaian di Covvaqe. Ia memperhatikan proses dari pemotongan kain hingga jahitan akhir, agar pakaian yang sampai ke tangan pelanggan dibuat dengan rapi dan sesuai pesanan.'
const indigoSrc='jaket-quality-management-company-01'
function showcase(){
 const detail=`href="media/${indigoSrc}.png" data-act="indigo" aria-haspopup="dialog"`
 const indigoImage=`<img src="media/${indigoSrc}.png" width="1536" height="1024" fetchpriority="high" alt="Konsep jaket putih dan indigo dengan logo segi enam NUSA Industries, tampak depan dan belakang">`
 const slides=[
  ['indigo','Jaket Indigo Executive',detail,`<a ${detail} tabindex="-1">${indigoImage}</a>`],
  ['pola','Persiapan pola','href="#portofolio/proses"',photo('pola')],
  ['cutting','Pemotongan kain','href="#portofolio/proses"',cutting()]
 ]
 return `<div class="showcase" role="group" aria-label="Dokumentasi Covvaqe">
 <div aria-live="polite" aria-atomic="true">${slides.map(([key,title,link,image],i)=>`
 <figure data-photo="${key}" ${i?'hidden':''}>${image}
 <figcaption><span>0${i+1} / 0${slides.length}</span><a ${link}>${title} ${icon('next')}</a></figcaption>
 </figure>`).join('')}</div>
 <div class="photoControls"><button data-act="slide" data-step="-1" aria-label="Foto sebelumnya">${icon('prev')}</button><button data-act="slide" data-step="1" aria-label="Foto berikutnya">${icon('next')}</button></div></div>`
}
function changeSlide(btn){
 const slides=[...btn.closest('.showcase').querySelectorAll('figure')]
 const next=(slides.findIndex(item=>!item.hidden)+Number(btn.dataset.step)+slides.length)%slides.length
 slides.forEach((item,i)=>item.hidden=i!==next)
}
function home(){
 return `<section class="hero">
 <div class="intro">${eyebrow('Konveksi pesanan partai')}
 <h1>Seragam kerja<br>untuk tim Anda</h1>
 <p>Pesan jaket, kemeja, kaos, dan seragam kerja sesuai desain, warna, dan ukuran tiap anggota tim.</p>
 <div class="actions">${cta}${whatsapp()}</div></div>
 ${showcase()}</section>
 <section class="wrap block"><div class="row sectionTitle"><h2>Pilih jenis pakaian</h2><a class="textlink" href="#layanan">Semua layanan ${icon('next')}</a></div>
 ${products(true)}</section>
 <section class="tinted"><div class="wrap block split production">
 <figure>${photo('pola')}<figcaption>Pengukuran pola di meja kerja Covvaqe.</figcaption></figure>
 <div>${eyebrow('Proses pengerjaan')}<h2>Dari pola hingga pakaian jadi</h2>
 <p>Ukuran tiap bagian ditandai pada pola sebelum kain dipotong. Pada kemeja tiga warna, perhatikan pertemuan panel warna di kerah dan bagian depan.</p>
 <div class="actions"><a class="btn outline" href="#portofolio/hasil">Lihat hasil produksi ${icon('next')}</a><a class="textlink" href="#portofolio/proses">Proses pengerjaan ${icon('next')}</a></div></div></div></section>
 <section class="wrap block orderSteps"><div class="row sectionTitle"><h2>Cara memesan</h2><a class="textlink" href="#proses">Lihat tahapan ${icon('next')}</a></div>
 <ol>${steps.map(([title,desc])=>`<li><h3>${title}</h3><p>${desc}</p></li>`).join('')}</ol></section>
 <section class="wrap block split profile"><div>${eyebrow('Tentang Covvaqe')}<h2>${tataHeading}</h2>
 <p>${tataIntro}</p>
 <a class="textlink" href="#tentang">Tentang Covvaqe ${icon('next')}</a></div>
 <figure>${cutting()}<figcaption>Pemotongan kain mengikuti garis pola.</figcaption></figure></section>`+banner()
}
function banner(){
 return `<section class="banner"><div class="wrap row"><div><h2>Berapa potong yang Anda perlukan?</h2><p>Mulai dengan jenis pakaian, jumlah, dan kota tujuan. Detail lain bisa kita bahas bersama.</p></div><div class="actions">${cta}${whatsapp()}</div></div></section>`
}
function products(compact=false){
 return `<div class="products ${compact?'':'services'}">${services.map(s=>`
 <article class="product"><a href="#layanan/${s.slug}">${img(s.photo,s.alt)}
 <span>${s.name}${icon('next')}</span></a>
 ${compact?'':`<p>${s.desc}</p>${requestLink(s)}`}</article>`).join('')}</div>
 <small class="photoNote">Gambar produk merupakan ilustrasi model pakaian.</small>`
}
function faqList(n){
 return `<div class="questions">${faqs.slice(0,n).map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`
}
function requestLink(s,j){
  return `<a class="btn" href="#penawaran/${s.slug}${j?'/'+j.src:''}" aria-label="Minta Penawaran untuk ${esc(j?.title||s.name)}">${icon('quote')}Minta Penawaran</a>`
}
function catalog(slug){
 const s=services.find(item=>item.slug===slug)
 if(!s)return page(head('Layanan','Pakaian pesanan partai','Pilih jenis pakaian untuk melihat detailnya. Jika model dan jumlah sudah jelas, langsung minta penawaran untuk produk yang Anda pilih.')+
  products()+`<div class="box row"><div><h2>Butuh acuan desain?</h2><p>Bandingkan ${designs(services[0]).length} model jaket perusahaan dan komunitas dari sisi depan dan belakang.</p></div><div class="actions"><a class="btn outline" href="#layanan/jaket">Lihat contoh jaket ${icon('next')}</a>${whatsapp()}</div></div>`)
 const back=`<a class="textlink backLink" href="#layanan">${icon('prev')}Semua kategori</a>`
 const links=`<div class="categoryNav" role="navigation" aria-label="Kategori layanan">${services.map(item=>`<a href="#layanan/${item.slug}" ${item===s?'aria-current="page"':''}>${item.name}</a>`).join('')}</div>`
 const available=designs(s).length>0
 const content=available?designGallery(s):`<section class="split"><figure>${img(s.photo,s.alt)}<figcaption>Ilustrasi model ${s.name.toLowerCase()}</figcaption></figure><div><h2>Detail untuk penawaran</h2><p>${s.desc}</p><p>Katalog desain ${s.name.toLowerCase()} akan ditambahkan. Sementara itu, Anda bisa mengirim referensi sendiri lewat WhatsApp.</p><div class="actions">${requestLink(s)}${whatsapp()}</div></div></section>`
 return page(back+`<h1>${available?'Contoh Desain ':''}${s.name}</h1>`+links+content)
}
function designNotice(s){
 return `<strong>${esc(s.note)}</strong> ${esc(s.identity)}`
}
function designGallery(s){
 return `<p class="jacketNote">${icon('info')}<span>${designNotice(s)}</span></p>`+s.groups.map((g,gi)=>`
 <section class="jacketGroup" aria-labelledby="group${gi}">
 <h2 class="jacketGroupTitle" id="group${gi}">${esc(g.title)}<small>${g.items.length} desain</small></h2>
 <div class="jacketGrid">${g.items.map((j,i)=>`
 <article class="designCard">
 <button type="button" class="jacketCard" data-act="design" data-slug="${s.slug}" data-group="${gi}" data-index="${i}" aria-label="Perbesar ${esc(j.title)}">
 <span class="jacketShot">${designViews(j).map((v,k)=>`<img src="media/${v.src}.webp" width="900" height="600" loading="lazy" decoding="async" alt="${esc(v.alt)}" ${k?'hidden':''}>`).join('')}${icon('zoom')}</span></button>
 ${j.variants?`<div class="designOptions" role="group" aria-label="Logo punggung">${designViews(j).map((v,k)=>`<button type="button" data-act="variant" data-view="${k}" aria-pressed="${k===0}">${esc(v.label)}</button>`).join('')}</div>`:''}
  <h3>${esc(j.title)}</h3>
 <p>${esc(j.detail||g.detail)}</p>${requestLink(s,j)}</article>`).join('')}</div></section>`).join('')+
 `<div class="box row"><a class="textlink" href="#layanan">${icon('prev')}Kembali ke daftar kategori</a>${whatsapp()}</div>`
}
function selectVariant(btn){
 const card=btn.closest('.designCard'),zoom=card.querySelector('.jacketCard')
 const {slug,group,index}=zoom.dataset
 const j=services.find(s=>s.slug===slug).groups[group].items[index]
 const k=Number(btn.dataset.view),v=designViews(j)[k]
 zoom.dataset.view=k
 zoom.setAttribute('aria-label','Perbesar '+designReference(j,v))
 zoom.querySelectorAll('img').forEach((img,n)=>img.hidden=n!==k)
 card.querySelectorAll('.designOptions button').forEach(b=>b.setAttribute('aria-pressed',b===btn))
 card.querySelector('.btn').href=`#penawaran/${slug}/${v.src}`
}
function designPhoto(slug,gi,i,k=0){
 const s=services.find(item=>item.slug===slug),g=s?.groups[gi],j=g?.items[i]
 if(!j)return
 const v=designViews(j)[k]
 modal(`<div class="viewer"><img src="media/${v.src}.${v.full||'png'}" alt="${esc(v.alt)}"><div><h2>${esc(j.title)}</h2><p class="viewerTag">Contoh desain · ${esc(v.label||g.title)}</p><p class="viewerNote">${designNotice(s)}</p><div class="actions">${requestLink(s,{...v,title:j.title})}${whatsapp('Tanya Desain Ini','Halo Covvaqe, saya ingin bertanya tentang contoh desain '+designReference(j,v)+'.')}</div></div></div>`)
}
function portfolio(filter){
 const categories={semua:'Semua',konsep:'Konsep Desain',hasil:'Hasil Produksi',proses:'Proses Pengerjaan'}
 if(!Object.hasOwn(categories,filter))filter='semua'
 const show=k=>filter==='semua'||filter===k
 const nav=Object.entries(categories).map(([k,label])=>`<a href="#portofolio/${k}" ${filter===k?'aria-current="page"':''}>${label}</a>`).join('')
 const concepts=jacketGroups[0].items.map((j,i)=>j.featured?`
 <figure><button class="jacketCard" data-act="design" data-slug="jaket" data-group="0" data-index="${i}" aria-label="Perbesar ${esc(j.title)}"><span class="jacketShot">${img(j.src,j.alt)}${icon('zoom')}</span></button>
 <figcaption><small>Konsep Desain · Mockup</small><strong>${esc(j.title)}</strong>Tampak depan dan belakang.</figcaption></figure>`:'').join('')
 return page(head('Portofolio','Dari pola hingga pakaian jadi','Jelajahi dokumentasi workshop dan hasil produksi. Nama dan logo pada konsep desain hanya contoh penempatan.')+`
 <div class="categoryNav filters" role="navigation" aria-label="Kategori portofolio">${nav}</div>
 <div class="album ${filter}">
 ${show('hasil')?`<figure class="finished">${photo('kemeja')}<figcaption><small>Hasil Produksi</small><strong>Kemeja tiga warna</strong>Detail kerah, kancing, dan sambungan warna biru tua, krem, dan kuning.</figcaption></figure>`:''}
 ${show('proses')?`<figure>${photo('pola')}<figcaption><small>Proses Pengerjaan</small><strong>Menyiapkan pola</strong>Penggaris dan pita ukur membantu menentukan garis pola.</figcaption></figure>
 <figure>${cutting()}<figcaption><small>Proses Pengerjaan</small><strong>Pemotongan pola</strong>Kain dipotong mengikuti garis pola sebelum dijahit.</figcaption></figure>`:''}
 ${show('konsep')?concepts:''}
 </div>
 <section class="box row"><div><h2>Mencari contoh desain?</h2><p>Mockup jaket di katalog adalah referensi yang bisa Anda sesuaikan.</p></div><a class="btn outline" href="#layanan/jaket">Lihat desain jaket ${icon('next')}</a></section>`)+banner()
}
function about(){
 return page(`<div class="split story"><div>${eyebrow('Tentang Covvaqe')}
 <h1>Di meja pola Covvaqe</h1>
 <p>Di meja pola, ukuran tiap bagian ditandai di atas kertas. Pola ini menjadi acuan saat kain dipotong untuk setiap ukuran anggota tim.</p>
 <p>Untuk satu pesanan tim, Anda dapat mengumpulkan nama dan ukuran dalam satu daftar. Kami membahas model, letak logo, dan detail tiap bagian sebelum produksi.</p>
 <a class="textlink" href="#portofolio/proses">Lihat proses pengerjaan ${icon('next')}</a>
 </div><figure>${photo('meja')}<figcaption>Suasana di meja pola Covvaqe.</figcaption></figure></div>
 <section class="box"><h2>${tataHeading}</h2><p>${tataIntro}</p></section>
 <section class="box row"><div><h2>Detail apa yang ingin Anda pertahankan?</h2><p>Kalau tim Anda sudah punya seragam, kirim foto bagian yang ingin dipertahankan atau diubah. Misalnya, bentuk kerah atau letak nama di dada.</p></div>${whatsapp()}</section>`)
}
function processPage(){
 return page(head('Panduan','Cara memesan pakaian partai')+`<div class="split top"><div class="stepList">${steps.map(([title,desc],i)=>`<div><b>${i+1}</b><section><h2>${title}</h2><p>${desc}</p></section></div>`).join('')}</div>
 <aside><figure>${photo('pola')}<figcaption>Persiapan pola sebelum kain dipotong.</figcaption></figure>
 <div class="box"><h2>Sudah memesan?</h2><a class="textlink" href="#lacak">Tanya status pesanan ${icon('next')}</a></div></aside></div>`)+banner()
}
function sizeTable(chart){
 const label=`Tabel ukuran resmi ${chart.name.toLowerCase()} dalam sentimeter`
 return `<div class="tableScroll" role="region" aria-label="${esc(label)}" tabindex="0">
 <table class="sizeTable"><caption class="srOnly">${esc(label)}</caption>
 <thead><tr><th scope="col">Ukuran ${esc(chart.name.toLowerCase())} (${esc(chart.unit)})</th>${chart.sizes.map(size=>`<th scope="col">${esc(size)}</th>`).join('')}</tr></thead>
 <tbody>${chart.rows.map(([measure,...values])=>`<tr><th scope="row">${esc(measure)}</th>${values.map(value=>`<td>${esc(value)}</td>`).join('')}</tr>`).join('')}</tbody>
 </table></div><p class="tableHint">${icon('next')}Geser tabel ke samping untuk melihat semua ukuran.</p>`
}
function sizeGuide(){
 const jacket=officialSizeTables.jaket
 const others=Object.values(officialSizeTables).filter(chart=>chart.slug!=='jaket')
 const isAvailable=chart=>chart.status==='resmi'&&chart.sizes.length>0&&chart.rows.length>0
 const availableOthers=others.filter(isAvailable),unavailableOthers=others.filter(chart=>!isAvailable(chart))
 const illustration=jacketGuideImage
  ?`<figure class="guideFigure"><img src="${esc(jacketGuideImage)}" width="1448" height="1086" loading="lazy" alt="${esc(jacketGuideImageAlt)}"><figcaption><a class="textlink" target="_blank" rel="noopener" href="${esc(jacketGuideImage)}">${icon('zoom')}Buka ilustrasi ukuran penuh</a></figcaption></figure>`
  :`<div class="guideFigureMissing" role="note"><span class="guideMissingMark" aria-hidden="true">${icon('ruler')}</span><strong>Ilustrasi titik ukur belum tersedia</strong><small>Daftar di samping memuat enam titik ukur resmi jaket dalam satuan sentimeter.</small></div>`
 return `<div class="panel sizeGuide">
 ${eyebrow('Panduan ukuran')}<h2>Ukuran jaket per anggota tim</h2>
 <p>Cocokkan nomor pada gambar dengan titik ukur. Semua ukuran dalam sentimeter (cm).</p>
 <button class="textlink" data-act="size-table">Langsung ke tabel ukuran ${icon('down')}</button>
 <div class="guideAtlas">${illustration}
  <div class="markerPanel"><h3>Titik ukur</h3><ol class="markerList">${jacket.markers.map(([no,label])=>`<li><span class="markerNo">${esc(no)}</span><span>${esc(label)}</span></li>`).join('')}</ol></div>
 </div>
 <h3 class="guideTableTitle">Tabel ukuran resmi jaket <span>(${esc(jacket.unit)})</span></h3>
 ${sizeTable(jacket)}
 <section class="otherSizes" aria-labelledby="otherSizesTitle"><h3 id="otherSizesTitle">Kategori lain</h3>
  <p>Kategori lain tidak memakai tabel jaket ini.</p>
  ${availableOthers.map(chart=>`<div class="otherChart"><h4>Tabel ukuran resmi ${esc(chart.name.toLowerCase())} (${esc(chart.unit)})</h4>${sizeTable(chart)}</div>`).join('')}
  ${unavailableOthers.length?`<div class="sizeUnavailable">${unavailableOthers.map(chart=>`<article><h4>${esc(chart.name)}</h4><p>${esc(chart.note)}</p></article>`).join('')}</div>`:''}
 </section>
 <p class="guideFoot">Butuh ukuran di luar tabel atau ragu memilih? Konfirmasikan kepada tim Covvaqe sebelum produksi. Nama dan ukuran pemakai tetap dicatat di template Excel, satu baris per orang.</p>
 </div>`
}
function faq(){return page(`<div class="narrow">${head('FAQ','Sebelum memesan')}${faqList()}<br>${whatsapp()}</div>`)}
function contact(){
 return page(head('Kontak','Hubungi Covvaqe','Untuk membahas desain, kirim gambar acuan dan jelaskan bagian yang ingin Anda sesuaikan.')+`
 <div class="split workshop"><div><h2>WhatsApp Covvaqe</h2><p>+62 831-8471-7786</p>${whatsapp('Hubungi via WhatsApp',undefined,'btn')}
 <hr><h3>Kunjungan ke workshop</h3>${addressBlock()}<p>Foto lokasi memperlihatkan spanduk “Mang Asep”. Konfirmasikan alamat dan waktu kunjungan dengan tim Covvaqe sebelum berangkat.</p>
 ${whatsapp('Minta alamat workshop','Halo Covvaqe, boleh minta alamat lengkap dan petunjuk menuju workshop?','textlink')}</div>
 <figure>${photo('jalan')}<figcaption>Workshop dilihat dari jalan.</figcaption><details><summary>Lihat pintu masuk dari dekat</summary>${photo('depan')}</details></figure></div>
 <section class="box row"><div><h2>Sudah tahu jumlah dan modelnya?</h2><p>Siapkan jumlah total, kota tujuan, dan template ukuran pemakai bila sudah ada, lalu kirim permintaan penawaran.</p></div>${cta}</section>`)
}
