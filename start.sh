#!/bin/sh
set -e
mkdir -p /run/mysqld && chown mysql:mysql /run/mysqld

# 1. Nyalakan MariaDB (hanya bisa diakses dari dalam container)
mariadbd --user=mysql --skip-networking &

# 2. Tunggu sampai database siap (maksimal 60 detik)
i=0
until mariadb-admin ping --silent; do
  i=$((i+1))
  [ "$i" -ge 60 ] && echo "MariaDB gagal menyala" && exit 1
  sleep 1
done

# 3. Buat database, user, dan tabel
mariadb < /app/db/init.sql
echo "Database siap. Web berjalan di port 3000."

# 4. Jalankan web
exec node /app/server.js
