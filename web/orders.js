'use strict'
const field=(title,key,type='text',attrs='',value='')=>`<label>${title}<input type="${type}" name="${key}" value="${esc(value)}" ${attrs}></label>`
const list=(title,key,items,value,attrs='',placeholder='')=>`<label>${title}<select name="${key}" ${attrs}>${placeholder?`<option value="" ${value?'':'selected'} disabled>${esc(placeholder)}</option>`:''}${items.map(i=>`<option ${value===i?'selected':''}>${esc(i)}</option>`).join('')}</select></label>`
const tel=String.raw`required pattern="(?:\+62|62|0)8[0-9]{7,11}" placeholder="08xxxxxxxxxx" title="Gunakan nomor Indonesia tanpa spasi, misalnya 081234567890"`
const fileInput=`<input type="file" name="file" accept="image/jpeg,image/png,image/webp">`
const excelInput=`<input type="file" name="sizeFile" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet">`
const data=form=>Object.fromEntries(new FormData(form))
const upload=input=>`<span class="filePicker">${input}<span>Pilih file</span><span aria-live="polite">Belum ada file</span></span>`
const personFields=()=>field('Nama PIC *','name','text','required maxlength="70" pattern=".*\\S.*" autocomplete="name"')+field('Nomor WhatsApp *','wa','tel',tel+' autocomplete="tel"')
const sizeTools=`<div class="sizeTools">
 <div class="sizeToolsHead"><div><h3>Daftar ukuran tim</h3><p>Tulis nama lengkap dan ukuran setiap pemakai di template, satu baris per orang.</p></div></div>
 <div class="sizeActions"><button type="button" class="btn outline" data-act="size-guide" aria-haspopup="dialog" aria-controls="popup">${icon('ruler')}Lihat panduan ukuran</button><a class="btn outline" href="${excelTemplate}" download="Template Daftar Ukuran Covvaqe.xlsx">${icon('download')}Unduh template Excel</a></div>
 <label class="sizeUpload">Unggah template Excel yang sudah diisi (opsional)${upload(excelInput)}<small>.xlsx, maksimal 10 MB. File tidak terkirim otomatis; lampirkan juga di WhatsApp saat mengirim permintaan.</small></label>
</div>`
function quote(slug,src){
 const legacy=['seragam-kerja','jaket',null,'kaos']
 const service=services.find(s=>s.slug===slug||s.slug===legacy[slug])
 const design=service&&designs(service).find(j=>designViews(j).some(v=>v.src===src))
 const view=design&&designViews(design).find(v=>v.src===src)
 return page(head('Konsultasi produksi','Minta Penawaran','Lengkapi kebutuhan tim Anda, lalu periksa ringkasan sebelum melanjutkan ke WhatsApp.')+`
 <div class="workspace"><form id="quote" class="panel">
  <h2>Kontak dan kebutuhan tim</h2><p>Kolom bertanda * wajib diisi.</p><div class="fields">${personFields()}
 ${list('Jenis produk *','product',productNames,service?.name,'required','Pilih jenis produk')}
 ${field('Jumlah total (pcs) *','qty','number','min="1" max="1000000" step="1" required placeholder="Contoh 150"')}
 ${field('Kota tujuan *','city','text','required maxlength="80" pattern=".*\\S.*"')}
 ${field('Nama perusahaan/komunitas (opsional)','org','text','maxlength="100" autocomplete="organization"')}
 </div>
 <details class="extras" ${design?'open':''}><summary>Desain, anggaran, tenggat, dan email (opsional)</summary><div class="fields">
 ${field('Email (opsional)','email','email','maxlength="120" autocomplete="email"')}
 ${field('Bahan pilihan (opsional)','material','text','maxlength="80" placeholder="Kosongkan jika belum tahu"')}
 ${field('Warna (opsional)','color','text','maxlength="70" placeholder="Misalnya khaki"')}
 ${list('Aplikasi logo (opsional)','method',['Perlu konsultasi','Bordir','Sablon','Bordir dan sablon','Tanpa logo'])}
 ${field('Anggaran per pcs dalam Rp (opsional)','budget','number','min="0" max="999999999" step="1"')}
 ${field('Target barang diterima (opsional)','target','date',`min="${today()}" max="2099-12-31"`)}
 <label class="wide">Referensi desain (opsional) ${upload(fileInput)}<small>JPG, PNG, atau WebP hingga 3 MB. Lampirkan ulang di WhatsApp.</small></label>
 </div>
 <label>Catatan kebutuhan (opsional)<textarea name="notes" maxlength="700" placeholder="Model, posisi logo, kemasan, dan detail lainnya">${design?'Referensi desain: '+esc(designReference(design,view)):''}</textarea></label>
 </details>
 ${sizeTools}
 <label class="check"><input required type="checkbox">Saya setuju kontak dan rincian di atas digunakan untuk menyusun pesan permintaan penawaran di WhatsApp. *</label>
 <div role="alert"></div><button class="btn">Tinjau Pengajuan</button></form>
 <aside><div class="box"><h2>Setelah mengisi formulir</h2><p>Periksa ringkasan, lalu buka WhatsApp dan tekan Kirim. Jika sudah mengisi template Excel atau memilih referensi desain, lampirkan filenya di percakapan WhatsApp. Covvaqe baru menerima permintaan setelah pesan Anda terkirim.</p><p>Harga dan jadwal perlu dikonfirmasi sebelum produksi.</p>${whatsapp('Tanya lewat WhatsApp',undefined,'textlink')}</div></aside></div>`)
}
const attributes={name:'Nama PIC',wa:'Nomor WhatsApp',org:'Perusahaan/komunitas',email:'Email',product:'Jenis produk',qty:'Jumlah total (pcs)',material:'Bahan',color:'Warna',method:'Aplikasi logo',budget:'Anggaran per pcs',target:'Target barang diterima',city:'Kota tujuan',sizeFile:'File template Excel (dilampirkan di WhatsApp)',notes:'Catatan'}
const lines=o=>Object.entries(attributes).filter(([k])=>o[k]).map(([k,label])=>[label,k==='target'?tanggal(o[k]):k==='budget'?rupiah(o[k]):o[k]])
const specs=o=>`<dl>${lines(o).map(([label,value])=>`<dt>${label}</dt><dd>${esc(value)}</dd>`).join('')}</dl>`
async function readPhoto(f,max=3145728){
 if(!f?.name)return ''
 if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>max)throw Error('Pilih gambar JPG, PNG, atau WebP hingga '+Math.round(max/1048576)+' MB.')
 const url=await new Promise((resolve,reject)=>{
  const r=new FileReader()
  r.onload=()=>resolve(r.result)
  r.onerror=reject
  r.readAsDataURL(f)
 })
 const test=new Image()
 test.src=url
 try{await test.decode()}catch{throw Error('File gambar tidak dapat dibuka.')}
 return url
}
async function readWorkbook(file,max=10485760){
 if(!file?.name)return ''
 if(!/\.xlsx$/i.test(file.name))throw Error('File template harus berformat Excel .xlsx.')
 if(file.size>max)throw Error('Ukuran file template maksimal '+Math.round(max/1048576)+' MB.')
 const head=new Uint8Array(await file.slice(0,4).arrayBuffer())
 const zip=head[0]===0x50&&head[1]===0x4b&&[0x03,0x05,0x07].includes(head[2])&&[0x04,0x06,0x08].includes(head[3])
 if(!zip)throw Error('File template tidak dapat dibuka. Pilih workbook Excel .xlsx yang valid.')
 return file.name
}
function reviewContent(fields,photo=''){
 const message=['Halo Covvaqe, saya ingin meminta penawaran untuk pesanan partai.',...lines(fields).map(([k,v])=>k+': '+v)].join('\n')
 const workbook=fields.sizeFile
 return `<div class="panel"><h2>Periksa permintaan penawaran</h2>${specs(fields)}
 ${photo?`<img class="reference" alt="Referensi desain pilihan Anda" src="${esc(photo)}"><p><strong>Lampirkan kembali gambar ini di WhatsApp.</strong> Hanya teks yang disalin ke pesan.</p>`:''}
 ${workbook?`<p class="attachNote">${icon('info')}<span><strong>Lampirkan file ${esc(workbook)} di WhatsApp.</strong> Nama file sudah tercantum di pesan, tetapi file tidak ikut tersalin otomatis.</span></p>`:''}
 <p>Periksa pesan di WhatsApp lalu tekan Kirim. Permintaan ini belum mengikat Anda untuk memesan.</p>
 <div class="actions">${whatsapp('Lanjut ke WhatsApp',message,'btn')}<button class="btn outline" data-act="close">Koreksi</button></div></div>`
}
async function review(form){
 const {file,sizeFile,...fields}=data(form)
 for(const k in fields)fields[k]=fields[k].trim()
 const [photo,workbook]=await Promise.all([readPhoto(file),readWorkbook(sizeFile)])
 if(workbook)fields.sizeFile=workbook
 if(form.isConnected)modal(reviewContent(fields,photo))
}
function tracking(){
 return page(`<div class="split top">${head('Pesanan','Tanya status pesanan','Tim Covvaqe memeriksa perkembangan produksi dan pengiriman melalui percakapan WhatsApp Anda.')}
 <section class="box"><h2>Siapkan rincian pesanan</h2><p>Sebutkan nama pemesan, jenis pakaian, dan tanggal pemesanan. Gunakan nomor WhatsApp yang sama saat memesan.</p>
 ${whatsapp('Tanya status di WhatsApp','Halo Covvaqe, saya ingin menanyakan perkembangan pesanan saya.\nNama pemesan: \nJenis pakaian: \nTanggal pemesanan: ','btn')}</section></div>`)
}
