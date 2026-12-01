// Episode 2 — energy-saving certificates. Times are seconds on public/ep2/narration.mp3 (64.1s),
// taken from Whisper word timestamps.

export const EP2_DURATION_S = 67;

export const EP2_SCENES = {
  heat: 0,
  factory: 6.1,
  verify: 14.3,
  cert: 22.8,
  asset: 31.75,
  time: 40.95,
  enerjino: 48.3,
  tagline: 58.75,
} as const;

export const EP2_LOGO_AT = 64.0;

// Subtitles: the script as written (colloquial), not the speech-recognition output.
export const EP2_CAPTIONS: { from: number; to: number; text: string }[] = [
  { from: 0.05, to: 2.95, text: "ساعت دو بعدازظهر یک روز گرم تیرماهه." },
  { from: 3.5, to: 5.95, text: "مصرف برق به اوج نزدیک می‌شه." },
  { from: 6.2, to: 8.5, text: "حالا تصور کن توی این شرایط" },
  { from: 8.6, to: 11.25, text: "یک کارخونه با بهینه‌کردن تجهیزاتش،" },
  { from: 11.38, to: 14.1, text: "بخشی از برق مصرفی خودش رو کاهش بده." },
  {
    from: 14.4,
    to: 19.3,
    text: "اگر این صرفه‌جویی طبق سازوکارهای مشخص، اندازه‌گیری و تأیید بشه،",
  },
  {
    from: 19.42,
    to: 22.85,
    text: "می‌تونه مبنای صدور گواهی صرفه‌جویی انرژی قرار بگیره.",
  },
  {
    from: 22.92,
    to: 28.7,
    text: "این گواهی، سندیه که به مقدار مشخصی از برقِ صرفه‌جویی‌شده مربوط می‌شه",
  },
  { from: 28.8, to: 31.6, text: "و می‌تونه در بورس انرژی معامله بشه." },
  {
    from: 31.86,
    to: 35.5,
    text: "یعنی صرفه‌جویی، علاوه بر کم‌کردن فشار روی شبکه،",
  },
  {
    from: 35.6,
    to: 40.8,
    text: "می‌تونه از طریق این بازار به یک دارایی قابل معامله هم تبدیل بشه.",
  },
  { from: 41.06, to: 43.0, text: "زمان صرفه‌جویی هم مهمه." },
  {
    from: 43.16,
    to: 48.25,
    text: "شرایط گواهی‌ها می‌تونه با توجه به زمان و نوع صرفه‌جویی متفاوت باشه.",
  },
  {
    from: 48.4,
    to: 53.0,
    text: "انرژینو هم با سرمایه‌گذاری در ابزارهای مرتبط با بازار انرژی،",
  },
  {
    from: 53.08,
    to: 58.6,
    text: "از جمله گواهی‌های مجاز، مسیری برای حضور سرمایه‌گذاران در این بازاره.",
  },
  { from: 58.88, to: 61.6, text: "گاهی انرژی‌ای که مصرف نمی‌شه،" },
  { from: 61.76, to: 63.9, text: "خودش آغاز یک فرصته." },
];
