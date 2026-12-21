import { db } from '../firebase';
import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';

const SETTINGS_DOC = doc(db, 'settings', 'store');

export const DEFAULT_STORE_SETTINGS = {
  hariBuka: 'Senin–Kamis & Sabtu–Minggu',
  jamBuka: '15.00 – 20.00 WIB',
  hariLibur: 'Jumat',
  alamat: 'Jl. H. Aba, RT.006/RW.003, Panunggangan Utara, Kec. Pinang, Kota Tangerang, Banten 15143',
  teleponTampil: '0896-6375-8497 / +62 896-6732-9000',
  waOrder: '6289667329000',
  ongkir: 20000,
  grabUrl: 'https://app.grab.com/s/Fm1c6ymA',
  gojekUrl: 'https://gofood.link/a/Rdz2Hzw',
  shopeeUrl: 'https://spf.shopee.co.id/7Ag45cw1UK',
  isClosed: false,
  closedMessage: 'Maaf, hari ini kami sedang tutup. Silakan pesan lagi besok ya!'
};

export function subscribeStoreSettings(callback) {
  return onSnapshot(
    SETTINGS_DOC,
    (snapshot) => callback({ ...DEFAULT_STORE_SETTINGS, ...(snapshot.data() || {}) }),
    () => callback(DEFAULT_STORE_SETTINGS)
  );
}

export async function saveStoreSettings(settings) {
  const digits = String(settings.waOrder || '').replace(/\D/g, '');

  await setDoc(
    SETTINGS_DOC,
    {
      ...settings,
      waOrder: digits.startsWith('0') ? `62${digits.slice(1)}` : digits,
      ongkir: Number(settings.ongkir || 0),
      isClosed: Boolean(settings.isClosed),
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );
}
