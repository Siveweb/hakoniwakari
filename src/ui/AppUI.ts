import {
  ACCESSORY_PRESETS,
  ALL_SPRITE_PRESETS,
  BODY_PRESETS,
  EXPRESSION_SLOTS,
  EYES_PRESETS,
  FLOOR_PRESETS,
  FOOD_PRESETS,
  FURNITURE_PRESETS,
  HAIR_PRESETS,
  MOTION_LABELS,
  PART_LAYER_NAME_PRESETS,
  PHOTO_STICKERS,
  WALLPAPER_PRESETS,
} from '../catalog';
import {
  formatPg2vFilename,
  getDefaultPg2vBaseName,
  parseAndValidatePg2v,
  serializePg2v,
} from '../pg2v';
import { RoomScene } from '../scenes/RoomScene';
import type { ExpressionType, MotionType, PartSlot, PhotoFrameType, RoomItemData } from '../types';

type DrawerTab = 'chara' | 'decor' | 'motion' | 'care';

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export class AppUI {
  private scene: RoomScene;
  private root: HTMLElement;
  private photoModal: HTMLElement;
  private toastEl: HTMLElement;

  private activeTab: DrawerTab = 'chara';
  private drawerCollapsed = false;
  private customUploadSlot: PartSlot = 'body';
  private pendingExpressionSlot: ExpressionType = 'normal';
  private pendingNewLayerName = '';
  private pendingReplaceLayerId: string | null = null;
  private pendingExportFilename = getDefaultPg2vBaseName();
  private pg2vFeedback: { type: 'success' | 'error'; message: string } | null = null;
  private lastExport: { filename: string; json: string; blobUrl: string | null } | null = null;
  private partLayerAddMode: 'single' | 'batch' = 'single';
  private editingLayerId: string | null = null;
  private isAdjustingSlider = false;
  private isEditingText = false;
  private toastTimer = 0;

  // Persistent hidden file inputs
  private partLayerAddInput!: HTMLInputElement;
  private partLayerReplaceInput!: HTMLInputElement;
  private customPartInput!: HTMLInputElement;
  private faceExpressionInput!: HTMLInputElement;
  private customWallInput!: HTMLInputElement;
  private customFloorInput!: HTMLInputElement;
  private pg2vImportInput!: HTMLInputElement;

  constructor(scene: RoomScene) {
    this.scene = scene;
    this.root = document.getElementById('ui-overlay')!;
    this.photoModal = document.getElementById('photo-modal')!;
    this.toastEl = document.getElementById('toast-msg')!;

    this.createHiddenFileInputs();
    this.render();
    this.scene.onStateChange(() => {
      if (!this.isAdjustingSlider && !this.isEditingText) {
        this.render();
      }
    });
    this.scene.onExpressionChange(() => {
      this.updateLiveExpressionBadges();
    });
  }

  private updateLiveExpressionBadges(): void {
    const curExpr = this.scene.getCurrentExpression();
    this.root.querySelectorAll<HTMLElement>('[data-expr-card]').forEach((card) => {
      const slot = card.dataset.exprCard as ExpressionType;
      const isLive = curExpr === slot;
      card.classList.toggle('is-live', isLive);
      const existingTag = card.querySelector('.expr-live-tag');
      if (isLive && !existingTag) {
        const tag = document.createElement('span');
        tag.className = 'expr-live-tag';
        tag.textContent = '表示中';
        card.appendChild(tag);
      } else if (!isLive && existingTag) {
        existingTag.remove();
      }
    });
  }

  public showToast(msg: string): void {
    this.toastEl.textContent = msg;
    this.toastEl.classList.add('visible');
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove('visible');
    }, 2400);
  }

  private createHiddenFileInputs(): void {
    this.partLayerAddInput = document.createElement('input');
    this.partLayerAddInput.type = 'file';
    this.partLayerAddInput.accept = 'image/png,image/jpeg,image/webp';
    this.partLayerAddInput.multiple = true;
    this.partLayerAddInput.className = 'hidden-input';
    this.partLayerAddInput.onchange = async () => {
      const files = Array.from(this.partLayerAddInput.files ?? []);
      this.partLayerAddInput.value = '';
      if (files.length === 0) return;

      const typedName = this.pendingNewLayerName.trim();
      if (this.partLayerAddMode === 'single' && files.length === 1) {
        const file = files[0];
        const dataUrl = await this.readImageAsDataUrl(file, 768);
        const fallbackName = file.name.replace(/\.[^.]+$/, '').slice(0, 20) || 'パーツ';
        const label = typedName || fallbackName;
        this.pendingNewLayerName = '';
        await this.scene.addPartLayer(label, dataUrl);
        this.showToast(`レイヤー「${label}」を追加しました！`);
      } else {
        const entries: Array<{ label: string; dataUrl: string }> = [];
        for (let i = 0; i < files.length; i++) {
          const file = files[i];
          const dataUrl = await this.readImageAsDataUrl(file, 768);
          const fileLabel = file.name.replace(/\.[^.]+$/, '').slice(0, 20) || `パーツ${i + 1}`;
          const label = i === 0 && typedName && this.partLayerAddMode === 'single' ? typedName : fileLabel;
          entries.push({ label, dataUrl });
        }
        this.pendingNewLayerName = '';
        const count = await this.scene.addPartLayersBatch(entries);
        this.showToast(`${count}個のパーツレイヤーを追加しました！`);
      }
    };

    this.partLayerReplaceInput = document.createElement('input');
    this.partLayerReplaceInput.type = 'file';
    this.partLayerReplaceInput.accept = 'image/png,image/jpeg,image/webp';
    this.partLayerReplaceInput.className = 'hidden-input';
    this.partLayerReplaceInput.onchange = async () => {
      const file = this.partLayerReplaceInput.files?.[0];
      this.partLayerReplaceInput.value = '';
      const targetId = this.pendingReplaceLayerId;
      this.pendingReplaceLayerId = null;
      if (!file || !targetId) return;

      const dataUrl = await this.readImageAsDataUrl(file, 768);
      const label = file.name.replace(/\.[^.]+$/, '').slice(0, 20);
      await this.scene.replacePartLayerImage(targetId, dataUrl, label);
      const item = this.scene.getItems().find((it) => it.id === targetId);
      this.showToast(`「${item?.label ?? label}」のPNGを設定しました！`);
    };

    this.customPartInput = document.createElement('input');
    this.customPartInput.type = 'file';
    this.customPartInput.accept = 'image/png,image/jpeg,image/webp';
    this.customPartInput.className = 'hidden-input';
    this.customPartInput.onchange = async () => {
      const file = this.customPartInput.files?.[0];
      this.customPartInput.value = '';
      if (!file) return;
      const selectEl = document.getElementById('upload-slot-select') as HTMLSelectElement | null;
      const slot = (selectEl?.value as PartSlot) || this.customUploadSlot || 'body';
      this.customUploadSlot = slot;
      const dataUrl = await this.readImageAsDataUrl(file, 768);
      const label = file.name.replace(/\.[^.]+$/, '').slice(0, 14) || 'カスタム';
      await this.scene.addCustomItem(label, slot, dataUrl);
      if (slot === 'body' || slot === 'custom') {
        this.showToast(`「${label}」が遊びに来たよ！`);
      } else if (slot === 'part') {
        this.showToast(`レイヤー「${label}」を追加しました！`);
      } else if (slot === 'face') {
        this.showToast(`「${label}」を顔全体（通常）に設定しました！`);
      } else {
        this.showToast(`「${label}」をお部屋に追加しました！`);
      }
    };

    this.faceExpressionInput = document.createElement('input');
    this.faceExpressionInput.type = 'file';
    this.faceExpressionInput.accept = 'image/png,image/jpeg,image/webp';
    this.faceExpressionInput.className = 'hidden-input';
    this.faceExpressionInput.onchange = async () => {
      const file = this.faceExpressionInput.files?.[0];
      this.faceExpressionInput.value = '';
      if (!file) return;
      const exprType = this.pendingExpressionSlot;
      const dataUrl = await this.readImageAsDataUrl(file, 768);
      const label = file.name.replace(/\.[^.]+$/, '').slice(0, 14) || exprType;
      await this.scene.setFaceExpression(exprType, dataUrl, label);
      const meta = EXPRESSION_SLOTS.find((e) => e.type === exprType);
      this.showToast(`「${meta?.label ?? exprType}」の顔全体PNGを設定しました！`);
    };

    this.customWallInput = document.createElement('input');
    this.customWallInput.type = 'file';
    this.customWallInput.accept = 'image/png,image/jpeg,image/webp';
    this.customWallInput.className = 'hidden-input';
    this.customWallInput.onchange = async () => {
      const file = this.customWallInput.files?.[0];
      this.customWallInput.value = '';
      if (!file) return;
      const dataUrl = await this.readImageAsDataUrl(file, 1280);
      await this.scene.setWallpaper(`custom_wall_${Date.now()}`, dataUrl);
      this.showToast('カスタム壁紙に変更しました！');
    };

    this.customFloorInput = document.createElement('input');
    this.customFloorInput.type = 'file';
    this.customFloorInput.accept = 'image/png,image/jpeg,image/webp';
    this.customFloorInput.className = 'hidden-input';
    this.customFloorInput.onchange = async () => {
      const file = this.customFloorInput.files?.[0];
      this.customFloorInput.value = '';
      if (!file) return;
      const dataUrl = await this.readImageAsDataUrl(file, 1024);
      await this.scene.setFloor(`custom_floor_${Date.now()}`, dataUrl);
      this.showToast('カスタム床に変更しました！');
    };

    this.pg2vImportInput = document.createElement('input');
    this.pg2vImportInput.type = 'file';
    // Omit restrictive accept attribute so Safari/iOS Files never greys out custom .pg2v files
    this.pg2vImportInput.className = 'hidden-input';
    this.pg2vImportInput.onchange = async () => {
      const file = this.pg2vImportInput.files?.[0];
      this.pg2vImportInput.value = '';
      if (!file) return;
      try {
        this.revokeLastExportUrl();
        this.lastExport = null;
        const text = await this.readFileAsText(file);
        const result = parseAndValidatePg2v(text);
        if (!result.ok) {
          this.pg2vFeedback = { type: 'error', message: result.error };
          this.showToast(result.error);
          this.render();
          return;
        }
        this.editingLayerId = null;
        this.isEditingText = false;
        const importedStem = file.name.replace(/(\.pg2v)+(\.(json|txt))?$/i, '').trim();
        if (importedStem) {
          this.pendingExportFilename = importedStem;
        }
        await this.scene.loadRoomData(result.data);
        const detail =
          result.stats.expressionCount > 0
            ? `（パーツ等 ${result.stats.itemCount}個 / 感情差分 ${result.stats.expressionCount}種）`
            : `（パーツ等 ${result.stats.itemCount}個）`;
        this.pg2vFeedback = {
          type: 'success',
          message: `「${file.name}」を読み込みました${detail}`,
        };
        this.showToast(`「${file.name}」を読み込みました！`);
        this.render();
        this.root.querySelector('.pg2v-feedback')?.scrollIntoView({ block: 'nearest' });
      } catch {
        const errMsg = 'ファイルの読み込みに失敗しました';
        this.pg2vFeedback = { type: 'error', message: errMsg };
        this.showToast(errMsg);
        this.render();
        this.root.querySelector('.pg2v-feedback')?.scrollIntoView({ block: 'nearest' });
      }
    };

    document.body.append(
      this.partLayerAddInput,
      this.partLayerReplaceInput,
      this.customPartInput,
      this.faceExpressionInput,
      this.customWallInput,
      this.customFloorInput,
      this.pg2vImportInput
    );
  }

  private readImageAsDataUrl(file: File, maxDim: number): Promise<string> {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const rawUrl = String(reader.result || '');
        const img = new Image();
        img.onload = () => {
          if (img.width <= maxDim && img.height <= maxDim) {
            resolve(rawUrl);
            return;
          }
          const scale = maxDim / Math.max(img.width, img.height);
          const cw = Math.round(img.width * scale);
          const ch = Math.round(img.height * scale);
          const canvas = document.createElement('canvas');
          canvas.width = cw;
          canvas.height = ch;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, cw, ch);
          resolve(canvas.toDataURL(file.type === 'image/jpeg' ? 'image/jpeg' : 'image/png', 0.9));
        };
        img.onerror = () => resolve(rawUrl);
        img.src = rawUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  private readFileAsText(file: File): Promise<string> {
    if (typeof file.text === 'function') {
      return file.text();
    }
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result ?? ''));
      reader.onerror = () => reject(reader.error ?? new Error('File read failed'));
      reader.readAsText(file);
    });
  }

  private revokeLastExportUrl(): void {
    if (this.lastExport?.blobUrl) {
      const oldUrl = this.lastExport.blobUrl;
      this.lastExport.blobUrl = null;
      window.setTimeout(() => {
        try {
          URL.revokeObjectURL(oldUrl);
        } catch {
          // Ignore revoke failures
        }
      }, 10000);
    }
  }

  private buildPg2vDataUrl(json: string, mime = 'application/octet-stream'): string {
    return `data:${mime};charset=utf-8,${encodeURIComponent(json)}`;
  }

  private canSharePg2vFile(filename: string): boolean {
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function' || typeof File === 'undefined') {
      return false;
    }
    if (typeof navigator.canShare === 'function') {
      try {
        const probe = new File([''], filename, { type: 'application/octet-stream' });
        return navigator.canShare({ files: [probe] });
      } catch {
        return false;
      }
    }
    return false;
  }

  private async copyTextToClipboard(text: string): Promise<boolean> {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fall through to execCommand fallback
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', 'true');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      ta.style.top = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }

  private exportPg2v(): void {
    const inputEl = document.getElementById('input-export-filename') as HTMLInputElement | null;
    if (inputEl) {
      this.pendingExportFilename = inputEl.value;
    }
    const filename = formatPg2vFilename(this.pendingExportFilename);
    const data = this.scene.getRoomData();
    const json = serializePg2v(data);

    this.revokeLastExportUrl();

    let persistentBlobUrl: string | null = null;
    let tempBlobUrl: string | null = null;
    try {
      // Use application/octet-stream so Safari does not preview JSON inline or append .json
      const blob = new Blob([json], { type: 'application/octet-stream' });
      if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
        persistentBlobUrl = URL.createObjectURL(blob);
        tempBlobUrl = URL.createObjectURL(blob);
      }
    } catch {
      persistentBlobUrl = null;
      tempBlobUrl = null;
    }

    this.lastExport = {
      filename,
      json,
      blobUrl: persistentBlobUrl,
    };

    let triggeredDownload = false;
    const downloadHref = tempBlobUrl ?? this.buildPg2vDataUrl(json);
    try {
      const a = document.createElement('a');
      a.href = downloadHref;
      a.download = filename;
      a.rel = 'noopener';
      a.style.position = 'fixed';
      a.style.left = '-9999px';
      a.style.top = '-9999px';
      a.style.opacity = '0';
      a.style.pointerEvents = 'none';
      document.body.appendChild(a);
      a.click();
      triggeredDownload = true;
      // Keep the anchor and object URL alive long enough for Safari's async download pipeline / prompt
      window.setTimeout(() => {
        a.remove();
        if (tempBlobUrl) {
          try {
            URL.revokeObjectURL(tempBlobUrl);
          } catch {
            // Ignore revoke failures
          }
        }
      }, 10000);
    } catch {
      triggeredDownload = false;
      if (tempBlobUrl) {
        const toRevoke = tempBlobUrl;
        window.setTimeout(() => {
          try {
            URL.revokeObjectURL(toRevoke);
          } catch {
            // Ignore revoke failures
          }
        }, 10000);
      }
    }

    if (!triggeredDownload) {
      try {
        window.open(this.buildPg2vDataUrl(json), '_blank', 'noopener');
      } catch {
        // Fallback links in the feedback card remain clickable
      }
    }

    this.isEditingText = false;
    this.scene.audio.playSfx('place');
    this.pg2vFeedback = {
      type: 'success',
      message: `「${filename}」を書き出しました！（ダウンロードが始まらない場合は下のボタンから保存できます）`,
    };
    this.showToast(`「${filename}」を書き出しました！`);
    this.render();
    this.root.querySelector('.pg2v-feedback')?.scrollIntoView({ block: 'nearest' });
  }

  private async openPhotoSnapshot(): Promise<void> {
    const dataUrl = await this.scene.captureSnapshot();
    if (!dataUrl) {
      this.showToast('写真の撮影に失敗しました');
      return;
    }

    this.photoModal.innerHTML = `
      <div class="photo-modal-card">
        <div class="section-title" style="width:100%;font-size:15px;">
          <span>📷 とれたての一枚！</span>
          <button id="close-photo-modal" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:4px 10px;" type="button">とじる</button>
        </div>
        <img src="${dataUrl}" alt="撮影した写真">
        <div class="btn-row" style="width:100%;">
          <a id="download-photo-link" class="action-btn primary" href="${dataUrl}" download="hakoniwa_photo.png" style="text-decoration:none;">⬇ PNGで保存する</a>
          <button id="retake-photo-btn" class="action-btn" type="button">とりなおす</button>
        </div>
      </div>
    `;
    this.photoModal.classList.add('open');

    document.getElementById('close-photo-modal')?.addEventListener('click', () => {
      this.photoModal.classList.remove('open');
    });
    document.getElementById('retake-photo-btn')?.addEventListener('click', () => {
      this.photoModal.classList.remove('open');
    });
  }

  public render(): void {
    const mode = this.scene.getMode();
    const settings = this.scene.getSettings();
    const selected = this.scene.getSelectedItem();
    const isPhoto = mode === 'photo';

    // Preserve scroll position of drawer body if re-rendering
    const prevScroll = this.root.querySelector('.drawer-body')?.scrollTop ?? 0;

    this.root.innerHTML = `
      <div class="top-bar">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <div class="brand-pill ui-interactive">🏡 箱庭フレンズ</div>
          <div class="mode-group ui-interactive">
            <button data-mode="move" class="pill-btn ${mode === 'move' ? 'active' : ''}" type="button">✋ 並べる</button>
            <button data-mode="pet" class="pill-btn mint ${mode === 'pet' ? 'active' : ''}" type="button">💕 なでる</button>
            <button data-mode="feed" class="pill-btn peach ${mode === 'feed' ? 'active' : ''}" type="button">🍰 ごはん</button>
          </div>
        </div>

        <div class="utility-group ui-interactive">
          <button id="btn-group-move" class="icon-pill" type="button" title="キャラ全体をまとめて動かすか切り替えます">
            ${settings.groupMoveCharacter ? '🧸 キャラまとめて' : '🧩 パーツ個別'}
          </button>
          <button id="btn-photo-mode" class="icon-pill photo-btn" type="button">
            ${isPhoto ? '↩ お部屋に戻る' : '📷 写真モード'}
          </button>
          <button id="btn-mute" class="icon-pill ${settings.muted ? 'muted' : ''}" type="button">
            ${settings.muted ? '🔇 消音' : '🔊 音あり'}
          </button>
          ${
            !isPhoto
              ? `<button id="btn-toggle-drawer" class="icon-pill" type="button">${this.drawerCollapsed ? '🛠 メニュー開く' : '✕ しまう'}</button>`
              : ''
          }
        </div>
      </div>

      ${
        isPhoto
          ? this.renderPhotoBar()
          : `
      <div class="workspace-area">
        <div class="left-status-col">
          <div class="status-badge ui-interactive">
            <div>💖 なかよし度: <strong>${settings.affection}</strong></div>
            <div style="margin-top:3px;color:var(--text-muted);">
              ${
                mode === 'move'
                  ? 'ドラッグで移動 / タップ・なぞりで反応♪'
                  : mode === 'pet'
                  ? 'キャラをなぞったりタップして可愛がろう♪'
                  : 'おやつをタップかキャラへドラッグ！'
              }
            </div>
          </div>
        </div>

        <div class="drawer-shell">
          <div class="drawer-panel ui-interactive ${this.drawerCollapsed ? 'collapsed' : ''}">
            <div class="drawer-tabs">
              <button data-tab="chara" class="tab-btn ${this.activeTab === 'chara' ? 'active' : ''}" type="button">
                <span>👧</span><span>キャラ</span>
              </button>
              <button data-tab="decor" class="tab-btn ${this.activeTab === 'decor' ? 'active' : ''}" type="button">
                <span>🛋️</span><span>部屋・家具</span>
              </button>
              <button data-tab="motion" class="tab-btn ${this.activeTab === 'motion' ? 'active' : ''}" type="button">
                <span>✨</span><span>動き・層</span>
              </button>
              <button data-tab="care" class="tab-btn ${this.activeTab === 'care' ? 'active' : ''}" type="button">
                <span>💾</span><span>お世話・保存</span>
              </button>
            </div>
            <div class="drawer-body">
              ${this.renderTabContent(selected, settings)}
            </div>
          </div>
        </div>
      </div>
      `
      }
    `;

    const drawerBody = this.root.querySelector('.drawer-body');
    if (drawerBody) {
      drawerBody.scrollTop = prevScroll;
    }

    this.bindUIEvents(selected, settings);
  }

  private getLayerPreviewUrl(item: RoomItemData): string | null {
    if (item.customDataUrl) return item.customDataUrl;
    if (item.expressions) {
      const expr = item.expressions.normal ?? Object.values(item.expressions).find(Boolean);
      if (expr?.customDataUrl) return expr.customDataUrl;
    }
    const preset = ALL_SPRITE_PRESETS.find((p) => p.key === item.textureKey);
    return preset?.path ?? null;
  }

  private renderTabContent(selected: ReturnType<RoomScene['getSelectedItem']>, settings: ReturnType<RoomScene['getSettings']>): string {
    if (this.activeTab === 'chara') {
      const items = this.scene.getItems();
      const curEyes = items.find((i) => i.groupTag === 'character' && i.slot === 'eyes')?.textureKey;
      const curHair = items.find((i) => i.groupTag === 'character' && i.slot === 'hair')?.textureKey;
      const curBody = items.find((i) => i.groupTag === 'character' && i.slot === 'body')?.textureKey;
      const faceItem = this.scene.getFaceLayerItem();
      const anchorItem = this.scene.getCharacterAnchorItem();
      const isWandering = (anchorItem ?? faceItem)?.motion.type === 'wander';
      const curExpr = this.scene.getCurrentExpression();
      const layers = this.scene.getCharacterLayers();

      return `
        <div class="section-card">
          <div class="section-title">
            <span>🧩 パーツレイヤー（重ね合わせ）</span>
            <button id="btn-toggle-walk" data-toggle-walk="1" class="action-btn ${isWandering ? 'mint' : ''}" style="flex:0 0 auto;min-width:auto;padding:3px 9px;font-size:11px;" type="button">
              ${isWandering ? '🚶 おさんぽ中' : '🚶 歩かせる'}
            </button>
          </div>
          <div style="font-size:11px;color:var(--text-muted);line-height:1.45;">
            左足・右腕・顔・髪の毛(1)などパーツごとに透過PNGを追加できます。同サイズPNGなら自動でぴったり重なります！
          </div>

          <div class="part-chip-row">
            ${PART_LAYER_NAME_PRESETS.map(
              (name) => `<button data-quick-layer-name="${escapeHtml(name)}" class="part-chip" type="button">＋${escapeHtml(name)}</button>`
            ).join('')}
          </div>

          <input id="new-layer-name" class="cozy-input" type="text" maxlength="24" placeholder="レイヤー名（例: 左足・右腕・髪の毛(1)）" value="${escapeHtml(this.pendingNewLayerName)}">

          <div class="btn-row">
            <button id="btn-add-part-png" class="action-btn primary" style="padding:6px 8px;font-size:11px;" type="button">＋ PNGで追加</button>
            <button id="btn-add-part-batch" class="action-btn" style="padding:6px 8px;font-size:11px;" type="button">📁 複数PNG</button>
            <button id="btn-add-part-empty" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:6px 8px;font-size:11px;" type="button">＋ 空枠</button>
          </div>

          <div class="layer-list">
            ${
              layers.length === 0
                ? `<div style="font-size:11px;color:var(--text-muted);text-align:center;padding:8px 0;">まだパーツレイヤーがありません</div>`
                : layers
                    .map((layer, idx) => {
                      const thumbUrl = this.getLayerPreviewUrl(layer);
                      const isSelected = selected?.id === layer.id;
                      const isHidden = layer.visible === false;
                      const isEmptyPart = layer.slot === 'part' && !layer.customDataUrl;
                      const isAnchor = anchorItem?.id === layer.id;
                      const isEditing = this.editingLayerId === layer.id;
                      return `
                        <div class="layer-row ${isSelected ? 'selected' : ''} ${isHidden ? 'is-hidden' : ''}">
                          <div class="layer-row-top">
                            ${
                              thumbUrl
                                ? `<img class="layer-thumb" src="${thumbUrl}" alt="${escapeHtml(layer.label)}">`
                                : `<div class="layer-thumb-empty">🖼</div>`
                            }
                            <div class="layer-info">
                              ${
                                isEditing
                                  ? `<input data-rename-input="${layer.id}" class="cozy-input" style="padding:3px 6px;font-size:11px;" type="text" maxlength="24" value="${escapeHtml(layer.label)}">`
                                  : `<button data-select-layer="${layer.id}" class="layer-name-btn" type="button" title="クリックで選択">${escapeHtml(layer.label)}</button>`
                              }
                              <div class="layer-meta">
                                ${isAnchor ? '<span class="layer-badge anchor">基準</span>' : ''}
                                ${layer.slot === 'face' ? '<span class="layer-badge face">感情差分</span>' : ''}
                                ${isHidden ? '<span class="layer-badge">非表示</span>' : ''}
                                ${isEmptyPart ? '<span class="layer-badge">PNG未設定</span>' : ''}
                              </div>
                            </div>
                          </div>
                          <div class="layer-actions">
                            <button data-layer-vis="${layer.id}" class="mini-icon-btn ${isHidden ? 'off' : ''}" type="button" title="${isHidden ? '表示する' : '隠す'}">${isHidden ? '🙈' : '👁'}</button>
                            <button data-layer-up="${layer.id}" class="mini-icon-btn" type="button" title="前面へ" ${idx === 0 ? 'disabled' : ''}>▲</button>
                            <button data-layer-down="${layer.id}" class="mini-icon-btn" type="button" title="背面へ" ${idx === layers.length - 1 ? 'disabled' : ''}>▼</button>
                            <button data-layer-png="${layer.id}" class="mini-icon-btn ${isEmptyPart ? 'primary' : ''}" type="button" title="PNGを設定・差し替え">${isEmptyPart ? '＋PNG' : '🖼 変更'}</button>
                            <button data-layer-rename="${layer.id}" class="mini-icon-btn" type="button" title="名前を変更">✎</button>
                            <button data-layer-adjust="${layer.id}" class="mini-icon-btn" type="button" title="位置・動き・詳細を調整">⚙</button>
                            <button data-layer-del="${layer.id}" class="mini-icon-btn danger" type="button" title="このレイヤーを削除">🗑</button>
                          </div>
                        </div>
                      `;
                    })
                    .join('')
            }
          </div>
        </div>

        <div class="section-card">
          <div class="section-title">
            <span>😊 感情差分（顔全体PNG）</span>
            <button data-toggle-walk="1" class="action-btn ${isWandering ? 'mint' : ''}" style="flex:0 0 auto;min-width:auto;padding:3px 9px;font-size:11px;" type="button">
              ${isWandering ? '🚶 おさんぽ中' : '🚶 歩かせる'}
            </button>
          </div>
          <div style="font-size:11px;color:var(--text-muted);line-height:1.45;">
            顔全体の透過PNGを設定すると、タップ・なぞる（なでる）・歩き・ごはんに合わせて自動で切り替わります。
          </div>
          <div class="expr-grid">
            ${EXPRESSION_SLOTS.map((slot) => {
              const exprData = faceItem?.expressions?.[slot.type];
              const isLive = curExpr === slot.type;
              return `
                <div data-expr-card="${slot.type}" class="expr-card ${exprData ? 'has-img' : ''} ${isLive ? 'is-live' : ''}">
                  ${isLive ? '<span class="expr-live-tag">表示中</span>' : ''}
                  ${
                    exprData?.customDataUrl
                      ? `<img src="${exprData.customDataUrl}" alt="${slot.label}">`
                      : `<div class="expr-placeholder">${slot.emoji}</div>`
                  }
                  <div style="text-align:center;line-height:1.25;">
                    <div>${slot.label}</div>
                    <div style="font-size:10px;color:var(--text-muted);font-weight:400;">${slot.hint}</div>
                  </div>
                  <div class="btn-row" style="width:100%;gap:3px;">
                    <button data-upload-expr="${slot.type}" class="action-btn ${exprData ? '' : 'primary'}" style="padding:3px 5px;font-size:10px;min-width:auto;" type="button">
                      ${exprData ? '変更' : '＋PNG'}
                    </button>
                    ${
                      exprData
                        ? `
                      <button data-preview-expr="${slot.type}" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:3px 6px;font-size:10px;" type="button" title="表情をテスト表示">▶</button>
                      <button data-clear-expr="${slot.type}" class="action-btn danger" style="flex:0 0 auto;min-width:auto;padding:3px 6px;font-size:10px;" type="button" title="この差分を削除">×</button>
                    `
                        : ''
                    }
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          ${
            faceItem
              ? `<button id="btn-adjust-face" class="action-btn" style="font-size:11px;padding:5px 8px;" type="button">🎯 顔レイヤーの位置・大きさ・層を調整</button>`
              : ''
          }
        </div>

        ${this.renderPg2vSection(false)}

        <div class="section-card">
          <div class="section-title"><span>📤 単体PNG・家具・ごはん読込</span></div>
          <select id="upload-slot-select" class="cozy-select">
            <option value="body" ${this.customUploadSlot === 'body' ? 'selected' : ''}>1枚絵キャラとして配置（元の子と交代）</option>
            <option value="part" ${this.customUploadSlot === 'part' ? 'selected' : ''}>パーツレイヤーとして追加</option>
            <option value="face" ${this.customUploadSlot === 'face' ? 'selected' : ''}>顔全体レイヤー（通常差分）として配置</option>
            <option value="eyes" ${this.customUploadSlot === 'eyes' ? 'selected' : ''}>目パーツとして配置</option>
            <option value="hair" ${this.customUploadSlot === 'hair' ? 'selected' : ''}>髪パーツとして配置</option>
            <option value="accessory" ${this.customUploadSlot === 'accessory' ? 'selected' : ''}>アクセとして配置</option>
            <option value="furniture" ${this.customUploadSlot === 'furniture' ? 'selected' : ''}>家具・小物として配置</option>
            <option value="food" ${this.customUploadSlot === 'food' ? 'selected' : ''}>ごはんとして配置</option>
          </select>
          <button id="btn-upload-part" class="action-btn" type="button">📁 PNGを選んで配置</button>
        </div>

        <div class="section-card">
          <div class="section-title"><span>👀 目をチェンジ（初期キャラ用）</span></div>
          <div class="preset-grid">
            ${EYES_PRESETS.map(
              (p) => `
              <button data-swap-slot="eyes" data-preset-key="${p.key}" class="preset-card ${curEyes === p.key ? 'selected' : ''}" type="button">
                <img src="${p.path}" alt="${p.label}">
                <span>${p.label}</span>
              </button>
            `
            ).join('')}
          </div>
        </div>

        <div class="section-card">
          <div class="section-title"><span>🎀 髪をチェンジ（初期キャラ用）</span></div>
          <div class="preset-grid cols-3">
            ${HAIR_PRESETS.map(
              (p) => `
              <button data-swap-slot="hair" data-preset-key="${p.key}" class="preset-card ${curHair === p.key ? 'selected' : ''}" type="button">
                <img src="${p.path}" alt="${p.label}">
                <span>${p.label}</span>
              </button>
            `
            ).join('')}
          </div>
        </div>

        <div class="section-card">
          <div class="section-title"><span>👗 体・アクセを追加/変更</span></div>
          <div class="preset-grid">
            ${BODY_PRESETS.map(
              (p) => `
              <button data-swap-slot="body" data-preset-key="${p.key}" class="preset-card ${curBody === p.key ? 'selected' : ''}" type="button">
                <img src="${p.path}" alt="${p.label}">
                <span>${p.label}</span>
              </button>
            `
            ).join('')}
            ${ACCESSORY_PRESETS.map(
              (p) => `
              <button data-add-preset="${p.key}" class="preset-card" type="button">
                <img src="${p.path}" alt="${p.label}">
                <span>＋ ${p.label}</span>
              </button>
            `
            ).join('')}
          </div>
        </div>
      `;
    }

    if (this.activeTab === 'decor') {
      return `
        <div class="section-card">
          <div class="section-title">
            <span>🖼 壁紙</span>
            <button id="btn-upload-wall" class="action-btn" style="flex:0 0 auto;padding:4px 8px;font-size:11px;" type="button">＋画像読込</button>
          </div>
          <div class="preset-grid">
            ${WALLPAPER_PRESETS.map(
              (w) => `
              <button data-wall-key="${w.key}" class="preset-card bg-thumb ${settings.wallpaperKey === w.key && !settings.wallpaperCustomUrl ? 'selected' : ''}" type="button">
                <img src="${w.path}" alt="${w.label}">
                <span>${w.label}</span>
              </button>
            `
            ).join('')}
          </div>
        </div>

        <div class="section-card">
          <div class="section-title">
            <span>🪵 床</span>
            <button id="btn-upload-floor" class="action-btn" style="flex:0 0 auto;padding:4px 8px;font-size:11px;" type="button">＋画像読込</button>
          </div>
          <div class="preset-grid cols-3">
            ${FLOOR_PRESETS.map(
              (f) => `
              <button data-floor-key="${f.key}" class="preset-card bg-thumb ${settings.floorKey === f.key && !settings.floorCustomUrl ? 'selected' : ''}" type="button">
                <img src="${f.path}" alt="${f.label}">
                <span>${f.label}</span>
              </button>
            `
            ).join('')}
          </div>
        </div>

        <div class="section-card">
          <div class="section-title"><span>🛋️ 家具・ごちそうを置く</span></div>
          <div class="preset-grid">
            ${[...FURNITURE_PRESETS, ...FOOD_PRESETS].map(
              (p) => `
              <button data-add-preset="${p.key}" class="preset-card" type="button">
                <img src="${p.path}" alt="${p.label}">
                <span>＋ ${p.label}</span>
              </button>
            `
            ).join('')}
          </div>
        </div>
      `;
    }

    if (this.activeTab === 'motion') {
      const items = [...this.scene.getItems()].sort((a, b) => b.depth - a.depth);
      const anchor = this.scene.getCharacterAnchorItem();
      const chipSelectorHtml =
        items.length > 0
          ? `
        <div class="section-card">
          <div class="section-title"><span>🧩 パーツ切り替え（重なった層を選択）</span></div>
          <div class="part-chip-row">
            ${items
              .map(
                (it) =>
                  `<button data-select-item="${it.id}" class="part-chip ${selected?.id === it.id ? 'selected' : ''}" type="button">${it.visible === false ? '🙈 ' : ''}${escapeHtml(it.label)}</button>`
              )
              .join('')}
          </div>
        </div>
      `
          : '';

      if (!selected) {
        return `
          ${chipSelectorHtml}
          <div class="section-card">
            <div class="section-title"><span>🎯 パーツを選択してね</span></div>
            <p style="margin:0;font-size:12px;color:var(--text-muted);line-height:1.5;">
              お部屋のキャラパーツや家具をタップすると、重なり順（前面・背面）、表示切替、位置微調整、大きさ、ゆれ動きを細かく設定できます。
            </p>
          </div>
        `;
      }

      const isCharMember = selected.groupTag === 'character' || selected.slot === 'part' || selected.slot === 'face';
      const isAnchorSelected = anchor?.id === selected.id;

      return `
        ${chipSelectorHtml}
        <div class="section-card">
          <div class="section-title">
            <span>🎯 選択中パーツ設定</span>
            <button id="btn-delete-item" class="action-btn danger" style="flex:0 0 auto;min-width:auto;padding:3px 8px;font-size:11px;" type="button">🗑 削除</button>
          </div>

          <div style="display:flex;gap:5px;align-items:center;">
            <input id="input-selected-rename" class="cozy-input" type="text" maxlength="24" value="${escapeHtml(selected.label)}" placeholder="パーツ名">
            <button id="btn-toggle-visibility" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:6px 9px;font-size:11px;" type="button">
              ${selected.visible === false ? '🙈 非表示' : '👁 表示中'}
            </button>
          </div>

          ${
            selected.slot === 'face'
              ? `<div style="font-size:11px;color:var(--text-muted);line-height:1.4;">※ 顔レイヤーは「キャラ連携中」にするとおさんぽ中も本体と一緒に移動・反転します。</div>`
              : isAnchorSelected && settings.groupMoveCharacter
              ? `<div style="font-size:11px;color:var(--text-muted);line-height:1.4;">※ 基準パーツの大きさを変えると、連携中の全パーツも一緒に拡大縮小します。</div>`
              : ''
          }

          <div class="btn-row">
            <button id="btn-layer-up" class="action-btn" type="button">⬆ 前面へ</button>
            <button id="btn-layer-down" class="action-btn" type="button">⬇ 背面へ</button>
          </div>
          <div class="btn-row">
            <button id="btn-flip-x" class="action-btn" type="button">↔ 左右反転</button>
            <button id="btn-toggle-group" class="action-btn" type="button">${selected.groupTag === 'character' ? '🔗 キャラ連携中' : '🔓 単独パーツ'}</button>
          </div>

          <div class="slider-row">
            <div class="slider-label"><span>位置の微調整</span><span>1px単位調整</span></div>
            <div class="nudge-row">
              <button data-nudge="-0.004,0" class="action-btn" style="min-width:auto;padding:4px 0;font-size:11px;" type="button">⬅ 左</button>
              <button data-nudge="0,-0.004" class="action-btn" style="min-width:auto;padding:4px 0;font-size:11px;" type="button">⬆ 上</button>
              <button data-nudge="0,0.004" class="action-btn" style="min-width:auto;padding:4px 0;font-size:11px;" type="button">⬇ 下</button>
              <button data-nudge="0.004,0" class="action-btn" style="min-width:auto;padding:4px 0;font-size:11px;" type="button">➡ 右</button>
            </div>
            ${
              isCharMember && anchor && !isAnchorSelected
                ? `<button id="btn-align-anchor" class="action-btn" style="margin-top:4px;padding:5px 8px;font-size:11px;" type="button">🎯 基準パーツと同じ位置に揃える</button>`
                : ''
            }
          </div>

          <div class="slider-row">
            <div class="slider-label"><span>${isAnchorSelected && settings.groupMoveCharacter ? 'キャラ全体の大きさ' : 'このパーツの大きさ'}</span><span id="label-scale-val">${Math.round(selected.scale * 100)}%</span></div>
            <input id="slider-scale" type="range" min="0.16" max="1.4" step="0.02" value="${selected.scale}">
          </div>

          ${
            isCharMember && anchor && !isAnchorSelected
              ? `
          <div class="slider-row">
            <div class="slider-label"><span>🧸 キャラ全体の大きさ</span><span id="label-group-scale-val">${Math.round(anchor.scale * 100)}%</span></div>
            <input id="slider-group-scale" type="range" min="0.16" max="1.4" step="0.02" value="${anchor.scale}">
          </div>
          `
              : ''
          }
        </div>

        <div class="section-card">
          <div class="section-title"><span>✨ パーツの待機モーション</span></div>
          <select id="select-motion-type" class="cozy-select">
            ${Object.entries(MOTION_LABELS)
              .map(
                ([val, label]) =>
                  `<option value="${val}" ${selected.motion.type === val ? 'selected' : ''}>${label}</option>`
              )
              .join('')}
          </select>

          <div class="slider-row">
            <div class="slider-label"><span>速さ</span><span id="label-speed-val">${selected.motion.speed.toFixed(1)}x</span></div>
            <input id="slider-motion-speed" type="range" min="0.2" max="3.0" step="0.1" value="${selected.motion.speed}">
          </div>

          <div class="slider-row">
            <div class="slider-label"><span>動きの幅</span><span id="label-range-val">${selected.motion.range}</span></div>
            <input id="slider-motion-range" type="range" min="0" max="32" step="1" value="${selected.motion.range}">
          </div>
        </div>
      `;
    }

    // 'care' tab
    return `
      <div class="section-card">
        <div class="section-title"><span>💕 お世話・ふれあい設定（全体オン/オフ）</span></div>
        <div class="toggle-row">
          <span>「なでる・なぞる」反応を有効にする</span>
          <button id="toggle-global-pet" class="toggle-switch ${settings.globalPetEnabled ? 'on' : ''}" type="button"></button>
        </div>
        <div class="toggle-row">
          <span>「ごはん」反応を有効にする</span>
          <button id="toggle-global-feed" class="toggle-switch ${settings.globalFeedEnabled ? 'on' : ''}" type="button"></button>
        </div>
        <div style="font-size:11px;color:var(--text-muted);line-height:1.45;">
          オンのときはキャラをタップしたり上をなぞるだけで自動で表情が変わります。
        </div>
      </div>

      ${
        selected
          ? `
        <div class="section-card">
          <div class="section-title"><span>🧸 選択中「${escapeHtml(selected.label)}」のお世話設定</span></div>
          <div class="toggle-row">
            <span>なでると喜ぶ</span>
            <button id="toggle-item-pet" class="toggle-switch ${selected.care.pettable ? 'on' : ''}" type="button"></button>
          </div>
          <div class="toggle-row">
            <span>ごはんを食べられる</span>
            <button id="toggle-item-feedable" class="toggle-switch ${selected.care.feedable ? 'on' : ''}" type="button"></button>
          </div>
          <div class="toggle-row">
            <span>食べ物アイテムにする</span>
            <button id="toggle-item-food" class="toggle-switch ${selected.care.isFood ? 'on' : ''}" type="button"></button>
          </div>
        </div>
      `
          : ''
      }

      ${this.renderPg2vSection(true)}
    `;
  }

  private renderPg2vSection(includeReset: boolean): string {
    const resolvedName = formatPg2vFilename(this.pendingExportFilename);
    const canShare = this.lastExport ? this.canSharePg2vFile(this.lastExport.filename) : false;
    return `
      <div class="section-card">
        <div class="section-title"><span>💾 保存・読込（エクスポート / インポート）</span></div>
        <div style="font-size:11px;color:var(--text-muted);line-height:1.45;">
          カスタムパーツ・感情差分・動き・お世話設定・お部屋の配置をまとめて <strong>.pg2v</strong> ファイルで保存／復元できます。
        </div>
        <div class="slider-row">
          <div class="slider-label">
            <span>ファイル名</span>
            <span>拡張子 .pg2v 自動付与</span>
          </div>
          <div class="filename-input-wrap">
            <input id="input-export-filename" class="cozy-input" type="text" maxlength="64" placeholder="ファイル名を入力（例: my_chara）" value="${escapeHtml(this.pendingExportFilename)}">
            <span class="filename-ext-badge">.pg2v</span>
          </div>
          <div class="pg2v-preview-line">保存名: <strong id="export-filename-preview">${escapeHtml(resolvedName)}</strong></div>
        </div>
        <div class="btn-row">
          <button id="btn-export-pg2v" class="action-btn mint" type="button">⬇ エクスポート</button>
          <button id="btn-import-pg2v" class="action-btn" type="button">📂 インポート</button>
        </div>
        ${
          this.pg2vFeedback
            ? `
          <div class="pg2v-feedback ${this.pg2vFeedback.type}">
            <div>${escapeHtml(this.pg2vFeedback.message)}</div>
            ${
              this.pg2vFeedback.type === 'success' && this.lastExport
                ? `
              <div class="pg2v-fallback-actions">
                <a id="pg2v-fallback-download" class="action-btn pg2v-mini-btn" href="${escapeHtml(this.lastExport.blobUrl ?? '#')}" download="${escapeHtml(this.lastExport.filename)}">📥 手動で保存</a>
                ${
                  canShare
                    ? `<button id="btn-share-pg2v" class="action-btn pg2v-mini-btn" type="button">📤 共有/保存</button>`
                    : ''
                }
                <button id="btn-open-pg2v" class="action-btn pg2v-mini-btn" type="button">🪟 別タブで開く</button>
                <button id="btn-copy-pg2v" class="action-btn pg2v-mini-btn" type="button">📋 コピー</button>
              </div>
            `
                : ''
            }
          </div>
        `
            : ''
        }
        ${
          includeReset
            ? `<button id="btn-reset-room" class="action-btn danger" type="button">🔄 初期のお部屋にもどす</button>`
            : ''
        }
      </div>
    `;
  }

  private renderPhotoBar(): string {
    const curFrame = this.scene.getPhotoFrame();
    const faceItem = this.scene.getFaceLayerItem();
    const photoExpr = this.scene.getPhotoExpression();
    const availableExprs = faceItem?.expressions
      ? EXPRESSION_SLOTS.filter((s) => Boolean(faceItem.expressions?.[s.type]))
      : [];
    const showPresetEyes = availableExprs.length === 0 && this.scene.hasPresetCharacterEyes();
    const hasAnchor = Boolean(this.scene.getCharacterAnchorItem());

    return `
      <div class="photo-bar active ui-interactive">
        ${
          availableExprs.length > 0
            ? `
        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
          <span style="font-size:12px;font-weight:700;">感情差分:</span>
          <button data-photo-expr="auto" class="action-btn ${photoExpr === null ? 'primary' : ''}" style="flex:0 0 auto;min-width:auto;padding:4px 8px;font-size:11px;" type="button">自動</button>
          ${availableExprs
            .map(
              (s) =>
                `<button data-photo-expr="${s.type}" class="action-btn ${photoExpr === s.type ? 'primary' : ''}" style="flex:0 0 auto;min-width:auto;padding:4px 8px;font-size:11px;" type="button">${s.emoji} ${s.label}</button>`
            )
            .join('')}
        </div>
        `
            : showPresetEyes
            ? `
        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
          <span style="font-size:12px;font-weight:700;">表情:</span>
          ${EYES_PRESETS.map(
            (e) =>
              `<button data-photo-eyes="${e.key}" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:4px 8px;font-size:11px;" type="button">${e.label}</button>`
          ).join('')}
        </div>
        `
            : ''
        }

        ${
          hasAnchor
            ? `<button id="btn-photo-flip" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:4px 9px;font-size:11px;" type="button">↔ 向き反転</button>`
            : ''
        }

        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
          <span style="font-size:12px;font-weight:700;">枠:</span>
          ${(
            [
              ['none', 'なし'],
              ['polaroid', 'チェキ'],
              ['ribbon', 'リボン'],
              ['sparkle', 'きらきら'],
            ] as Array<[PhotoFrameType, string]>
          )
            .map(
              ([id, lbl]) =>
                `<button data-photo-frame="${id}" class="action-btn ${curFrame === id ? 'primary' : ''}" style="flex:0 0 auto;min-width:auto;padding:4px 8px;font-size:11px;" type="button">${lbl}</button>`
            )
            .join('')}
        </div>

        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
          <span style="font-size:12px;font-weight:700;">スタンプ:</span>
          ${PHOTO_STICKERS.map(
            (em) => `<button data-add-sticker="${em}" class="sticker-btn" type="button">${em}</button>`
          ).join('')}
          <button id="btn-clear-stickers" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:4px 8px;font-size:11px;" type="button">消す</button>
        </div>

        <button id="btn-take-photo" class="action-btn primary" style="flex:0 0 auto;padding:8px 16px;" type="button">📸 パシャッと保存</button>
      </div>
    `;
  }

  private bindUIEvents(selected: ReturnType<RoomScene['getSelectedItem']>, settings: ReturnType<RoomScene['getSettings']>): void {
    // Mode buttons
    this.root.querySelectorAll<HTMLElement>('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.scene.audio.unlockAndStartBgm();
        const m = btn.dataset.mode as 'move' | 'pet' | 'feed';
        this.scene.setMode(m);
      });
    });

    document.getElementById('btn-group-move')?.addEventListener('click', () => {
      this.scene.audio.playSfx('click');
      this.scene.updateSettings({ groupMoveCharacter: !settings.groupMoveCharacter });
    });

    document.getElementById('btn-photo-mode')?.addEventListener('click', () => {
      this.scene.audio.unlockAndStartBgm();
      this.scene.setMode(this.scene.getMode() === 'photo' ? 'move' : 'photo');
    });

    document.getElementById('btn-mute')?.addEventListener('click', () => {
      this.scene.updateSettings({ muted: !settings.muted });
      if (!settings.muted) {
        this.showToast('音声をミュートにしました');
      } else {
        this.scene.audio.unlockAndStartBgm();
        this.showToast('音声をオンにしました');
      }
    });

    document.getElementById('btn-toggle-drawer')?.addEventListener('click', () => {
      this.drawerCollapsed = !this.drawerCollapsed;
      this.scene.audio.playSfx('click');
      this.render();
    });

    // Tabs
    this.root.querySelectorAll<HTMLElement>('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeTab = btn.dataset.tab as DrawerTab;
        this.scene.audio.playSfx('click');
        this.render();
      });
    });

    // Part layer manager controls
    const newLayerNameInput = document.getElementById('new-layer-name') as HTMLInputElement | null;
    if (newLayerNameInput) {
      newLayerNameInput.addEventListener('focus', () => {
        this.isEditingText = true;
      });
      newLayerNameInput.addEventListener('blur', () => {
        this.isEditingText = false;
      });
      newLayerNameInput.addEventListener('input', () => {
        this.pendingNewLayerName = newLayerNameInput.value;
      });
    }

    this.root.querySelectorAll<HTMLElement>('[data-quick-layer-name]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const base = btn.dataset.quickLayerName!;
        this.pendingNewLayerName = base;
        if (newLayerNameInput) {
          newLayerNameInput.value = base;
        }
        this.scene.audio.playSfx('click');
      });
    });

    document.getElementById('btn-add-part-png')?.addEventListener('click', () => {
      this.partLayerAddMode = 'single';
      this.partLayerAddInput.click();
    });

    document.getElementById('btn-add-part-batch')?.addEventListener('click', () => {
      this.partLayerAddMode = 'batch';
      this.partLayerAddInput.click();
    });

    document.getElementById('btn-add-part-empty')?.addEventListener('click', async () => {
      const name = (this.pendingNewLayerName || '').trim() || `パーツ${this.scene.getCharacterLayers().length + 1}`;
      this.pendingNewLayerName = '';
      await this.scene.addPartLayer(name);
      this.showToast(`空レイヤー「${name}」を追加しました！`);
    });

    this.root.querySelectorAll<HTMLElement>('[data-select-layer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.scene.audio.playSfx('click');
        this.scene.selectItem(btn.dataset.selectLayer!);
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-layer-vis]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const visible = this.scene.toggleItemVisibility(btn.dataset.layerVis!);
        this.showToast(visible ? 'レイヤーを表示しました' : 'レイヤーを非表示にしました');
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-layer-up]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.scene.swapCharacterLayerOrder(btn.dataset.layerUp!, 'up');
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-layer-down]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.scene.swapCharacterLayerOrder(btn.dataset.layerDown!, 'down');
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-layer-png]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.pendingReplaceLayerId = btn.dataset.layerPng!;
        this.partLayerReplaceInput.click();
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-layer-rename]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.layerRename!;
        this.editingLayerId = this.editingLayerId === id ? null : id;
        this.scene.audio.playSfx('click');
        this.render();
        if (this.editingLayerId === id) {
          const inp = this.root.querySelector<HTMLInputElement>(`[data-rename-input="${id}"]`);
          inp?.focus();
          inp?.select();
        }
      });
    });

    this.root.querySelectorAll<HTMLInputElement>('[data-rename-input]').forEach((inp) => {
      const id = inp.dataset.renameInput!;
      let committed = false;
      const commit = () => {
        if (committed) return;
        committed = true;
        this.isEditingText = false;
        this.editingLayerId = null;
        this.scene.renameItem(id, inp.value);
        this.render();
      };
      inp.addEventListener('focus', () => {
        this.isEditingText = true;
      });
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          commit();
        } else if (e.key === 'Escape') {
          committed = true;
          this.isEditingText = false;
          this.editingLayerId = null;
          this.render();
        }
      });
      inp.addEventListener('blur', commit);
    });

    this.root.querySelectorAll<HTMLElement>('[data-layer-adjust]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeTab = 'motion';
        this.scene.audio.playSfx('click');
        this.scene.selectItem(btn.dataset.layerAdjust!);
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-layer-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.scene.deleteItem(btn.dataset.layerDel!);
        this.showToast('レイヤーを削除しました');
      });
    });

    // Emotion expression PNG layer controls & walk toggle
    this.root.querySelectorAll<HTMLElement>('[data-toggle-walk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nowWalking = this.scene.toggleCharacterWander();
        this.showToast(nowWalking ? 'おさんぽ（自動歩き）を開始しました！' : 'おさんぽをお休みしました');
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-upload-expr]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.pendingExpressionSlot = btn.dataset.uploadExpr as ExpressionType;
        this.faceExpressionInput.click();
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-preview-expr]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const expr = btn.dataset.previewExpr as ExpressionType;
        this.scene.audio.playSfx('swap');
        this.scene.triggerExpressionPreview(expr, 1.8);
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-clear-expr]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const expr = btn.dataset.clearExpr as ExpressionType;
        this.scene.clearFaceExpression(expr);
        this.showToast('感情差分PNGを外しました');
      });
    });

    document.getElementById('btn-adjust-face')?.addEventListener('click', () => {
      const faceItem = this.scene.getFaceLayerItem();
      if (faceItem) {
        this.activeTab = 'motion';
        this.scene.audio.playSfx('click');
        this.scene.selectItem(faceItem.id);
      }
    });

    // Swap character parts (eyes, hair, body)
    this.root.querySelectorAll<HTMLElement>('[data-swap-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slot = btn.dataset.swapSlot as PartSlot;
        const key = btn.dataset.presetKey!;
        const preset = [...EYES_PRESETS, ...HAIR_PRESETS, ...BODY_PRESETS].find((p) => p.key === key);
        if (preset) this.scene.swapCharacterSlot(slot, preset);
      });
    });

    // Add preset items
    this.root.querySelectorAll<HTMLElement>('[data-add-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.addPreset!;
        const preset = [...ACCESSORY_PRESETS, ...FURNITURE_PRESETS, ...FOOD_PRESETS].find((p) => p.key === key);
        if (preset) {
          this.scene.addPresetItem(preset);
          this.showToast(`「${preset.label}」を追加しました！`);
        }
      });
    });

    // Custom upload slot + trigger
    const slotSelect = document.getElementById('upload-slot-select') as HTMLSelectElement | null;
    slotSelect?.addEventListener('change', () => {
      this.customUploadSlot = slotSelect.value as PartSlot;
    });
    document.getElementById('btn-upload-part')?.addEventListener('click', () => {
      this.customPartInput.click();
    });

    // Wallpaper & floor presets
    this.root.querySelectorAll<HTMLElement>('[data-wall-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        void this.scene.setWallpaper(btn.dataset.wallKey!);
      });
    });
    this.root.querySelectorAll<HTMLElement>('[data-floor-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        void this.scene.setFloor(btn.dataset.floorKey!);
      });
    });
    document.getElementById('btn-upload-wall')?.addEventListener('click', () => {
      this.customWallInput.click();
    });
    document.getElementById('btn-upload-floor')?.addEventListener('click', () => {
      this.customFloorInput.click();
    });

    // Quick part selection chips in motion tab
    this.root.querySelectorAll<HTMLElement>('[data-select-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.scene.audio.playSfx('click');
        this.scene.selectItem(btn.dataset.selectItem!);
      });
    });

    // Motion & layer controls
    if (selected) {
      const renameInput = document.getElementById('input-selected-rename') as HTMLInputElement | null;
      if (renameInput) {
        renameInput.addEventListener('focus', () => {
          this.isEditingText = true;
        });
        renameInput.addEventListener('blur', () => {
          this.isEditingText = false;
          if (renameInput.value.trim() && renameInput.value.trim() !== selected.label) {
            this.scene.renameItem(selected.id, renameInput.value);
          }
        });
        renameInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            renameInput.blur();
          }
        });
      }

      document.getElementById('btn-toggle-visibility')?.addEventListener('click', () => {
        const visible = this.scene.toggleItemVisibility(selected.id);
        this.showToast(visible ? '表示しました' : '非表示にしました');
      });

      document.getElementById('btn-layer-up')?.addEventListener('click', () => {
        this.scene.moveItemLayer(selected.id, 'up');
      });
      document.getElementById('btn-layer-down')?.addEventListener('click', () => {
        this.scene.moveItemLayer(selected.id, 'down');
      });
      document.getElementById('btn-flip-x')?.addEventListener('click', () => {
        this.scene.audio.playSfx('click');
        this.scene.flipCharacterGroup(selected.id);
      });
      document.getElementById('btn-toggle-group')?.addEventListener('click', () => {
        this.scene.audio.playSfx('click');
        this.scene.updateItem(selected.id, {
          groupTag: selected.groupTag === 'character' ? undefined : 'character',
        });
      });
      document.getElementById('btn-delete-item')?.addEventListener('click', () => {
        this.scene.deleteItem(selected.id);
        this.showToast('パーツを削除しました');
      });

      this.root.querySelectorAll<HTMLElement>('[data-nudge]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [dxStr, dyStr] = (btn.dataset.nudge || '0,0').split(',');
          this.scene.audio.playSfx('click');
          this.scene.nudgeItem(selected.id, Number(dxStr), Number(dyStr));
        });
      });

      document.getElementById('btn-align-anchor')?.addEventListener('click', () => {
        this.scene.alignPartToAnchor(selected.id);
        this.showToast('基準パーツの位置に揃えました');
      });

      const scaleSlider = document.getElementById('slider-scale') as HTMLInputElement | null;
      scaleSlider?.addEventListener('input', () => {
        this.isAdjustingSlider = true;
        const val = Number(scaleSlider.value);
        const lbl = document.getElementById('label-scale-val');
        if (lbl) lbl.textContent = `${Math.round(val * 100)}%`;
        this.scene.scaleItemWithGroup(selected.id, val);
      });
      scaleSlider?.addEventListener('change', () => {
        this.isAdjustingSlider = false;
        this.render();
      });

      const groupScaleSlider = document.getElementById('slider-group-scale') as HTMLInputElement | null;
      groupScaleSlider?.addEventListener('input', () => {
        this.isAdjustingSlider = true;
        const val = Number(groupScaleSlider.value);
        const lbl = document.getElementById('label-group-scale-val');
        if (lbl) lbl.textContent = `${Math.round(val * 100)}%`;
        this.scene.scaleCharacterGroup(val);
      });
      groupScaleSlider?.addEventListener('change', () => {
        this.isAdjustingSlider = false;
        this.render();
      });

      const motionSel = document.getElementById('select-motion-type') as HTMLSelectElement | null;
      motionSel?.addEventListener('change', () => {
        this.scene.updateItem(selected.id, {
          motion: { ...selected.motion, type: motionSel.value as MotionType },
        });
      });

      const speedSlider = document.getElementById('slider-motion-speed') as HTMLInputElement | null;
      speedSlider?.addEventListener('input', () => {
        this.isAdjustingSlider = true;
        const val = Number(speedSlider.value);
        const lbl = document.getElementById('label-speed-val');
        if (lbl) lbl.textContent = `${val.toFixed(1)}x`;
        this.scene.updateItem(selected.id, {
          motion: { ...selected.motion, speed: val },
        });
      });
      speedSlider?.addEventListener('change', () => {
        this.isAdjustingSlider = false;
        this.render();
      });

      const rangeSlider = document.getElementById('slider-motion-range') as HTMLInputElement | null;
      rangeSlider?.addEventListener('input', () => {
        this.isAdjustingSlider = true;
        const val = Number(rangeSlider.value);
        const lbl = document.getElementById('label-range-val');
        if (lbl) lbl.textContent = `${val}`;
        this.scene.updateItem(selected.id, {
          motion: { ...selected.motion, range: val },
        });
      });
      rangeSlider?.addEventListener('change', () => {
        this.isAdjustingSlider = false;
        this.render();
      });
    }

    // Care toggles & Save/Load
    document.getElementById('toggle-global-pet')?.addEventListener('click', () => {
      this.scene.audio.playSfx('click');
      this.scene.updateSettings({ globalPetEnabled: !settings.globalPetEnabled });
    });
    document.getElementById('toggle-global-feed')?.addEventListener('click', () => {
      this.scene.audio.playSfx('click');
      this.scene.updateSettings({ globalFeedEnabled: !settings.globalFeedEnabled });
    });

    if (selected) {
      document.getElementById('toggle-item-pet')?.addEventListener('click', () => {
        this.scene.audio.playSfx('click');
        this.scene.updateItem(selected.id, {
          care: { ...selected.care, pettable: !selected.care.pettable },
        });
      });
      document.getElementById('toggle-item-feedable')?.addEventListener('click', () => {
        this.scene.audio.playSfx('click');
        this.scene.updateItem(selected.id, {
          care: { ...selected.care, feedable: !selected.care.feedable },
        });
      });
      document.getElementById('toggle-item-food')?.addEventListener('click', () => {
        this.scene.audio.playSfx('click');
        this.scene.updateItem(selected.id, {
          care: { ...selected.care, isFood: !selected.care.isFood },
        });
      });
    }

    const exportFilenameInput = document.getElementById('input-export-filename') as HTMLInputElement | null;
    if (exportFilenameInput) {
      exportFilenameInput.addEventListener('focus', () => {
        this.isEditingText = true;
      });
      exportFilenameInput.addEventListener('blur', () => {
        this.isEditingText = false;
      });
      exportFilenameInput.addEventListener('input', () => {
        this.pendingExportFilename = exportFilenameInput.value;
        const previewEl = document.getElementById('export-filename-preview');
        if (previewEl) {
          previewEl.textContent = formatPg2vFilename(this.pendingExportFilename);
        }
      });
      exportFilenameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          exportFilenameInput.blur();
          this.exportPg2v();
        }
      });
    }

    document.getElementById('btn-export-pg2v')?.addEventListener('click', () => this.exportPg2v());
    document.getElementById('btn-import-pg2v')?.addEventListener('click', () => {
      this.pg2vImportInput.click();
    });

    const fallbackLink = document.getElementById('pg2v-fallback-download') as HTMLAnchorElement | null;
    if (fallbackLink) {
      const prepareFallbackHref = () => {
        if (!this.lastExport) return;
        const useDataUrl = !this.lastExport.blobUrl || this.lastExport.json.length <= 4_000_000;
        fallbackLink.href = useDataUrl
          ? this.buildPg2vDataUrl(this.lastExport.json)
          : this.lastExport.blobUrl!;
        fallbackLink.download = this.lastExport.filename;
      };
      fallbackLink.addEventListener('pointerdown', prepareFallbackHref);
      fallbackLink.addEventListener('click', () => {
        prepareFallbackHref();
        if (this.lastExport) {
          this.scene.audio.playSfx('click');
          this.showToast(`「${this.lastExport.filename}」の保存を開始しました`);
        }
      });
    }

    document.getElementById('btn-share-pg2v')?.addEventListener('click', async () => {
      if (!this.lastExport || typeof navigator.share !== 'function' || typeof File === 'undefined') {
        return;
      }
      try {
        const file = new File([this.lastExport.json], this.lastExport.filename, {
          type: 'application/octet-stream',
        });
        await navigator.share({
          files: [file],
          title: this.lastExport.filename,
        });
        this.showToast(`「${this.lastExport.filename}」を共有しました！`);
      } catch (err) {
        if ((err as { name?: string })?.name !== 'AbortError') {
          this.showToast('共有を開けませんでした。「手動で保存」をお試しください');
        }
      }
    });

    document.getElementById('btn-open-pg2v')?.addEventListener('click', () => {
      if (!this.lastExport) return;
      this.scene.audio.playSfx('click');
      const targetUrl = this.lastExport.blobUrl ?? this.buildPg2vDataUrl(this.lastExport.json, 'text/plain');
      const opened = window.open(targetUrl, '_blank', 'noopener');
      if (!opened) {
        this.showToast('ポップアップがブロックされました。「手動で保存」か「コピー」をお試しください');
      }
    });

    document.getElementById('btn-copy-pg2v')?.addEventListener('click', async () => {
      if (!this.lastExport) return;
      const ok = await this.copyTextToClipboard(this.lastExport.json);
      this.scene.audio.playSfx('click');
      this.showToast(
        ok
          ? `「${this.lastExport.filename}」のデータをコピーしました！`
          : 'コピーに失敗しました'
      );
    });

    document.getElementById('btn-reset-room')?.addEventListener('click', () => {
      this.pg2vFeedback = null;
      this.revokeLastExportUrl();
      this.lastExport = null;
      void this.scene.resetToDefault();
      this.showToast('お部屋を初期化しました');
    });

    // Photo mode controls
    this.root.querySelectorAll<HTMLElement>('[data-photo-expr]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.photoExpr!;
        this.scene.setPhotoExpression(val === 'auto' ? null : (val as ExpressionType));
      });
    });
    this.root.querySelectorAll<HTMLElement>('[data-photo-eyes]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = EYES_PRESETS.find((p) => p.key === btn.dataset.photoEyes);
        if (preset) this.scene.swapCharacterSlot('eyes', preset);
      });
    });
    document.getElementById('btn-photo-flip')?.addEventListener('click', () => {
      const anchor = this.scene.getCharacterAnchorItem();
      if (anchor) {
        this.scene.audio.playSfx('click');
        this.scene.flipCharacterGroup(anchor.id);
      }
    });
    this.root.querySelectorAll<HTMLElement>('[data-photo-frame]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.scene.setPhotoFrame(btn.dataset.photoFrame as PhotoFrameType);
      });
    });
    this.root.querySelectorAll<HTMLElement>('[data-add-sticker]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.scene.addSticker(btn.dataset.addSticker!);
      });
    });
    document.getElementById('btn-clear-stickers')?.addEventListener('click', () => {
      this.scene.clearStickers();
    });
    document.getElementById('btn-take-photo')?.addEventListener('click', () => {
      void this.openPhotoSnapshot();
    });
  }
}
