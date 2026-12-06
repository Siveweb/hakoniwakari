import {
  ACCESSORY_PRESETS,
  ALL_SPRITE_PRESETS,
  BODY_PRESETS,
  CHARGER_PRESETS,
  EYES_PRESETS,
  FLOOR_PRESETS,
  FOOD_PRESETS,
  FURNITURE_PRESETS,
  HAIR_PRESETS,
  PHOTO_STICKERS,
  WALLPAPER_PRESETS,
  getExpressionSlots,
  getMotionLabels,
  getPartLayerNamePresets,
} from '../catalog';
import {
  SUPPORTED_LOCALES,
  formatMsg,
  getLocaleMeta,
  getLocalizedItemLabel,
  getPresetLabel,
  onLocaleChange,
  setLocale,
  t,
  type LocaleCode,
} from '../i18n';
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
  private lastPhoto: {
    filename: string;
    dataUrl: string;
    imageBlob: Blob | null;
    imageBlobUrl: string | null;
    downloadBlob: Blob | null;
    downloadBlobUrl: string | null;
  } | null = null;
  private isCapturingPhoto = false;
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
  private customBgmInput!: HTMLInputElement;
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
    this.scene.audio.onChange(() => {
      if (!this.isAdjustingSlider && !this.isEditingText) {
        this.render();
      }
    });
    this.scene.onExpressionChange(() => {
      this.updateLiveExpressionBadges();
    });
    onLocaleChange(() => {
      this.render();
    });
  }

  private updateLiveExpressionBadges(): void {
    const dict = t();
    const curExpr = this.scene.getCurrentExpression();
    this.root.querySelectorAll<HTMLElement>('[data-expr-card]').forEach((card) => {
      const slot = card.dataset.exprCard as ExpressionType;
      const isLive = curExpr === slot;
      card.classList.toggle('is-live', isLive);
      const existingTag = card.querySelector('.expr-live-tag');
      if (isLive && !existingTag) {
        const tag = document.createElement('span');
        tag.className = 'expr-live-tag';
        tag.textContent = dict.exprLive;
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
      const dict = t();
      const files = Array.from(this.partLayerAddInput.files ?? []);
      this.partLayerAddInput.value = '';
      if (files.length === 0) return;

      const typedName = this.pendingNewLayerName.trim();
      if (this.partLayerAddMode === 'single' && files.length === 1) {
        const file = files[0];
        const dataUrl = await this.readImageAsDataUrl(file, 1280);
        const fallbackName = file.name.replace(/\.[^.]+$/, '').slice(0, 20) || dict.partFallback;
        const label = typedName || fallbackName;
        this.pendingNewLayerName = '';
        await this.scene.addPartLayer(label, dataUrl);
        this.scene.requestImmediateSave();
        this.showToast(formatMsg(dict.toastLayerAdded, { name: label }));
      } else {
        const entries: Array<{ label: string; dataUrl: string }> = [];
        for (let i = 0; i < files.length; i++) {
          const file = files[i];
          const dataUrl = await this.readImageAsDataUrl(file, 1280);
          const fileLabel =
            file.name.replace(/\.[^.]+$/, '').slice(0, 20) ||
            formatMsg(dict.partNumberedDefault, { n: i + 1 });
          const label = i === 0 && typedName && this.partLayerAddMode === 'single' ? typedName : fileLabel;
          entries.push({ label, dataUrl });
        }
        this.pendingNewLayerName = '';
        const count = await this.scene.addPartLayersBatch(entries);
        this.scene.requestImmediateSave();
        this.showToast(formatMsg(dict.toastLayersAddedBatch, { count }));
      }
    };

    this.partLayerReplaceInput = document.createElement('input');
    this.partLayerReplaceInput.type = 'file';
    this.partLayerReplaceInput.accept = 'image/png,image/jpeg,image/webp';
    this.partLayerReplaceInput.className = 'hidden-input';
    this.partLayerReplaceInput.onchange = async () => {
      const dict = t();
      const file = this.partLayerReplaceInput.files?.[0];
      this.partLayerReplaceInput.value = '';
      const targetId = this.pendingReplaceLayerId;
      this.pendingReplaceLayerId = null;
      if (!file || !targetId) return;

      const dataUrl = await this.readImageAsDataUrl(file, 1280);
      const label = file.name.replace(/\.[^.]+$/, '').slice(0, 20);
      await this.scene.replacePartLayerImage(targetId, dataUrl, label);
      this.scene.requestImmediateSave();
      const item = this.scene.getItems().find((it) => it.id === targetId);
      const displayName = item ? getLocalizedItemLabel(item) : label;
      this.showToast(formatMsg(dict.toastLayerPngSet, { name: displayName }));
    };

    this.customPartInput = document.createElement('input');
    this.customPartInput.type = 'file';
    this.customPartInput.accept = 'image/png,image/jpeg,image/webp';
    this.customPartInput.className = 'hidden-input';
    this.customPartInput.onchange = async () => {
      const dict = t();
      const file = this.customPartInput.files?.[0];
      this.customPartInput.value = '';
      if (!file) return;
      const selectEl = document.getElementById('upload-slot-select') as HTMLSelectElement | null;
      const slot = (selectEl?.value as PartSlot) || this.customUploadSlot || 'body';
      this.customUploadSlot = slot;
      const dataUrl = await this.readImageAsDataUrl(file, 1280);
      const label = file.name.replace(/\.[^.]+$/, '').slice(0, 14) || dict.customFallback;
      await this.scene.addCustomItem(label, slot, dataUrl);
      this.scene.requestImmediateSave();
      if (slot === 'body' || slot === 'custom') {
        this.showToast(formatMsg(dict.toastCharArrived, { name: label }));
      } else if (slot === 'part') {
        this.showToast(formatMsg(dict.toastLayerAdded, { name: label }));
      } else if (slot === 'face') {
        this.showToast(formatMsg(dict.toastFaceNormalSet, { name: label }));
      } else {
        this.showToast(formatMsg(dict.toastItemAddedRoom, { name: label }));
      }
    };

    this.faceExpressionInput = document.createElement('input');
    this.faceExpressionInput.type = 'file';
    this.faceExpressionInput.accept = 'image/png,image/jpeg,image/webp';
    this.faceExpressionInput.className = 'hidden-input';
    this.faceExpressionInput.onchange = async () => {
      const dict = t();
      const file = this.faceExpressionInput.files?.[0];
      this.faceExpressionInput.value = '';
      if (!file) return;
      const exprType = this.pendingExpressionSlot;
      const dataUrl = await this.readImageAsDataUrl(file, 1280);
      const label = file.name.replace(/\.[^.]+$/, '').slice(0, 14) || exprType;
      await this.scene.setFaceExpression(exprType, dataUrl, label);
      this.scene.requestImmediateSave();
      const meta = getExpressionSlots().find((e) => e.type === exprType);
      this.showToast(formatMsg(dict.toastExprPngSet, { name: meta?.label ?? exprType }));
    };

    this.customWallInput = document.createElement('input');
    this.customWallInput.type = 'file';
    this.customWallInput.accept = 'image/png,image/jpeg,image/webp';
    this.customWallInput.className = 'hidden-input';
    this.customWallInput.onchange = async () => {
      const file = this.customWallInput.files?.[0];
      this.customWallInput.value = '';
      if (!file) return;
      const dataUrl = await this.readImageAsDataUrl(file, 1920);
      await this.scene.setWallpaper(`custom_wall_${Date.now()}`, dataUrl);
      this.scene.requestImmediateSave();
      this.showToast(t().toastCustomWall);
    };

    this.customFloorInput = document.createElement('input');
    this.customFloorInput.type = 'file';
    this.customFloorInput.accept = 'image/png,image/jpeg,image/webp';
    this.customFloorInput.className = 'hidden-input';
    this.customFloorInput.onchange = async () => {
      const file = this.customFloorInput.files?.[0];
      this.customFloorInput.value = '';
      if (!file) return;
      const dataUrl = await this.readImageAsDataUrl(file, 1536);
      await this.scene.setFloor(`custom_floor_${Date.now()}`, dataUrl);
      this.scene.requestImmediateSave();
      this.showToast(t().toastCustomFloor);
    };

    this.pg2vImportInput = document.createElement('input');
    this.pg2vImportInput.type = 'file';
    // Omit restrictive accept attribute so Safari/iOS Files never greys out custom .pg2v files
    this.pg2vImportInput.className = 'hidden-input';
    this.pg2vImportInput.onchange = async () => {
      const dict = t();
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
        this.scene.requestImmediateSave();
        const detail =
          result.stats.expressionCount > 0
            ? formatMsg(dict.pg2vDetailWithExpr, {
                items: result.stats.itemCount,
                exprs: result.stats.expressionCount,
              })
            : formatMsg(dict.pg2vDetailItems, { items: result.stats.itemCount });
        this.pg2vFeedback = {
          type: 'success',
          message: formatMsg(dict.pg2vLoadedMsg, { name: file.name, detail }),
        };
        this.showToast(formatMsg(dict.toastPg2vLoaded, { name: file.name }));
        this.render();
        this.root.querySelector('.pg2v-feedback')?.scrollIntoView({ block: 'nearest' });
      } catch {
        const errMsg = dict.pg2vLoadFailed;
        this.pg2vFeedback = { type: 'error', message: errMsg };
        this.showToast(errMsg);
        this.render();
        this.root.querySelector('.pg2v-feedback')?.scrollIntoView({ block: 'nearest' });
      }
    };

    this.customBgmInput = document.createElement('input');
    this.customBgmInput.type = 'file';
    this.customBgmInput.accept = 'audio/*,.mp3,.wav,.ogg,.m4a,.aac,.flac';
    this.customBgmInput.className = 'hidden-input';
    this.customBgmInput.onchange = async () => {
      const dict = t();
      const file = this.customBgmInput.files?.[0];
      this.customBgmInput.value = '';
      if (!file) return;
      const res = await this.scene.audio.loadCustomBgm(file);
      if (!res.ok) {
        this.showToast(dict.toastBgmLoadFailed);
      } else if (res.blocked) {
        this.showToast(dict.toastBgmPlayBlocked);
      } else {
        this.showToast(formatMsg(dict.toastBgmLoaded, { name: file.name }));
      }
      this.render();
    };

    document.body.append(
      this.partLayerAddInput,
      this.partLayerReplaceInput,
      this.customPartInput,
      this.faceExpressionInput,
      this.customWallInput,
      this.customFloorInput,
      this.customBgmInput,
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
          if (ctx) {
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, 0, 0, cw, ch);
          }
          resolve(canvas.toDataURL(file.type === 'image/jpeg' ? 'image/jpeg' : 'image/png', 0.94));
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
    const dict = t();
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
      message: formatMsg(dict.pg2vExportedMsg, { name: filename }),
    };
    this.showToast(formatMsg(dict.toastPg2vExported, { name: filename }));
    this.render();
    this.root.querySelector('.pg2v-feedback')?.scrollIntoView({ block: 'nearest' });
  }

  private getDefaultPhotoFilename(): string {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const stamp = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
    return `hakoniwa_photo_${stamp}.png`;
  }

  private dataUrlToPngBytes(dataUrl: string): Uint8Array<ArrayBuffer> | null {
    try {
      const commaIdx = dataUrl.indexOf(',');
      if (commaIdx === -1) return null;
      const header = dataUrl.slice(0, commaIdx);
      const body = dataUrl.slice(commaIdx + 1);
      if (/;base64/i.test(header)) {
        const bin = atob(body);
        const bytes = new Uint8Array(new ArrayBuffer(bin.length));
        for (let i = 0; i < bin.length; i++) {
          bytes[i] = bin.charCodeAt(i);
        }
        return bytes;
      }
      const decoded = decodeURIComponent(body);
      const bytes = new Uint8Array(new ArrayBuffer(decoded.length));
      for (let i = 0; i < decoded.length; i++) {
        bytes[i] = decoded.charCodeAt(i);
      }
      return bytes;
    } catch {
      return null;
    }
  }

  private revokeLastPhotoUrls(): void {
    if (!this.lastPhoto) return;
    const urls = [this.lastPhoto.imageBlobUrl, this.lastPhoto.downloadBlobUrl].filter(
      (u): u is string => Boolean(u)
    );
    this.lastPhoto.imageBlobUrl = null;
    this.lastPhoto.downloadBlobUrl = null;
    this.lastPhoto = null;
    if (urls.length === 0) return;
    window.setTimeout(() => {
      for (const url of urls) {
        try {
          URL.revokeObjectURL(url);
        } catch {
          // Ignore revoke failures
        }
      }
    }, 10000);
  }

  private canSharePngFile(filename: string): boolean {
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function' || typeof File === 'undefined') {
      return false;
    }
    if (typeof navigator.canShare === 'function') {
      try {
        const probe = new File([''], filename, { type: 'image/png' });
        return navigator.canShare({ files: [probe] });
      } catch {
        return false;
      }
    }
    return false;
  }

  private triggerPhotoDownload(photo: NonNullable<AppUI['lastPhoto']>): void {
    let tempBlobUrl: string | null = null;
    try {
      if (photo.downloadBlob && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
        tempBlobUrl = URL.createObjectURL(photo.downloadBlob);
      }
    } catch {
      tempBlobUrl = null;
    }

    let triggeredDownload = false;
    const downloadHref = tempBlobUrl ?? photo.downloadBlobUrl ?? photo.dataUrl;
    try {
      const a = document.createElement('a');
      a.href = downloadHref;
      a.download = photo.filename;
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
        window.open(photo.imageBlobUrl ?? photo.dataUrl, '_blank', 'noopener');
      } catch {
        // Fallback buttons inside the modal remain clickable
      }
    }
  }

  private closePhotoModal(): void {
    this.photoModal.classList.remove('open');
    this.revokeLastPhotoUrls();
  }

  private async openPhotoSnapshot(): Promise<void> {
    if (this.isCapturingPhoto) return;
    this.isCapturingPhoto = true;
    const dict = t();
    let dataUrl = '';
    try {
      dataUrl = await this.scene.captureSnapshot();
    } finally {
      this.isCapturingPhoto = false;
    }
    if (!dataUrl) {
      this.showToast(dict.toastPhotoFailed);
      return;
    }

    this.revokeLastPhotoUrls();

    const filename = this.getDefaultPhotoFilename();
    const bytes = this.dataUrlToPngBytes(dataUrl);
    let imageBlob: Blob | null = null;
    let downloadBlob: Blob | null = null;
    let imageBlobUrl: string | null = null;
    let downloadBlobUrl: string | null = null;

    if (bytes) {
      try {
        imageBlob = new Blob([bytes], { type: 'image/png' });
        // Use application/octet-stream for <a download> so Safari does not preview inline instead of downloading
        downloadBlob = new Blob([bytes], { type: 'application/octet-stream' });
        if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
          imageBlobUrl = URL.createObjectURL(imageBlob);
          downloadBlobUrl = URL.createObjectURL(downloadBlob);
        }
      } catch {
        imageBlob = null;
        downloadBlob = null;
        imageBlobUrl = null;
        downloadBlobUrl = null;
      }
    }

    const photo = {
      filename,
      dataUrl,
      imageBlob,
      imageBlobUrl,
      downloadBlob,
      downloadBlobUrl,
    };
    this.lastPhoto = photo;

    const canShare = Boolean(imageBlob) && this.canSharePngFile(filename);
    const fallbackHref = downloadBlobUrl ?? dataUrl;

    this.photoModal.innerHTML = `
      <div class="photo-modal-card">
        <div class="section-title" style="width:100%;font-size:15px;">
          <span>${escapeHtml(dict.photoModalTitle)}</span>
          <button id="close-photo-modal" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:4px 10px;" type="button">${escapeHtml(dict.closeBtn)}</button>
        </div>
        <img id="photo-preview-img" src="${dataUrl}" alt="${escapeHtml(dict.photoAlt)}">
        <div class="btn-row" style="width:100%;">
          <button id="download-photo-btn" class="action-btn primary" type="button">${escapeHtml(dict.savePngBtn)}</button>
          <button id="retake-photo-btn" class="action-btn" type="button">${escapeHtml(dict.retakeBtn)}</button>
        </div>
        <div class="photo-hint-line">${escapeHtml(dict.photoLongPressHint)}</div>
        <div id="photo-save-feedback" class="pg2v-feedback success" style="width:100%;display:none;">
          <div>${escapeHtml(formatMsg(dict.photoSavedMsg, { name: filename }))}</div>
          <div class="pg2v-fallback-actions">
            <a id="photo-fallback-download" class="action-btn pg2v-mini-btn" href="${escapeHtml(fallbackHref)}" download="${escapeHtml(filename)}" rel="noopener">${escapeHtml(dict.btnManualSave)}</a>
            ${
              canShare
                ? `<button id="btn-share-photo" class="action-btn pg2v-mini-btn" type="button">${escapeHtml(dict.btnSharePg2v)}</button>`
                : ''
            }
            <button id="btn-open-photo" class="action-btn pg2v-mini-btn" type="button">${escapeHtml(dict.btnOpenTab)}</button>
          </div>
        </div>
      </div>
    `;
    this.photoModal.classList.add('open');

    const feedbackEl = document.getElementById('photo-save-feedback');

    document.getElementById('download-photo-btn')?.addEventListener('click', () => {
      if (this.lastPhoto !== photo) return;
      this.triggerPhotoDownload(photo);
      this.scene.audio.playSfx('place');
      this.showToast(formatMsg(t().toastSaveStarted, { name: photo.filename }));
      if (feedbackEl) {
        feedbackEl.style.display = 'block';
        feedbackEl.scrollIntoView({ block: 'nearest' });
      }
    });

    const fallbackLink = document.getElementById('photo-fallback-download') as HTMLAnchorElement | null;
    if (fallbackLink) {
      const prepareFallbackHref = () => {
        fallbackLink.href = photo.downloadBlobUrl ?? photo.dataUrl;
        fallbackLink.download = photo.filename;
      };
      fallbackLink.addEventListener('pointerdown', prepareFallbackHref);
      fallbackLink.addEventListener('click', () => {
        prepareFallbackHref();
        this.scene.audio.playSfx('click');
        this.showToast(formatMsg(t().toastSaveStarted, { name: photo.filename }));
      });
    }

    document.getElementById('btn-share-photo')?.addEventListener('click', async () => {
      if (!photo.imageBlob || typeof navigator.share !== 'function' || typeof File === 'undefined') {
        return;
      }
      const curDict = t();
      try {
        const file = new File([photo.imageBlob], photo.filename, { type: 'image/png' });
        await navigator.share({
          files: [file],
          title: photo.filename,
        });
        this.showToast(formatMsg(curDict.toastShared, { name: photo.filename }));
      } catch (err) {
        if ((err as { name?: string })?.name !== 'AbortError') {
          this.showToast(curDict.toastShareFailed);
        }
      }
    });

    document.getElementById('btn-open-photo')?.addEventListener('click', () => {
      this.scene.audio.playSfx('click');
      const targetUrl = photo.imageBlobUrl ?? photo.dataUrl;
      const opened = window.open(targetUrl, '_blank', 'noopener');
      if (!opened) {
        this.showToast(t().photoPopupBlocked);
      }
    });

    document.getElementById('close-photo-modal')?.addEventListener('click', () => {
      this.closePhotoModal();
    });
    document.getElementById('retake-photo-btn')?.addEventListener('click', () => {
      this.closePhotoModal();
    });
  }

  private renderLanguageOptions(currentCode: LocaleCode): string {
    return SUPPORTED_LOCALES.map(
      (loc) =>
        `<option value="${loc.code}" ${loc.code === currentCode ? 'selected' : ''}>${loc.flag} ${loc.shortCode} — ${escapeHtml(loc.nativeName)}</option>`
    ).join('');
  }

  public render(): void {
    const dict = t();
    const langMeta = getLocaleMeta();
    const mode = this.scene.getMode();
    const settings = this.scene.getSettings();
    const selected = this.scene.getSelectedItem();
    const isPhoto = mode === 'photo';

    // Preserve scroll position of drawer body if re-rendering
    const prevScroll = this.root.querySelector('.drawer-body')?.scrollTop ?? 0;

    this.root.innerHTML = `
      <div class="top-bar">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <div class="brand-pill ui-interactive">${escapeHtml(dict.brandPill)}</div>
          <div class="mode-group ui-interactive">
            <button data-mode="move" class="pill-btn ${mode === 'move' ? 'active' : ''}" type="button">${escapeHtml(dict.modeMove)}</button>
            <button data-mode="pet" class="pill-btn mint ${mode === 'pet' ? 'active' : ''}" type="button">${escapeHtml(dict.modePet)}</button>
            <button data-mode="feed" class="pill-btn peach ${mode === 'feed' ? 'active' : ''}" type="button">${escapeHtml(dict.modeFeed)}</button>
            <button data-mode="charge" class="pill-btn volt ${mode === 'charge' ? 'active' : ''}" type="button">${escapeHtml(dict.modeCharge)}</button>
          </div>
        </div>

        <div class="utility-group ui-interactive">
          <button id="btn-group-move" class="icon-pill" type="button" title="${escapeHtml(dict.groupMoveTitle)}">
            ${escapeHtml(settings.groupMoveCharacter ? dict.groupMoveWhole : dict.groupMoveIndividual)}
          </button>
          <button id="btn-photo-mode" class="icon-pill photo-btn" type="button">
            ${escapeHtml(isPhoto ? dict.exitPhotoMode : dict.enterPhotoMode)}
          </button>
          <button id="btn-mute" class="icon-pill ${settings.muted ? 'muted' : ''}" type="button">
            ${escapeHtml(settings.muted ? dict.soundMuted : dict.soundOn)}
          </button>
          <label class="lang-pill" title="${escapeHtml(dict.langSelectorTitle)}">
            <span>${langMeta.flag}</span>
            <span>${langMeta.shortCode}</span>
            <span class="lang-pill-caret">▾</span>
            <select id="topbar-lang-select" class="lang-native-select" aria-label="${escapeHtml(dict.langSelectorTitle)}">
              ${this.renderLanguageOptions(langMeta.code)}
            </select>
          </label>
          ${
            !isPhoto
              ? `<button id="btn-toggle-drawer" class="icon-pill" type="button">${escapeHtml(this.drawerCollapsed ? dict.drawerOpen : dict.drawerClose)}</button>`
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
            <div>${escapeHtml(dict.affectionLabel)} <strong>${settings.affection}</strong></div>
            <div style="margin-top:3px;color:var(--text-muted);">
              ${escapeHtml(
                mode === 'move'
                  ? dict.hintMove
                  : mode === 'pet'
                  ? dict.hintPet
                  : mode === 'feed'
                  ? dict.hintFeed
                  : dict.hintCharge
              )}
            </div>
          </div>
        </div>

        <div class="drawer-shell">
          <div class="drawer-panel ui-interactive ${this.drawerCollapsed ? 'collapsed' : ''}">
            <div class="drawer-tabs">
              <button data-tab="chara" class="tab-btn ${this.activeTab === 'chara' ? 'active' : ''}" type="button">
                <span>👧</span><span>${escapeHtml(dict.tabChara)}</span>
              </button>
              <button data-tab="decor" class="tab-btn ${this.activeTab === 'decor' ? 'active' : ''}" type="button">
                <span>🛋️</span><span>${escapeHtml(dict.tabDecor)}</span>
              </button>
              <button data-tab="motion" class="tab-btn ${this.activeTab === 'motion' ? 'active' : ''}" type="button">
                <span>✨</span><span>${escapeHtml(dict.tabMotion)}</span>
              </button>
              <button data-tab="care" class="tab-btn ${this.activeTab === 'care' ? 'active' : ''}" type="button">
                <span>💾</span><span>${escapeHtml(dict.tabCare)}</span>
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
    const dict = t();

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
      const partNamePresets = getPartLayerNamePresets();
      const expressionSlots = getExpressionSlots();

      return `
        <div class="section-card">
          <div class="section-title">
            <span>${escapeHtml(dict.secPartLayers)}</span>
            <button id="btn-toggle-walk" data-toggle-walk="1" class="action-btn ${isWandering ? 'mint' : ''}" style="flex:0 0 auto;min-width:auto;padding:3px 9px;font-size:11px;" type="button">
              ${escapeHtml(isWandering ? dict.walkingNow : dict.walkToggle)}
            </button>
          </div>
          <div style="font-size:11px;color:var(--text-muted);line-height:1.45;">
            ${escapeHtml(dict.partLayersDesc)}
          </div>

          <div class="part-chip-row">
            ${partNamePresets
              .map(
                (name) => `<button data-quick-layer-name="${escapeHtml(name)}" class="part-chip" type="button">＋${escapeHtml(name)}</button>`
              )
              .join('')}
          </div>

          <input id="new-layer-name" class="cozy-input" type="text" maxlength="24" placeholder="${escapeHtml(dict.layerNamePlaceholder)}" value="${escapeHtml(this.pendingNewLayerName)}">

          <div class="btn-row">
            <button id="btn-add-part-png" class="action-btn primary" style="padding:6px 8px;font-size:11px;" type="button">${escapeHtml(dict.btnAddPartPng)}</button>
            <button id="btn-add-part-batch" class="action-btn" style="padding:6px 8px;font-size:11px;" type="button">${escapeHtml(dict.btnAddPartBatch)}</button>
            <button id="btn-add-part-empty" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:6px 8px;font-size:11px;" type="button">${escapeHtml(dict.btnAddPartEmpty)}</button>
          </div>

          <div class="layer-list">
            ${
              layers.length === 0
                ? `<div style="font-size:11px;color:var(--text-muted);text-align:center;padding:8px 0;">${escapeHtml(dict.noPartLayers)}</div>`
                : layers
                    .map((layer, idx) => {
                      const thumbUrl = this.getLayerPreviewUrl(layer);
                      const displayLabel = getLocalizedItemLabel(layer);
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
                                ? `<img class="layer-thumb" src="${thumbUrl}" alt="${escapeHtml(displayLabel)}">`
                                : `<div class="layer-thumb-empty">🖼</div>`
                            }
                            <div class="layer-info">
                              ${
                                isEditing
                                  ? `<input data-rename-input="${layer.id}" class="cozy-input" style="padding:3px 6px;font-size:11px;" type="text" maxlength="24" value="${escapeHtml(displayLabel)}">`
                                  : `<button data-select-layer="${layer.id}" class="layer-name-btn" type="button" title="${escapeHtml(dict.clickToSelect)}">${escapeHtml(displayLabel)}</button>`
                              }
                              <div class="layer-meta">
                                ${isAnchor ? `<span class="layer-badge anchor">${escapeHtml(dict.badgeAnchor)}</span>` : ''}
                                ${layer.slot === 'face' ? `<span class="layer-badge face">${escapeHtml(dict.badgeFace)}</span>` : ''}
                                ${isHidden ? `<span class="layer-badge">${escapeHtml(dict.badgeHidden)}</span>` : ''}
                                ${isEmptyPart ? `<span class="layer-badge">${escapeHtml(dict.badgeNoPng)}</span>` : ''}
                              </div>
                            </div>
                          </div>
                          <div class="layer-actions">
                            <button data-layer-vis="${layer.id}" class="mini-icon-btn ${isHidden ? 'off' : ''}" type="button" title="${escapeHtml(isHidden ? dict.tipShow : dict.tipHide)}">${isHidden ? '🙈' : '👁'}</button>
                            <button data-layer-up="${layer.id}" class="mini-icon-btn" type="button" title="${escapeHtml(dict.tipBringForward)}" ${idx === 0 ? 'disabled' : ''}>▲</button>
                            <button data-layer-down="${layer.id}" class="mini-icon-btn" type="button" title="${escapeHtml(dict.tipSendBackward)}" ${idx === layers.length - 1 ? 'disabled' : ''}>▼</button>
                            <button data-layer-png="${layer.id}" class="mini-icon-btn ${isEmptyPart ? 'primary' : ''}" type="button" title="${escapeHtml(dict.tipSetReplacePng)}">${escapeHtml(isEmptyPart ? dict.btnPlusPng : dict.btnChangeImg)}</button>
                            <button data-layer-rename="${layer.id}" class="mini-icon-btn" type="button" title="${escapeHtml(dict.tipRename)}">✎</button>
                            <button data-layer-adjust="${layer.id}" class="mini-icon-btn" type="button" title="${escapeHtml(dict.tipAdjust)}">⚙</button>
                            <button data-layer-del="${layer.id}" class="mini-icon-btn danger" type="button" title="${escapeHtml(dict.tipDeleteLayer)}">🗑</button>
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
            <span>${escapeHtml(dict.secExpressions)}</span>
            <button data-toggle-walk="1" class="action-btn ${isWandering ? 'mint' : ''}" style="flex:0 0 auto;min-width:auto;padding:3px 9px;font-size:11px;" type="button">
              ${escapeHtml(isWandering ? dict.walkingNow : dict.walkToggle)}
            </button>
          </div>
          <div style="font-size:11px;color:var(--text-muted);line-height:1.45;">
            ${escapeHtml(dict.expressionsDesc)}
          </div>
          <div class="expr-grid">
            ${expressionSlots
              .map((slot) => {
                const exprData = faceItem?.expressions?.[slot.type];
                const isLive = curExpr === slot.type;
                return `
                <div data-expr-card="${slot.type}" class="expr-card ${exprData ? 'has-img' : ''} ${isLive ? 'is-live' : ''}">
                  ${isLive ? `<span class="expr-live-tag">${escapeHtml(dict.exprLive)}</span>` : ''}
                  ${
                    exprData?.customDataUrl
                      ? `<img src="${exprData.customDataUrl}" alt="${escapeHtml(slot.label)}">`
                      : `<div class="expr-placeholder">${slot.emoji}</div>`
                  }
                  <div style="text-align:center;line-height:1.25;">
                    <div>${escapeHtml(slot.label)}</div>
                    <div style="font-size:10px;color:var(--text-muted);font-weight:400;">${escapeHtml(slot.hint)}</div>
                  </div>
                  <div class="btn-row" style="width:100%;gap:3px;">
                    <button data-upload-expr="${slot.type}" class="action-btn ${exprData ? '' : 'primary'}" style="padding:3px 5px;font-size:10px;min-width:auto;" type="button">
                      ${escapeHtml(exprData ? dict.btnChange : dict.btnPlusPng)}
                    </button>
                    ${
                      exprData
                        ? `
                      <button data-preview-expr="${slot.type}" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:3px 6px;font-size:10px;" type="button" title="${escapeHtml(dict.tipTestExpr)}">▶</button>
                      <button data-clear-expr="${slot.type}" class="action-btn danger" style="flex:0 0 auto;min-width:auto;padding:3px 6px;font-size:10px;" type="button" title="${escapeHtml(dict.tipClearExpr)}">×</button>
                    `
                        : ''
                    }
                  </div>
                </div>
              `;
              })
              .join('')}
          </div>
          ${
            faceItem
              ? `<button id="btn-adjust-face" class="action-btn" style="font-size:11px;padding:5px 8px;" type="button">${escapeHtml(dict.btnAdjustFace)}</button>`
              : ''
          }
        </div>

        ${this.renderPg2vSection(false)}

        <div class="section-card">
          <div class="section-title"><span>${escapeHtml(dict.secSingleUpload)}</span></div>
          <select id="upload-slot-select" class="cozy-select">
            <option value="body" ${this.customUploadSlot === 'body' ? 'selected' : ''}>${escapeHtml(dict.slotBody)}</option>
            <option value="part" ${this.customUploadSlot === 'part' ? 'selected' : ''}>${escapeHtml(dict.slotPart)}</option>
            <option value="face" ${this.customUploadSlot === 'face' ? 'selected' : ''}>${escapeHtml(dict.slotFace)}</option>
            <option value="eyes" ${this.customUploadSlot === 'eyes' ? 'selected' : ''}>${escapeHtml(dict.slotEyes)}</option>
            <option value="hair" ${this.customUploadSlot === 'hair' ? 'selected' : ''}>${escapeHtml(dict.slotHair)}</option>
            <option value="accessory" ${this.customUploadSlot === 'accessory' ? 'selected' : ''}>${escapeHtml(dict.slotAccessory)}</option>
            <option value="furniture" ${this.customUploadSlot === 'furniture' ? 'selected' : ''}>${escapeHtml(dict.slotFurniture)}</option>
            <option value="food" ${this.customUploadSlot === 'food' ? 'selected' : ''}>${escapeHtml(dict.slotFood)}</option>
            <option value="charger" ${this.customUploadSlot === 'charger' ? 'selected' : ''}>${escapeHtml(dict.slotCharger)}</option>
          </select>
          <button id="btn-upload-part" class="action-btn" type="button">${escapeHtml(dict.btnChoosePng)}</button>
        </div>

        <div class="section-card">
          <div class="section-title"><span>${escapeHtml(dict.secEyesPreset)}</span></div>
          <div class="preset-grid">
            ${EYES_PRESETS.map((p) => {
              const lbl = getPresetLabel(p.key, p.label);
              return `
              <button data-swap-slot="eyes" data-preset-key="${p.key}" class="preset-card ${curEyes === p.key ? 'selected' : ''}" type="button">
                <img src="${p.path}" alt="${escapeHtml(lbl)}">
                <span>${escapeHtml(lbl)}</span>
              </button>
            `;
            }).join('')}
          </div>
        </div>

        <div class="section-card">
          <div class="section-title"><span>${escapeHtml(dict.secHairPreset)}</span></div>
          <div class="preset-grid cols-3">
            ${HAIR_PRESETS.map((p) => {
              const lbl = getPresetLabel(p.key, p.label);
              return `
              <button data-swap-slot="hair" data-preset-key="${p.key}" class="preset-card ${curHair === p.key ? 'selected' : ''}" type="button">
                <img src="${p.path}" alt="${escapeHtml(lbl)}">
                <span>${escapeHtml(lbl)}</span>
              </button>
            `;
            }).join('')}
          </div>
        </div>

        <div class="section-card">
          <div class="section-title"><span>${escapeHtml(dict.secBodyAccPreset)}</span></div>
          <div class="preset-grid">
            ${BODY_PRESETS.map((p) => {
              const lbl = getPresetLabel(p.key, p.label);
              return `
              <button data-swap-slot="body" data-preset-key="${p.key}" class="preset-card ${curBody === p.key ? 'selected' : ''}" type="button">
                <img src="${p.path}" alt="${escapeHtml(lbl)}">
                <span>${escapeHtml(lbl)}</span>
              </button>
            `;
            }).join('')}
            ${ACCESSORY_PRESETS.map((p) => {
              const lbl = getPresetLabel(p.key, p.label);
              return `
              <button data-add-preset="${p.key}" class="preset-card" type="button">
                <img src="${p.path}" alt="${escapeHtml(lbl)}">
                <span>＋ ${escapeHtml(lbl)}</span>
              </button>
            `;
            }).join('')}
          </div>
        </div>
      `;
    }

    if (this.activeTab === 'decor') {
      return `
        <div class="section-card">
          <div class="section-title">
            <span>${escapeHtml(dict.secWallpaper)}</span>
            <button id="btn-upload-wall" class="action-btn" style="flex:0 0 auto;padding:4px 8px;font-size:11px;" type="button">${escapeHtml(dict.btnLoadImg)}</button>
          </div>
          <div class="preset-grid">
            ${WALLPAPER_PRESETS.map((w) => {
              const lbl = getPresetLabel(w.key, w.label);
              return `
              <button data-wall-key="${w.key}" class="preset-card bg-thumb ${settings.wallpaperKey === w.key && !settings.wallpaperCustomUrl ? 'selected' : ''}" type="button">
                <img src="${w.path}" alt="${escapeHtml(lbl)}">
                <span>${escapeHtml(lbl)}</span>
              </button>
            `;
            }).join('')}
          </div>
        </div>

        <div class="section-card">
          <div class="section-title">
            <span>${escapeHtml(dict.secFloor)}</span>
            <button id="btn-upload-floor" class="action-btn" style="flex:0 0 auto;padding:4px 8px;font-size:11px;" type="button">${escapeHtml(dict.btnLoadImg)}</button>
          </div>
          <div class="preset-grid cols-3">
            ${FLOOR_PRESETS.map((f) => {
              const lbl = getPresetLabel(f.key, f.label);
              return `
              <button data-floor-key="${f.key}" class="preset-card bg-thumb ${settings.floorKey === f.key && !settings.floorCustomUrl ? 'selected' : ''}" type="button">
                <img src="${f.path}" alt="${escapeHtml(lbl)}">
                <span>${escapeHtml(lbl)}</span>
              </button>
            `;
            }).join('')}
          </div>
        </div>

        <div class="section-card">
          <div class="section-title"><span>${escapeHtml(dict.secFurnFood)}</span></div>
          <div class="preset-grid">
            ${[...FURNITURE_PRESETS, ...FOOD_PRESETS, ...CHARGER_PRESETS].map((p) => {
              const lbl = getPresetLabel(p.key, p.label);
              return `
              <button data-add-preset="${p.key}" class="preset-card" type="button">
                <img src="${p.path}" alt="${escapeHtml(lbl)}">
                <span>＋ ${escapeHtml(lbl)}</span>
              </button>
            `;
            }).join('')}
          </div>
        </div>
      `;
    }

    if (this.activeTab === 'motion') {
      const items = [...this.scene.getItems()].sort((a, b) => b.depth - a.depth);
      const anchor = this.scene.getCharacterAnchorItem();
      const motionLabels = getMotionLabels();
      const chipSelectorHtml =
        items.length > 0
          ? `
        <div class="section-card">
          <div class="section-title"><span>${escapeHtml(dict.secSwitchPart)}</span></div>
          <div class="part-chip-row">
            ${items
              .map(
                (it) =>
                  `<button data-select-item="${it.id}" class="part-chip ${selected?.id === it.id ? 'selected' : ''}" type="button">${it.visible === false ? '🙈 ' : ''}${escapeHtml(getLocalizedItemLabel(it))}</button>`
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
            <div class="section-title"><span>${escapeHtml(dict.secSelectPrompt)}</span></div>
            <p style="margin:0;font-size:12px;color:var(--text-muted);line-height:1.5;">
              ${escapeHtml(dict.selectPromptDesc)}
            </p>
          </div>
        `;
      }

      const selectedDisplayLabel = getLocalizedItemLabel(selected);
      const isCharMember = selected.groupTag === 'character' || selected.slot === 'part' || selected.slot === 'face';
      const isAnchorSelected = anchor?.id === selected.id;

      return `
        ${chipSelectorHtml}
        <div class="section-card">
          <div class="section-title">
            <span>${escapeHtml(dict.secSelectedPart)}</span>
            <button id="btn-delete-item" class="action-btn danger" style="flex:0 0 auto;min-width:auto;padding:3px 8px;font-size:11px;" type="button">${escapeHtml(dict.btnDelete)}</button>
          </div>

          <div style="display:flex;gap:5px;align-items:center;">
            <input id="input-selected-rename" class="cozy-input" type="text" maxlength="24" value="${escapeHtml(selectedDisplayLabel)}" placeholder="${escapeHtml(dict.partNamePlaceholder)}">
            <button id="btn-toggle-visibility" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:6px 9px;font-size:11px;" type="button">
              ${escapeHtml(selected.visible === false ? dict.visHidden : dict.visShown)}
            </button>
          </div>

          ${
            selected.slot === 'face'
              ? `<div style="font-size:11px;color:var(--text-muted);line-height:1.4;">${escapeHtml(dict.noteFaceLink)}</div>`
              : isAnchorSelected && settings.groupMoveCharacter
              ? `<div style="font-size:11px;color:var(--text-muted);line-height:1.4;">${escapeHtml(dict.noteAnchorScale)}</div>`
              : ''
          }

          <div class="btn-row">
            <button id="btn-layer-up" class="action-btn" type="button">${escapeHtml(dict.btnLayerUp)}</button>
            <button id="btn-layer-down" class="action-btn" type="button">${escapeHtml(dict.btnLayerDown)}</button>
          </div>
          <div class="btn-row">
            <button id="btn-flip-x" class="action-btn" type="button">${escapeHtml(dict.btnFlipX)}</button>
            <button id="btn-toggle-group" class="action-btn" type="button">${escapeHtml(selected.groupTag === 'character' ? dict.btnGroupLinked : dict.btnGroupSolo)}</button>
          </div>

          <div class="slider-row">
            <div class="slider-label"><span>${escapeHtml(dict.nudgeTitle)}</span><span>${escapeHtml(dict.nudgeUnit)}</span></div>
            <div class="nudge-row">
              <button data-nudge="-0.004,0" class="action-btn" style="min-width:auto;padding:4px 0;font-size:11px;" type="button">${escapeHtml(dict.nudgeLeft)}</button>
              <button data-nudge="0,-0.004" class="action-btn" style="min-width:auto;padding:4px 0;font-size:11px;" type="button">${escapeHtml(dict.nudgeUp)}</button>
              <button data-nudge="0,0.004" class="action-btn" style="min-width:auto;padding:4px 0;font-size:11px;" type="button">${escapeHtml(dict.nudgeDown)}</button>
              <button data-nudge="0.004,0" class="action-btn" style="min-width:auto;padding:4px 0;font-size:11px;" type="button">${escapeHtml(dict.nudgeRight)}</button>
            </div>
            ${
              isCharMember && anchor && !isAnchorSelected
                ? `<button id="btn-align-anchor" class="action-btn" style="margin-top:4px;padding:5px 8px;font-size:11px;" type="button">${escapeHtml(dict.btnAlignAnchor)}</button>`
                : ''
            }
          </div>

          <div class="slider-row">
            <div class="slider-label"><span>${escapeHtml(isAnchorSelected && settings.groupMoveCharacter ? dict.scaleWhole : dict.scalePart)}</span><span id="label-scale-val">${Math.round(selected.scale * 100)}%</span></div>
            <input id="slider-scale" type="range" min="0.16" max="1.4" step="0.02" value="${selected.scale}">
          </div>

          ${
            isCharMember && anchor && !isAnchorSelected
              ? `
          <div class="slider-row">
            <div class="slider-label"><span>${escapeHtml(dict.scaleGroupLabel)}</span><span id="label-group-scale-val">${Math.round(anchor.scale * 100)}%</span></div>
            <input id="slider-group-scale" type="range" min="0.16" max="1.4" step="0.02" value="${anchor.scale}">
          </div>
          `
              : ''
          }
        </div>

        <div class="section-card">
          <div class="section-title"><span>${escapeHtml(dict.secIdleMotion)}</span></div>
          <select id="select-motion-type" class="cozy-select">
            ${(Object.entries(motionLabels) as Array<[MotionType, string]>)
              .map(
                ([val, label]) =>
                  `<option value="${val}" ${selected.motion.type === val ? 'selected' : ''}>${escapeHtml(label)}</option>`
              )
              .join('')}
          </select>

          <div class="slider-row">
            <div class="slider-label"><span>${escapeHtml(dict.motionSpeed)}</span><span id="label-speed-val">${selected.motion.speed.toFixed(1)}x</span></div>
            <input id="slider-motion-speed" type="range" min="0.2" max="3.0" step="0.1" value="${selected.motion.speed}">
          </div>

          <div class="slider-row">
            <div class="slider-label"><span>${escapeHtml(dict.motionRange)}</span><span id="label-range-val">${selected.motion.range}</span></div>
            <input id="slider-motion-range" type="range" min="0" max="32" step="1" value="${selected.motion.range}">
          </div>
        </div>
      `;
    }

    // 'care' tab
    const langMeta = getLocaleMeta();
    const bgmTrackName = this.scene.audio.getBgmTrackName();
    const hasCustomBgm = this.scene.audio.hasCustomBgm();
    const isBgmPaused = this.scene.audio.isBgmPaused();
    const isBgmLoop = this.scene.audio.isBgmLoop();
    const bgmVolumePct = Math.round(this.scene.audio.getBgmVolume() * 100);
    return `
      <div class="section-card">
        <div class="section-title"><span>${escapeHtml(dict.secLanguage)}</span></div>
        <select id="care-lang-select" class="cozy-select" aria-label="${escapeHtml(dict.langSelectorTitle)}">
          ${this.renderLanguageOptions(langMeta.code)}
        </select>
        <div style="font-size:11px;color:var(--text-muted);line-height:1.45;">
          ${escapeHtml(dict.languageDesc)}
        </div>
      </div>

      <div class="section-card">
        <div class="section-title"><span>${escapeHtml(dict.secBgm)}</span></div>
        <div class="bgm-track-box">
          <span class="bgm-track-label">${escapeHtml(dict.bgmTrackLabel)}</span>
          <span id="bgm-track-name" class="bgm-track-name" title="${escapeHtml(bgmTrackName || dict.bgmDefaultTrack)}">${escapeHtml(bgmTrackName || dict.bgmDefaultTrack)}</span>
        </div>
        <div class="btn-row">
          <button id="btn-import-bgm" class="action-btn primary" type="button">${escapeHtml(dict.btnImportBgm)}</button>
          ${
            hasCustomBgm
              ? `<button id="btn-reset-bgm" class="action-btn" style="flex:0 0 auto;min-width:auto;" type="button">${escapeHtml(dict.btnResetBgm)}</button>`
              : ''
          }
        </div>
        <div class="btn-row" style="align-items:center;">
          <button id="btn-bgm-play" class="action-btn ${!isBgmPaused ? 'mint' : ''}" type="button">
            ${escapeHtml(isBgmPaused ? dict.btnBgmPlay : dict.btnBgmPause)}
          </button>
          <div class="toggle-row" style="flex:1;justify-content:flex-end;gap:8px;">
            <span>${escapeHtml(dict.toggleBgmLoop)}</span>
            <button id="toggle-bgm-loop" class="toggle-switch ${isBgmLoop ? 'on' : ''}" type="button"></button>
          </div>
        </div>
        <div class="slider-row">
          <div class="slider-label">
            <span>${escapeHtml(dict.bgmVolumeLabel)}</span>
            <span id="label-bgm-volume">${bgmVolumePct}%</span>
          </div>
          <input id="slider-bgm-volume" type="range" min="0" max="100" step="1" value="${bgmVolumePct}">
        </div>
        <div style="font-size:11px;color:var(--text-muted);line-height:1.45;">
          ${escapeHtml(dict.bgmDesc)}
        </div>
      </div>

      <div class="section-card">
        <div class="section-title"><span>${escapeHtml(dict.secCareGlobal)}</span></div>
        <div class="toggle-row">
          <span>${escapeHtml(dict.toggleGlobalPet)}</span>
          <button id="toggle-global-pet" class="toggle-switch ${settings.globalPetEnabled ? 'on' : ''}" type="button"></button>
        </div>
        <div class="toggle-row">
          <span>${escapeHtml(dict.toggleGlobalFeed)}</span>
          <button id="toggle-global-feed" class="toggle-switch ${settings.globalFeedEnabled ? 'on' : ''}" type="button"></button>
        </div>
        <div class="toggle-row">
          <span>${escapeHtml(dict.toggleGlobalCharge)}</span>
          <button id="toggle-global-charge" class="toggle-switch ${settings.globalChargeEnabled ? 'on' : ''}" type="button"></button>
        </div>
        <div style="font-size:11px;color:var(--text-muted);line-height:1.45;">
          ${escapeHtml(dict.careGlobalDesc)}
        </div>
      </div>

      ${
        selected
          ? `
        <div class="section-card">
          <div class="section-title"><span>${escapeHtml(dict.secItemCarePrefix + getLocalizedItemLabel(selected) + dict.secItemCareSuffix)}</span></div>
          <div class="toggle-row">
            <span>${escapeHtml(dict.toggleItemPet)}</span>
            <button id="toggle-item-pet" class="toggle-switch ${selected.care.pettable ? 'on' : ''}" type="button"></button>
          </div>
          <div class="toggle-row">
            <span>${escapeHtml(dict.toggleItemFeedable)}</span>
            <button id="toggle-item-feedable" class="toggle-switch ${selected.care.feedable ? 'on' : ''}" type="button"></button>
          </div>
          <div class="toggle-row">
            <span>${escapeHtml(dict.toggleItemFood)}</span>
            <button id="toggle-item-food" class="toggle-switch ${selected.care.isFood ? 'on' : ''}" type="button"></button>
          </div>
          <div class="toggle-row">
            <span>${escapeHtml(dict.toggleItemChargeable)}</span>
            <button id="toggle-item-chargeable" class="toggle-switch ${selected.care.chargeable ? 'on' : ''}" type="button"></button>
          </div>
          <div class="toggle-row">
            <span>${escapeHtml(dict.toggleItemCharger)}</span>
            <button id="toggle-item-charger" class="toggle-switch ${selected.care.isCharger ? 'on' : ''}" type="button"></button>
          </div>
        </div>
      `
          : ''
      }

      ${this.renderPg2vSection(true)}
    `;
  }

  private renderPg2vSection(includeReset: boolean): string {
    const dict = t();
    const resolvedName = formatPg2vFilename(this.pendingExportFilename);
    const canShare = this.lastExport ? this.canSharePg2vFile(this.lastExport.filename) : false;
    return `
      <div class="section-card">
        <div class="section-title"><span>${escapeHtml(dict.secPg2v)}</span></div>
        <div style="font-size:11px;color:var(--text-muted);line-height:1.45;">
          ${escapeHtml(dict.pg2vDescPrefix)}<strong>.pg2v</strong>${escapeHtml(dict.pg2vDescSuffix)}
        </div>
        <div class="slider-row">
          <div class="slider-label">
            <span>${escapeHtml(dict.pg2vFilenameLabel)}</span>
            <span>${escapeHtml(dict.pg2vAutoExt)}</span>
          </div>
          <div class="filename-input-wrap">
            <input id="input-export-filename" class="cozy-input" type="text" maxlength="64" placeholder="${escapeHtml(dict.pg2vFilenamePlaceholder)}" value="${escapeHtml(this.pendingExportFilename)}">
            <span class="filename-ext-badge">.pg2v</span>
          </div>
          <div class="pg2v-preview-line">${escapeHtml(dict.pg2vSaveNameLabel)} <strong id="export-filename-preview">${escapeHtml(resolvedName)}</strong></div>
        </div>
        <div class="btn-row">
          <button id="btn-export-pg2v" class="action-btn mint" type="button">${escapeHtml(dict.btnExportPg2v)}</button>
          <button id="btn-import-pg2v" class="action-btn" type="button">${escapeHtml(dict.btnImportPg2v)}</button>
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
                <a id="pg2v-fallback-download" class="action-btn pg2v-mini-btn" href="${escapeHtml(this.lastExport.blobUrl ?? '#')}" download="${escapeHtml(this.lastExport.filename)}">${escapeHtml(dict.btnManualSave)}</a>
                ${
                  canShare
                    ? `<button id="btn-share-pg2v" class="action-btn pg2v-mini-btn" type="button">${escapeHtml(dict.btnSharePg2v)}</button>`
                    : ''
                }
                <button id="btn-open-pg2v" class="action-btn pg2v-mini-btn" type="button">${escapeHtml(dict.btnOpenTab)}</button>
                <button id="btn-copy-pg2v" class="action-btn pg2v-mini-btn" type="button">${escapeHtml(dict.btnCopy)}</button>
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
            ? `<button id="btn-reset-room" class="action-btn danger" type="button">${escapeHtml(dict.btnResetRoom)}</button>`
            : ''
        }
      </div>
    `;
  }

  private renderPhotoBar(): string {
    const dict = t();
    const curFrame = this.scene.getPhotoFrame();
    const faceItem = this.scene.getFaceLayerItem();
    const photoExpr = this.scene.getPhotoExpression();
    const expressionSlots = getExpressionSlots();
    const availableExprs = faceItem?.expressions
      ? expressionSlots.filter((s) => Boolean(faceItem.expressions?.[s.type]))
      : [];
    const showPresetEyes = availableExprs.length === 0 && this.scene.hasPresetCharacterEyes();
    const hasAnchor = Boolean(this.scene.getCharacterAnchorItem());

    return `
      <div class="photo-bar active ui-interactive">
        ${
          availableExprs.length > 0
            ? `
        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
          <span style="font-size:12px;font-weight:700;">${escapeHtml(dict.photoExprLabel)}</span>
          <button data-photo-expr="auto" class="action-btn ${photoExpr === null ? 'primary' : ''}" style="flex:0 0 auto;min-width:auto;padding:4px 8px;font-size:11px;" type="button">${escapeHtml(dict.photoExprAuto)}</button>
          ${availableExprs
            .map(
              (s) =>
                `<button data-photo-expr="${s.type}" class="action-btn ${photoExpr === s.type ? 'primary' : ''}" style="flex:0 0 auto;min-width:auto;padding:4px 8px;font-size:11px;" type="button">${s.emoji} ${escapeHtml(s.label)}</button>`
            )
            .join('')}
        </div>
        `
            : showPresetEyes
            ? `
        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
          <span style="font-size:12px;font-weight:700;">${escapeHtml(dict.photoEyesLabel)}</span>
          ${EYES_PRESETS.map((e) => {
            const lbl = getPresetLabel(e.key, e.label);
            return `<button data-photo-eyes="${e.key}" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:4px 8px;font-size:11px;" type="button">${escapeHtml(lbl)}</button>`;
          }).join('')}
        </div>
        `
            : ''
        }

        ${
          hasAnchor
            ? `<button id="btn-photo-flip" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:4px 9px;font-size:11px;" type="button">${escapeHtml(dict.btnPhotoFlip)}</button>`
            : ''
        }

        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
          <span style="font-size:12px;font-weight:700;">${escapeHtml(dict.photoFrameLabel)}</span>
          ${(
            [
              ['none', dict.frameNone],
              ['polaroid', dict.framePolaroid],
              ['ribbon', dict.frameRibbon],
              ['sparkle', dict.frameSparkle],
            ] as Array<[PhotoFrameType, string]>
          )
            .map(
              ([id, lbl]) =>
                `<button data-photo-frame="${id}" class="action-btn ${curFrame === id ? 'primary' : ''}" style="flex:0 0 auto;min-width:auto;padding:4px 8px;font-size:11px;" type="button">${escapeHtml(lbl)}</button>`
            )
            .join('')}
        </div>

        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
          <span style="font-size:12px;font-weight:700;">${escapeHtml(dict.photoStickerLabel)}</span>
          ${PHOTO_STICKERS.map(
            (em) => `<button data-add-sticker="${em}" class="sticker-btn" type="button">${em}</button>`
          ).join('')}
          <button id="btn-clear-stickers" class="action-btn" style="flex:0 0 auto;min-width:auto;padding:4px 8px;font-size:11px;" type="button">${escapeHtml(dict.btnClearStickers)}</button>
        </div>

        <button id="btn-take-photo" class="action-btn primary" style="flex:0 0 auto;padding:8px 16px;" type="button">${escapeHtml(dict.btnTakePhoto)}</button>
      </div>
    `;
  }

  private handleLanguageSelect(nextCode: LocaleCode): void {
    this.scene.audio.playSfx('click');
    setLocale(nextCode);
    const meta = getLocaleMeta(nextCode);
    this.showToast(
      formatMsg(t().toastLanguageChanged, {
        name: `${meta.flag} ${meta.nativeName}`,
      })
    );
  }

  private bindUIEvents(selected: ReturnType<RoomScene['getSelectedItem']>, settings: ReturnType<RoomScene['getSettings']>): void {
    // Language selectors
    const topLangSel = document.getElementById('topbar-lang-select') as HTMLSelectElement | null;
    topLangSel?.addEventListener('change', () => {
      this.handleLanguageSelect(topLangSel.value as LocaleCode);
    });
    const careLangSel = document.getElementById('care-lang-select') as HTMLSelectElement | null;
    careLangSel?.addEventListener('change', () => {
      this.handleLanguageSelect(careLangSel.value as LocaleCode);
    });

    // Mode buttons
    this.root.querySelectorAll<HTMLElement>('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.scene.audio.unlockAndStartBgm();
        const m = btn.dataset.mode as 'move' | 'pet' | 'feed' | 'charge';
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
      const dict = t();
      this.scene.updateSettings({ muted: !settings.muted });
      if (!settings.muted) {
        this.showToast(dict.toastMuted);
      } else {
        this.scene.audio.unlockAndStartBgm();
        this.showToast(dict.toastUnmuted);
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
      const dict = t();
      const name =
        (this.pendingNewLayerName || '').trim() ||
        formatMsg(dict.partNumberedDefault, { n: this.scene.getCharacterLayers().length + 1 });
      this.pendingNewLayerName = '';
      await this.scene.addPartLayer(name);
      this.showToast(formatMsg(dict.toastEmptyLayerAdded, { name }));
    });

    this.root.querySelectorAll<HTMLElement>('[data-select-layer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.scene.audio.playSfx('click');
        this.scene.selectItem(btn.dataset.selectLayer!);
      });
    });

    this.root.querySelectorAll<HTMLElement>('[data-layer-vis]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dict = t();
        const visible = this.scene.toggleItemVisibility(btn.dataset.layerVis!);
        this.showToast(visible ? dict.toastLayerShown : dict.toastLayerHidden);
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
        this.showToast(t().toastLayerDeleted);
      });
    });

    // Emotion expression PNG layer controls & walk toggle
    this.root.querySelectorAll<HTMLElement>('[data-toggle-walk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dict = t();
        const nowWalking = this.scene.toggleCharacterWander();
        this.showToast(nowWalking ? dict.toastWalkStarted : dict.toastWalkStopped);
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
        this.showToast(t().toastExprCleared);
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
          const lbl = getPresetLabel(preset.key, preset.label);
          this.showToast(formatMsg(t().toastPresetAdded, { name: lbl }));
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
        const initialDisplay = getLocalizedItemLabel(selected);
        renameInput.addEventListener('focus', () => {
          this.isEditingText = true;
        });
        renameInput.addEventListener('blur', () => {
          this.isEditingText = false;
          if (renameInput.value.trim() && renameInput.value.trim() !== initialDisplay) {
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
        const dict = t();
        const visible = this.scene.toggleItemVisibility(selected.id);
        this.showToast(visible ? dict.toastShown : dict.toastHidden);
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
        this.showToast(t().toastPartDeleted);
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
        this.showToast(t().toastAligned);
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

    // BGM / Music Player controls
    document.getElementById('btn-import-bgm')?.addEventListener('click', () => {
      this.scene.audio.playSfx('click');
      this.customBgmInput.click();
    });
    document.getElementById('btn-reset-bgm')?.addEventListener('click', () => {
      this.scene.audio.playSfx('click');
      this.scene.audio.clearCustomBgm();
      this.showToast(t().toastBgmReset);
    });
    document.getElementById('btn-bgm-play')?.addEventListener('click', () => {
      this.scene.audio.playSfx('click');
      this.scene.audio.toggleBgmPlayPause();
    });
    document.getElementById('toggle-bgm-loop')?.addEventListener('click', () => {
      this.scene.audio.playSfx('click');
      this.scene.audio.setBgmLoop(!this.scene.audio.isBgmLoop());
    });
    const bgmVolSlider = document.getElementById('slider-bgm-volume') as HTMLInputElement | null;
    bgmVolSlider?.addEventListener('input', () => {
      this.isAdjustingSlider = true;
      const val = Number(bgmVolSlider.value);
      const lbl = document.getElementById('label-bgm-volume');
      if (lbl) lbl.textContent = `${Math.round(val)}%`;
      this.scene.audio.setBgmVolume(val / 100);
    });
    bgmVolSlider?.addEventListener('change', () => {
      this.isAdjustingSlider = false;
      this.render();
    });

    // Care toggles & Save/Load
    document.getElementById('toggle-global-pet')?.addEventListener('click', () => {
      this.scene.audio.playSfx('click');
      this.scene.updateSettings({ globalPetEnabled: !settings.globalPetEnabled });
    });
    document.getElementById('toggle-global-feed')?.addEventListener('click', () => {
      this.scene.audio.playSfx('click');
      this.scene.updateSettings({ globalFeedEnabled: !settings.globalFeedEnabled });
    });
    document.getElementById('toggle-global-charge')?.addEventListener('click', () => {
      this.scene.audio.playSfx('click');
      this.scene.updateSettings({ globalChargeEnabled: !settings.globalChargeEnabled });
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
      document.getElementById('toggle-item-chargeable')?.addEventListener('click', () => {
        this.scene.audio.playSfx('click');
        this.scene.updateItem(selected.id, {
          care: { ...selected.care, chargeable: !selected.care.chargeable },
        });
      });
      document.getElementById('toggle-item-charger')?.addEventListener('click', () => {
        this.scene.audio.playSfx('click');
        this.scene.updateItem(selected.id, {
          care: { ...selected.care, isCharger: !selected.care.isCharger },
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
          this.showToast(formatMsg(t().toastSaveStarted, { name: this.lastExport.filename }));
        }
      });
    }

    document.getElementById('btn-share-pg2v')?.addEventListener('click', async () => {
      if (!this.lastExport || typeof navigator.share !== 'function' || typeof File === 'undefined') {
        return;
      }
      const dict = t();
      try {
        const file = new File([this.lastExport.json], this.lastExport.filename, {
          type: 'application/octet-stream',
        });
        await navigator.share({
          files: [file],
          title: this.lastExport.filename,
        });
        this.showToast(formatMsg(dict.toastShared, { name: this.lastExport.filename }));
      } catch (err) {
        if ((err as { name?: string })?.name !== 'AbortError') {
          this.showToast(dict.toastShareFailed);
        }
      }
    });

    document.getElementById('btn-open-pg2v')?.addEventListener('click', () => {
      if (!this.lastExport) return;
      this.scene.audio.playSfx('click');
      const targetUrl = this.lastExport.blobUrl ?? this.buildPg2vDataUrl(this.lastExport.json, 'text/plain');
      const opened = window.open(targetUrl, '_blank', 'noopener');
      if (!opened) {
        this.showToast(t().toastPopupBlocked);
      }
    });

    document.getElementById('btn-copy-pg2v')?.addEventListener('click', async () => {
      if (!this.lastExport) return;
      const dict = t();
      const ok = await this.copyTextToClipboard(this.lastExport.json);
      this.scene.audio.playSfx('click');
      this.showToast(
        ok
          ? formatMsg(dict.toastCopied, { name: this.lastExport.filename })
          : dict.toastCopyFailed
      );
    });

    document.getElementById('btn-reset-room')?.addEventListener('click', () => {
      this.pg2vFeedback = null;
      this.revokeLastExportUrl();
      this.lastExport = null;
      void this.scene.resetToDefault();
      this.showToast(t().toastRoomReset);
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
