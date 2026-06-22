// Global Notebook Center - Main JS
const WA_NUMBER = '6287861518055';
function waLink(message){ return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`; }
function askCategory(cat){
  const msg = `Halo Global Notebook Center,\n\nSaya tertarik dengan *${cat}*.\nMohon info ketersediaan stok, pilihan merek, dan harga terbaiknya.\n\nTerima kasih 🙏`;
  window.open(waLink(msg),'_blank');
}
function orderService(name){
  const msg = `Halo Global Notebook Center,\n\nSaya ingin konsultasi & pemesanan untuk layanan:\n\n*${name}*\n\nMohon info lebih lanjut. Terima kasih.`;
  window.open(waLink(msg),'_blank');
}
function submitContact(e){
  e.preventDefault();
  const f = e.target;
  const nama = f.nama.value.trim();
  const telp = f.telp.value.trim();
  const subjek = f.subjek.value;
  const pesan = f.pesan.value.trim();
  const msg = `Halo Global Notebook Center,\n\n*Nama:* ${nama}\n*No. Telp:* ${telp}\n*Subjek:* ${subjek}\n\n*Pesan:*\n${pesan}`;
  window.open(waLink(msg),'_blank');
  return false;
}
document.addEventListener('DOMContentLoaded',()=>{
  const btn = document.querySelector('.hamburger');
  const menu = document.querySelector('.menu');
  if(btn && menu){ btn.addEventListener('click',()=>menu.classList.toggle('open')); }
  const defaultMsg = 'Halo Global Notebook Center, saya ingin bertanya...';
  document.querySelectorAll('.wa-float,[data-wa-default]').forEach(a=>{ a.href = waLink(defaultMsg); });
  const yr = document.getElementById('yr'); if(yr) yr.textContent = new Date().getFullYear();
});
