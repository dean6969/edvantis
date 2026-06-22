# EDVANTIS — B2B Wholesale Storefront (static)

Website mẫu kiểu **painfulpleasures.com**, brand **EDVANTIS** — nhà cung cấp sỉ
(trade-only) body jewelry, tattoo & piercing supplies. HTML/CSS/JS thuần, không cần build.

## Cấu trúc

```
edvantsi/
├── index.html              # Trang chủ: hero, danh mục, best sellers, wholesale band, brands
├── products.html           # Catalog: sidebar filter + lưới sản phẩm
├── product.html            # Chi tiết sản phẩm (gallery + specs + gate giá B2B)
├── account.html            # Mở tài khoản sỉ → email info@edvantisgroup.co
├── contact.html            # Liên hệ
├── about.html              # Giới thiệu
├── css/styles.css          # Toàn bộ style
├── js/main.js              # Tương tác nhẹ (form demo, đổi ảnh, request giá)
├── images/                 # ⬅️ Bỏ ảnh vào đây (xem hướng dẫn dưới)
└── CODEX_IMAGE_GUIDE.md    # Prompt generate từng ảnh bằng Codex/AI
```

## Chạy thử
Mở trực tiếp `index.html` bằng trình duyệt, hoặc:
```bash
cd edvantsi && python3 -m http.server 8000   # rồi mở http://localhost:8000
```

## Ảnh
- Mọi chỗ cần ảnh đều có comment `<!-- IMAGE: images/xxx.webp — ... -->` trong HTML.
- Tìm nhanh tất cả: search chuỗi `IMAGE:` trong project.
- Prompt generate sẵn cho từng file: xem [`CODEX_IMAGE_GUIDE.md`](CODEX_IMAGE_GUIDE.md).
- Sản phẩm chưa có ảnh sẽ hiện ô trống — chỉ cần thả file đúng tên vào `images/`.

## Logic B2B (quan trọng)
Đây là site **trade-only**, KHÔNG bán lẻ công khai:
- **Không hiện giá** — mỗi sản phẩm hiển thị “Trade login for price”.
- **Không đăng ký online tự động** — mở tài khoản bằng cách **email
  `info@edvantisgroup.co`** (form ở `account.html` chỉ pre-fill mail / demo).
- Khi nối backend thật: thay form `mailto` trong `account.html` + `contact.html`
  bằng endpoint CRM/API; mở khóa giá sau khi tài khoản được duyệt.

## Đánh giá tính năng — xem cuối phần chat / phần dưới
Các tính năng đã có và gợi ý nâng cấp được liệt kê trong phần trao đổi.
