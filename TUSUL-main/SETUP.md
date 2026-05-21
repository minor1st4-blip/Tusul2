# Smart Health Mongolia — Backend Setup

## 1. Dependencies суулгах

```bash
npm install next-auth @auth/prisma-adapter prisma @prisma/client bcryptjs
npm install -D @types/bcryptjs
```

## 2. .env файл үүсгэх

`.env.example` файлыг хуулаад `.env` нэрээр хадгална:

```bash
cp .env.example .env
```

Дараа нь `.env` файлд өөрийн PostgreSQL connection string оруулна:

```
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/smart_health_mn"
NEXTAUTH_SECRET="openssl rand -base64 32"  # Terminal-д энийг ажиллуулж гаргана
NEXTAUTH_URL="http://localhost:3000"
```

## 3. PostgreSQL database үүсгэх

pgAdmin дээр:
1. Шинэ database үүсгэх → нэр: `smart_health_mn`
2. Connection string-ийг `.env`-д оруулах

## 4. Prisma migrate хийх

```bash
npx prisma generate
npx prisma migrate dev --name init
```

## 5. Dev server ажиллуулах

```bash
npm run dev
```

---

## API Endpoints

| Method | Endpoint | Тайлбар |
|--------|----------|---------|
| POST | `/api/auth/register` | Бүртгэл |
| POST | `/api/auth/[...nextauth]` | Нэвтрэх / гарах |
| GET/PUT | `/api/profile` | Эрүүл мэндийн профайл |
| GET/POST | `/api/symptoms` | Шинж тэмдэг шалгах |
| GET/POST/DELETE | `/api/medications` | Эмчилгээ |
| GET/POST | `/api/appointments` | Цаг товлолт |
| GET/PATCH | `/api/notifications` | Мэдэгдэл |
| GET | `/api/admin` | Admin (ADMIN role шаардлагатай) |

## Middleware

`middleware.ts` нь route-уудыг хамгаалдаг:
- Нэвтрээгүй хэрэглэгч `/login` руу redirect хийнэ
- ADMIN бус хэрэглэгч `/admin` руу орох боломжгүй

## Database Schema

- `users` — Хэрэглэгчид (PATIENT / DOCTOR / ADMIN)
- `health_profiles` — Эрүүл мэндийн профайл
- `symptom_checks` — Шинж тэмдгийн түүх
- `medications` — Эмчилгээний бүртгэл
- `appointments` — Цаг товлолт
- `notifications` — Мэдэгдэл
- `audit_logs` — Admin лог
