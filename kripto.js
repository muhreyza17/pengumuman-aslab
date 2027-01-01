const enc = new TextEncoder();
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b)));
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
// Satu NRP menghasilkan ID pencarian dan kunci dekripsi
async function turunkan(nrp, salt) {
  const dasar = await crypto.subtle.importKey('raw', enc.encode(nrp.trim().toLowerCase()), 'PBKDF2', false, ['deriveBits']);
  const bit = await crypto.subtle.deriveBits({name:'PBKDF2', hash:'SHA-256', salt:unb64(salt), iterations:150000}, dasar, 512);
  return {
    id: b64(bit.slice(0, 32)),
    kunci: await crypto.subtle.importKey('raw', bit.slice(32), 'AES-GCM', false, ['encrypt','decrypt'])
  };
}
async function kunciData(nrp, salt, obj) {
  const {id, kunci} = await turunkan(nrp, salt);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const teks = JSON.stringify(obj);
  // panjang disamakan agar lolos/tidak lolos tidak bisa ditebak dari ukuran
  const isi = await crypto.subtle.encrypt({name:'AES-GCM', iv}, kunci, enc.encode(teks.padEnd(Math.ceil(teks.length / 1024) * 1024)));
  return [id, {iv:b64(iv), isi:b64(isi)}];
}
async function bukaData(nrp, data) {
  const {id, kunci} = await turunkan(nrp, data.salt);
  const r = data.peserta[id];
  if (!r) return null;
  const isi = await crypto.subtle.decrypt({name:'AES-GCM', iv:unb64(r.iv)}, kunci, unb64(r.isi));
  return JSON.parse(new TextDecoder().decode(isi));
}
