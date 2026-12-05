// src/customMusic.ts - 自分の好きな曲を入れる機能
// 保存は IndexedDB (曲は localStorage には入らないので)
// 再生は HTML Audio (Phaser の BGM とは別)。元のBGMと重なる時は、元のミュートボタンで止めてね

export interface CustomSong { id: string; name: string; blob: Blob; }

const DB = 'utau-no-life-music-db';
const STORE = 'songs';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE, { keyPath: 'id' }); };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function dbAll(): Promise<CustomSong[]> {
  const db = await openDb();
  const v = await new Promise<any[]>((res, rej) => { const tx = db.transaction(STORE, 'readonly'); const r = tx.objectStore(STORE).getAll(); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  db.close(); return v as CustomSong[];
}
async function dbPut(s: CustomSong) { const db = await openDb(); await new Promise<void>((res, rej) => { const tx = db.transaction(STORE, 'readwrite'); tx.objectStore(STORE).put(s); tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error); }); db.close(); }
async function dbDel(id: string) { const db = await openDb(); await new Promise<void>((res, rej) => { const tx = db.transaction(STORE, 'readwrite'); tx.objectStore(STORE).delete(id); tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error); }); db.close(); }

export function initCustomMusic(opts?: { onCustomPlay?: () => void; onCustomStop?: () => void }) {
  const audio = new Audio();
  audio.loop = true;
  audio.preload = 'auto';
  let songs: CustomSong[] = [];
  let currentId: string | null = null;
  let currentUrl: string | null = null;

  // --- フローティングボタン + パネル (AppUI を触らずに main から生やす) ---
  const btn = document.createElement('button');
  btn.textContent = '♪ 曲';
  btn.type = 'button';
  Object.assign(btn.style, { position: 'fixed', right: '12px', bottom: '12px', zIndex: '9999', padding: '8px 12px', borderRadius: '999px', border: 'none', background: '#ff8fb2', color: '#fff', fontWeight: '700', fontSize: '14px', boxShadow: '0 4px 12px rgba(0,0,0,.2)' });
  document.body.appendChild(btn);

  const panel = document.createElement('div');
  panel.style.cssText = 'position:fixed;right:12px;bottom:52px;z-index:9999;width:250px;max-height:60vh;overflow:auto;background:#fff;border-radius:16px;padding:12px;box-shadow:0 8px 24px rgba(0,0,0,.25);display:none;font-size:13px;color:#5b3a3a;';
  panel.innerHTML = `
    <div style="font-weight:800;margin-bottom:8px;">♪ 好きな曲</div>
    <div style="font-size:11px;opacity:.7;margin-bottom:8px;">mp3 / m4a / wav / ogg が入れられるよ。タブを閉じても残るよ。</div>
    <label style="display:block;background:#fff0f4;border:1.5px dashed #ff8fb2;border-radius:10px;padding:10px;text-align:center;cursor:pointer;">＋ 曲を追加する<input type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg" style="display:none;"></label>
    <div class="song-list" style="margin-top:10px;display:flex;flex-direction:column;gap:6px;"></div>
    <div style="margin-top:10px;display:flex;gap:6px;align-items:center;"><span>音量</span><input type="range" min="0" max="1" step="0.05" value="0.7" style="flex:1;"><button type="button" class="stop-btn" style="padding:4px 10px;border-radius:999px;border:1px solid #ddd;background:#fff;">止める</button></div>
    <div style="font-size:11px;opacity:.6;margin-top:8px;">※ 再生中は元のBGMが止まって、こっちがBGMになるよ。止めたら元のBGMに戻るよ</div>
  `;
  document.body.appendChild(panel);
  const fileInput = panel.querySelector('input[type="file"]') as HTMLInputElement;
  const listEl = panel.querySelector('.song-list') as HTMLDivElement;
  const volEl = panel.querySelector('input[type="range"]') as HTMLInputElement;
  const stopBtn = panel.querySelector('.stop-btn') as HTMLButtonElement;
  audio.volume = 0.7;

  btn.addEventListener('click', () => { panel.style.display = panel.style.display === 'none' ? 'block' : 'none'; });
  volEl.addEventListener('input', () => { audio.volume = Number(volEl.value); });
  const stopCustom = () => { audio.pause(); currentId = null; opts?.onCustomStop?.(); render(); };
  stopBtn.addEventListener('click', stopCustom);

  function play(song: CustomSong) {
    if (currentUrl) URL.revokeObjectURL(currentUrl);
    currentUrl = URL.createObjectURL(song.blob);
    currentId = song.id;
    audio.src = currentUrl;
    opts?.onCustomPlay?.();
    void audio.play().catch(() => { /* iPhone はタップが必要なので、ボタン押した直後なら鳴るよ */ });
    render();
  }
  function render() {
    listEl.innerHTML = songs.length === 0 ? '<div style="opacity:.6;">まだ曲がないよ</div>' : '';
    for (const s of songs) {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;gap:6px;align-items:center;background:#fff8fa;border-radius:10px;padding:6px 8px;';
      const isPlaying = s.id === currentId && !audio.paused;
      row.innerHTML = `<span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${isPlaying ? '▶ ' : ''}${s.name}</span><button type="button" class="play">再生</button><button type="button" class="del">×</button>`;
      row.querySelector('.play')!.addEventListener('click', () => { if (s.id === currentId && !audio.paused) { stopCustom(); } else play(s); });
      row.querySelector('.del')!.addEventListener('click', async () => { await dbDel(s.id); if (s.id === currentId) { audio.pause(); currentId = null; opts?.onCustomStop?.(); } songs = songs.filter(x => x.id !== s.id); render(); });
      listEl.appendChild(row);
    }
  }
  fileInput.addEventListener('change', async () => {
    const f = fileInput.files?.[0]; if (!f) return;
    const song: CustomSong = { id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, name: f.name.replace(/\.(mp3|m4a|wav|ogg)$/i, ''), blob: f };
    await dbPut(song); songs.push(song); fileInput.value = ''; render(); play(song);
  });
  void dbAll().then(v => { songs = v; render(); });
}
