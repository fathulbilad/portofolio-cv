import type { work } from "./portfolio";
import type { Language } from "./translations";

type Track = { title: string } & Record<Language, [string, ...string[]]>;

export const notes = {
  "bank-indonesia": {
    title: "Bank Indonesia",
    en: [
      "Shipping three apps from six codebases",
      "An invitation lands in your inbox. You sign up, someone approves your account, and you’re in. At Bank Indonesia, I worked on both sides of that exchange, from the participant portal to the admin tools. I also built payment consent and verification flows.",
      "Each of the three apps had its own frontend and backend. I designed and built the CI/CD pipelines for all six codebases so we could release either half independently.",
    ],
    id: [
      "Merilis tiga aplikasi dari enam basis kode",
      "Undangan masuk ke email. Kamu daftar, admin menyetujui akunmu, lalu kamu bisa masuk. Di Bank Indonesia, saya mengerjakan kedua sisi proses itu, dari portal peserta sampai aplikasi admin. Saya juga membangun alur persetujuan dan verifikasi pembayaran.",
      "Tiap aplikasi punya frontend dan backend sendiri. Saya merancang dan membangun pipeline CI/CD untuk keenam basis kode supaya tim bisa merilis frontend dan backend secara terpisah.",
    ],
  },
  telkomsel: {
    title: "Telkomsel",
    en: [
      "Starting an internal app from scratch",
      "Each new app needed a repository, authentication, API connections and a release pipeline. I put the parts teams kept setting up into reusable Next.js and GitLab templates.",
      "For teams building AI tools, the starter also included an Amazon Bedrock connection.",
    ],
    id: [
      "Memulai aplikasi internal dari nol",
      "Setiap aplikasi baru perlu repositori, autentikasi, koneksi API, dan pipeline rilis. Saya membuat template Next.js dan GitLab agar tim tidak perlu menyiapkan semuanya dari awal.",
      "Untuk tim yang membuat aplikasi AI, template ini juga sudah terhubung ke Amazon Bedrock.",
    ],
  },
  cimb: {
    title: "Bank CIMB",
    en: [
      "What if the release fails?",
      "I worked on a proof of concept for deploying an API platform. Along with automated builds and quality checks, I added image verification and a way to roll back a failed release.",
    ],
    id: [
      "Bagaimana kalau rilis gagal?",
      "Saya membuat purwarupa pipeline untuk platform API. Selain mengotomatiskan build dan pemeriksaan kualitas, saya menambahkan verifikasi image dan opsi rollback saat deployment gagal.",
    ],
  },
  "bank-dki": {
    title: "Bank DKI",
    en: [
      "Who gets to see an evaluation?",
      "I built a recruitment platform in React and used Supabase Auth and row-level security to restrict access to candidate information and evaluations.",
    ],
    id: [
      "Siapa yang boleh melihat hasil evaluasi?",
      "Saya membangun platform rekrutmen dengan React. Supabase Auth dan Row-Level Security membatasi akses ke data kandidat dan hasil evaluasi.",
    ],
  },
  "kredit-plus": {
    title: "Kredit Plus",
    en: [
      "Keeping track of mobile issues",
      "I helped the mobile team and stakeholders track open issues in a consistent way so both groups could follow up.",
    ],
    id: [
      "Melacak masalah di aplikasi mobile",
      "Saya membantu tim mobile dan pemangku kepentingan mencatat masalah dengan cara yang konsisten agar tindak lanjutnya jelas.",
    ],
  },
  indosat: {
    title: "Indosat",
    en: [
      "Moving project files between clouds",
      "I worked on approval and change-request workflows for infrastructure projects. When we moved documents from Azure to Google Cloud Storage, I added signed URLs to control file access.",
    ],
    id: [
      "Migrasi dokumen proyek antar-cloud",
      "Saya membuat alur persetujuan dan permintaan perubahan untuk proyek infrastruktur. Saat dokumen dipindahkan dari Azure ke Google Cloud Storage, saya menggunakan signed URL untuk mengatur akses.",
    ],
  },
  astra: {
    title: "AUTO2000",
    en: [
      "Campaign pages that marketing can edit",
      "I built product pages in Next.js and a CMS for the people running campaigns. I also moved metadata generation to the server so search engines could index those pages.",
    ],
    id: [
      "Halaman promosi yang bisa disunting tim pemasaran",
      "Saya membuat halaman produk dengan Next.js dan CMS untuk tim pemasaran. Saya juga memindahkan pembuatan metadata ke server agar mesin pencari bisa mengindeks halaman produk dan promosi.",
    ],
  },
  "dexa-medica": {
    title: "Dexa Medica",
    en: [
      "Supplier portals and billing",
      "I worked on supplier and billing features with Node.js and Vue.js, helped modernize Angular apps, and automated application delivery with Jenkins.",
    ],
    id: [
      "Portal pemasok dan penagihan",
      "Saya mengerjakan fitur pemasok dan penagihan dengan Node.js dan Vue.js, membantu modernisasi aplikasi Angular, dan mengotomatiskan rilis dengan Jenkins.",
    ],
  },
} satisfies Record<(typeof work)[number]["slug"], Track>;
