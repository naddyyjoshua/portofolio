"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { profil } from "../data/profil";

const miring = [-7, 5, -3, 6, -5, 4, -6, 3, -4, 7];

// Satu pigura: terbang keluar dari amplop mengikuti scroll, lalu bisa digeser
function Pigura({ foto, i, maju, area, asal }) {
  const kotak = useRef(null);
  const gambar = useRef(null);
  const jarak = useRef({ x: 0, y: 0 });
  const [bentuk, setBentuk] = useState([1, 3, 6, 8].includes(i) ? "potret" : "lanskap");
  const cekBentuk = () => {
    const g = gambar.current;
    if (g?.naturalWidth) setBentuk(g.naturalWidth >= g.naturalHeight ? "lanskap" : "potret");
  };

  useEffect(() => {
    const ukur = () => {
      const k = kotak.current, a = asal.current;
      if (!k || !a) return;
      jarak.current = { x: a.offsetLeft + a.offsetWidth / 2 - (k.offsetLeft + k.offsetWidth / 2), y: a.offsetTop + a.offsetHeight / 2 - (k.offsetTop + k.offsetHeight / 2) };
    };
    cekBentuk();
    ukur();
    window.addEventListener("resize", ukur);
    return () => window.removeEventListener("resize", ukur);
  }, [bentuk, asal]);

  const p = useTransform(maju, [i * 0.065, i * 0.065 + 0.35], [0, 1], { clamp: true });
  const x = useTransform(p, (v) => jarak.current.x * (1 - v) + Math.sin(v * Math.PI) * (i % 2 ? 90 : -90));
  const y = useTransform(p, (v) => jarak.current.y * (1 - v));
  const scale = useTransform(p, [0, 1], [0.1, 1]);
  const rotate = useTransform(p, [0, 1], [i % 2 ? 200 : -200, miring[i % miring.length]]);
  const opacity = useTransform(p, [0, 0.15], [0, 1]);

  return (
    <motion.div ref={kotak} className={`pigura ${bentuk}`} style={{ x, y, scale, rotate, opacity }}>
      <motion.figure drag dragConstraints={area} whileDrag={{ scale: 1.12 }} whileHover={{ scale: 1.07 }}>
        {foto ? <img ref={gambar} src={foto} alt={`Foto kegiatan ${i + 1}`} draggable="false" onLoad={cekBentuk} /> : <div>♡</div>}
      </motion.figure>
    </motion.div>
  );
}

export default function Galeri() {
  const area = useRef(null);
  const asal = useRef(null);
  const { scrollYProgress } = useScroll({ target: area, offset: ["start 85%", "end 85%"] });
  const maju = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <div className="meja" ref={area}>
      <svg className="liuk" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <motion.path d="M50 0 C 95 10, 90 30, 50 33 S 2 48, 20 62 S 98 70, 78 84 S 40 90, 50 100" style={{ pathLength: maju }} />
      </svg>
      <div className="amplop" ref={asal} aria-hidden="true"><span>♡</span></div>
      {profil.galeri.map((foto, i) => (
        <Pigura key={i} foto={foto} i={i} maju={maju} area={area} asal={asal} />
      ))}
    </div>
  );
}
