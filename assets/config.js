/*
 * تنظیمات اختصاصی هر دیتاست.
 * هنگام استفاده از این قالب، فقط همین فایل را برای نام، توضیحات،
 * مخزن، مسیر API و ظاهر پروژه تنظیم کنید.
 */
window.DATASET_CONFIG = {
  id: "afghanistan-districts",
  title: "دیتاست ولسوالی‌های افغانستان",
  description:
    "دیتاست ساده و رایگان شامل اطلاعات ۴۲۲ ولسوالی افغانستان: نام ولسوالی، ولایت و نوع، به سه زبان دری، انگلیسی و پشتو؛ مناسب برای وب‌سایت‌ها و برنامه‌ها.",
  repository: "https://github.com/Laal-Community/datasets-afghanistan-woluswali",
  publicBaseUrl: "https://laal-community.github.io",
  manifestUrl: "./api/manifest.json",
  dataUrl: "./api/AfghanistanDistricts",
  recordsKey: "records",
  pageSize: 50,
  locale: "fa",
  direction: "rtl",
  theme: {
    background: "#edf1f6",
    surface: "#ffffff",
    ink: "#1b2433",
    muted: "#667085",
    accent: "#2b5a8a",
    accentSoft: "#dde7f2",
    line: "#cfd9e5",
    code: "#1b2433",
  },
  fields: {
    id: { label: "شناسه", visible: true },
    name: { label: "نام ولسوالی", visible: true },
    province: { label: "ولایت", visible: true },
    province_iso_3166_2: { label: "کد ولایت (ISO 3166-2)", visible: true },
    type: { label: "نوع", visible: true },
  },
};

/* Page text in Pashto and English; Dari is the text above. Used by the language switch. */
window.DATASET_CONFIG.i18n = {
  "ps": {
    "title": "د افغانستان د ولسوالیو ډېټاسېټ",
    "description": "ساده او وړیا ډېټاسېټ چې د افغانستان د ۴۲۲ ولسوالیو معلومات لري: د ولسوالۍ نوم، ولایت او ډول، په درې ژبو دري، انګلیسي او پښتو؛ د وېب‌پاڼو او اپلیکېشنونو لپاره ښه.",
    "fields": {
      "id": "پېژند",
      "name": "د ولسوالۍ نوم",
      "province": "ولایت",
      "type": "ډول",
      "province_iso_3166_2": "د ولایت کوډ (ISO 3166-2)"
    }
  },
  "en": {
    "title": "Afghanistan Districts Dataset",
    "description": "A simple, free dataset of Afghanistan's 422 districts: district name, province and type, in Dari, English and Pashto; ready for websites and apps.",
    "fields": {
      "id": "ID",
      "name": "District",
      "province": "Province",
      "type": "Type",
      "province_iso_3166_2": "Province code (ISO 3166-2)"
    }
  }
};
