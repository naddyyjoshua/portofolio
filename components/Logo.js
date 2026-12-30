import { siHtml5, siCss, siJavascript, siReact, siNextdotjs, siNodedotjs, siMariadb, siGit, siGithub, siDocker, siFigma, siPython, siPhp, siBootstrap, siLaravel, siTypescript, siTailwindcss, siMysql, siFlutter, siDart, siSqlite, siFastapi, siStreamlit, siInstagram, siWhatsapp, siGmail, siTiktok } from "simple-icons";

const ikon = { HTML: siHtml5, CSS: siCss, JavaScript: siJavascript, React: siReact, "Next.js": siNextdotjs, "Node.js": siNodedotjs, MariaDB: siMariadb, Git: siGit, GitHub: siGithub, Docker: siDocker, Figma: siFigma, Python: siPython, PHP: siPhp, Bootstrap: siBootstrap, Laravel: siLaravel, TypeScript: siTypescript, "Tailwind CSS": siTailwindcss, MySQL: siMysql, Flutter: siFlutter, Dart: siDart, SQLite: siSqlite, FastAPI: siFastapi, Streamlit: siStreamlit, siFlutter, siDart, siSqlite, siFastapi, siStreamlit, siTypescript, siTailwindcss, siMysql, siFlutter, siDart, siSqlite, siFastapi, siStreamlit, siLaravel, siTypescript, siTailwindcss, siMysql, siFlutter, siDart, siSqlite, siFastapi, siStreamlit, siPhp, siBootstrap, siLaravel, siTypescript, siTailwindcss, siMysql, siFlutter, siDart, siSqlite, siFastapi, siStreamlit, Instagram: siInstagram, WhatsApp: siWhatsapp, Email: siGmail, TikTok: siTiktok };
const singkat = { Komunikasi: ["💬", "#d97d95"], Kepemimpinan: ["★", "#a8647a"], "VS Code": ["</>", "#007acc"], Word: ["W", "#2b579a"], Excel: ["X", "#217346"], PowerPoint: ["P", "#d24726"], Canva: ["C", "#00a9b5"], CapCut: ["✂", "#181717"], "Public Speaking": ["🎤", "#ff5fa2"], "Kerja Tim": ["🤝", "#9c5068"], "Manajemen Waktu": ["⏰", "#b96f7f"] };

export function Logo({ nama, warna }) {
  const i = ikon[nama];
  if (!i) {
    const [huruf, warnaLatar] = singkat[nama] || [nama.charAt(0), "#9c5068"];
    return <b className="logo-teks" style={{ background: warnaLatar }}>{huruf}</b>;
  }
  return (
    <svg className="ikon" viewBox="0 0 24 24" aria-hidden="true" fill={warna ? (i.hex === "000000" ? "#181717" : `#${i.hex}`) : "currentColor"}>
      <path d={i.path} />
    </svg>
  );
}

// Mengubah nomor/username di profil.js jadi link langsung
export function kontakList(s) {
  return [
    s.whatsapp && { nama: "WhatsApp", label: `+${s.whatsapp}`, url: `https://wa.me/${s.whatsapp}` },
    s.email && { nama: "Email", label: s.email, url: `mailto:${s.email}` },
    s.instagram && { nama: "Instagram", label: `@${s.instagram}`, url: `https://instagram.com/${s.instagram}` },
    s.github && { nama: "GitHub", label: s.github, url: `https://github.com/${s.github}` },
    s.tiktok && { nama: "TikTok", label: `@${s.tiktok}`, url: `https://tiktok.com/@${s.tiktok}` },
  ].filter(Boolean);
}
