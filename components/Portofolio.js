"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { profil } from "../data/profil";
import FormKontak from "./FormKontak";
import Folder from "./Folder";
import Navbar from "./Navbar";
import KartuID from "./KartuID";
import Galeri from "./Galeri";
import { Logo, kontakList } from "./Logo";

// Animasi muncul saat di-scroll
function Muncul({ children, delay = 0, className }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 70, scale: 0.85 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: false, amount: 0.15 }} transition={{ type: "spring", stiffness: 110, damping: 14, delay }}>
      {children}
    </motion.div>
  );
}

// Efek mengetik
function Ketik({ teks }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [hapus, setHapus] = useState(false);
  useEffect(() => {
    const kata = teks[i];
    const t = setTimeout(() => {
      if (!hapus && n === kata.length) setHapus(true);
      else if (hapus && n === 0) { setHapus(false); setI((i + 1) % teks.length); }
      else setN(n + (hapus ? -1 : 1));
    }, !hapus && n === kata.length ? 1500 : hapus ? 35 : 75);
    return () => clearTimeout(t);
  }, [n, hapus, i, teks]);
  return <span className="ketik">{teks[i].slice(0, n)}<span className="kursor">|</span></span>;
}

// Kartu yang miring mengikuti mouse
function Miring({ children, className, ...rest }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-9, 9]));
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [9, -9]));
  return (
    <motion.article
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      {...rest}
    >
      {children}
    </motion.article>
  );
}

function Judul({ children }) {
  return <Muncul><h2>{children}</h2></Muncul>;
}

export default function Portofolio() {
  const { scrollYProgress } = useScroll();
  const [detail, setDetail] = useState(null);
  const jalur = useRef(null);
  const [intro, setIntro] = useState(true);
  const { scrollYProgress: maju } = useScroll({ target: jalur, offset: ["start 75%", "end 55%"] });
  useEffect(() => { const t = setTimeout(() => setIntro(false), 1600); return () => clearTimeout(t); }, []);
  const judulY = useTransform(scrollYProgress, [0, 0.3], [0, 220]);
  const [jenis, setJenis] = useState("Semua");
  const [sertif, setSertif] = useState(null);
  const [suka, setSuka] = useState(null);
  const [rinci, setRinci] = useState(null);
  const rel = useRef(null);
  const daftarJenis = ["Semua", ...new Set(profil.pengalaman.map((p) => p.jenis))];
  const pengalaman = profil.pengalaman.filter((p) => jenis === "Semua" || p.jenis === jenis);
  const tarik = useRef({ aktif: false, x: 0, awal: 0, jauh: 0 });
  const mulai = (e) => { if (e.pointerType === "mouse") tarik.current = { aktif: true, x: e.clientX, awal: rel.current.scrollLeft, jauh: 0 }; };
  const jalan = (e) => {
    const t = tarik.current;
    if (!t.aktif) return;
    t.jauh = Math.abs(e.clientX - t.x);
    rel.current.scrollLeft = t.awal - (e.clientX - t.x);
  };
  const lepas = () => { tarik.current.aktif = false; };
  const sosial = kontakList(profil.sosial);


  // Cahaya yang mengikuti kursor
  useEffect(() => {
    const gerak = (e) => {
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };
    const tekan = (e) => e.key === "Escape" && (setSertif(null), setDetail(null));
    window.addEventListener("pointermove", gerak);
    window.addEventListener("keydown", tekan);
    return () => { window.removeEventListener("pointermove", gerak); window.removeEventListener("keydown", tekan); };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {intro && (
          <motion.div className="intro" exit={{ y: "-100%" }} transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}>
            <div>
              {profil.panggilan.split("").map((h, i) => (
                <motion.span key={i} initial={{ y: 60, opacity: 0, rotate: 20 }} animate={{ y: 0, opacity: 1, rotate: 0 }} transition={{ type: "spring", delay: i * 0.08 }}>{h}</motion.span>
              ))}
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>portfolio ♡</motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="cahaya" />
      <motion.div className="progres" style={{ scaleX: scrollYProgress }} />

      <Navbar />

      <header id="atas" className="hero">
        <div className="blob b1" /><div className="blob b2" />
        <motion.div className="hero-teks" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <motion.p className="selamat" style={{ y: 0 }}>Welcome to <span>My Portfolio</span></motion.p>
          <h1>{profil.nama}</h1>
          <p className="peran"><Ketik teks={profil.peran} /></p>
          <p className="tagline">{profil.tagline}</p>
          <div className="tombol-baris">
            <a className="tombol" href="#proyek">Lihat proyekku</a>
            <a className="tombol garis" href="#kontak">Hubungi aku</a>
          </div>
          <div className="ikon-baris">
            {sosial.map((k) => <a key={k.nama} href={k.url} target="_blank" rel="noreferrer" aria-label={k.nama} title={k.nama}><Logo nama={k.nama} /></a>)}
          </div>
        </motion.div>
        <KartuID />
      </header>

      <div className="spanduk" aria-hidden="true"><motion.span style={{ x: judulY }}>PORTOFOLIO</motion.span></div>

      <main>
        <section id="tentang">
          <Judul>Tentang aku</Judul>
          <Muncul className="kotak tengah">
            {profil.tentang.map((t) => <p key={t}>{t}</p>)}
            <p className="lokasi">⌖ {profil.lokasi}</p>
          </Muncul>
          <div className="folders">
            <Muncul><Folder href="#proyek" label="Proyek" jumlah={profil.proyek.length} isi={profil.proyek.slice(0, 3).map((p) => (p.gambar ? <img key={p.judul} src={p.gambar} alt="" /> : <em key={p.judul}>{"</>"}</em>))} /></Muncul>
            <Muncul delay={0.12}><Folder href="#sertifikat" label="Sertifikat" jumlah={profil.sertifikat.length} isi={profil.sertifikat.slice(0, 3).map((x) => (x.gambar ? <img key={x.judul} src={x.gambar} alt="" /> : <em key={x.judul}>✦</em>))} /></Muncul>
            <Muncul delay={0.24}><Folder href="#keahlian" label="Keahlian" jumlah={Object.values(profil.keahlian).flat().length} isi={["React", "Figma", "Laravel"].map((n) => <Logo key={n} nama={n} warna />)} /></Muncul>
          </div>
          <div className="grid">
            {profil.suka.map((x, i) => (
              <Muncul key={x.judul} delay={i * 0.1}>
                <button className="kartu suka" aria-expanded={suka === i} onClick={() => setSuka(suka === i ? null : i)}>
                  <i>✿</i><h3>{x.judul}</h3><p>{suka === i ? x.rinci : x.isi}</p><small>{suka === i ? "Tutup" : "Klik aku ♡"}</small>
                </button>
              </Muncul>
            ))}
          </div>
        </section>

        <section id="keahlian">
          <Judul>Keahlian</Judul>
          {Object.entries(profil.keahlian).map(([grup, daftar]) => (
            <div key={grup}>
              <h3 className="grup">{grup}</h3>
              <div className="skill">
                {daftar.map((k, i) => (
                  <motion.button key={k} type="button" initial={{ opacity: 0, y: 40, scale: 0.4 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: false }} transition={{ type: "spring", stiffness: 200, damping: 12, delay: i * 0.04 }} whileHover={{ y: -10, rotate: -4 }} whileTap={{ scale: 0.85, rotate: 8 }}>
                    <Logo nama={k} warna /><span>{k}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section id="proyek">
          <Judul>Proyek</Judul>
          <div className="rel" ref={rel} onPointerDown={mulai} onPointerMove={jalan} onPointerUp={lepas} onPointerLeave={lepas} onDragStart={(e) => e.preventDefault()} onClickCapture={(e) => { if (tarik.current.jauh > 6) { e.preventDefault(); e.stopPropagation(); } }}>
            {profil.proyek.map((p) => {
              return (
                <button key={p.judul} type="button" className="kartu geser" onClick={() => setDetail(p)}>
                  <div className="gambar">
                    {p.gambar ? <img src={p.gambar} alt={p.judul} draggable="false" /> : <div className="layar"><strong>{p.judul}</strong></div>}
                  </div>
                  <h3>{p.judul}</h3>
                  <p>{p.deskripsi}</p>
                  <span className="buka-link">Lihat detail →</span>
                </button>
              );
            })}
          </div>
        </section>

        <section id="sertifikat">
          <Judul>Sertifikat</Judul>
          <div className="grid">
            {profil.sertifikat.map((s, i) => (
              <Muncul key={s.judul} delay={i * 0.08}>
                <Miring className="sertif-wrap"><button className="kartu sertif" onClick={() => setSertif(s)}>
                  <div className="gambar">{s.gambar ? <img src={s.gambar} alt={s.judul} /> : <div className="piagam"><small>SERTIFIKAT</small><b>✦</b><small>foto di sini</small></div>}</div>
                  <h3>{s.judul}</h3>
                  <p>{s.penerbit} · {s.tahun}</p>
                </button></Miring>
              </Muncul>
            ))}
          </div>
        </section>

        <section id="pengalaman">
          <Judul>Perjalanan pendidikan</Judul>
          <div className="jalur" ref={jalur}>
            <div className="lintasan"><motion.i style={{ scaleY: maju }} /></div>
            {profil.pendidikan.map((p, i) => (
              <motion.div key={p.judul} className={`pos ${i % 2 ? "kanan" : "kiri"}`} initial={{ opacity: 0, x: i % 2 ? 90 : -90, scale: 0.8 }} whileInView={{ opacity: 1, x: 0, scale: 1 }} viewport={{ amount: 0.4 }} transition={{ type: "spring", stiffness: 100, damping: 13 }}>
                <span className="nomor">{i + 1}</span>
                <div className="item"><small>{p.waktu}</small><h3>{p.judul}</h3><p>{p.cerita}</p></div>
              </motion.div>
            ))}
          </div>

          <Judul>Organisasi & kepanitiaan</Judul>
          <div className="tab">
            {daftarJenis.map((k) => <button key={k} className={jenis === k ? "aktif" : ""} onClick={() => setJenis(k)}>{k}</button>)}
          </div>
          <motion.div layout className="pengalaman">
            <AnimatePresence mode="popLayout">
              {pengalaman.map((p, i) => (
                <motion.button layout key={p.judul} className="item" aria-expanded={rinci === p.judul} onClick={() => setRinci(rinci === p.judul ? null : p.judul)} initial={{ opacity: 0, y: 50, scale: 0.7 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={{ type: "spring", stiffness: 180, damping: 18, delay: i * 0.05 }}>
                  <span className="lambang">{p.judul.charAt(0)}</span>
                  <h3>{p.judul}</h3>
                  <p><b>{p.tempat}</b></p>
                  <small>{p.waktu}</small>
                  {rinci === p.judul ? <p>{p.cerita}</p> : <small>Klik untuk cerita ♡</small>}
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        <section id="galeri">
          <Judul>Galeri kegiatan</Judul>
          <Galeri />
        </section>

        {profil.spotify && (
          <section id="musik">
            <Judul>Teman ngodingku</Judul>
            <Muncul className="kotak musik">
              <div>
                <h3>Sedikit musik, <span>banyak ide ♫</span></h3>
                <p>Playlist kesukaanku yang sering nemenin ngerjain tugas. Dengerin bareng, yuk!</p>
                <a className="tombol" href={profil.spotify} target="_blank" rel="noreferrer">Buka di Spotify ↗</a>
              </div>
              <div className="pemutar">
                <div className="cadangan">
                  <div className="sampul">
                    <span>{profil.spotifyNama}</span>
                    {profil.spotifySampul && <img src={profil.spotifySampul} alt="" onError={(e) => e.currentTarget.remove()} />}
                  </div>
                  <b>{profil.spotifyNama}</b>
                  <small>{profil.spotifyJumlah} · pemutar muncul saat online</small>
                </div>
                <iframe title="Playlist Spotify" src={profil.spotify.replace("/playlist/", "/embed/playlist/")} height="352" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" />
              </div>
            </Muncul>
          </section>
        )}

        <section id="kontak">
          <Judul>Hubungi aku</Judul>
          <div className="kontak">
            <Muncul className="kotak">
              <p>Punya pertanyaan atau mau kolaborasi? Kirim pesan lewat form, atau sapa aku di media sosial.</p>
              <p className="lokasi">⌖ {profil.lokasi}</p>
              <div className="sosial">
                {sosial.map((k) => (
                  <motion.a key={k.nama} href={k.url} target="_blank" rel="noreferrer" whileHover={{ x: 8 }}>
                    <Logo nama={k.nama} /><span><b>{k.nama}</b>{k.label}</span>
                  </motion.a>
                ))}
              </div>
            </Muncul>
            <Muncul delay={0.15}><FormKontak /></Muncul>
          </div>
        </section>
      </main>

      <footer>Dibuat dengan sepenuh hati oleh {profil.nama}</footer>

      <AnimatePresence>
        {detail && (
          <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDetail(null)}>
            <motion.div role="dialog" initial={{ y: 80, scale: 0.8 }} animate={{ y: 0, scale: 1 }} exit={{ y: 80 }} onClick={(e) => e.stopPropagation()}>
              {detail.gambar && <img src={detail.gambar} alt={detail.judul} />}
              <h3>{detail.judul}</h3>
              <p>{detail.deskripsi}</p>
              <div className="tag">{(detail.tag || []).map((t) => <small key={t}><Logo nama={t} warna />{t}</small>)}</div>
              {detail.link && <a className="tombol" href={detail.link} target="_blank" rel="noreferrer">Buka proyek ↗</a>}
              <button className="tombol garis" onClick={() => setDetail(null)}>Tutup</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {sertif && (
          <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSertif(null)}>
            <motion.div role="dialog" initial={{ scale: 0.7 }} animate={{ scale: 1 }} exit={{ scale: 0.7 }} onClick={(e) => e.stopPropagation()}>
              {sertif.gambar ? <img src={sertif.gambar} alt={sertif.judul} /> : <p className="medali">✦</p>}
              <h3>{sertif.judul}</h3>
              <p>{sertif.penerbit} · {sertif.tahun}</p>
              <button className="tombol" onClick={() => setSertif(null)}>Tutup</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
