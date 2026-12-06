export type LocaleCode =
  | 'ja'
  | 'en'
  | 'en-US'
  | 'ko'
  | 'zh-CN'
  | 'zh-TW'
  | 'zh-HK'
  | 'ru'
  | 'pt'
  | 'es'
  | 'fr'
  | 'it'
  | 'de'
  | 'pl'
  | 'tr'
  | 'vi'
  | 'fil'
  | 'th';

export interface LocaleMeta {
  code: LocaleCode;
  shortCode: string;
  flag: string;
  nativeName: string;
  htmlLang: string;
}

export interface TranslationDict {
  // App & Title Screen
  appName: string;
  docTitle: string;
  titleDesc: string;
  playBtn: string;

  // Top Bar
  brandPill: string;
  modeMove: string;
  modePet: string;
  modeFeed: string;
  modeCharge: string;
  groupMoveTitle: string;
  groupMoveWhole: string;
  groupMoveIndividual: string;
  enterPhotoMode: string;
  exitPhotoMode: string;
  soundOn: string;
  soundMuted: string;
  drawerOpen: string;
  drawerClose: string;
  langSelectorTitle: string;

  // Left Status Badge
  affectionLabel: string;
  hintMove: string;
  hintPet: string;
  hintFeed: string;
  hintCharge: string;

  // Drawer Tabs
  tabChara: string;
  tabDecor: string;
  tabMotion: string;
  tabCare: string;

  // Chara Tab - Part Layers
  secPartLayers: string;
  walkingNow: string;
  walkToggle: string;
  partLayersDesc: string;
  layerNamePlaceholder: string;
  btnAddPartPng: string;
  btnAddPartBatch: string;
  btnAddPartEmpty: string;
  noPartLayers: string;
  clickToSelect: string;
  badgeAnchor: string;
  badgeFace: string;
  badgeHidden: string;
  badgeNoPng: string;
  tipShow: string;
  tipHide: string;
  tipBringForward: string;
  tipSendBackward: string;
  tipSetReplacePng: string;
  btnPlusPng: string;
  btnChangeImg: string;
  tipRename: string;
  tipAdjust: string;
  tipDeleteLayer: string;

  // Chara Tab - Expressions
  secExpressions: string;
  expressionsDesc: string;
  exprLive: string;
  btnChange: string;
  tipTestExpr: string;
  tipClearExpr: string;
  btnAdjustFace: string;
  exprNormalLabel: string;
  exprNormalHint: string;
  exprWalkLabel: string;
  exprWalkHint: string;
  exprHappyLabel: string;
  exprHappyHint: string;
  exprEatLabel: string;
  exprEatHint: string;
  exprChargeLabel: string;
  exprChargeHint: string;

  // Chara Tab - Single Upload & Presets
  secSingleUpload: string;
  slotBody: string;
  slotPart: string;
  slotFace: string;
  slotEyes: string;
  slotHair: string;
  slotAccessory: string;
  slotFurniture: string;
  slotFood: string;
  slotCharger: string;
  btnChoosePng: string;
  secEyesPreset: string;
  secHairPreset: string;
  secBodyAccPreset: string;

  // Decor Tab
  secWallpaper: string;
  secFloor: string;
  btnLoadImg: string;
  secFurnFood: string;

  // Motion & Layer Tab
  secSwitchPart: string;
  secSelectPrompt: string;
  selectPromptDesc: string;
  secSelectedPart: string;
  btnDelete: string;
  partNamePlaceholder: string;
  visShown: string;
  visHidden: string;
  noteFaceLink: string;
  noteAnchorScale: string;
  btnLayerUp: string;
  btnLayerDown: string;
  btnFlipX: string;
  btnGroupLinked: string;
  btnGroupSolo: string;
  nudgeTitle: string;
  nudgeUnit: string;
  nudgeLeft: string;
  nudgeUp: string;
  nudgeDown: string;
  nudgeRight: string;
  btnAlignAnchor: string;
  scaleWhole: string;
  scalePart: string;
  scaleGroupLabel: string;
  secIdleMotion: string;
  motionWander: string;
  motionBob: string;
  motionSway: string;
  motionCw: string;
  motionCcw: string;
  motionNone: string;
  motionSpeed: string;
  motionRange: string;

  // Care & Settings Tab
  secLanguage: string;
  languageDesc: string;
  secCareGlobal: string;
  toggleGlobalPet: string;
  toggleGlobalFeed: string;
  toggleGlobalCharge: string;
  careGlobalDesc: string;
  secItemCarePrefix: string;
  secItemCareSuffix: string;
  toggleItemPet: string;
  toggleItemFeedable: string;
  toggleItemFood: string;
  toggleItemChargeable: string;
  toggleItemCharger: string;

  // Custom BGM / Music Player
  secBgm: string;
  bgmDesc: string;
  bgmTrackLabel: string;
  bgmDefaultTrack: string;
  btnImportBgm: string;
  btnResetBgm: string;
  btnBgmPlay: string;
  btnBgmPause: string;
  toggleBgmLoop: string;
  bgmVolumeLabel: string;

  // PG2V Save / Load
  secPg2v: string;
  pg2vDescPrefix: string;
  pg2vDescSuffix: string;
  pg2vFilenameLabel: string;
  pg2vAutoExt: string;
  pg2vFilenamePlaceholder: string;
  pg2vSaveNameLabel: string;
  btnExportPg2v: string;
  btnImportPg2v: string;
  btnManualSave: string;
  btnSharePg2v: string;
  btnOpenTab: string;
  btnCopy: string;
  btnResetRoom: string;

  // Photo Mode Bar & Modal
  photoExprLabel: string;
  photoExprAuto: string;
  photoEyesLabel: string;
  btnPhotoFlip: string;
  photoFrameLabel: string;
  frameNone: string;
  framePolaroid: string;
  frameRibbon: string;
  frameSparkle: string;
  photoStickerLabel: string;
  btnClearStickers: string;
  btnTakePhoto: string;
  photoModalTitle: string;
  closeBtn: string;
  photoAlt: string;
  savePngBtn: string;
  retakeBtn: string;
  photoLongPressHint: string;
  photoSavedMsg: string;
  photoPopupBlocked: string;

  // Preset Names & Default Labels
  partPresets: string[];
  presets: Record<string, string>;
  defaultBodyLabel: string;
  defaultEyesLabel: string;
  defaultHairLabel: string;
  defaultAccLabel: string;
  faceLayerDefaultName: string;
  customCharDefault: string;
  partFallback: string;
  customFallback: string;

  // Toasts & Feedback Templates (use {name}, {count}, {items}, {exprs}, {detail}, {n})
  toastLayerAdded: string;
  toastLayersAddedBatch: string;
  toastLayerPngSet: string;
  toastCharArrived: string;
  toastFaceNormalSet: string;
  toastItemAddedRoom: string;
  toastExprPngSet: string;
  toastCustomWall: string;
  toastCustomFloor: string;
  pg2vDetailWithExpr: string;
  pg2vDetailItems: string;
  pg2vLoadedMsg: string;
  toastPg2vLoaded: string;
  pg2vLoadFailed: string;
  pg2vExportedMsg: string;
  toastPg2vExported: string;
  toastPhotoFailed: string;
  toastMuted: string;
  toastUnmuted: string;
  toastEmptyLayerAdded: string;
  toastLayerShown: string;
  toastLayerHidden: string;
  toastLayerDeleted: string;
  toastWalkStarted: string;
  toastWalkStopped: string;
  toastExprCleared: string;
  toastPresetAdded: string;
  toastShown: string;
  toastHidden: string;
  toastPartDeleted: string;
  toastAligned: string;
  toastSaveStarted: string;
  toastShared: string;
  toastShareFailed: string;
  toastPopupBlocked: string;
  toastCopied: string;
  toastCopyFailed: string;
  toastRoomReset: string;
  toastLanguageChanged: string;
  toastBgmLoaded: string;
  toastBgmLoadFailed: string;
  toastBgmReset: string;
  toastBgmPlayBlocked: string;

  // PG2V Validation Errors
  pg2vErrEmpty: string;
  pg2vErrJson: string;
  pg2vErrInvalid: string;
  pg2vErrFormat: string;
  pg2vErrVersion: string;
  pg2vErrNoItems: string;
  pg2vErrItemFormat: string;
  partNumberedDefault: string;

  // System Speech Bubbles in RoomScene
  bubbleReset: string;
  bubbleAddedParts: string;
  bubblePetOff: string;
  bubbleFeedOff: string;
  bubbleChargeOff: string;
}
