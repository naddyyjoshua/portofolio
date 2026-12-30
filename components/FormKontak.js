"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function FormKontak() {
  const [status, setStatus] = useState({ tipe: "", teks: "" });
  const [kirim, setKirim] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setKirim(true);
    setStatus({ tipe: "", teks: "" });
    try {
      const res = await fetch("/api/kontak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.pesan);
      setStatus({ tipe: "ok", teks: data.pesan });
      form.reset();
    } catch (err) {
      setStatus({ tipe: "gagal", teks: err.message || "Gagal mengirim, coba lagi." });
    } finally {
      setKirim(false);
    }
  }

  return (
    <form onSubmit={submit} className="kotak">
      <h3>Yuk, kirim pesan!</h3>
      <p>Mau ngajak kerja sama, tanya soal proyek, atau sekadar menyapa? Tulis di sini ya.</p>
      <label>Nama<input name="nama" placeholder="Namamu siapa?" required maxLength={100} /></label>
      <label>Email<input name="email" type="email" placeholder="emailmu@contoh.com" required maxLength={150} /></label>
      <label>Pesan<textarea name="pesan" placeholder="Tulis pesanmu di sini untuk kerja sama atau sekadar menghubungiku..." rows={5} required maxLength={2000} /></label>
      <motion.button className="tombol" disabled={kirim} whileTap={{ scale: 0.95 }}>
        {kirim ? "Mengirim..." : "Kirim pesan"}
      </motion.button>
      <p role="status" className={`status ${status.tipe}`}>{status.teks}</p>
    </form>
  );
}
