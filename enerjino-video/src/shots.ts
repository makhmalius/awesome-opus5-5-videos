// Shot data from the Enerjino storyboard (fa). Times in seconds, taken from the real narration (public/audio/narration.mp3, 59.4s)
// via silence detection + Whisper segment timestamps.
export type Shot = {
  id: string;
  from: number;
  to: number;
  title: string;
  narration: string;
  keywords: string[]; // on-screen text
  art: "industry" | "power" | "fund" | "cert" | "nahal" | "data" | "future" | "end";
};

export const shots: Shot[] = [
  {id: "industry", from: 0.39, to: 3.4, title: "انرژی در زندگی روزمره", narration: "نَفت، گاز و بَرق را هر روز مَصرَف می‌کنیم.", keywords: ["نفت", "گاز", "برق"], art: "industry"},
  {id: "power", from: 3.91, to: 7.68, title: "سؤال آغازین", narration: "امّا چطور می‌شود در بازارِ اِنِرژی سرمایه‌گذاری کرد؟", keywords: ["سرمایه‌گذاری در بازار انرژی؟"], art: "power"},
  {id: "fund", from: 8.16, to: 17.54, title: "معرفی صندوق", narration: "اِنِرژینو، صندوقِ اِنِرژیِ نُوویراست. با خریدِ واحدهایِ صندوق، می‌توانید به‌صورتِ غیرمُستقیم در این بازار سرمایه‌گذاری کنید.", keywords: ["انرژینو"], art: "fund"},
  {id: "cert", from: 17.88, to: 26.2, title: "ابزارهای بازار انرژی", narration: "بررسی و انتخابِ ابزارهایی مثلِ گواهی‌هایِ مرتبط با نَفت یا گواهی‌هایِ صَرفه‌جوییِ بَرق و گاز، با تیمِ مدیریتِ صندوق است.", keywords: ["گواهی مرتبط با نفت", "گواهی صرفه‌جویی برق و گاز"], art: "cert"},
  {id: "nahal", from: 26.6, to: 31.3, title: "تجربهٔ نهال", narration: "نُوویرا پیش‌تر در صندوقِ نَهال با همین جِنسِ تصمیم‌ها روبه‌رو بوده.", keywords: ["تجربهٔ نوویرا در صندوق نهال"], art: "nahal"},
  {id: "data", from: 31.57, to: 42.92, title: "تصمیم‌های مدیریت سبد", narration: "چه زمانی عَرضهٔ زَعفَران تغییر می‌کند؟ کدام گواهی بیشتر مُعامِله می‌شود؟ و چه وقت باید سَهمِ زَعفَران را در سَبَد تغییر داد؟ این تجربه حالا در مدیریتِ اِنِرژینو به کار می‌آید.", keywords: ["عرضه", "حجم معاملات", "وزن در سبد"], art: "data"},
  {id: "future", from: 43.14, to: 49.56, title: "چشم‌انداز صندوق", narration: "با اضافه‌شدنِ گواهی‌هایِ تازه به بورسِ اِنِرژی، گزینه‌هایِ بیشتری برایِ بررسی پیشِ رویِ اِنِرژینو قرار می‌گیرد.", keywords: ["ابزارهای تازه", "گزینه‌های بیشتر"], art: "future"},
  {id: "end", from: 49.56, to: 60, title: "معیار بررسی و کارت پایان", narration: "تیمِ صندوق هر ابزار را از نظرِ قیمت، حَجمِ مُعامِلات و نقشی که می‌تواند در سَبَد داشته باشد، بررسی می‌کند.", keywords: ["قیمت", "حجم معاملات", "نقش در سبد"], art: "end"},
];

export const FPS = 30;
export const TOTAL_SECONDS = 60;
export const COLORS = {yellow: "#FFD300", charcoal: "#231F20", navy: "#1d365c"};
