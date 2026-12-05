// src/i18n.ts - うたうのライフ 多言語対応
// 18言語全部を一気に完璧に訳すのはむずいので、こうしてあるよ:
// - JA / EN は全部訳す (ベース)
// - 他の言語はタイトル・ボタンだけ訳して、セリフは EN にフォールバックする
// - あとから1言語ずつ足していける形

export type Lang = 'JA' | 'EN' | 'EN-US' | 'KO' | 'ZH-CN' | 'ZH-TW' | 'ZH-HK' | 'RU' | 'PT' | 'ES' | 'FR' | 'IT' | 'DE' | 'PL' | 'TR' | 'VI' | 'FIL' | 'TH';

export const LANGS: Array<{ code: Lang; label: string }> = [
  { code: 'JA', label: '🇯🇵 JA' },
  { code: 'EN', label: '🇬🇧 EN' },
  { code: 'EN-US', label: '🇺🇸 EN-US' },
  { code: 'KO', label: '🇰🇷 KO' },
  { code: 'ZH-CN', label: '🇨🇳 ZH-CN' },
  { code: 'ZH-TW', label: '🇹🇼 ZH-TW' },
  { code: 'ZH-HK', label: '🇭🇰 ZH-HK' },
  { code: 'RU', label: '🇷🇺 RU' },
  { code: 'PT', label: '🇵🇹 PT' },
  { code: 'ES', label: '🇪🇸 ES' },
  { code: 'FR', label: '🇫🇷 FR' },
  { code: 'IT', label: '🇮🇹 IT' },
  { code: 'DE', label: '🇩🇪 DE' },
  { code: 'PL', label: '🇵🇱 PL' },
  { code: 'TR', label: '🇹🇷 TR' },
  { code: 'VI', label: '🇻🇳 VI' },
  { code: 'FIL', label: '🇵🇭 FIL' },
  { code: 'TH', label: '🇹🇭 TH' },
];

type Dict = Record<string, string>;

const JA: Dict = {
  title: 'うたうのライフ',
  badge: 'あなたの好きなキャラクター',
  desc: 'OCやFAキャラクターのパーツPNGや家具を箱庭のお部屋に並べて、なでたり、ごはんをあげたり、写真撮影を楽しめるツールです。',
  play: 'あそぶ',
  mode_move: 'うごかす', mode_pet: 'なでる', mode_feed: 'ごはん', mode_photo: 'しゃしん',
  pet_happy: 'なでなでうれしい♪', pet_warm: 'えへへ、ぽかぽか♡', pet_thanks: 'わぁ、なでてくれた！', pet_good: 'ごきげん〜✨',
  feed_yum: 'もぐもぐ…おいしい！', feed_sweet: 'あまくてしあわせ〜♪', feed_thanks: 'ごちそうさま♡', feed_cheek: 'ほっぺが落ちそう✨',
  feed_spicy: '辛っ！でも美味しい〜🔥', feed_sour: 'すっぱ〜！でも美味しい♪',
  lonely: '寂しかったよ〜！', arrived: 'ついたよ♪', levelup: 'レベルアップ！ Lv.{lv} になったよ♪', levelmax: 'レベルMAX！ Lv.10 になったよ♪',
  music_title: '♪ 好きな曲', music_add: '＋ 曲を追加する', music_stop: '止める', music_empty: 'まだ曲がないよ',
};

const EN: Dict = {
  title: 'Utauno Life',
  badge: 'Your Favorite Character',
  desc: 'Place your OC / FA character part PNGs and furniture in a tiny room, pet them, feed them, and take photos.',
  play: 'Play',
  mode_move: 'Move', mode_pet: 'Pet', mode_feed: 'Feed', mode_photo: 'Photo',
  pet_happy: 'Happy pets♪', pet_warm: 'Hehe, so warm♡', pet_thanks: 'Wow, you petted me!', pet_good: 'Feeling good〜✨',
  feed_yum: 'Nom nom… yummy!', feed_sweet: 'So sweet and happy〜♪', feed_thanks: 'Thank you♡', feed_cheek: 'My cheeks might fall off✨',
  feed_spicy: 'Spicy! But yummy〜🔥', feed_sour: 'Sour〜! But yummy♪',
  lonely: 'I missed you!', arrived: 'I\'m here♪', levelup: 'Level up! Now Lv.{lv}♪', levelmax: 'LEVEL MAX! Now Lv.10♪',
  music_title: '♪ Your Songs', music_add: '+ Add a song', music_stop: 'Stop', music_empty: 'No songs yet',
};

// 他の言語はまずタイトル・ボタンだけ。セリフは EN にフォールバックするよ
const PARTIAL: Partial<Record<Lang, Dict>> = {
  KO: { title: '우타우노 라이프', badge: '좋아하는 캐릭터', desc: 'OC / FA 캐릭터 파츠 PNG와 가구를 작은 방에 놓고, 쓰다듬고, 밥을 주고, 사진을 찍을 수 있는 도구입니다.', play: '놀기', mode_move: '이동', mode_pet: '쓰다듬기', mode_feed: '밥', mode_photo: '사진' },
  'ZH-CN': { title: '歌之生活', badge: '你喜欢的角色', desc: '把OC / FA角色的部件PNG和家具摆进小房间，可以抚摸、喂食、拍照的工具。', play: '开始玩', mode_move: '移动', mode_pet: '抚摸', mode_feed: '喂食', mode_photo: '拍照' },
  'ZH-TW': { title: '歌之生活', badge: '你喜歡的角色', desc: '把OC / FA角色的部件PNG和家具擺進小房間，可以撫摸、餵食、拍照的工具。', play: '開始玩', mode_move: '移動', mode_pet: '撫摸', mode_feed: '餵食', mode_photo: '拍照' },
  'ZH-HK': { title: '歌之生活', badge: '你鍾意嘅角色', desc: '將OC / FA角色部件PNG同家具擺入細房，可以摸、餵食、影相嘅工具。', play: '開始玩', mode_move: '移動', mode_pet: '摸', mode_feed: '餵食', mode_photo: '影相' },
  RU: { title: 'Жизнь Утауно', badge: 'Твой любимый персонаж', desc: 'Расставь PNG-части OC / FA персонажа и мебель в крошечной комнате, гладь, корми и фотографируй.', play: 'Играть', mode_move: 'Двигать', mode_pet: 'Гладить', mode_feed: 'Кормить', mode_photo: 'Фото' },
  PT: { title: 'Vida da Utauno', badge: 'Seu personagem favorito', desc: 'Coloque PNGs de partes do seu personagem OC / FA e móveis num quartinho, faça carinho, alimente e tire fotos.', play: 'Jogar', mode_move: 'Mover', mode_pet: 'Carinho', mode_feed: 'Alimentar', mode_photo: 'Foto' },
  ES: { title: 'La vida de Utauno', badge: 'Tu personaje favorito', desc: 'Coloca los PNG de partes de tu personaje OC / FA y muebles en un cuartito, acarícialo, dale de comer y haz fotos.', play: 'Jugar', mode_move: 'Mover', mode_pet: 'Acariciar', mode_feed: 'Comida', mode_photo: 'Foto' },
  FR: { title: 'La vie d\'Utauno', badge: 'Ton personnage préféré', desc: 'Place les PNG de ton personnage OC / FA et des meubles dans une petite chambre, caresse-le, nourris-le et prends des photos.', play: 'Jouer', mode_move: 'Déplacer', mode_pet: 'Caresser', mode_feed: 'Nourrir', mode_photo: 'Photo' },
  IT: { title: 'La vita di Utauno', badge: 'Il tuo personaggio preferito', desc: 'Metti i PNG delle parti del tuo personaggio OC / FA e i mobili in una stanzetta, accarezzalo, dagli da mangiare e fai foto.', play: 'Gioca', mode_move: 'Sposta', mode_pet: 'Accarezza', mode_feed: 'Cibo', mode_photo: 'Foto' },
  DE: { title: 'Utauno Life', badge: 'Dein Lieblingscharakter', desc: 'Stelle PNG-Teile deines OC / FA Charakters und Möbel in ein winziges Zimmer, streichle, füttere und fotografiere ihn.', play: 'Spielen', mode_move: 'Bewegen', mode_pet: 'Streicheln', mode_feed: 'Füttern', mode_photo: 'Foto' },
  PL: { title: 'Życie Utauno', badge: 'Twoja ulubiona postać', desc: 'Ustaw PNG części twojej postaci OC / FA i meble w malutkim pokoju, głaskaj, karm i rób zdjęcia.', play: 'Graj', mode_move: 'Przesuń', mode_pet: 'Głaskaj', mode_feed: 'Karm', mode_photo: 'Zdjęcie' },
  TR: { title: 'Utauno\'nun Hayatı', badge: 'En Sevdiğin Karakter', desc: 'OC / FA karakterinin parça PNG\'lerini ve mobilyaları minik odaya diz, sev, besle ve fotoğraf çek.', play: 'Oyna', mode_move: 'Taşı', mode_pet: 'Sev', mode_feed: 'Besle', mode_photo: 'Fotoğraf' },
  VI: { title: 'Cuộc sống của Utauno', badge: 'Nhân vật yêu thích của bạn', desc: 'Đặt PNG các bộ phận nhân vật OC / FA và nội thất vào phòng nhỏ, vuốt ve, cho ăn và chụp ảnh.', play: 'Chơi', mode_move: 'Di chuyển', mode_pet: 'Vuốt ve', mode_feed: 'Cho ăn', mode_photo: 'Ảnh' },
  FIL: { title: 'Buhay ni Utauno', badge: 'Paborito mong character', desc: 'Ilagay ang PNG parts ng OC / FA character mo at furniture sa maliit na kwarto, lambingin, pakainin, at picturan.', play: 'Maglaro', mode_move: 'Galaw', mode_pet: 'Lambing', mode_feed: 'Pakain', mode_photo: 'Litrat' },
  TH: { title: 'ชีวิตของอุทาอุโนะ', badge: 'ตัวละครที่เธอชอบ', desc: 'วาง PNG ชิ้นส่วนตัวละคร OC / FA และเฟอร์นิเจอร์ในห้องเล็กๆ ลูบ ให้อาหาร และถ่ายรูปได้', play: 'เล่น', mode_move: 'ย้าย', mode_pet: 'ลูบ', mode_feed: 'ให้อาหาร', mode_photo: 'ถ่ายรูป' },
  'EN-US': { title: 'Utauno Life', badge: 'Your Favorite Character', desc: 'Place your OC / FA character part PNGs and furniture in a tiny room, pet them, feed them, and take photos.', play: 'Play', mode_move: 'Move', mode_pet: 'Pet', mode_feed: 'Feed', mode_photo: 'Photo' },
};

let current: Lang = 'JA';
export function setLang(l: Lang) { current = l; try { localStorage.setItem('utauno-lang', l); } catch {} }
export function getLang(): Lang { return current; }
export function initLang(): Lang {
  try { const s = localStorage.getItem('utauno-lang') as Lang | null; if (s && LANGS.some(x => x.code === s)) current = s; } catch {}
  if (current === 'JA') { const nav = navigator.language?.toLowerCase() ?? ''; if (nav.startsWith('ko')) current = 'KO'; else if (nav.startsWith('zh-tw') || nav.startsWith('zh-hk')) current = nav.startsWith('zh-hk') ? 'ZH-HK' : 'ZH-TW'; else if (nav.startsWith('zh')) current = 'ZH-CN'; else if (nav.startsWith('en-us')) current = 'EN-US'; else if (nav.startsWith('en')) current = 'EN'; }
  return current;
}
export function t(key: string, params?: Record<string, string | number>): string {
  const d = current === 'JA' ? JA : current === 'EN' || current === 'EN-US' ? EN : { ...EN, ...(PARTIAL[current] ?? {}) };
  let s = d[key] ?? EN[key] ?? JA[key] ?? key;
  if (params) for (const [k, v] of Object.entries(params)) s = s.replace(`{${k}}`, String(v));
  return s;
}
