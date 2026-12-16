import { notFound } from "next/navigation";

export type ContentProps = Pick<PageProps<"/[[...slug]]">, "searchParams"> & { path: string };

export function searchQuery({ s }: Awaited<ContentProps["searchParams"]>) {
  return (Array.isArray(s) ? s[0] : s)?.trim() || "";
}

type Route = {
  title: string;
  description: string;
  className: string;
  load: () => Promise<React.ComponentType<ContentProps>>;
};

export function getRoute(slug: string[] = []) {
  let path = slug.join("/");
  if (path.includes("%")) {
    try {
      path = decodeURI(path);
    } catch {
      notFound();
    }
  }
  if (!Object.hasOwn(routes, path)) notFound();
  return { ...routes[path], path };
}

const loadArchive = async () => (await import("@/app/components/Archives")).ArchivePage;
const loadProgram = async () => (await import("@/app/components/Programs")).ProgramPage;

export const routes: Record<string, Route> = {
  "": {
    title: "Corporate Training Company in Saudi Arabia | HNI",
    description:
      "HNI delivers corporate training and HR consulting in Riyadh and across Saudi Arabia: leadership, soft skills, AI and L&D programs in Arabic and English.",
    className: "home site-singular page-template-default page page-id-24198 full blog-1 ui-responsive",
    load: async () => (await import("./home")).Home,
  },
  about: {
    title: "About HNI Saudi Arabia | Corporate Training in Riyadh",
    description:
      "HNI is a corporate training and HR consulting company with an office in Riyadh, serving organizations across Saudi Arabia since 2010 with 100+ L&D professionals.",
    className: "site-singular page-template-default page page-id-2004 full blog-1 ui-responsive",
    load: async () => (await import("./about")).About,
  },
  home: {
    title: "Home-7 - HNI Saudi Arabia",
    description: "",
    className: "site-singular page-template-default page page-id-2 full blog-1 ui-responsive",
    load: async () => (await import("./alternate-home")).AlternateHome,
  },
  ar: {
    title: "Corporate Training Company in Saudi Arabia | HNI",
    description:
      "HNI delivers corporate training and HR consulting in Riyadh and across Saudi Arabia: leadership, soft skills, AI and L&D programs in Arabic and English.",
    className: "home site-singular page-template-default page page-id-24198 full blog-1 ui-responsive",
    load: async () => (await import("./home")).Home,
  },
  "ar/انضم-إلينا-2": {
    title: "انضم إلينا - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular page-template-default page page-id-11303 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic7f02cb2,
  },
  "ar/حول-hni": {
    title: "حول HNI - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular page-template-default page page-id-11289 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic578ebb2,
  },
  "ar/عملاؤنا": {
    title: "عملاؤنا - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular page-template-default page page-id-11319 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicf7cd953,
  },
  "ar/مقرّاتنا": {
    title: "مقرّاتنا - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular page-template-default page page-id-11310 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic75dfa7b,
  },
  "ar/author/adnin-hadeer": {
    title: "adnin-hadeer, Author at HNI Saudi Arabia",
    description: "",
    className: "rtl archive author author-adnin-hadeer author-3 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicf8bc6df,
  },
  "ar/author/imholdinguk": {
    title: "imholdingUk, Author at HNI Saudi Arabia",
    description: "",
    className: "rtl archive author author-imholdinguk author-1 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic86be0f7,
  },
  "ar/faq": {
    title: "FAQs Archive - HNI Saudi Arabia",
    description: "",
    className: "rtl archive post-type-archive post-type-archive-faq full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic1995ece,
  },
  "ar/member": {
    title: "Member Archive - HNI Saudi Arabia",
    description: "",
    className: "rtl archive post-type-archive post-type-archive-member full blog-1 ui-responsive",
    load: loadArchive,
  },
  "ar/member/abdallah-ramzy": {
    title: "Abdallah Ramzy - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10514 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic9490dea,
  },
  "ar/member/abdullah-alduraywish": {
    title: "Abdullah Alduraywish - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10466 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabice09e9b0,
  },
  "ar/member/ahmed-rabie": {
    title: "Ahmed Rabie - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10491 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic46cd472,
  },
  "ar/member/amira-gohnim": {
    title: "Amira Gohnim - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10515 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicebbac6c,
  },
  "ar/member/amr-abdelaziz": {
    title: "Amr Abdelaziz - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10473 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicd6ba22f,
  },
  "ar/member/andrew-mayo": {
    title: "Andrew Mayo - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10527 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicf3fc57d,
  },
  "ar/member/asmaa-refaat": {
    title: "Asmaa Refaat - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10486 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic33543d2,
  },
  "ar/member/avainsh-iyer": {
    title: "Avainsh Iyer - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10465 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicef67b35,
  },
  "ar/member/aya-emad": {
    title: "Aya Emad - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10505 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic022b197,
  },
  "ar/member/ayman-rizk": {
    title: "Ayman Rizk - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10523 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicf46f580,
  },
  "ar/member/engy-barakat": {
    title: "Engy Barakat - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10467 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic767a0fa,
  },
  "ar/member/geroge-mourkus": {
    title: "Geroge Mourkus - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10516 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic65907a5,
  },
  "ar/member/hanan-nagi": {
    title: "HANAN NAGI - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-2517 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic9561ce8,
  },
  "ar/member/heba-mohamed": {
    title: "Heba Mohamed - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10477 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicd952539,
  },
  "ar/member/hend-hegazy": {
    title: "Hend Hegazy - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10470 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicc39b35c,
  },
  "ar/member/hosam-fawzy": {
    title: "Hosam Fawzy - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10488 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic639fb8f,
  },
  "ar/member/mai-sami": {
    title: "Mai Sami - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10497 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicd8e8304,
  },
  "ar/member/marwa-samy": {
    title: "Marwa Samy - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10506 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic675dac9,
  },
  "ar/member/marwan-aboleila": {
    title: "Marwan Aboleila - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10481 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic9155169,
  },
  "ar/member/maryam-elgaby": {
    title: "Maryam Elgaby - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10472 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic7ca5a12,
  },
  "ar/member/menna-nashaat": {
    title: "Menna Nashaat - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10487 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicfa9ba60,
  },
  "ar/member/merna-medhat": {
    title: "Merna Medhat - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10498 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicc19a2b5,
  },
  "ar/member/merna-terny": {
    title: "Merna Terny - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10513 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicaf52b7b,
  },
  "ar/member/mohamed-abdallah": {
    title: "Mohamed Abdallah - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10458 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic1c481a7,
  },
  "ar/member/mohamed-gamal": {
    title: "Mohamed Gamal - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10524 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic97c15d0,
  },
  "ar/member/mona-shaheen": {
    title: "Mona Shaheen - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10461 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic3124bf7,
  },
  "ar/member/nadia-ali": {
    title: "Nadia Ali - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10517 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicd079158,
  },
  "ar/member/nermin-abdelnaser": {
    title: "Nermin Abdelnaser - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10478 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicc54a12d,
  },
  "ar/member/nevine-mohamed": {
    title: "Nevine Mohamed - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10510 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic307df9f,
  },
  "ar/member/page/2": {
    title: "Member Archive - الصفحة 2 من 6 - HNI Saudi Arabia",
    description: "",
    className:
      "rtl archive paged post-type-archive post-type-archive-member paged-2 post-type-paged-2 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "ar/member/page/3": {
    title: "Member Archive - الصفحة 3 من 6 - HNI Saudi Arabia",
    description: "",
    className:
      "rtl archive paged post-type-archive post-type-archive-member paged-3 post-type-paged-3 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "ar/member/page/4": {
    title: "Member Archive - الصفحة 4 من 6 - HNI Saudi Arabia",
    description: "",
    className:
      "rtl archive paged post-type-archive post-type-archive-member paged-4 post-type-paged-4 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "ar/member/page/5": {
    title: "Member Archive - الصفحة 5 من 6 - HNI Saudi Arabia",
    description: "",
    className:
      "rtl archive paged post-type-archive post-type-archive-member paged-5 post-type-paged-5 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "ar/member/page/6": {
    title: "Member Archive - الصفحة 6 من 6 - HNI Saudi Arabia",
    description: "",
    className:
      "rtl archive paged post-type-archive post-type-archive-member paged-6 post-type-paged-6 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "ar/member/rasha-ghazi": {
    title: "Rasha Ghazi - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10499 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicd965fc1,
  },
  "ar/member/salma-adel": {
    title: "Salma Adel - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10507 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicec66b73,
  },
  "ar/member/sara-sadat": {
    title: "Sara Sadat - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10482 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicb2ba2d4,
  },
  "ar/member/shahenda-elghndokly": {
    title: "Shahenda Elghndokly - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10520 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicfe59c69,
  },
  "ar/member/shatha-alhashmi": {
    title: "Shatha Alhashmi - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10534 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabica0c811c,
  },
  "ar/member/tarinm-adel": {
    title: "Tarinm Adel - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10502 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicbdf2d4e,
  },
  "ar/member/youstena-youssef": {
    title: "Youstena Youssef - HNI Saudi Arabia",
    description: "",
    className: "rtl site-singular member-template-default single single-member postid-10474 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabica75374e,
  },
  "ar/portfolio": {
    title: "Portfolios Archive - HNI Saudi Arabia",
    description: "",
    className: "rtl archive post-type-archive post-type-archive-portfolio full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic8d0d5df,
  },
  "ar/portfolio/hni-services": {
    title: "HNI Services - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular portfolio-template-default single single-portfolio postid-6601 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic832913d,
  },
  "ar/service": {
    title: "Services Archive - HNI Saudi Arabia",
    description: "",
    className: "rtl archive post-type-archive post-type-archive-service full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicf7606ae,
  },
  "ar/signatureprograms": {
    title: "Signature Programs Archive - HNI Saudi Arabia",
    description: "",
    className: "rtl archive post-type-archive post-type-archive-signatureprograms full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic2156f08,
  },
  "ar/signatureprograms/القيادة-باستخدام-الذكاء-الاصطناعي": {
    title: "القيادة باستخدام الذكاء الاصطناعي - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular signatureprograms-template-default single single-signatureprograms postid-11241 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicd7c0242,
  },
  "ar/signatureprograms/المديرون-الجدد": {
    title: "المديرون الجدد - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular signatureprograms-template-default single single-signatureprograms postid-11237 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic47b0edb,
  },
  "ar/signatureprograms/المشرفون-الجدد": {
    title: "المشرفون الجدد - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular signatureprograms-template-default single single-signatureprograms postid-11272 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic3ffb2fe,
  },
  "ar/signatureprograms/المشرفون-المباشرون": {
    title: "المشرفون المباشرون - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular signatureprograms-template-default single single-signatureprograms postid-11250 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic6b5a499,
  },
  "ar/signatureprograms/المعسكرات-التدريبية-لأساسيات-الأعما": {
    title: "المعسكرات التدريبية لأساسيات الأعمال - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular signatureprograms-template-default single single-signatureprograms postid-11262 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic4938171,
  },
  "ar/signatureprograms/برنامج-التأهيل-لسوق-العمل": {
    title: "برنامج التأهيل لسوق العمل - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular signatureprograms-template-default single single-signatureprograms postid-11254 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic7eeb463,
  },
  "ar/signatureprograms/برنامج-القادة-الناشئين": {
    title: "برنامج القادة الناشئين - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular signatureprograms-template-default single single-signatureprograms postid-11233 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic7e21494,
  },
  "ar/signatureprograms/برنامج-حياكم-لتطوير-المبيعات-الهاتفي": {
    title: "برنامج حياكم لتطوير المبيعات الهاتفية - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular signatureprograms-template-default single single-signatureprograms postid-11258 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic49c82a7,
  },
  "ar/signatureprograms/برنامج-هيّ-لتطوير-المرأة": {
    title: "برنامج هيّ لتطوير المرأة - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular signatureprograms-template-default single single-signatureprograms postid-11277 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicd21f516,
  },
  "ar/signatureprograms/تطوير-الخريجين-الجدد": {
    title: "تطوير الخريجين الجدد - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular signatureprograms-template-default single single-signatureprograms postid-11246 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabica470f7b,
  },
  "ar/signatureprograms/تطوير-القيادة": {
    title: "تطوير القيادة - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular signatureprograms-template-default single single-signatureprograms postid-11230 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic6ae71e9,
  },
  "ar/signatureprograms/معسكر-الشباب-للاستدامة": {
    title: "معسكر الشباب للاستدامة - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular signatureprograms-template-default single single-signatureprograms postid-11267 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic41c6c37,
  },
  "ar/trainingprograms": {
    title: "Training Programs Archive - HNI Saudi Arabia",
    description: "",
    className: "rtl archive post-type-archive post-type-archive-trainingprograms full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic3ea8bb5,
  },
  "ar/trainingprograms/إدارة-الجودة": {
    title: "إدارة الجودة - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular trainingprograms-template-default single single-trainingprograms postid-11211 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabiccb02890,
  },
  "ar/trainingprograms/إدارة-المشاريع": {
    title: "إدارة المشاريع - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular trainingprograms-template-default single single-trainingprograms postid-11184 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabica7edf59,
  },
  "ar/trainingprograms/إدارة-المشتريات": {
    title: "إدارة المشتريات - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular trainingprograms-template-default single single-trainingprograms postid-11179 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic3d7a821,
  },
  "ar/trainingprograms/التميّز-التشغيلي": {
    title: "التميّز التشغيلي - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular trainingprograms-template-default single single-trainingprograms postid-11168 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabicdde5d02,
  },
  "ar/trainingprograms/الفريق-والتعاون": {
    title: "الفريق والتعاون - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular trainingprograms-template-default single single-trainingprograms postid-11195 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic8510b7e,
  },
  "ar/trainingprograms/القيادة-والإدارة": {
    title: "القيادة والإدارة - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular trainingprograms-template-default single single-trainingprograms postid-11174 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic66ad3e4,
  },
  "ar/trainingprograms/المبيعات-والتسويق": {
    title: "المبيعات والتسويق - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular trainingprograms-template-default single single-trainingprograms postid-11226 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic5e2c584,
  },
  "ar/trainingprograms/المهارات-الشخصية": {
    title: "المهارات الشخصية - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular trainingprograms-template-default single single-trainingprograms postid-11206 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic17df03f,
  },
  "ar/trainingprograms/الموارد-البشرية": {
    title: "الموارد البشرية - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular trainingprograms-template-default single single-trainingprograms postid-11190 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic4f31d95,
  },
  "ar/trainingprograms/الوعي-الرقمي": {
    title: "الوعي الرقمي - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular trainingprograms-template-default single single-trainingprograms postid-11201 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic5e4c896,
  },
  "ar/trainingprograms/مايكروسوفت-أوفيس": {
    title: "مايكروسوفت أوفيس - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular trainingprograms-template-default single single-trainingprograms postid-11215 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic836af2f,
  },
  "ar/trainingprograms/مهارات-الأعمال": {
    title: "مهارات الأعمال - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular trainingprograms-template-default single single-trainingprograms postid-11222 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic1d02c6f,
  },
  "ar/trainingprograms/مهارات-الإدارة": {
    title: "مهارات الإدارة - HNI Saudi Arabia",
    description: "",
    className:
      "rtl site-singular trainingprograms-template-default single single-trainingprograms postid-11218 full blog-1 ui-responsive",
    load: async () => (await import("./ar/pages")).Arabic009a3a0,
  },
  "author/adnin-hadeer": {
    title: "adnin-hadeer, Author at HNI Saudi Arabia",
    description: "",
    className: "archive author author-adnin-hadeer author-3 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "author/aisel-hni": {
    title: "Aisel hni, Author at HNI Saudi Arabia",
    description: "",
    className: "archive author author-aisel-hni author-9 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "author/aml-mohammed": {
    title: "Aml Mohammed, Author at HNI Saudi Arabia",
    description: "",
    className: "archive author author-aml-mohammed author-11 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "author/heba-hni": {
    title: "mohamed mabrouk, Author at HNI Saudi Arabia",
    description: "",
    className: "archive author author-heba-hni author-12 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "author/imholdinguk": {
    title: "imholdingUk, Author at HNI Saudi Arabia",
    description: "",
    className: "archive author author-imholdinguk author-1 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "author/mostafaali": {
    title: "IM Company, Author at HNI Saudi Arabia",
    description: "",
    className: "archive author author-mostafaali author-10 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "author/rana-metwally": {
    title: "rana metwally, Author at HNI Saudi Arabia",
    description: "",
    className: "archive author author-rana-metwally author-5 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "author/tamer": {
    title: "Tamer Eid, Author at HNI Saudi Arabia",
    description: "",
    className: "archive author author-tamer author-8 full blog-1 ui-responsive",
    load: loadArchive,
  },
  awards: {
    title: "HNI Awards | Recognition for Learning and Leadership",
    description:
      "Awards and recognition for HNI, including Employee Happiness Summit silver awards, Entrepreneur Middle East honors and the Women in Tech Award.",
    className: "site-singular page-template-default page page-id-20592 full blog-1 ui-responsive",
    load: async () => (await import("./awards")).Awards,
  },
  blog: {
    title: "Blog - HNI Saudi Arabia",
    description: "",
    className: "blog full blog-1 ui-responsive",
    load: loadArchive,
  },
  "blog/being-the-smartest-in-the-room-is-no-longer-enough-for-leaders-in-saudi-organizations": {
    title: "Being the Smartest in the Room Is No Longer Enough for Leaders in Saudi Organizations | HNI Saudi Arabia",
    description:
      "One reason leadership development is difficult is that it touches identity. Many leaders built their careers on being the expert. Letting go of that role can feel like losing value.",
    className:
      "site-singular post-template-default single single-post postid-24268 single-format-standard full blog-1 ui-responsive",
    load: async () =>
      (await import("./blog/posts")).BlogBeingTheSmartestInTheRoomIsNoLongerEnoughForLeadersInSaudiOrganiza,
  },
  "blog/communication-skills": {
    title: "4 Innovative Training Programs to Empower Your New Millennial Employees",
    description:
      "Training new hires is key to ensuring they integrate smoothly into your company and contribute to its growth.",
    className:
      "site-singular post-template-default single single-post postid-24285 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogCommunicationSkills,
  },
  "blog/communication-skills-course": {
    title: "From Employee to Leader: How Training Bridges the Gap",
    description:
      "Becoming a leader involves a unique set of skills and a growth mentality in addition to technical expertise.",
    className:
      "site-singular post-template-default single single-post postid-24283 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogCommunicationSkillsCourse,
  },
  "blog/conquering-the-stage-how-public-speaking-courses-in-dubai-can-empower-your-team": {
    title: "Conquering the Stage: How Public Speaking Courses in Dubai Can Empower Your Team - HNI Saudi Arabia",
    description: "",
    className:
      "site-singular post-template-default single single-post postid-20368 single-format-standard full blog-1 ui-responsive",
    load: async () =>
      (await import("./blog/posts")).BlogConqueringTheStageHowPublicSpeakingCoursesInDubaiCanEmpowerYourTea,
  },
  "blog/corporate-companies-in-saudi-arabia": {
    title: "How Corporate Training is Reshaping Saudi Arabia Businesses",
    description:
      "The business world is changing at a rate never seen before. Corporate companies in Saudi Arabia are realizing that investing in employee growth is not only beneficial but also crucial in a business environment that is constantly changing.",
    className:
      "site-singular post-template-default single single-post postid-24272 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogCorporateCompaniesInSaudiArabia,
  },
  "blog/corporate-training": {
    title: "The Hidden Costs of Ineffective Corporate Training Programs",
    description:
      "Corporate training is a vital investment for any organization, but poorly designed training programs can do more harm than good.",
    className:
      "site-singular post-template-default single single-post postid-24279 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogCorporateTraining,
  },
  "blog/corporate-training-2": {
    title: "5 Keys on How to Measure the Success of Your Corporate Training",
    description:
      "Investing in corporate training is essential for improving employee skills, boosting productivity, and driving business success.",
    className:
      "site-singular post-template-default single single-post postid-24274 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogCorporateTraining2,
  },
  "blog/corporate-training-3": {
    title: "The Future of Corporate Training in UAE",
    description:
      "Corporate training is now a strategic need for companies striving to stay competitive, not only as a way of employee development.",
    className:
      "site-singular post-template-default single single-post postid-24273 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogCorporateTraining3,
  },
  "blog/corporate-training-companies-in-uae": {
    title: "The Impact of Corporate Training on Employee Morale and Company Culture",
    description:
      "In today’s fast-paced business world, keeping employees motivated and engaged is crucial. Corporate training is among the finest ways to accomplish this.",
    className:
      "site-singular post-template-default single single-post postid-24286 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogCorporateTrainingCompaniesInUae,
  },
  "blog/corporate-training-companies-in-uae-2": {
    title: "Corporate Training Myths Busted: What Really Works in Building a Great Team",
    description:
      "Myths frequently undermine the potential of corporate training, despite the fact that it is essential for any organization.",
    className:
      "site-singular post-template-default single single-post postid-24281 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogCorporateTrainingCompaniesInUae2,
  },
  "blog/customer-service": {
    title: "The Importance of Giving Customer Support Training to Your Employees",
    description:
      "In today's competitive corporate world, providing exceptional customer service is more crucial than ever.",
    className:
      "site-singular post-template-default single single-post postid-24276 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogCustomerService,
  },
  "blog/digital-technologies": {
    title: "The Importance of Giving Your Team Training on Digital Awareness",
    description:
      "Staying ahead of digital technologies is essential for businesses striving to stay competitive in today's fast-paced digital world.",
    className:
      "site-singular post-template-default single single-post postid-24277 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogDigitalTechnologies,
  },
  "blog/emotional-intelligence": {
    title: "The Power of Soft Skills: Emotional Intelligence and Communication in Corporate Success",
    description:
      "In today’s hyper-competitive business landscape, technical skills can only get you so far. The real game-changers? both communication and emotional intelligence.",
    className:
      "site-singular post-template-default single single-post postid-24288 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogEmotionalIntelligence,
  },
  "blog/from-theory-to-practice-ensuring-real-world-application-of-corporate-training": {
    title: "From Theory to Practice: Ensuring Real-World Application of Corporate Training - HNI Saudi Arabia",
    description: "",
    className:
      "site-singular post-template-default single single-post postid-20393 single-format-standard full blog-1 ui-responsive",
    load: async () =>
      (await import("./blog/posts")).BlogFromTheoryToPracticeEnsuringRealWorldApplicationOfCorporateTrainin,
  },
  "blog/from-vision-to-execution-why-most-business-strategies-fail": {
    title: "From Vision to Execution: Why Most Business Strategies Fail | HNI Saudi Arabia",
    description:
      "Understanding why business strategies fail is the first step toward improving execution.The gap between vision and execution is not inevitable—it can be closed with the right leadership approach, clear communication, and a focus on accountability.",
    className:
      "site-singular post-template-default single single-post postid-24258 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogFromVisionToExecutionWhyMostBusinessStrategiesFail,
  },
  "blog/hni-launches-metaverse-training-programme": {
    title: "HNI launches Metaverse Training Program - HNI Saudi Arabia",
    description: "",
    className:
      "site-singular post-template-default single single-post postid-20322 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogHniLaunchesMetaverseTrainingProgramme,
  },
  "blog/hni-wins-silver-prize-at-employee-happiness-summit-awards": {
    title: "HNI Wins Silver Prize at Employee Happiness Summit & Awards - HNI Saudi Arabia",
    description: "",
    className:
      "site-singular post-template-default single single-post postid-20530 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogHniWinsSilverPrizeAtEmployeeHappinessSummitAwards,
  },
  "blog/how-great-leaders-build-high-performance-teams-that-last": {
    title: "How Great Leaders Build High-Performance Teams That Last | HNI Saudi Arabia",
    description:
      "In a world where change is constant, the ability to build and sustain strong teams is one of the most valuable leadership skills.",
    className:
      "site-singular post-template-default single single-post postid-24256 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogHowGreatLeadersBuildHighPerformanceTeamsThatLast,
  },
  "blog/human-network-international-launches-ksa-branch": {
    title: "Human Network International launches KSA branch | HNI Saudi Arabia",
    description: "",
    className:
      "site-singular post-template-default single single-post postid-24290 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogHumanNetworkInternationalLaunchesKsaBranch,
  },
  "blog/innovation-in-training-exploring-the-latest-trends-in-corporate-learning": {
    title: "Innovation in Training: Exploring the Latest Trends in Corporate Learning - HNI Saudi Arabia",
    description: "",
    className:
      "site-singular post-template-default single single-post postid-20400 single-format-standard full blog-1 ui-responsive",
    load: async () =>
      (await import("./blog/posts")).BlogInnovationInTrainingExploringTheLatestTrendsInCorporateLearning,
  },
  "blog/leadership-in-saudi-organizations-is-under-pressure-even-when-no-one-says-it-out-loud": {
    title: "Leadership in Saudi Organizations Is Under Pressure, Even When No One Says It Out Loud",
    description:
      "Organizations that invest in relevant Leadership training in Saudi Arabia, grounded leadership courses, and thoughtfully designed leadership programs aren’t chasing trends.",
    className:
      "site-singular post-template-default single single-post postid-24270 single-format-standard full blog-1 ui-responsive",
    load: async () =>
      (await import("./blog/posts")).BlogLeadershipInSaudiOrganizationsIsUnderPressureEvenWhenNoOneSaysItOu,
  },
  "blog/leadership-training-in-saudi-arabia": {
    title: "Empowering Leaders: The Key to Business Success in Saudi Arabia",
    description:
      "Companies in Saudi Arabiaare realizing that great leaders are made, not born, in the constantly shifting business world of today.",
    className:
      "site-singular post-template-default single single-post postid-24271 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogLeadershipTrainingInSaudiArabia,
  },
  "blog/navigate-the-evolving-landscape-hr-consultancy-training-in-dubai": {
    title: "Navigate the Evolving Landscape: HR Consultancy Training in Dubai - HNI Saudi Arabia",
    description: "",
    className:
      "site-singular post-template-default single single-post postid-20403 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogNavigateTheEvolvingLandscapeHrConsultancyTrainingInDubai,
  },
  "blog/professional-email-writing": {
    title: "Why Business Writing is the Cornerstone of Professional Success",
    description:
      "Effective communication is more than just a talent in the fast-paced business world of today; it's a superpower.",
    className:
      "site-singular post-template-default single single-post postid-24278 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogProfessionalEmailWriting,
  },
  "blog/public-speaking-skills": {
    title: "How to Become a Confident Public Speaker",
    description:
      "Many people find public speaking to be terrifying, but if you can get the hang of it, it may change both your personal and professional life.",
    className:
      "site-singular post-template-default single single-post postid-24287 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogPublicSpeakingSkills,
  },
  "blog/saudi-managers-are-working-nonstop-so-why-does-work-still-feel-stuck": {
    title: "Saudi Managers Are Working Nonstop, So Why Does Work Still Feel Stuck? | HNI Saudi Arabia",
    description:
      "Strong change management training gives managers language, framing, and confidence. It helps them lead change instead of absorbing frustration.",
    className:
      "site-singular post-template-default single single-post postid-24267 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogSaudiManagersAreWorkingNonstopSoWhyDoesWorkStillFeelStuck,
  },
  "blog/sharpen-your-sales-edge-why-sales-training-in-dubai-is-essential-for-success": {
    title: "Sharpen Your Sales Edge",
    description:
      "Dubai, a hub of international trade and business, is known for its skill in closing deals. Having a competitive advantage is crucial in this fast-paced metropolis, particularly for those in sales.",
    className:
      "site-singular post-template-default single single-post postid-24289 single-format-standard full blog-1 ui-responsive",
    load: async () =>
      (await import("./blog/posts")).BlogSharpenYourSalesEdgeWhySalesTrainingInDubaiIsEssentialForSuccess,
  },
  "blog/strategic-thinking": {
    title: "Courses to Take if You Aspire to Become a CEO",
    description:
      "Becoming a CEO is a journey that calls for leadership, multidisciplinary experience, and strategic thinking.",
    className:
      "site-singular post-template-default single single-post postid-24275 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogStrategicThinking,
  },
  "blog/strategic-thinking-in-uncertain-times-a-guide-for-decision-makers": {
    title: "Strategic Thinking in Uncertain Times: A Guide for Decision-Makers | HNI Saudi Arabia",
    description:
      "Traditional strategic planning often assumes stability and predictability. Leaders create detailed long-term plans based on past data and expected trends.",
    className:
      "site-singular post-template-default single single-post postid-24255 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogStrategicThinkingInUncertainTimesAGuideForDecisionMakers,
  },
  "blog/team-building-activities": {
    title: "What CEOs Regret the Most About Corporate Trainings",
    description:
      "Investing in employee training is critical for long-term success, yet many CEOs admit to regrets about how they’ve approached it.",
    className:
      "site-singular post-template-default single single-post postid-24282 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogTeamBuildingActivities,
  },
  "blog/the-future-of-leadership-7-skills-every-executive-must-master": {
    title: "The Future of Leadership: 7 Skills Every Executive Must Master in 2026 | HNI Saudi Arabia",
    description:
      "Companies that prioritize leadership development are more likely to retain top talent and maintain a competitive edge.",
    className:
      "site-singular post-template-default single single-post postid-24257 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogTheFutureOfLeadership7SkillsEveryExecutiveMustMaster,
  },
  "blog/the-growing-gap-between-hr-strategy-and-employee-reality-in-saudi-organizations": {
    title: "The Growing Gap Between HR Strategy and Employee Reality in Saudi Organizations | HNI Saudi Arabia",
    description:
      "The gap between HR strategy and employee reality is one of the most expensive problems Saudi organizations face today Not because strategies are weak, but because experience matters more than intention.",
    className:
      "site-singular post-template-default single single-post postid-24266 single-format-standard full blog-1 ui-responsive",
    load: async () =>
      (await import("./blog/posts")).BlogTheGrowingGapBetweenHrStrategyAndEmployeeRealityInSaudiOrganizatio,
  },
  "blog/the-leadership-behaviors-holding-saudi-companies-back-without-anyone-noticing": {
    title: "The Leadership Behaviors Holding Saudi Companies Back Without Anyone Noticing | HNI Saudi Arabia",
    description:
      "This is one of the most uncomfortable truths organizations face today: Sometimes what holds them back is not poor leadership, but unexamined leadership habits. That realization is slowly reshaping leadership training in Saudi Arabia, moving the focus away from dramatic transformation and toward subtle, everyday impact.",
    className:
      "site-singular post-template-default single single-post postid-24265 single-format-standard full blog-1 ui-responsive",
    load: async () =>
      (await import("./blog/posts")).BlogTheLeadershipBehaviorsHoldingSaudiCompaniesBackWithoutAnyoneNotici,
  },
  "blog/the-management-blind-spot-slowing-execution-across-saudi-companies": {
    title: "The Management Blind Spot Slowing Execution Across Saudi Companies | HNI Saudi Arabia",
    description:
      "When leaders look closer, they often find capable people working hard, yet momentum is missing.This is where a difficult truth begins to surface:execution isn’t slowing because people lack effort, it’s slowing because managers are operating with a blind spot they don’t know they have",
    className:
      "site-singular post-template-default single single-post postid-24264 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogTheManagementBlindSpotSlowingExecutionAcrossSaudiCompanies,
  },
  "blog/time-management": {
    title: "10 Skills Every Employee Should Master—And How Corporate Training Makes It Happen",
    description: "Employees need more than just technical expertise to succeed in the fast-paced world of today.",
    className:
      "site-singular post-template-default single single-post postid-24284 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogTimeManagement,
  },
  "blog/training-programs": {
    title: "Training Your Team Like a Pro: Tips From the Experts",
    description:
      "Employee training is a strategic investment in the future of your business, not just a task to be completed.",
    className:
      "site-singular post-template-default single single-post postid-24280 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogTrainingPrograms,
  },
  "blog/what-breaks-first-in-saudi-organizations-when-managers-arent-properly-developed": {
    title: "What Breaks First in Saudi Organizations When Managers Aren’t Properly Developed | HNI Saudi Arabia",
    description:
      "Managers are expected to carry these changes while maintaining performance.When managers aren’t supported through change management training, change becomes something to survive rather than lead. Managers start protecting their teams emotionally by slowing things down, not out of resistance, but out of care.",
    className:
      "site-singular post-template-default single single-post postid-24263 single-format-standard full blog-1 ui-responsive",
    load: async () =>
      (await import("./blog/posts")).BlogWhatBreaksFirstInSaudiOrganizationsWhenManagersArentProperlyDevelo,
  },
  "blog/why-hr-in-saudi-arabia-is-expected-to-fix-problems-it-didnt-create": {
    title: "Why HR in Saudi Arabia Is Expected to Fix Problems It Didn’t Create | HNI Saudi Arabia",
    description:
      "This is one of the reasons leadership development coaching has become so critical. When leaders understand how their decisions ripple through people systems, fewer problems are passed downstream to HR",
    className:
      "site-singular post-template-default single single-post postid-24262 single-format-standard full blog-1 ui-responsive",
    load: async () => (await import("./blog/posts")).BlogWhyHrInSaudiArabiaIsExpectedToFixProblemsItDidntCreate,
  },
  "blog/why-hr-often-sees-organizational-problems-long-before-leadership-does-in-saudi-companies": {
    title:
      "Why HR Often Sees Organizational Problems Long Before Leadership Does in Saudi Companies | HNI Saudi Arabia",
    description:
      "This is one of the least acknowledged realities of organizational life, and one of the most important reasons human resource consulting has evolved beyond policy and compliance.",
    className:
      "site-singular post-template-default single single-post postid-24261 single-format-standard full blog-1 ui-responsive",
    load: async () =>
      (await import("./blog/posts")).BlogWhyHrOftenSeesOrganizationalProblemsLongBeforeLeadershipDoesInSaud,
  },
  "blog/why-leadership-hr-and-management-training-must-be-designed-together-in-saudi-arabia": {
    title: "Why Leadership, HR, and Management Training Must Be Designed Together in Saudi Arabia | HNI Saudi Arabia",
    description:
      "Yet training is often delivered as if they operate independently. Leadership programs talk about vision and influence. Management programs focus on execution and control.HR programs emphasize policies, processes, and frameworks.",
    className:
      "site-singular post-template-default single single-post postid-24260 single-format-standard full blog-1 ui-responsive",
    load: async () =>
      (await import("./blog/posts")).BlogWhyLeadershipHrAndManagementTrainingMustBeDesignedTogetherInSaudiA,
  },
  "blog/why-saudi-organizations-no-longer-look-for-training-they-look-for-partners": {
    title: "Why Saudi Organizations No Longer Look for Training, They Look for Partners",
    description:
      "This shift is quietly redefining how organizations evaluate corporate training companies and why reputation, depth, and partnership matter more than ever.",
    className:
      "site-singular post-template-default single single-post postid-24269 single-format-standard full blog-1 ui-responsive",
    load: async () =>
      (await import("./blog/posts")).BlogWhySaudiOrganizationsNoLongerLookForTrainingTheyLookForPartners,
  },
  "blog/why-sending-employees-to-training-without-changing-the-organization-rarely-works-in-saudi-arabia": {
    title:
      "Why Sending Employees to Training Without Changing the Organization Rarely Works in Saudi Arabia | HNI Saudi Arabia",
    description:
      "In many Saudi organizations, Employee training is treated as a solution. A gap appears. Performance dips. Engagement weakens. So people are sent to training. Leadership programs. Management workshops. Business training courses focused on skills and behavior. People return motivated. They speak a new language. They want to do things differently.",
    className:
      "site-singular post-template-default single single-post postid-24259 single-format-standard full blog-1 ui-responsive",
    load: async () =>
      (await import("./blog/posts")).BlogWhySendingEmployeesToTrainingWithoutChangingTheOrganizationRarelyW,
  },
  "category/blog": {
    title: "Blog Archives - HNI Saudi Arabia",
    description: "",
    className: "archive category category-blog category-1 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "category/home": {
    title: "Home Archives - HNI Saudi Arabia",
    description: "",
    className: "archive category category-home category-457 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "category/news": {
    title: "News Archives - HNI Saudi Arabia",
    description: "",
    className: "archive category category-news category-290 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "category/news/hni-news": {
    title: "HNI News Archives - HNI Saudi Arabia",
    description: "",
    className: "archive category category-hni-news category-291 full blog-1 ui-responsive",
    load: loadArchive,
  },
  faq: {
    title: "FAQs Archive - HNI Saudi Arabia",
    description: "",
    className: "archive post-type-archive post-type-archive-faq full blog-1 ui-responsive",
    load: async () => (await import("./faq")).Faq,
  },
  faqs: {
    title: "FAQs | Corporate Training in Saudi Arabia | HNI",
    description:
      "Answers to common questions about HNI corporate training in Saudi Arabia: locations, Arabic delivery, customization, in-house and online programs.",
    className: "site-singular page-template-default page page-id-660 full blog-1 ui-responsive",
    load: async () => (await import("./faqs")).Faqs,
  },
  "faq/1-tristique-sit-amet-condim-vel": {
    title: "1 - Tristique sit amet condim vel? - HNI Saudi Arabia",
    description: "",
    className: "site-singular faq-template-default single single-faq postid-3157 full blog-1 ui-responsive",
    load: async () => (await import("./faq/pages")).Faq1TristiqueSitAmetCondimVel,
  },
  "faq/2-cras-a-elit-sit-amet-leo-accumsan": {
    title: "2 - Cras a elit sit amet leo accumsan? - HNI Saudi Arabia",
    description: "",
    className: "site-singular faq-template-default single single-faq postid-3156 full blog-1 ui-responsive",
    load: async () => (await import("./faq/pages")).Faq2CrasAElitSitAmetLeoAccumsan,
  },
  "faq/3-hel-officitur-felis-ultricis-nan": {
    title: "3 - Hel officitur felis ultricis nan? - HNI Saudi Arabia",
    description: "",
    className: "site-singular faq-template-default single single-faq postid-3155 full blog-1 ui-responsive",
    load: async () => (await import("./faq/pages")).Faq3HelOfficiturFelisUltricisNan,
  },
  "faq/4-wuspaisse-hendreirit-vehicula-leo": {
    title: "4 - Wuspaisse hendreirit vehicula leo? - HNI Saudi Arabia",
    description: "",
    className: "site-singular faq-template-default single single-faq postid-3154 full blog-1 ui-responsive",
    load: async () => (await import("./faq/pages")).Faq4WuspaisseHendreiritVehiculaLeo,
  },
  "faq/5-lintegers-aliquet-ullamcorper-dollor-quis-sollic-tudin": {
    title: "5 – Lintegers aliquet ullamcorper dollor, quis sollic tudin? - HNI Saudi Arabia",
    description: "",
    className: "site-singular faq-template-default single single-faq postid-3153 full blog-1 ui-responsive",
    load: async () => (await import("./faq/pages")).Faq5LintegersAliquetUllamcorperDollorQuisSollicTudin,
  },
  "get-in-touch": {
    title: "Contact HNI Saudi Arabia | Training Company in Riyadh",
    description:
      "Contact HNI in Riyadh for corporate training, HR consulting and learning solutions. Call or WhatsApp +966 55 175 0906 or email cr@hni.com.sa.",
    className: "site-singular page-template-default page page-id-6574 full blog-1 ui-responsive",
    load: async () => (await import("./contact")).GetInTouch,
  },
  "hni-services": {
    title: "HR and Learning Solutions in Saudi Arabia | HNI",
    description:
      "HNI solutions in KSA: training needs analysis, HR consulting, assessment centers, coaching, team building, onboarding, e-learning, gamification and L&D academies.",
    className: "site-singular page-template-default page page-id-6585 full blog-1 ui-responsive",
    load: async () => (await import("./hni-services")).HniServices,
  },
  "join-us": {
    title: "Careers at HNI | Join Our Team in Saudi Arabia",
    description:
      "Join HNI as a freelance trainer, consultant or intern. A growing team built on collaboration, continuous learning and professional development.",
    className: "site-singular page-template-default page page-id-8651 full blog-1 ui-responsive",
    load: async () => (await import("./join-us")).JoinUs,
  },
  media: {
    title: "Media Gallery | HNI Training Programs and Events",
    description:
      "Photos from HNI training programs, workshops, team building events and youth camps for organizations in Saudi Arabia and the region.",
    className: "site-singular page-template-default page page-id-8528 full blog-1 ui-responsive",
    load: async () => (await import("./media")).Media,
  },
  member: {
    title: "Member Archive - HNI Saudi Arabia",
    description: "",
    className: "archive post-type-archive post-type-archive-member full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member_cat/advisors": {
    title: "Advisors Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-member_cat term-advisors term-262 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member_cat/ceo": {
    title: "CEO Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-member_cat term-ceo term-260 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member_cat/e-learning": {
    title: "E-Learning Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-member_cat term-e-learning term-351 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member_cat/fianance": {
    title: "Fianance Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-member_cat term-fianance term-348 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member_cat/hr": {
    title: "HR Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-member_cat term-hr term-353 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member_cat/ld-experts-ar": {
    title: "L&D Experts Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-member_cat term-ld-experts-ar term-312 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member_cat/ld-experts-ar/page/2": {
    title: "L&D Experts Archives - Page 2 of 2 - HNI Saudi Arabia",
    description: "",
    className: "archive paged tax-member_cat term-ld-experts-ar term-312 paged-2 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member_cat/marcom": {
    title: "Marcom Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-member_cat term-marcom term-350 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member_cat/operations": {
    title: "Operations Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-member_cat term-operations term-349 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member_cat/proposal": {
    title: "Proposal Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-member_cat term-proposal term-354 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member_cat/rd": {
    title: "R&D Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-member_cat term-rd term-355 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member_cat/resources": {
    title: "Resources Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-member_cat term-resources term-356 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member_cat/sales": {
    title: "sales Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-member_cat term-sales term-352 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member/abdallah-ramzy": {
    title: "Abdallah Ramzy - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10514 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberAbdallahRamzy,
  },
  "member/abdullah-alduraywish": {
    title: "Abdullah Alduraywish - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10466 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberAbdullahAlduraywish,
  },
  "member/ahmed-rabie": {
    title: "Ahmed Rabie - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10491 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberAhmedRabie,
  },
  "member/amira-gohnim": {
    title: "Amira Gohnim - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10515 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberAmiraGohnim,
  },
  "member/amr-abdelaziz": {
    title: "Amr Abdelaziz - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10473 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberAmrAbdelaziz,
  },
  "member/andrew-mayo": {
    title: "Andrew Mayo - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10527 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberAndrewMayo,
  },
  "member/asmaa-refaat": {
    title: "Asmaa Refaat - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10486 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberAsmaaRefaat,
  },
  "member/avainsh-iyer": {
    title: "Avainsh Iyer - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10465 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberAvainshIyer,
  },
  "member/aya-emad": {
    title: "Aya Emad - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10505 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberAyaEmad,
  },
  "member/ayman-rizk": {
    title: "Ayman Rizk - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10523 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberAymanRizk,
  },
  "member/engy-barakat": {
    title: "Engy Barakat - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10467 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberEngyBarakat,
  },
  "member/geroge-mourkus": {
    title: "Geroge Mourkus - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10516 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberGerogeMourkus,
  },
  "member/hanan-nagi": {
    title: "HANAN NAGI - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-2517 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberHananNagi,
  },
  "member/heba-mohamed": {
    title: "Heba Mohamed - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10477 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberHebaMohamed,
  },
  "member/hend-hegazy": {
    title: "Hend Hegazy - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10470 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberHendHegazy,
  },
  "member/hosam-fawzy": {
    title: "Hosam Fawzy - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10488 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberHosamFawzy,
  },
  "member/mai-sami": {
    title: "Mai Sami - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10497 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberMaiSami,
  },
  "member/marwa-samy": {
    title: "Marwa Samy - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10506 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberMarwaSamy,
  },
  "member/marwan-aboleila": {
    title: "Marwan Aboleila - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10481 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberMarwanAboleila,
  },
  "member/maryam-elgaby": {
    title: "Maryam Elgaby - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10472 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberMaryamElgaby,
  },
  "member/menna-nashaat": {
    title: "Menna Nashaat - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10487 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberMennaNashaat,
  },
  "member/merna-medhat": {
    title: "Merna Medhat - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10498 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberMernaMedhat,
  },
  "member/merna-terny": {
    title: "Merna Terny - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10513 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberMernaTerny,
  },
  "member/mohamed-abdallah": {
    title: "Mohamed Abdallah - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10458 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberMohamedAbdallah,
  },
  "member/mohamed-gamal": {
    title: "Mohamed Gamal - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10524 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberMohamedGamal,
  },
  "member/mona-shaheen": {
    title: "Mona Shaheen - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10461 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberMonaShaheen,
  },
  "member/nadia-ali": {
    title: "Nadia Ali - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10517 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberNadiaAli,
  },
  "member/nermin-abdelnaser": {
    title: "Nermin Abdelnaser - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10478 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberNerminAbdelnaser,
  },
  "member/nevine-mohamed": {
    title: "Nevine Mohamed - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10510 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberNevineMohamed,
  },
  "member/page/2": {
    title: "Member Archive - Page 2 of 6 - HNI Saudi Arabia",
    description: "",
    className:
      "archive paged post-type-archive post-type-archive-member paged-2 post-type-paged-2 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member/page/3": {
    title: "Member Archive - Page 3 of 6 - HNI Saudi Arabia",
    description: "",
    className:
      "archive paged post-type-archive post-type-archive-member paged-3 post-type-paged-3 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member/page/4": {
    title: "Member Archive - Page 4 of 6 - HNI Saudi Arabia",
    description: "",
    className:
      "archive paged post-type-archive post-type-archive-member paged-4 post-type-paged-4 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member/page/5": {
    title: "Member Archive - Page 5 of 6 - HNI Saudi Arabia",
    description: "",
    className:
      "archive paged post-type-archive post-type-archive-member paged-5 post-type-paged-5 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member/page/6": {
    title: "Member Archive - Page 6 of 6 - HNI Saudi Arabia",
    description: "",
    className:
      "archive paged post-type-archive post-type-archive-member paged-6 post-type-paged-6 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "member/rasha-ghazi": {
    title: "Rasha Ghazi - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10499 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberRashaGhazi,
  },
  "member/salma-adel": {
    title: "Salma Adel - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10507 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberSalmaAdel,
  },
  "member/sara-sadat": {
    title: "Sara Sadat - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10482 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberSaraSadat,
  },
  "member/shahenda-elghndokly": {
    title: "Shahenda Elghndokly - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10520 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberShahendaElghndokly,
  },
  "member/shatha-alhashmi": {
    title: "Shatha Alhashmi - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10534 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberShathaAlhashmi,
  },
  "member/tarinm-adel": {
    title: "Tarinm Adel - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10502 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberTarinmAdel,
  },
  "member/youstena-youssef": {
    title: "Youstena Youssef - HNI Saudi Arabia",
    description: "",
    className: "site-singular member-template-default single single-member postid-10474 full blog-1 ui-responsive",
    load: async () => (await import("./member/pages")).MemberYoustenaYoussef,
  },
  news: {
    title: "HNI News | Updates From HNI Saudi Arabia",
    description:
      "Latest news from HNI: company announcements, awards and updates from our corporate training team in Riyadh and across the region.",
    className: "site-singular page-template-default page page-id-8498 full blog-1 ui-responsive",
    load: async () => (await import("./news")).News,
  },
  newwwww: {
    title: "newwwww - HNI Saudi Arabia",
    description: "",
    className: "site-singular page-template-default page page-id-21143 full blog-1 ui-responsive",
    load: async () => (await import("./newwwww")).Newwwww,
  },
  "our-clients": {
    title: "Our Clients | Organizations That Trust HNI in KSA",
    description:
      "HNI clients in Saudi Arabia include SABIC, stc, Maaden, Al Rajhi Bank, SDAIA, GACA, Riyadh Airports and more, alongside leading organizations across the region.",
    className: "site-singular page-template-default page page-id-10969 full blog-1 ui-responsive",
    load: async () => (await import("./our-clients")).OurClients,
  },
  "our-offices": {
    title: "HNI Offices | Riyadh Office and Regional Network",
    description:
      "Visit HNI in Al Narjis, Riyadh. Our Saudi office is supported by regional offices in the UAE, Egypt and Qatar, with operations in Oman, Kuwait, Iraq and the USA.",
    className: "site-singular page-template-default page page-id-8618 full blog-1 ui-responsive",
    load: async () => (await import("./our-offices")).OurOffices,
  },
  podcasts: {
    title: "HNI Podcast | Leadership and Learning Conversations",
    description:
      "Watch the HNI Podcast: conversations with leaders and learning experts on leadership, L&D, workplace culture and the future of work.",
    className: "site-singular page-template-default page page-id-20287 full blog-1 ui-responsive",
    load: async () => (await import("./podcasts")).Podcasts,
  },
  portfolio: {
    title: "Portfolios Archive - HNI Saudi Arabia",
    description: "",
    className: "archive post-type-archive post-type-archive-portfolio full blog-1 ui-responsive",
    load: async () => (await import("./portfolio")).Portfolio,
  },
  "portfolio/hni-services": {
    title: "HNI Services - HNI Saudi Arabia",
    description: "",
    className: "site-singular portfolio-template-default single single-portfolio postid-6601 full blog-1 ui-responsive",
    load: async () => (await import("./portfolio/pages")).PortfolioHniServices,
  },
  service: {
    title: "Services Archive - HNI Saudi Arabia",
    description: "",
    className: "archive post-type-archive post-type-archive-service full blog-1 ui-responsive",
    load: loadArchive,
  },
  "service/assessment-centers": {
    title: "Assessment Centers in Saudi Arabia | HNI Riyadh",
    description:
      "Assessment and development centers in Saudi Arabia for hiring, promotion and succession, using international psychometric tools and expert assessors.",
    className:
      "site-singular service-template-default single single-service postid-8740 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "service/coaching": {
    title: "Executive Coaching in Saudi Arabia | HNI Riyadh",
    description:
      "Executive and leadership coaching in Riyadh for graduates, new managers and senior leaders, delivered by certified HNI coaches in Arabic or English.",
    className:
      "site-singular service-template-default single single-service postid-6907 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "service/content-design-and-gamifications": {
    title: "Training Content Design & Gamification | HNI KSA",
    description:
      "HNI designs training content, simulations and gamified learning for Saudi organizations, in Arabic and English, from facilitator guides to serious games.",
    className:
      "site-singular service-template-default single single-service postid-6874 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "service/e-learning": {
    title: "E-Learning Solutions in Saudi Arabia | HNI",
    description:
      "Custom e-learning courses in Arabic and English for Saudi organizations: onboarding, compliance, leadership and soft skills, built by HNI in Riyadh.",
    className:
      "site-singular service-template-default single single-service postid-6817 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "service/hr-consulting": {
    title: "HR Consultancy in Saudi Arabia | HNI Riyadh",
    description:
      "HR consulting in Riyadh for organization design, competency frameworks, performance management, succession and employee engagement, by HNI.",
    className:
      "site-singular service-template-default single single-service postid-6779 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "service/ld-academy": {
    title: "Corporate Academy Setup in Saudi Arabia | HNI",
    description:
      "HNI helps Saudi organizations set up internal L&D, sales and leadership academies, and markets L&D programs so employees enroll and engage.",
    className:
      "site-singular service-template-default single single-service postid-6859 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "service/onboarding-programs": {
    title: "Employee Onboarding Programs in Saudi Arabia | HNI",
    description:
      "HNI designs employee onboarding programs for Saudi organizations: welcome journeys, graduate onboarding, manager toolkits and digital onboarding.",
    className:
      "site-singular service-template-default single single-service postid-6913 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "service/page/2": {
    title: "Services Archive - Page 2 of 2 - HNI Saudi Arabia",
    description: "",
    className:
      "archive paged post-type-archive post-type-archive-service paged-2 post-type-paged-2 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "service/team-building": {
    title: "Corporate Team Building in Saudi Arabia | HNI Riyadh",
    description:
      "Corporate team building activities in Riyadh and across Saudi Arabia: skills-based, personality-based and team bonding programs designed by HNI.",
    className:
      "site-singular service-template-default single single-service postid-6924 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "service/training-needs-analysis": {
    title: "Training Needs Analysis in Saudi Arabia | HNI",
    description:
      "HNI runs training needs analysis for Saudi organizations, using surveys, interviews and competency data to build a focused, evidence-based training plan.",
    className:
      "site-singular service-template-default single single-service postid-20781 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "service/youth-camps": {
    title: "Youth Camps in Saudi Arabia | Summer & Winter | HNI",
    description:
      "HNI youth camps in Saudi Arabia build communication, leadership, STEM and entrepreneurship skills through hands-on, gamified summer and winter programs.",
    className:
      "site-singular service-template-default single single-service postid-20728 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  signatureprograms: {
    title: "Signature Programs Archive - HNI Saudi Arabia",
    description: "",
    className: "archive post-type-archive post-type-archive-signatureprograms full blog-1 ui-responsive",
    load: loadArchive,
  },
  "signatureprograms/business-essentials-bootcamps": {
    title: "Business Essentials Bootcamps in Saudi Arabia | HNI",
    description:
      "HNI Business Essentials Bootcamps give Saudi graduates and new employees core workplace skills: communication, teamwork, problem solving and time management.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8389 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/emerging-leaders-program": {
    title: "Emerging Leaders Program in Saudi Arabia | HNI",
    description:
      "HNI's Emerging Leaders Program prepares high-potential Saudi talent to lead people: transformational leadership, EI, coaching, conflict and decision making.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8233 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/emotion-in-motion-emotional-intelligence": {
    title: "Emotional Intelligence Training in Saudi Arabia | HNI",
    description:
      "Emotion in Motion is an HNI emotional intelligence program in Riyadh covering self-awareness, self-regulation, empathy, relationships and resilience at work.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-20980 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/finance-simplified-finance-for-non-financials": {
    title: "Finance for Non-Financial Managers KSA | HNI",
    description:
      "Finance Simplified is HNI's finance for non-financial managers program in Riyadh: P&L, balance sheet, cash flow, budgeting, ratios and ROI in plain language.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21067 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/first-line-supervisors": {
    title: "First Line Supervisor Training in Saudi Arabia | HNI",
    description:
      "HNI's First Line Supervisors program for manufacturing and oil and gas in Saudi Arabia combines leadership skills, HSSE, coaching and on-the-job assignments.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8362 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/first-time-managers": {
    title: "First Time Managers Training in Saudi Arabia | HNI",
    description:
      "HNI's First Time Managers track in Saudi Arabia builds the essentials: team dynamics, goals, performance, motivation, coaching and leading projects.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8254 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/first-time-supervisors": {
    title: "First Time Supervisors Training in Saudi Arabia | HNI",
    description:
      "HNI's First Time Supervisors program helps new supervisors in Saudi Arabia set expectations, keep standards, give feedback and lead their teams confidently.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8369 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/fresh-graduates-development": {
    title: "Graduate Development Program in Saudi Arabia | HNI",
    description:
      "ABC Success is HNI's development program for Saudi fresh graduates: essential and elective modules, on-the-job assignments, coaching and graduation.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8349 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/hayakum-tele-sales-development": {
    title: "Contact Center & Tele-Sales Training in Saudi Arabia | HNI",
    description:
      "Hayakum is HNI's tele-sales and contact center program in Saudi Arabia, building service excellence, call handling and sales skills through simulations.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8383 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/heya-women-development": {
    title: "Women Leadership Program in Saudi Arabia | Heya | HNI",
    description:
      "Heya is HNI's six-month women leadership development program in Saudi Arabia, equipping women leaders with modern leadership tools and confidence.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8407 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/hni-connect-communication-skills": {
    title: "Communication Skills Training in Saudi Arabia | HNI",
    description:
      "HNI Connect builds workplace communication skills in Riyadh: clear messages, voice and body language, active listening, DISC styles and difficult conversations.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-20954 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/job-readiness-program": {
    title: "Job Readiness Program in Saudi Arabia | Get Ready | HNI",
    description:
      "Get Ready is HNI's job readiness program for Saudi graduates: CVs, interviews, workplace skills and the confidence to stand out in the job market.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8376 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/leadership-development": {
    title: "Leadership Development Program in Saudi Arabia | HNI",
    description:
      "2Lead is HNI's blended leadership development program for middle managers in Saudi Arabia, combining e-learning, workshops, VR activities and coaching.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8205 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/leadership-with-ai": {
    title: "AI Leadership Training in Saudi Arabia | HNI",
    description:
      "Leadership with AI is a 3-day HNI program for managers in Saudi Arabia: AI implementation strategy, data-driven decisions and leading AI-shaped teams.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8262 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/masterclass-train-the-trainer": {
    title: "Train the Trainer (TOT) Course in Saudi Arabia | HNI",
    description:
      "HNI's TOT Masterclass in Riyadh builds internal trainers: adult learning, ADDIE design, learning objectives, facilitation skills and live teach-backs.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21070 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/page/2": {
    title: "Signature Programs Archive - Page 2 of 3 - HNI Saudi Arabia",
    description: "",
    className:
      "archive paged post-type-archive post-type-archive-signatureprograms paged-2 post-type-paged-2 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "signatureprograms/page/3": {
    title: "Signature Programs Archive - Page 3 of 3 - HNI Saudi Arabia",
    description: "",
    className:
      "archive paged post-type-archive post-type-archive-signatureprograms paged-3 post-type-paged-3 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "signatureprograms/performance-management-masterclass": {
    title: "Performance Management Training in Saudi Arabia | HNI",
    description:
      "HNI's Performance Management Masterclass in Riyadh: SMART goals, KPIs, behavior-based feedback, handling underperformance and better appraisal conversations.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21042 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/project-management-masterclass": {
    title: "Project Management Training in Saudi Arabia | HNI",
    description:
      "HNI's Project Management Masterclass in Riyadh covers the project lifecycle, scope, planning, budgets, risk management and agile principles in practice.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21064 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/sell-smart-sales-skills": {
    title: "Sales Training in Saudi Arabia | Sell Smart | HNI",
    description:
      "Sell Smart is HNI's consultative sales training in Riyadh: SPIN questioning, value-based positioning, objection handling and closing without pressure.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21055 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/strategix-strategic-planning": {
    title: "Strategic Planning Training in Saudi Arabia | HNI",
    description:
      "Strategix is HNI's strategic planning program in Riyadh: SWOT analysis, OKRs, the Balanced Scorecard and turning strategy into owned, reviewed action plans.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21034 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/sustainability-youth-camp": {
    title: "Sustainability Youth Camp in Saudi Arabia | HNI",
    description:
      "HNI's Sustainability Youth Camp for ages 12 to 17 in Saudi Arabia blends STEM labs, field trips and SDG simulations over 5 to 15 interactive days.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-8396 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/the-coach-craft-coaching-skills": {
    title: "Coaching Skills Training for Managers in KSA | HNI",
    description:
      "The Coach Craft teaches Saudi managers to coach with the GROW model: powerful questions, deep listening and conversations that build ownership and capability.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21037 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/the-deal-makers-negotiation-skills": {
    title: "Negotiation Skills Training in Saudi Arabia | HNI",
    description:
      "The Deal Makers is HNI's negotiation program in Riyadh: principled negotiation, BATNA, win-win strategies, negotiation styles and handling tough talks.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21060 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/the-leaderverse-leadership-skills": {
    title: "Leadership Skills Training in Saudi Arabia | HNI",
    description:
      "The Leaderverse is HNI's leadership skills program in Riyadh: leadership style, situational leadership, delegation, motivation and leading with accountability.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21031 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/the-power-of-we-teamwork": {
    title: "Teamwork Training in Saudi Arabia | The Power of We",
    description:
      "The Power of We is HNI's teamwork program in Riyadh: team development stages, Belbin roles, building trust and turning conflict into stronger collaboration.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21021 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/the-service-code-customer-service-skills": {
    title: "Customer Service Training in Saudi Arabia | HNI",
    description:
      "The Service Code is HNI's customer service program in Riyadh: moments of truth, consistent service, complaint handling, service recovery and de-escalation.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21049 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/the-shift-change-management-leading-change": {
    title: "Change Management Training in Saudi Arabia | HNI",
    description:
      "The Shift is HNI's change management program in Riyadh, built on Kotter's model and ADKAR, helping leaders plan, communicate and sustain organizational change.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21024 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/the-solutionist-problem-solving-decision-making": {
    title: "Problem Solving & Decision Making Training KSA | HNI",
    description:
      "The Solutionist is HNI's problem solving and decision making program in Saudi Arabia: problem framing, root cause analysis, option evaluation and bias control.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21010 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/the-spark-creativity-innovation": {
    title: "Creativity & Innovation Training in Saudi Arabia | HNI",
    description:
      "The Spark is an HNI creativity and innovation program in Riyadh using design thinking, SCAMPER and idea pitching to solve real workplace challenges.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21004 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/time-wise-time-management": {
    title: "Time Management Training in Saudi Arabia | HNI Riyadh",
    description:
      "Time Wise is HNI's time management program in Riyadh: Eisenhower Matrix, Pareto principle, focus planning and beating procrastination and digital distraction.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-21018 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  "signatureprograms/voice-up-presentation-skills": {
    title: "Presentation Skills Training in Saudi Arabia | HNI",
    description:
      "Voice Up is HNI's presentation skills program in Riyadh: structure, vocal delivery, body language, live practice and handling tough questions with confidence.",
    className:
      "site-singular signatureprograms-template-default single single-signatureprograms postid-20994 single-format-standard full blog-1 ui-responsive",
    load: loadProgram,
  },
  test: {
    title: "test - HNI Saudi Arabia",
    description: "",
    className: "site-singular page-template-default page page-id-21366 full blog-1 ui-responsive",
    load: async () => (await import("./test")).Test,
  },
  "test-2": {
    title: "test 2 - HNI Saudi Arabia",
    description: "",
    className: "site-singular page-template-default page page-id-21798 full blog-1 ui-responsive",
    load: async () => (await import("./test-2")).Test2,
  },
  "test-3": {
    title: "test 3 - HNI Saudi Arabia",
    description: "",
    className: "site-singular page-template-default page page-id-21958 full blog-1 ui-responsive",
    load: async () => (await import("./test-3")).Test3,
  },
  "training-programs/business-skills": {
    title: "Business Skills Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-business-skills term-479 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/business-skills/administration-skills": {
    title: "Administration Skills Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-administration-skills term-488 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/business-skills/business-skills": {
    title: "Business Skills Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-business-skills term-479 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/business-skills/business-skills/page/2": {
    title: "Business Skills Archives - Page 2 of 2 - HNI Saudi Arabia",
    description: "",
    className: "archive paged tax-training-programs term-business-skills term-479 paged-2 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/business-skills/customer-service": {
    title: "Customer Service Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-customer-service term-492 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/business-skills/ms-office": {
    title: "Ms Office Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-ms-office term-495 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/business-skills/page/2": {
    title: "Business Skills Archives - Page 2 of 2 - HNI Saudi Arabia",
    description: "",
    className: "archive paged tax-training-programs term-business-skills term-479 paged-2 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/business-skills/sales-marketing": {
    title: "Sales & Marketing Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-sales-marketing term-494 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/management-leadership": {
    title: "Management & Leadership Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-management-leadership term-475 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/management-leadership/human-resource": {
    title: "Human Resource Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-human-resource term-480 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/management-leadership/leadership-management": {
    title: "Leadership & Management Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-leadership-management term-481 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/management-leadership/operational-excellence": {
    title: "Operational Excellence Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-operational-excellence term-482 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/management-leadership/page/2": {
    title: "Management & Leadership Archives - Page 2 of 3 - HNI Saudi Arabia",
    description: "",
    className:
      "archive paged tax-training-programs term-management-leadership term-475 paged-2 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/management-leadership/page/3": {
    title: "Management & Leadership Archives - Page 3 of 3 - HNI Saudi Arabia",
    description: "",
    className:
      "archive paged tax-training-programs term-management-leadership term-475 paged-3 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/management-leadership/procurement-management": {
    title: "Procurement Management Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-procurement-management term-483 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/management-leadership/project-management": {
    title: "Project Management Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-project-management term-484 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/management-leadership/team-development": {
    title: "Team Development Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-team-development term-485 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/professional-development": {
    title: "Professional Development Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-professional-development term-476 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/professional-development/digital-awareness": {
    title: "Digital Awareness Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-digital-awareness term-486 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/professional-development/interpersonal-skills": {
    title: "Interpersonal Skills Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-interpersonal-skills term-487 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/professional-development/page/2": {
    title: "Professional Development Archives - Page 2 of 2 - HNI Saudi Arabia",
    description: "",
    className:
      "archive paged tax-training-programs term-professional-development term-476 paged-2 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/professional-development/quality-management": {
    title: "Quality Management Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-quality-management term-489 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/workshops": {
    title: "Workshops Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-workshops term-477 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/workshops/ai-programs": {
    title: "AI Programs Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-ai-programs term-478 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/workshops/ai-programs/advanced-level": {
    title: "Advanced Level Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-advanced-level term-471 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/workshops/ai-programs/basic-level": {
    title: "Basic Level Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-basic-level term-472 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/workshops/ai-programs/intermediate-level": {
    title: "Intermediate Level Archives - HNI Saudi Arabia",
    description: "",
    className: "archive tax-training-programs term-intermediate-level term-473 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/workshops/ai-programs/page/2": {
    title: "AI Programs Archives - Page 2 of 2 - HNI Saudi Arabia",
    description: "",
    className: "archive paged tax-training-programs term-ai-programs term-478 paged-2 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "training-programs/workshops/page/2": {
    title: "Workshops Archives - Page 2 of 2 - HNI Saudi Arabia",
    description: "",
    className: "archive paged tax-training-programs term-workshops term-477 paged-2 full blog-1 ui-responsive",
    load: loadArchive,
  },
  trainingprograms: {
    title: "Training Programs Archive - HNI Saudi Arabia",
    description: "",
    className: "archive post-type-archive post-type-archive-trainingprograms full blog-1 ui-responsive",
    load: loadArchive,
  },
  "trainingprograms/accountability-and-agility": {
    title: "Accountability and Agility Course in KSA | HNI",
    description:
      "Accountability and agility training in Saudi Arabia. Build ownership, focus on your influence and adapt in a VUCA and BANI world.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8159 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/administration-skills": {
    title: "Administration Skills Courses in Saudi Arabia | HNI",
    description:
      "Administration skills training in KSA: business etiquette, business writing, effective meetings and office management. In-house or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-11125 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/advance-ms-excel": {
    title: "Advanced Excel Course in Saudi Arabia | HNI Riyadh",
    description:
      "Advanced Microsoft Excel training in KSA. Advanced functions, pivot tables, what-if analysis and macros. Hands-on, in Riyadh or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7836 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/agile-mindset": {
    title: "Agile Mindset Course in Saudi Arabia | HNI",
    description:
      "Agile mindset training in KSA. Agile thinking, creativity techniques and overcoming barriers to new ideas. In-person or online, Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8225 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/agile-project-management": {
    title: "Agile Project Management Course in Saudi Arabia | HNI",
    description:
      "Agile project management training in KSA. Agile principles, value-driven delivery, agile planning and continuous improvement. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8147 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/ai-champion-masterclass": {
    title: "AI Champion Masterclass in Saudi Arabia | HNI",
    description:
      "AI Champion Masterclass in KSA. Prepare peer champions to coach colleagues, remove blockers and measure AI adoption. Three days.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20952 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/ai-for-everyone": {
    title: "AI for Everyone Course in Saudi Arabia | HNI",
    description:
      "AI for Everyone: a practical three-day AI course for employees in KSA. Safe use, first prompts and a personal AI plan. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20882 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/ai-for-hr": {
    title: "AI for HR Course in Saudi Arabia | HNI",
    description:
      "AI for HR training in KSA. Apply AI across the HR lifecycle with bias, privacy and compliance checks built in. Three days.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20928 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/ai-for-leaders": {
    title: "AI for Leaders Course in Saudi Arabia | HNI",
    description:
      "AI for Leaders training in KSA. Assess readiness, set guardrails and plan AI adoption for your team in line with SDAIA guidance.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20906 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/ai-for-productivity": {
    title: "AI for Productivity Course in Saudi Arabia | HNI",
    description:
      "AI for Productivity training in KSA. Use everyday AI tools to work faster, verify outputs and build lasting habits. Three days, Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20896 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/ai-in-big-data-analytics": {
    title: "AI in Big Data Analytics Course in KSA | HNI",
    description:
      "AI in big data analytics training in Saudi Arabia. ML pipelines, validation, bias and data sovereignty in line with Saudi requirements.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20947 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/ai-risk-bias-model-governance": {
    title: "AI Risk and Model Governance Course in KSA | HNI",
    description:
      "AI risk, bias and model governance training in Saudi Arabia. Bias detection, model risk and oversight in line with SAMA and SDAIA.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20950 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/ai-skills-for-business": {
    title: "AI Skills for Business Course in KSA | HNI",
    description:
      "AI Skills for Business training in Saudi Arabia. Turn AI drafts into business-ready writing, research and presentations. Three days.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20901 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/ai-strategy-for-boards-c-suite": {
    title: "AI Strategy Course for Boards and Executives | HNI KSA",
    description:
      "AI strategy for boards and C-suite in Saudi Arabia. Evaluate AI investment, oversee governance and align with Vision 2030. Three days.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20943 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/artificial-intelligence-in-marketing-and-events": {
    title: "AI in Marketing Course in Saudi Arabia | HNI",
    description:
      "AI for marketing and events training in KSA. Faster content, Arabic quality and brand fit, plus AI for analytics and event planning.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20937 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/be-the-coach": {
    title: "Coaching Skills for Managers Course in KSA | HNI",
    description:
      "Be the Coach: a coaching and mentoring course for managers in Riyadh and across Saudi Arabia. Practical models, real scenarios, Arabic or English delivery.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7684 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/bpmn-2-0-for-process-automation": {
    title: "BPMN 2.0 Process Automation Course in KSA | HNI",
    description:
      "BPMN 2.0 training in Saudi Arabia for process automation. Precise models, automation decisions and testing before implementation.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20945 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/build-a-collaborative-team": {
    title: "Team Building and Collaboration Course in KSA | HNI",
    description:
      "Build a Collaborative Team: team leadership training in Saudi Arabia. Roles, team culture, shared goals and motivation. In-house or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7789 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/business-acumen": {
    title: "Business Acumen Course in Saudi Arabia | HNI",
    description:
      "Business acumen training in KSA. Business models, financial awareness, market orientation and change, for managers who want to think commercially.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7645 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/business-coping-with-change": {
    title: "Coping With Change Training in Saudi Arabia | HNI",
    description:
      "Coping with change at work: training in KSA on the change curve, readiness and practical strategies for adapting to organizational change.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8086 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/business-etiquette": {
    title: "Business Etiquette Course in Saudi Arabia | HNI",
    description:
      "Business etiquette training in KSA. First impressions, meeting, phone and email etiquette and professional presence. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7695 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/business-process-reengineering": {
    title: "Business Process Reengineering Course in KSA | HNI",
    description:
      "Business process reengineering (BPR) training in Saudi Arabia. A five-step method to redesign processes for speed, cost and quality.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8081 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/business-skills": {
    title: "Business Skills Training Courses in Saudi Arabia | HNI",
    description:
      "Business skills training in KSA: planning, goal setting, negotiation, creativity, business acumen, critical thinking and risk management.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-11129 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/business-writing": {
    title: "Business Writing Course in Saudi Arabia | HNI",
    description:
      "Business writing training in KSA. Clear emails, letters, memos and reports for any audience. In-person in Riyadh or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7702 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/career-development-and-succession-planning": {
    title: "Succession Planning Course in Saudi Arabia | HNI",
    description:
      "Career development and succession planning course in KSA. Identify critical roles, develop successors and build a leadership pipeline. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7512 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/collaboration-and-teamwork": {
    title: "Teamwork and Collaboration Training in Saudi Arabia | HNI",
    description:
      "Collaboration and teamwork course in KSA. Break silos, build a collaborative culture and engage teams. In-person in Riyadh or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8150 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/conflict-handling-master": {
    title: "Conflict Resolution Course in Saudi Arabia | HNI",
    description:
      "Conflict Handling Master: conflict resolution training in KSA. Understand conflict, prevent escalation and resolve disputes. In-person or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8123 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/contract-management": {
    title: "Contract Management Course in Saudi Arabia | HNI",
    description:
      "Contract management training in KSA. Requirements, proposals, negotiation, BATNA and supplier performance across the contract lifecycle.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8090 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/contract-negotiation": {
    title: "Contract Negotiation Course in Saudi Arabia | HNI",
    description:
      "Contract negotiation training in KSA. Negotiate terms, choose strategies for each contracting method and manage agreements. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8109 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/creativity-and-innovation": {
    title: "Creativity and Innovation Course in KSA | HNI",
    description:
      "Creativity and innovation training in Saudi Arabia. Creative thinking techniques, group ideation and an innovation culture. In-person or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7674 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/crisis-management": {
    title: "Crisis Management Course in Saudi Arabia | HNI",
    description:
      "Crisis management and business continuity training in KSA. Audit readiness, plan your response and communicate under pressure. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7952 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/critical-and-analytical-thinking": {
    title: "Critical Thinking Course in Saudi Arabia | HNI",
    description:
      "Critical and analytical thinking training in KSA. Test assumptions, structure reasoning and analyse data for sound decisions. In-person or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7734 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/customer-experience": {
    title: "Customer Experience Course in Saudi Arabia | HNI",
    description:
      "Customer experience (CX) training in KSA. Customer mindset, journey mapping and CX skills that build loyalty. In-person or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7779 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/data-analysis-ai-integration": {
    title: "AI for Data Analysis Course in Saudi Arabia | HNI",
    description:
      "Data analysis and AI integration training in KSA. AI-assisted querying, exploration and forecasting with proper validation. Three days.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20939 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/data-driven-decision-making": {
    title: "Data-Driven Decision Making Course in KSA | HNI",
    description:
      "Data-driven decision making training in Saudi Arabia. Analyse data, compare options and decide with evidence. In-house in Riyadh or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7890 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/delegation-and-empowerment": {
    title: "Delegation and Empowerment Course in KSA | HNI",
    description:
      "Delegation and empowerment training for managers in Saudi Arabia. Delegate effectively, monitor progress and build team ownership. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7931 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/design-thinking": {
    title: "Design Thinking Course in Saudi Arabia | HNI",
    description:
      "Design thinking training in KSA. Empathize with users, define problems, ideate and prototype solutions. In-person in Riyadh or online, Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7553 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/digital-awareness": {
    title: "Digital Skills Training Courses in Saudi Arabia | HNI",
    description:
      "Digital awareness training in KSA: digital transformation, digital workplace skills and Power BI reporting. In-person or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-10923 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/digital-marketing": {
    title: "Digital Marketing Course in Saudi Arabia | HNI",
    description:
      "Digital marketing and SEO training in KSA. Social media, keywords and on-page SEO to help customers find you online. In-person or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7872 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/driving-an-agile-organization": {
    title: "Business Agility Course in Saudi Arabia | HNI",
    description:
      "Driving an Agile Organization: business agility training for leaders in KSA. Agile mindset, Disciplined Agile and sustainable change. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7967 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/effective-communication": {
    title: "Effective Communication Course in KSA | HNI",
    description:
      "Effective communication skills course in Saudi Arabia. Listen actively, adapt your style and communicate with confidence. In-person or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7756 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/effective-meetings": {
    title: "Effective Meetings Course in Saudi Arabia | HNI",
    description:
      "Effective meetings training in KSA. Plan agendas, run focused meetings and follow up on decisions, in person and online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7728 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/emotional-intelligence": {
    title: "Emotional Intelligence Course in Saudi Arabia | HNI",
    description:
      "Emotional intelligence course in KSA. Self-awareness, self-regulation, empathy and relationship management. In-person or online, Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8062 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/emotionally-intelligent-leader": {
    title: "Emotional Intelligence for Leaders Course in KSA | HNI",
    description:
      "The Emotionally Intelligent Leader: emotional intelligence training for managers in Saudi Arabia. Self-awareness, empathy and trust. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7722 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/feasibility-study": {
    title: "Feasibility Study Course in Saudi Arabia | HNI",
    description:
      "Feasibility study training in KSA. Market, technical, operational and financial feasibility with a full financial model. In-person or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7960 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/hni-ai-programs": {
    title: "AI Training Programs in Saudi Arabia | HNI Riyadh",
    description:
      "AI training programs in KSA at basic, intermediate and advanced levels: AI for everyone, prompt engineering, AI for HR, finance, leaders and boards.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20837 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/human-ai-collaboration": {
    title: "Human-AI Collaboration Course in Saudi Arabia | HNI",
    description:
      "Human-AI collaboration training in KSA. Decide what to delegate to AI, avoid automation bias and keep human accountability. Three days.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20923 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/human-resource": {
    title: "HR Training Courses in Saudi Arabia | HNI Riyadh",
    description:
      "HR and L&D training courses in KSA: coaching, performance management, succession planning, instructional design and Train the Trainer.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-10829 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/impressive-presenter": {
    title: "Presentation Skills Course in Saudi Arabia | HNI",
    description:
      "The Impressive Presenter: presentation skills training in KSA. Structure, delivery and audience engagement. In-person in Riyadh or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7884 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/instructional-design-content-development": {
    title: "Instructional Design Course in Saudi Arabia | HNI",
    description:
      "Five-day instructional design and content development course for L&D teams in KSA. ADDIE, learning objectives, e-learning design and evaluation.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7632 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/intermediate-ms-excel": {
    title: "Intermediate Excel Course in Saudi Arabia | HNI",
    description:
      "Intermediate Microsoft Excel training in KSA. Formulas, functions, data lists, charts and conditional formatting. In-person or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7854 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/interpersonal-skills": {
    title: "Soft Skills Training Courses in Saudi Arabia | HNI",
    description:
      "Interpersonal and soft skills training in KSA: communication, emotional intelligence, presentation, public speaking, resilience and conflict.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-10932 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/intro-to-claude": {
    title: "Claude AI Training Course in Saudi Arabia | HNI",
    description:
      "Intro to Claude training in KSA. Analyse long documents, structure research and use Claude responsibly at work. Three days.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20908 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/intro-to-digital-transformation": {
    title: "Digital Transformation Course in Saudi Arabia | HNI",
    description:
      "Introduction to digital transformation training in KSA. Digital trends, strategy blueprint and how to start the journey. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7905 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/introduction-to-ai-in-financial-services": {
    title: "AI in Financial Services Course in KSA | HNI",
    description:
      "AI in financial services training in Saudi Arabia. Fraud, credit and analytics use cases with responsible AI and privacy checks.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20935 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/key-account-management": {
    title: "Key Account Management Course in Saudi Arabia | HNI",
    description:
      "Key account management (KAM) training in KSA. Analyse, plan and grow key accounts and distributor relationships. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7866 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/lead-the-change": {
    title: "Change Leadership Course in Saudi Arabia | HNI",
    description:
      "Lead the Change: a change management and leadership course in KSA. Plan, lead and sustain change with your team. In-person in Riyadh or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7922 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/leadership-management": {
    title: "Leadership Training Courses in Saudi Arabia | HNI",
    description:
      "Leadership and management training courses in KSA: leadership skills, strategy, change, delegation, decision making and resilience. In-house or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-10845 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/leadership-skills": {
    title: "Leadership Skills Course in Saudi Arabia | HNI Riyadh",
    description:
      "Leadership skills training for managers in KSA. Situational leadership, delegation, motivation and coaching. In-person in Riyadh or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7691 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/leading-ai-change-management": {
    title: "AI Change Management Course in Saudi Arabia | HNI",
    description:
      "Leading AI change management training in KSA. Diagnose resistance, communicate clearly and build a 60-day AI adoption roadmap.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20941 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/managing-difficult-conversations": {
    title: "Difficult Conversations Course in Saudi Arabia | HNI",
    description:
      "Managing difficult conversations training in KSA. Prepare, structure and lead tough conversations on performance and behaviour. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8108 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/motivating-and-influencing-others": {
    title: "Motivating and Influencing Others Course | HNI KSA",
    description:
      "Motivation and influence training for managers in Saudi Arabia. Build an engaged team culture and lead without relying on authority. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7899 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/ms-office": {
    title: "Excel and PowerPoint Courses in Saudi Arabia | HNI",
    description:
      "Microsoft Office training in KSA: intermediate and advanced Excel and PowerPoint. Hands-on courses in Riyadh or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-11121 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/ms-powerpoint": {
    title: "PowerPoint Course in Saudi Arabia | HNI",
    description:
      "Microsoft PowerPoint training in KSA. Infographics, advanced charts and professional slide design. Hands-on, in-person or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8341 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/office-management": {
    title: "Office Management Course in Saudi Arabia | HNI",
    description:
      "Office management training in KSA for administrators and executive assistants. Planning, coordination, hosting and business writing.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7768 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/operational-excellence": {
    title: "Operational Excellence Course in Saudi Arabia | HNI",
    description:
      "Operational excellence training in KSA. Operations strategy, process improvement, inventory and people. In-house in Riyadh or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8064 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/operational-excellence-list": {
    title: "Operational Excellence Training in Saudi Arabia | HNI",
    description:
      "Operational excellence courses in KSA: process reengineering, design thinking, business agility, feasibility studies and crisis management.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-10878 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/page/2": {
    title: "Training Programs Archive - Page 2 of 7 - HNI Saudi Arabia",
    description: "",
    className:
      "archive paged post-type-archive post-type-archive-trainingprograms paged-2 post-type-paged-2 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "trainingprograms/page/3": {
    title: "Training Programs Archive - Page 3 of 7 - HNI Saudi Arabia",
    description: "",
    className:
      "archive paged post-type-archive post-type-archive-trainingprograms paged-3 post-type-paged-3 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "trainingprograms/page/4": {
    title: "Training Programs Archive - Page 4 of 7 - HNI Saudi Arabia",
    description: "",
    className:
      "archive paged post-type-archive post-type-archive-trainingprograms paged-4 post-type-paged-4 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "trainingprograms/page/5": {
    title: "Training Programs Archive - Page 5 of 7 - HNI Saudi Arabia",
    description: "",
    className:
      "archive paged post-type-archive post-type-archive-trainingprograms paged-5 post-type-paged-5 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "trainingprograms/page/6": {
    title: "Training Programs Archive - Page 6 of 7 - HNI Saudi Arabia",
    description: "",
    className:
      "archive paged post-type-archive post-type-archive-trainingprograms paged-6 post-type-paged-6 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "trainingprograms/page/7": {
    title: "Training Programs Archive - Page 7 of 7 - HNI Saudi Arabia",
    description: "",
    className:
      "archive paged post-type-archive post-type-archive-trainingprograms paged-7 post-type-paged-7 full blog-1 ui-responsive",
    load: loadArchive,
  },
  "trainingprograms/performance-management": {
    title: "Performance Management Training in Saudi Arabia | HNI",
    description:
      "Performance management course for managers and HR teams in KSA. Goal setting, appraisal methods and the full performance cycle. In-house or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7578 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/personal-branding": {
    title: "Personal Branding Course in Saudi Arabia | HNI",
    description:
      "Personal branding training in KSA. Clarify your values, manage impressions and build a credible professional brand. In-person or online, Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7818 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/power-bi": {
    title: "Power BI Course in Saudi Arabia | HNI Riyadh",
    description:
      "Hands-on Power BI training in KSA. Connect data, model it and build interactive dashboards and reports. In-person in Riyadh or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7842 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/powerful-negotations": {
    title: "Negotiation Skills Course in Saudi Arabia | HNI",
    description:
      "Powerful Negotiations: a negotiation skills course in Riyadh and across KSA. Plan, persuade and close win-win agreements. Arabic or English delivery.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7622 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/problem-solving-and-decision-making": {
    title: "Problem Solving and Decision Making Course in KSA | HNI",
    description:
      "Problem solving and decision making training in Saudi Arabia. Root cause analysis, SIT tools and clear decision criteria. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7812 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/process-management": {
    title: "Process and Quality Management Course in KSA | HNI",
    description:
      "Process and quality management training in Saudi Arabia. Quality assurance, metrics, QMS implementation and continual improvement.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8321 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/procurement-management": {
    title: "Procurement Training Courses in Saudi Arabia | HNI",
    description:
      "Procurement and contract management training in KSA: contract management, contract negotiation and negotiation skills. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-10896 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/product-management": {
    title: "Product Management Course in Saudi Arabia | HNI",
    description:
      "Five-day product management course in KSA. The product manager role, new product development and cross-functional leadership. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8162 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/project-management": {
    title: "Project Management Courses in Saudi Arabia | HNI",
    description:
      "Project management training in KSA: fundamentals, agile project management, PMP exam preparation and product management. In-house or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-10905 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/project-management-fundamentals": {
    title: "Project Management Course in Saudi Arabia | HNI Riyadh",
    description:
      "Project management fundamentals course in KSA. Planning, tracking, risk and closure with practical tools. In-person in Riyadh or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8130 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/project-management-professional-pmp": {
    title: "PMP Exam Preparation Course in Saudi Arabia | HNI",
    description:
      "Five-day PMP exam preparation course in KSA covering all project management knowledge areas with exam-style practice. In-person or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8138 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/prompt-engineering": {
    title: "Prompt Engineering Course in Saudi Arabia | HNI",
    description:
      "Prompt engineering training in KSA. Structured prompts, Arabic and bilingual outputs and a reusable prompt library. Three days.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-20918 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/public-speaking": {
    title: "Public Speaking Course in Saudi Arabia | HNI",
    description:
      "Public speaking training in KSA. Overcome nerves, structure your message and speak with confidence. In-person in Riyadh or online, Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8181 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/quality-control-management": {
    title: "Quality Control Course in Saudi Arabia | HNI",
    description:
      "Quality control management training in KSA. SPC, control charts, sampling, process capability and cost of quality. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8334 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/quality-management": {
    title: "Quality Management Courses in Saudi Arabia | HNI",
    description:
      "Quality management training in KSA: Lean Six Sigma Yellow and Green Belt, quality control, process management and BPR.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-11096 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/report-writing": {
    title: "Report Writing Course in Saudi Arabia | HNI",
    description:
      "Report writing course in KSA for business and technical reports. Structure, clarity, recommendations and editing. Arabic or English, in-house or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7711 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/resilience": {
    title: "Resilience Training in Saudi Arabia | HNI",
    description:
      "Resilience training in KSA. Build mental toughness and emotional fitness with the PERMA model and a personal resilience plan.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8199 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/resilient-leader": {
    title: "Resilient Leadership Course in Saudi Arabia | HNI",
    description:
      "The Resilient Leader: resilience training for managers in KSA. Stay focused under pressure, adapt to change and keep teams steady. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7946 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/risk-management": {
    title: "Risk Management Course in Saudi Arabia | HNI",
    description:
      "Risk management training in KSA. Identify, assess and control risks with a practical process and risk register. In-house or online, Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7740 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/sales-marketing": {
    title: "Sales and Marketing Training in Saudi Arabia | HNI",
    description:
      "Sales and marketing courses in KSA: sales skills, key account management, customer experience, digital marketing and negotiation.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-11105 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/six-sigma-green-belt": {
    title: "Lean Six Sigma Green Belt Course in KSA | HNI",
    description:
      "Lean Six Sigma Green Belt training in Saudi Arabia. Lead DMAIC projects with data-driven tools that cut waste and variation.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8314 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/six-sigma-yellow-belt": {
    title: "Lean Six Sigma Yellow Belt Course in KSA | HNI",
    description:
      "Lean Six Sigma Yellow Belt training in Saudi Arabia. Waste, DMAIC and basic improvement tools for project team members.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8270 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/strategic-thinking-and-planning": {
    title: "Strategic Planning Course in Saudi Arabia | HNI",
    description:
      "Strategic thinking and planning training in KSA. Analyse your environment, set objectives and build a plan aligned with Vision 2030 goals.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7938 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/stress-management": {
    title: "Stress Management Course in Saudi Arabia | HNI",
    description:
      "Stress management training in KSA. Recognize stress, respond to pressure in healthy ways and improve work-life balance. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8098 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/team-collaboration": {
    title: "Teamwork Training Courses in Saudi Arabia | HNI",
    description:
      "Teamwork and collaboration courses in KSA: build collaborative teams, manage team conflict and handle difficult conversations.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-10915 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/team-conflict-management": {
    title: "Team Conflict Management Course in KSA | HNI",
    description:
      "Team conflict management training in Saudi Arabia. Understand conflict, prevent escalation and resolve disputes fairly. Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-8182 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/the-digital-savy": {
    title: "Digital Skills Course for Employees in KSA | HNI",
    description:
      "The Digital Savvy: digital workplace skills training in Saudi Arabia. Task tools, digital organization and communication platforms.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7997 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/the-goal-scorer": {
    title: "Goal Setting Course in Saudi Arabia | HNI",
    description:
      "The Goal Scorer: a goal setting and execution course in KSA. Write SMART goals, align them with strategy and measure results. In-house or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7602 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/the-professional-planning": {
    title: "Planning and Time Management Course in KSA | HNI",
    description:
      "The Professional Planning course in Saudi Arabia: plan, prioritize and manage time with practical tools. In-person in Riyadh or online, Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7595 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/the-sales-achiever": {
    title: "Sales Skills Course in Saudi Arabia | HNI",
    description:
      "The Sales Achiever: sales skills training in KSA. Customer-centred selling, cross-selling and up-selling techniques. In-person or online.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7860 full blog-1 ui-responsive",
    load: loadProgram,
  },
  "trainingprograms/train-the-trainer": {
    title: "Train the Trainer Course in Saudi Arabia | HNI Riyadh",
    description:
      "Train the Trainer course in Riyadh and across KSA. Equip internal experts to design, facilitate and evaluate training. In-person or online, Arabic or English.",
    className:
      "site-singular trainingprograms-template-default single single-trainingprograms postid-7599 full blog-1 ui-responsive",
    load: loadProgram,
  },
  search: {
    title: "Search - HNI Saudi Arabia",
    description: "",
    className: "search search-results full blog-1 ui-responsive",
    load: async () => (await import("./search")).Search,
  },
};
