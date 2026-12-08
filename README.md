# 194_API_Deployment

Deployment REST API komik (Express, Sequelize, PostgreSQL) ke Vercel dengan database Supabase.

Link API: https://194-api-deployment.vercel.app/api/komik

## Progres Praktikum 10

- [x] Langkah 1: project Praktikum 8 disalin dan di-push ke repo 194_API_Deployment
- [x] Langkah 2: dependensi dipasang lengkap (pg, pg-hstore, sequelize, dotenv, jsonwebtoken, dll.)
- [x] Langkah 3: config.js diubah, ditambah konfigurasi production dengan POSTGRES_URL dan SSL
- [x] Langkah 4: models/index.js diubah (tambah require pg, koneksi production dengan URL, SSL, dan dialectModule)
- [x] Langkah 5-6: index.js diubah lalu di-push ke GitHub
- [x] Langkah 7-10: database Supabase (Singapore, Free Plan) dibuat lewat Vercel Storage
- [x] Tabel dibuat di Supabase lewat sequelize.sync()
- [x] Langkah 11-19: deploy ke Vercel berhasil dengan env POSTGRES_URL, JWT_SECRET, JWT_EXPIRES
- [x] Langkah 20: API diuji di Postman lewat link Vercel

## Hasil Uji API di Postman

![Hasil uji API di Postman]
REGISTER <img width="1917" height="1077" alt="image" src="https://github.com/user-attachments/assets/461353fa-7b4c-4ab4-8d19-df85057b98f8" />
LOGIN <img width="1917" height="985" alt="image" src="https://github.com/user-attachments/assets/6b7771a7-beed-437a-a002-df05ab216851" />
POST <img width="1917" height="1077" alt="image" src="https://github.com/user-attachments/assets/14ab63a0-be5d-4162-b7c9-03d9726f9c36" />
GET <img width="1917" height="1078" alt="image" src="https://github.com/user-attachments/assets/af49c3a7-05d6-489a-8887-d4bbb9c1e7ec" />



## Dashboard Vercel

![Dashboard deployment Vercel]<img width="1596" height="642" alt="image" src="https://github.com/user-attachments/assets/05d19f83-93ac-493f-b55f-d03e190c5976" />
