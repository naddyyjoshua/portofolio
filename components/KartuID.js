"use client";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { profil } from "../data/profil";

// Kartu ID dan tali jadi satu: tali ikut memanjang dan miring saat kartu ditarik
export default function KartuID() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const tinggi = () => (typeof window !== "undefined" && window.innerWidth <= 760 ? 110 : 180);
  const panjang = useTransform([x, y], ([a, b]) => Math.hypot(a, tinggi() + b) + 4);
  const sudut = useTransform([x, y], ([a, b]) => (-Math.atan2(a, tinggi() + b) * 180) / Math.PI);
  return (
    <motion.div className="gantungan" initial={{ y: -600 }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 70, damping: 9, delay: 1.3 }}>
      <div className="ayun">
        <motion.div className="tali" style={{ height: panjang, rotate: sudut, originX: 0.5, originY: 0 }}><span>{profil.panggilan} ♡ {profil.panggilan} ♡ {profil.panggilan}</span></motion.div>
        <motion.div className="idcard" drag dragSnapToOrigin dragMomentum={false} dragTransition={{ bounceStiffness: 180, bounceDamping: 10 }} whileHover={{ scale: 1.03 }} style={{ x, y, rotate: sudut, originX: 0.5, originY: 0 }}>
          <div className="jepit" />
          <small>TEKNOLOGI INFORMASI</small>
          <div className="bulat">
            {profil.foto ? <img src={profil.foto} alt={profil.nama} draggable="false" /> : <span>{profil.panggilan.charAt(0)}</span>}
          </div>
          <strong>{profil.nama}</strong>
          <em>UIN Salatiga</em>
          <div className="barcode" />
        </motion.div>
      </div>
    </motion.div>
  );
}
