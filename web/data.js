'use strict'
const phone = '6283184717786'
// TODO: Isi alamat lengkap setelah dikonfirmasi pemilik (jalan, nomor, kelurahan, kecamatan, kota/kabupaten, provinsi, kode pos).
const businessAddress = ''
const steps=[
 ['Konsultasi kebutuhan','Kirim jenis pakaian, jumlah, tujuan pengiriman, dan tanggal kebutuhan. Sertakan desain jika sudah ada.'],
 ['Penawaran harga','Tinjau pilihan bahan, rincian biaya, jumlah minimum, dan jadwal yang disepakati bersama tim.'],
 ['Persetujuan desain','Periksa warna, ukuran, posisi logo, serta ketentuan pembayaran sebelum mengonfirmasi produksi.'],
 ['Produksi dan pengiriman','Untuk menanyakan perkembangan jahitan atau pengiriman, lanjutkan percakapan dengan tim di WhatsApp.']
]
const faqs=[
 ['Berapa jumlah minimum pemesanan?', 'Kirim jenis pakaian dan jumlah yang dibutuhkan. Tim Covvaqe akan mengonfirmasi apakah jumlah tersebut bisa dikerjakan.'],
 ['Kapan pesanan bisa selesai?', 'Beri tahu kami tanggal pakaian akan dipakai dan kota tujuan. Tunggu konfirmasi jadwal dari tim sebelum menetapkan tanggal penerimaan.'],
 ['Apakah bisa memakai desain dan logo sendiri?', 'Ya. Sertakan gambar acuan dan posisi logo dalam permintaan penawaran. Kirim file desain final ke tim melalui WhatsApp sebelum produksi.'],
 ['Bagaimana jika ukuran setiap anggota berbeda?', 'Unduh template Excel di formulir Minta Penawaran, lalu isi nama lengkap dan ukuran setiap pemakai, satu baris per orang. Unggah kembali file yang sudah diisi dan lampirkan juga di WhatsApp. Tanyakan tabel ukuran resmi untuk kategori selain jaket kepada tim Covvaqe.'],
 ['Bagaimana cara mengetahui harga dan ketentuan pembayaran?', 'Kirim spesifikasi untuk meminta penawaran. Periksa rincian harga, ongkir, dan cara pembayaran bersama tim sebelum menyetujui pesanan.'],
 ['Bagaimana cara menanyakan status pesanan?', 'Buka Tanya Status dan lanjutkan melalui WhatsApp. Gunakan percakapan saat memesan agar tim lebih mudah menemukan rinciannya.']
]
const photos={
 pola:['production/pola',1448,1086,'Penjahit dengan pita ukur kuning menata penggaris di atas meja pola'],
 meja:['people/meja',1086,1448,'Penjahit melihat ponsel di meja dengan pola kertas, penggaris, dan gunting'],
 kemeja:['finished-products/kemeja',1086,1448,'Tumpukan kemeja terlipat berwarna biru tua, krem, dan kuning'],
 jalan:['workshop/jalan',1448,1086,'Tampak depan ruang jahit dengan meja panjang dan pohon di tepi jalan'],
 depan:['workshop/depan',1086,1448,'Meja kayu dan peralatan di pintu masuk ruang jahit di bawah spanduk Mang Asep']
}
const jacketGroups=[
 {id:'perusahaan',title:'Jaket Perusahaan dan Departemen',detail:'Logo di dada kiri, nickname di dada kanan. Departemen, nama perusahaan dan nickname di punggung.',items:[
  {src:'jaket-quality-management-company-01',title:'Jaket Quality Management Perusahaan',
   detail:'Logo perusahaan di dada kiri, nickname di dada kanan. Nama departemen dan pilihan logo di punggung.',
   alt:'Jaket Quality Management putih dan biru tua, tampak depan dan belakang dengan logo segi enam',label:'Logo segi enam',
   variants:[{src:'jaket-quality-management-company-02',label:'Logo gelombang',alt:'Jaket Quality Management putih dan biru tua, tampak depan dan belakang dengan logo gelombang'}]},
  {src:'jacket-cobalt-quality-management',featured:true,title:'Jaket Quality Management Cobalt',alt:'Contoh desain jaket kerja Quality Management biru kobalt dan abu-abu, tampak depan dan belakang'},
  {src:'jacket-petrol-mechanic',featured:true,title:'Jaket Mechanic Petrol Blue',alt:'Contoh desain jaket kerja Mechanic biru petrol dengan aksen oranye, tampak depan dan belakang'},
  {src:'jacket-royal-electrical',title:'Jaket Electrical Royal Blue',alt:'Contoh desain jaket kerja Electrical biru royal dengan aksen kuning, tampak depan dan belakang'}
 ]},
 {id:'komunitas',title:'Jaket Komunitas atau Varsity',detail:'Logo di dada kiri, nickname di dada kanan. Nama komunitas dan nickname di punggung.',items:[
  {src:'jacket-terracotta-varsity',title:'Varsity Terracotta',alt:'Contoh desain jaket varsity terracotta berlengan krem, tampak depan dan belakang'},
  {src:'jacket-ivory-cobalt-varsity',title:'Varsity Ivory Cobalt',alt:'Contoh desain jaket varsity ivory dengan aksen biru kobalt, tampak depan dan belakang'},
  {src:'jacket-nusa-club-track',title:'Track Jacket Retro Nusa Club',alt:'Contoh desain track jacket retro kuning dan biru dengan tulisan Nusa Club, tampak depan dan belakang'},
  {src:'jacket-teal-coach',title:'Coach Jacket Color-Block Teal',alt:'Contoh desain coach jacket color-block hijau teal, krem, dan kuning, tampak depan dan belakang'},
  {src:'jacket-color-pop-utility',title:'Utility Jacket Color-Pop',alt:'Contoh desain utility jacket color-pop hijau, ungu, dan krem, tampak depan dan belakang'}
 ]}
]
const jacketNote='Semua gambar adalah konsep desain yang bisa disesuaikan.'
const jacketIdentity='Nama dan logo hanya contoh penempatan.'
const services=[
 {slug:'jaket',name:'Jaket',photo:'produk1',alt:'Ilustrasi kerah dan ritsleting jaket hitam',desc:'Pilih model jaket perusahaan atau komunitas, lalu tentukan letak logo dan nama anggota.',groups:jacketGroups,note:jacketNote,identity:jacketIdentity},
 {slug:'kemeja',name:'Kemeja',photo:'produk0',alt:'Ilustrasi kerah, kancing, dan saku kemeja cokelat muda',desc:'Kirim acuan bentuk kerah, panjang lengan, dan posisi saku untuk kemeja tim Anda.',groups:[]},
 {slug:'kaos',name:'Kaos',photo:'produk3',alt:'Ilustrasi kaos berkerah bulat warna terakota',desc:'Untuk kaos acara atau komunitas, sertakan warna, ukuran, dan letak gambar di depan atau belakang.',groups:[]},
 {slug:'seragam-kerja',name:'Seragam Kerja',photo:'proses1',alt:'Ilustrasi seragam kerja biru tua dan cokelat muda terlipat',desc:'Jelaskan kegiatan tim, jumlah per ukuran, serta nama atau logo yang perlu dibedakan antarbagian.',groups:[]}
]
const productNames=[...services.map(s=>s.name),'Lainnya']
// Tabel ukuran resmi per kategori. Data kategori yang belum tersedia sengaja dibiarkan kosong.
const officialSizeTables={
 jaket:{
  slug:'jaket',name:'Jaket',unit:'cm',status:'resmi',
  sizes:['S','M','L','XL','XXL'],
  rows:[
   ['Lebar bahu',44,46,48,50,52],
   ['Lingkar badan',98,102,106,110,114],
   ['Panjang badan',62,64,66,68,70],
   ['Panjang tangan',54,56,58,60,62],
   ['Lingkar lengan atas',40,44,46,48,50],
   ['Lingkar lengan bawah',20,22,24,26,28]
  ],
  markers:[[1,'Lebar bahu'],[2,'Lingkar badan'],[3,'Panjang badan'],[4,'Panjang tangan'],[5,'Lingkar lengan atas'],[6,'Lingkar lengan bawah']]
 },
 kemeja:{slug:'kemeja',name:'Kemeja',unit:'cm',status:'belum-tersedia',sizes:[],rows:[],markers:[],note:'Tabel ukuran resmi kemeja belum tersedia. Tim Covvaqe akan membantu memeriksa ukuran sebelum produksi.'},
 kaos:{slug:'kaos',name:'Kaos',unit:'cm',status:'belum-tersedia',sizes:[],rows:[],markers:[],note:'Tabel ukuran resmi kaos belum tersedia. Tim Covvaqe akan membantu memeriksa ukuran sebelum produksi.'},
 'seragam-kerja':{slug:'seragam-kerja',name:'Seragam Kerja',unit:'cm',status:'belum-tersedia',sizes:[],rows:[],markers:[],note:'Tabel ukuran resmi seragam kerja belum tersedia. Tim Covvaqe akan membantu memeriksa ukuran sebelum produksi.'}
}
// Ilustrasi titik ukur jaket resmi (tampak depan dan belakang, penanda 1–6).
const jacketGuideImage='media/panduan-ukuran-jaket.png'
const jacketGuideImageAlt='Ilustrasi jaket tampak depan dan belakang dengan enam nomor titik ukur'
const excelTemplate='media/template-daftar-ukuran-covvaqe.xlsx'
const designs=s=>s.groups.flatMap(g=>g.items)
const designViews=j=>[j,...(j.variants||[])]
const designReference=(j,v)=>j.title+(v.label?' · '+v.label:'')
const $=s=>document.querySelector(s)
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const rupiah=n=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n)
const tanggal=d=>d?new Date(d+'T12:00').toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'}):'Belum ditetapkan'
const today=()=>new Date(Date.now()+7*3600000).toISOString().slice(0,10)
const paths={
 box:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5',
 wa:'M3 21l1.4-5.1a9.2 9.2 0 1 1 3.6 3.6z M8 7.5q1-1 1.5 0l1 2q.25.5-.7 1.4 1 2.2 3.3 3.2 1-1.3 1.5-1l2 1q.7.4.2 1.5c-1.4 3.3-10.5-2.6-9.4-7z',
 quote:'M14 2H5v20h14V7z M14 2v6h5 M9 12h6 M9 16h4',
 download:'M12 3v12m0 0l-4-4m4 4l4-4M4 20h16',
 ruler:'M3 16L16 3l5 5L8 21z M8 11l2 2 M11 8l2 2 M14 5l2 2',
 menu:'M3 6h18M3 12h18M3 18h18',close:'M5 5l14 14M19 5L5 19',prev:'M15 6l-6 6 6 6',next:'M9 6l6 6-6 6',down:'M6 9l6 6 6-6',check:'M4 12l5 5L20 6',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',zoom:'M3 9V3h6 M15 3h6v6M21 15v6h-6M9 21H3v-6',
 info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 11v5 M12 7.6v.01'
}
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
const brandLink=src=>`<a class="brand" href="#beranda"><img src="media/${src}" width="1010" height="155" alt="Covvaqe"></a>`
const brand=brandLink('covvaqe-kerah.png')
const footerBrand=brandLink('covvaqe-kerah-terang.png')
function whatsapp(label='Konsultasi WhatsApp',message='Halo Covvaqe, saya ingin berkonsultasi tentang pesanan partai untuk tim saya.',cls='btn outline'){
 return `<a href="https://wa.me/${phone}?text=${encodeURIComponent(message)}" target="_blank" rel="noopener noreferrer" class="${cls}">${icon('wa')}${label}</a>`
}
const cta=`<a class="btn" href="#penawaran">${icon('quote')}Minta Penawaran</a>`
const eyebrow=t=>`<div class="eyebrow">${t}</div>`
const head=(tag,title,desc='')=>`<div class="head">${eyebrow(tag)}<h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</div>`
const page=body=>`<div class="wrap page">${body}</div>`
const img=(name,alt)=>`<img src="media/${name}.webp" loading="lazy" alt="${esc(alt)}">`
