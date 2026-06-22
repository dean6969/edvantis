# EDVANTIS — Hướng dẫn generate ảnh WebP bằng Codex / AI Image

Tài liệu này liệt kê **toàn bộ ảnh** website cần, kèm **prompt sẵn** để bạn đưa vào
Codex / image generator. Mỗi ảnh có: tên file (đặt đúng vào thư mục `images/`),
nơi xuất hiện, kích thước khuyến nghị và prompt.

> Quy ước chung cho mọi prompt (thêm vào cuối mỗi prompt nếu muốn đồng bộ phong cách):
> *“professional product/commercial photography, soft studio lighting, high detail, clean,
> modern, premium brand feel, color accent gold (#b8902e), neutral background, 4k, sharp focus”*
>
> Brand: **EDVANTIS** — nhà cung cấp B2B (sỉ) body jewelry, tattoo & piercing supplies.
> Tông màu chủ đạo: trắng + be (#f6f4ef) + đen (#111418) + vàng gold (#b8902e).

---

## 1. Logo & thương hiệu

### `logo.webp`  *(40×40 px, WebP nền trong suốt)*
- **Dùng ở:** header tất cả các trang.
- **Prompt:** `Minimalist letter "E" monogram logo for a premium body jewelry brand named EDVANTIS, gold (#b8902e) metallic finish, geometric, flat vector, transparent background, no text, square icon.`

### `brand-1.webp` … `brand-5.webp`  *(~140×46 px, nền trong suốt, đơn sắc)*
- **Dùng ở:** `index.html` mục “Brands We Carry”.
- **Prompt (đổi tên cho mỗi cái):** `Simple monochrome wordmark logo for a fictional tattoo/piercing supply brand, clean sans-serif, dark grey on transparent background, horizontal lockup, no background.`

---

## 2. Hero & banner

### `hero-main.webp`  *(1920×900 px, ngang)*
- **Dùng ở:** `index.html` hero đầu trang (sẽ bị phủ lớp tối lên trên).
- **Prompt:** `Wide cinematic photo of a clean professional piercing and tattoo studio counter, stainless steel trays neatly arranged with titanium body jewelry, moody warm lighting, shallow depth of field, premium and sterile atmosphere, dark tones suitable for white text overlay.`

### `band-wholesale.webp`  *(800×360 px)*
- **Dùng ở:** `index.html` mục “Built for Trade”.
- **Prompt:** `Modern fulfillment warehouse shelves neatly stocked with small jewelry boxes and supply packaging, professional logistics, bright clean lighting, organized rows, commercial photography.`

---

## 3. Danh mục (Categories) — `index.html`  *(mỗi ảnh ~400×200 px)*

### `cat-body-jewelry.webp`
- **Prompt:** `Flat-lay of assorted titanium and surgical steel body jewelry — labret studs, barbells, captive rings — arranged on a neutral beige background, top-down product photography, soft shadows.`

### `cat-tattoo-supplies.webp`
- **Prompt:** `Flat-lay of tattoo supplies: a rotary tattoo machine pen, sealed needle cartridges and colorful ink caps on a clean white workstation, top-down, professional.`

### `cat-piercing-supplies.webp`
- **Prompt:** `Sterile single-use piercing needles, clamps and cannulas in sealed medical packaging on a stainless steel tray, clinical clean look, top-down product shot.`

### `cat-aftercare.webp`
- **Prompt:** `Bottles of sterile saline aftercare spray and wound-care products grouped on a soft beige background, minimal pharmacy-style product photography.`

---

## 4. Sản phẩm (Products) — `products.html`, `product.html`, `index.html`
*(mỗi ảnh vuông, ~600×600 px, nền trắng seamless)*

| File | Sản phẩm | Prompt |
|------|----------|--------|
| `prod-1.webp` | Titanium Labret Stud | `Macro product photo of a single internally-threaded titanium labret stud with a small gem top, mirror-polished, on a pure white seamless background, studio lighting, sharp focus.` |
| `prod-2.webp` | Rotary Tattoo Pen | `Product photo of a sleek black rotary tattoo pen machine on a neutral grey background, professional commercial photography.` |
| `prod-3.webp` | Sterile Piercing Needles | `Product photo of a box of sterile single-use piercing needles in sealed blister packs, clinical, white background.` |
| `prod-4.webp` | Saline Aftercare Spray | `Product photo of a 100ml sterile saline aftercare spray bottle, minimal white label, white background.` |
| `prod-5.webp` | Titanium Segment Ring | `Macro product photo of a hinged titanium segment ring (clicker), polished, white seamless background.` |
| `prod-6.webp` | Tattoo Cartridge Needles | `Product photo of a box of tattoo cartridge needles, sealed individual cartridges visible, white background.` |
| `prod-7.webp` | Dermal Anchor Tops | `Macro product photo of titanium dermal anchor tops with gem ends arranged in a small group, white background.` |
| `prod-8.webp` | Sterilization Pouches | `Product photo of self-seal sterilization pouches stacked, blue and white medical packaging, white background.` |

### Ảnh phụ (gallery) cho `product.html`  *(vuông ~600×600 px)*
- `prod-1-alt1.webp` — `Side profile view of the titanium labret stud, white background.`
- `prod-1-alt2.webp` — `Close-up macro of the threaded gem top of the labret stud, white background.`
- `prod-1-alt3.webp` — `Titanium labret stud next to a ruler/coin for scale, white background.`

---

## 5. Trang nội dung

### `about-team.webp`  *(800×360 px)* — `about.html`
- **Prompt:** `Professional diverse team in a clean modern workshop inspecting body jewelry trays, friendly and competent, bright natural lighting, candid commercial photography.`

### `contact-map.webp`  *(600×240 px)* — `contact.html`
- **Prompt:** `Stylised minimal city map graphic with a single gold location pin, muted beige and grey tones, flat modern illustration style.`

---

## Cách dùng nhanh

1. Generate từng ảnh theo prompt ở trên.
2. Lưu vào thư mục `images/` **đúng tên file** (vd: `images/hero-main.webp`).
3. Mở lại các file `.html` — ảnh sẽ tự hiển thị (đường dẫn đã trỏ sẵn).
4. Cần thêm sản phẩm? Copy 1 khối `<article class="prod-card">` trong `products.html`,
   đổi tên file ảnh `prod-9.webp`… rồi thêm dòng tương ứng vào bảng mục 4 này.

> Tìm nhanh mọi chỗ cần ảnh trong code: search chuỗi `IMAGE:` trong toàn bộ project.
