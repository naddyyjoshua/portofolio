import { db } from "../../../lib/db";

export const dynamic = "force-dynamic";
const balas = (pesan, status) => Response.json({ pesan }, { status });

export async function POST(request) {
  const data = await request.json().catch(() => null);
  const nama = String(data?.nama ?? "").trim();
  const email = String(data?.email ?? "").trim();
  const pesan = String(data?.pesan ?? "").trim();

  if (!nama || !email || !pesan) return balas("Semua kolom wajib diisi.", 400);
  if (nama.length > 100 || email.length > 150 || pesan.length > 2000) return balas("Isian terlalu panjang.", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return balas("Format email belum benar.", 400);

  try {
    // Tanda tanya (?) mencegah SQL injection
    await db.execute("INSERT INTO kontak (nama, email, pesan) VALUES (?, ?, ?)", [nama, email, pesan]);
    return balas("Terima kasih! Pesanmu sudah tersimpan.", 201);
  } catch (err) {
    console.error("Gagal menyimpan:", err.message);
    return balas("Database sedang bermasalah.", 500);
  }
}
