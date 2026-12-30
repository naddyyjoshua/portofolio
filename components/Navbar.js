"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const menu = [["atas", "Home"], ["tentang", "Tentang"], ["proyek", "Proyek"], ["galeri", "Galeri"], ["kontak", "Kontak"]];
const ikut = { tentang: "tentang", keahlian: "tentang", proyek: "proyek", sertifikat: "proyek", pengalaman: "galeri", galeri: "galeri", kontak: "kontak", atas: "atas" };

export default function Navbar() {
  const [aktif, setAktif] = useState("atas");
  const [gelap, setGelap] = useState(false);

  // Tema tersimpan di browser pengunjung
  useEffect(() => {
    let tema = null;
    try { tema = localStorage.getItem("tema"); } catch {}
    setGelap(tema === "gelap");
    document.documentElement.dataset.tema = tema || "terang";
  }, []);

  function gantiTema() {
    const tema = gelap ? "terang" : "gelap";
    setGelap(!gelap);
    document.documentElement.dataset.tema = tema;
    try { localStorage.setItem("tema", tema); } catch {}
  }

  // Menu mengikuti bagian yang sedang dilihat
  useEffect(() => {
    const cek = () => {
      let kini = "atas";
      for (const id of Object.keys(ikut)) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) {
          const sebelumnya = document.getElementById(kini);
          if (!sebelumnya || el.getBoundingClientRect().top >= sebelumnya.getBoundingClientRect().top) kini = id;
        }
      }
      setAktif(ikut[kini]);
    };
    cek();
    window.addEventListener("scroll", cek, { passive: true });
    return () => window.removeEventListener("scroll", cek);
  }, []);

  return (
    <nav>
      {menu.map(([id, label]) => (
        <a key={id} href={`#${id}`} className={aktif === id ? "aktif" : ""}>
          {aktif === id && (
            <motion.span layoutId="penanda" className="penanda" transition={{ type: "spring", stiffness: 350, damping: 28 }}>
              <span className="maskot"><i /><i /></span>
            </motion.span>
          )}
          <b>{label}</b>
        </a>
      ))}
      <button onClick={gantiTema} aria-label={gelap ? "Mode terang" : "Mode gelap"}>{gelap ? "☀" : "☾"}</button>
    </nav>
  );
}
