"use client";
import { motion } from "framer-motion";

const gerak = [{ x: -52, y: -46, rotate: -14 }, { x: 0, y: -68, rotate: 2 }, { x: 52, y: -44, rotate: 15 }];

// Folder kaca: isinya menyembul saat disentuh
export default function Folder({ href, label, jumlah, isi }) {
  return (
    <motion.a className="folder" href={href} initial="tutup" animate="tutup" whileHover="buka" whileTap="buka">
      <span className="belakang" />
      {gerak.map((g, i) => (
        <motion.span key={i} className="kertas" variants={{ tutup: { x: (i - 1) * 8, y: 0, rotate: (i - 1) * 5 }, buka: g }} transition={{ type: "spring", stiffness: 220, damping: 14 }}>
          {isi[i % isi.length]}
        </motion.span>
      ))}
      <motion.span className="depan" variants={{ tutup: { rotateX: 0 }, buka: { rotateX: -26 } }}>
        <span><b>{jumlah}</b>{label}</span>
        <i>•••</i>
      </motion.span>
    </motion.a>
  );
}
