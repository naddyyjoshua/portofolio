# Panduan Portofolio UAS Cloud Computing

Urutan: A. jalankan di VS Code, B. isi data, C. Docker (ini inti UAS), D. laporan, E. GitHub (opsional).

## A. Jalankan di VS Code
1. Instal VS Code dan Node.js versi LTS (nodejs.org). Setelah instal Node, tutup lalu buka lagi VS Code.
2. Klik kanan zip > Extract All.
3. VS Code > File > Open Folder > pilih folder `portofolio` (yang ada `package.json`-nya).
4. Menu Terminal > New Terminal, lalu:

        npm install
        npm run dev

5. Buka http://localhost:3000. Berhenti dengan Ctrl + C.

Kalau muncul "running scripts is disabled", pakai `npm.cmd install` dan `npm.cmd run dev`.
Di mode ini form kontak akan menjawab "Database sedang bermasalah". Itu wajar, database baru ada di Docker.

## B. Isi data (file `data/profil.js`)
| Mau ubah | Bagian |
| --- | --- |
| Organisasi dan kepanitiaan | `pengalaman` (judul, tempat, waktu, cerita) |
| Pendidikan | `pendidikan` |
| Proyek dan link | `proyek` |
| Sertifikat | `sertifikat`, foto di `public/sertifikat/` |
| Foto kegiatan | `galeri`, foto di `public/galeri/` |
| Foto diri | `foto`, file di `public/` |
| WA, IG, email | `sosial` |

Di kode, alamat foto dimulai dari `/`, tanpa kata `public`. Contoh: `galeri: ["/galeri/1.jpg", "/galeri/2.jpg", ...]`.
Kecilkan foto sebelum dipakai (lebar sekitar 1200 px) supaya web tidak berat.
Image Docker Hub bersifat public: tutup NIK, alamat, tanggal lahir, dan nomor identitas di foto sertifikat (terutama surat pencatatan ciptaan).

## C. Docker (inti UAS)
Instal Docker Desktop dan tunggu statusnya "running". Buat akun hub.docker.com. Ganti USERNAME dengan username-mu.

1. Build dan jalankan:

        docker build --platform linux/amd64 -t USERNAME/portofolio:1.0 .
        docker run -d --name portofolio -p 8080:3000 USERNAME/portofolio:1.0

2. Tunggu 10 detik, buka http://localhost:8080. Kalau error: `docker logs portofolio`
3. Kirim pesan lewat form, lalu cek database (screenshot untuk laporan):

        docker exec -it portofolio mariadb portofolio -e "SELECT * FROM kontak;"

4. Upload:

        docker login
        docker push USERNAME/portofolio:1.0

   Pastikan repository-nya Public di hub.docker.com.
5. Tes bersih (wajib di soal):

        docker rm -f portofolio
        docker rmi USERNAME/portofolio:1.0
        docker pull USERNAME/portofolio:1.0
        docker run -d --name portofolio -p 8080:3000 USERNAME/portofolio:1.0

Setelah mengubah isi web: `docker rm -f portofolio`, lalu ulangi langkah 1 dan 4.

## D. Laporan PDF
1. Cover: judul, nama lengkap, NIM.
2. Deskripsi singkat: gambaran portofolio, fitur kontak ke database, alur image Docker.
3. Implementasi dan hasil: aplikasi, database, Dockerfile, potongan kode (`app/api/kontak/route.js`, `db/init.sql`, `Dockerfile`, `start.sh`) beserta penjelasan, screenshot web dan data di database.
4. Instruksi instalasi: alamat image dan perintah `docker pull` serta `docker run`.

## E. GitHub (tidak diminta di soal, untuk simpan kode)
Instal Git. Di github.com buat repository baru yang kosong (pilih Private kalau ada foto pribadi), lalu di terminal VS Code:

    git init
    git add .
    git commit -m "Portofolio UAS"
    git branch -M main
    git remote add origin https://github.com/naddyyjoshua/portofolio.git
    git push -u origin main

## Cara kerja (buat ditanya dosen)
Form -> API Next.js (`app/api/kontak/route.js`) -> MariaDB, semuanya dalam satu container.
`start.sh` menyalakan MariaDB, menjalankan `db/init.sql`, lalu menyalakan web.
`Dockerfile` tahap 1 mem-build Next.js, tahap 2 menggabungkannya dengan MariaDB.
