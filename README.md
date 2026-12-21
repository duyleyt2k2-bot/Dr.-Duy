# Website hồ sơ Bác sĩ Răng Hàm Mặt (React + Vite)

## 1. Cấu trúc project

```
bacsi-cv/
├── index.html            ← Trang HTML gốc, React sẽ gắn giao diện vào <div id="root">
├── package.json          ← "Lý lịch" project: tên, thư viện dùng, các lệnh chạy
├── vite.config.js        ← Cấu hình Vite (công cụ chạy thử & đóng gói)
├── netlify.toml          ← Cấu hình cho Netlify biết cách build
├── public/               ← File tĩnh (ảnh, icon) — copy nguyên xi khi build
│   └── tooth.svg
├── src/                  ← MÃ NGUỒN
│   ├── main.jsx          ← Điểm khởi động React
│   ├── App.jsx           ← Ghép các phần của trang lại với nhau
│   ├── index.css         ← Toàn bộ giao diện (màu, font, bố cục)
│   ├── data/profile.js   ← ⭐ TOÀN BỘ NỘI DUNG — sửa thông tin ở đây
│   ├── hooks/useInView.js← Phát hiện khi cuộn tới (cho hiệu ứng)
│   └── components/       ← Mỗi phần của trang là 1 file
│       ├── Navbar.jsx, Hero.jsx, Stats.jsx, About.jsx, Services.jsx
│       ├── Journey.jsx, Certificates.jsx, Skills.jsx, Contact.jsx, Footer.jsx
│       └── Reveal.jsx, SectionHead.jsx  (component dùng chung)
├── node_modules/         ← Thư viện tải về (KHÔNG đưa lên Git)
└── dist/                 ← Kết quả sau khi build (KHÔNG đưa lên Git)
```

## 2. Chạy trên máy mình

```bash
npm install       # Lần đầu: tải thư viện về thư mục node_modules
npm run dev       # Chạy thử → mở http://localhost:5173 (sửa code là trang tự cập nhật)
```

## 3. Quy trình deploy — hiểu bản chất

```
 Mã nguồn (src/)  ──npm run build──▶  dist/ (HTML + CSS + JS đã nén)  ──upload──▶  Hosting  ──▶  Link công khai
```

- Trình duyệt **không hiểu** JSX/React trực tiếp. Lệnh `npm run build` sẽ dịch và nén mọi thứ
  thành file HTML/CSS/JS thuần trong thư mục `dist/`.
- **Deploy = đưa thư mục `dist/` lên một máy chủ** để ai cũng truy cập được.
- Kiểm tra bản build trước khi đưa lên: `npm run build` rồi `npm run preview`.

---

## 4. Cách A — Kéo thả thủ công (để hiểu bản chất)

1. `npm run build`
2. Vào https://app.netlify.com/drop
3. Kéo **thư mục `dist`** (không phải cả project) thả vào → có link ngay.

👉 Nhược điểm: mỗi lần sửa phải build và kéo thả lại.

---

## 5. Cách B — GitHub + Netlify/Vercel (cách làm chuyên nghiệp, tự động)

Đây là quy trình **CI/CD**: mỗi lần bạn đẩy code lên GitHub, hosting tự build và cập nhật website.

### Bước 1: Đưa code lên GitHub
```bash
git init
git add .
git commit -m "Khởi tạo website hồ sơ bác sĩ"
```
Tạo repository mới (trống) trên https://github.com/new, rồi:
```bash
git branch -M main
git remote add origin https://github.com/<tên-tài-khoản>/bacsi-cv.git
git push -u origin main
```

### Bước 2: Kết nối hosting
**Netlify:** https://app.netlify.com → *Add new site* → *Import an existing project* → chọn GitHub → chọn repo `bacsi-cv`.
Netlify tự đọc `netlify.toml` (build command `npm run build`, publish `dist`) → bấm **Deploy**.

**Hoặc Vercel:** https://vercel.com/new → Import repo → Vercel tự nhận ra Vite → **Deploy**.

### Bước 3: Cập nhật website về sau
```bash
# sửa src/data/profile.js ...
git add .
git commit -m "Cập nhật thông tin"
git push
```
→ 1–2 phút sau website tự cập nhật. Không cần làm gì thêm.

---

## 6. Gắn tên miền riêng (tuỳ chọn)
1. Mua tên miền (vd `bacsian.vn`) ở Mắt Bão / PA Vietnam / Namecheap.
2. Netlify: *Domain management* → *Add domain* · Vercel: *Settings → Domains*.
3. Làm theo hướng dẫn trỏ DNS (thêm bản ghi A/CNAME tại nơi mua tên miền).
4. HTTPS (ổ khoá) được cấp miễn phí tự động.

## 7. Thay ảnh chân dung
Bỏ ảnh vào `public/`, vd `public/chan-dung.jpg`, rồi trong `src/data/profile.js` sửa:
```js
photo: '/chan-dung.jpg',
```
