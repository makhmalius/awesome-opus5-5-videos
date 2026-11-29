// All times are seconds on the narration track (public/audio/narration.mp3, 59.4s).
// Sentence and keyword times come from silence detection + Whisper word timestamps.

export const FPS = 30;
export const DURATION_S = 60;

// Scene start times (a scene runs until the next one starts).
export const SCENES = {
  industry: 0,
  power: 3.7,
  fund: 8.0,
  cert: 17.7,
  nahal: 26.1,
  data: 31.45,
  future: 43.0,
  end: 49.5,
} as const;

// When the white logo card takes over inside the end scene.
export const LOGO_AT = 56.9;

// Subtitles: the original script text (not the speech-recognition output).
export const CAPTIONS: {from: number; to: number; text: string}[] = [
  {from: 0.39, to: 3.4, text: "نفت، گاز و برق را هر روز مصرف می‌کنیم."},
  {from: 3.86, to: 7.68, text: "اما چطور می‌شود در بازار انرژی سرمایه‌گذاری کرد؟"},
  {from: 8.16, to: 10.9, text: "انرژینو، صندوق انرژی نوویراست."},
  {from: 11.08, to: 13.5, text: "با خرید واحدهای صندوق، می‌توانید"},
  {from: 13.56, to: 17.54, text: "به‌صورت غیرمستقیم در این بازار سرمایه‌گذاری کنید."},
  {from: 17.86, to: 22.1, text: "بررسی و انتخاب ابزارهایی مثل گواهی‌های مرتبط با نفت"},
  {from: 22.18, to: 26.1, text: "یا گواهی‌های صرفه‌جویی برق و گاز، با تیم مدیریت صندوق است."},
  {from: 26.12, to: 31.3, text: "نوویرا پیش‌تر در صندوق نهال با همین جنس تصمیم‌ها روبه‌رو بوده."},
  {from: 31.58, to: 34.2, text: "چه زمانی عرضهٔ زعفران تغییر می‌کند؟"},
  {from: 34.3, to: 36.4, text: "کدام گواهی بیشتر معامله می‌شود؟"},
  {from: 36.5, to: 39.6, text: "و چه وقت باید سهم زعفران را در سبد تغییر داد؟"},
  {from: 39.72, to: 42.92, text: "این تجربه حالا در مدیریت انرژینو به کار می‌آید."},
  {from: 43.14, to: 45.9, text: "با اضافه‌شدن گواهی‌های تازه به بورس انرژی،"},
  {from: 46.08, to: 49.5, text: "گزینه‌های بیشتری برای بررسی پیش روی انرژینو قرار می‌گیرد."},
  {from: 49.56, to: 53.3, text: "تیم صندوق هر ابزار را از نظر قیمت،"},
  {from: 53.36, to: 58.3, text: "حجم معاملات و نقشی که می‌تواند در سبد داشته باشد، بررسی می‌کند."},
];
