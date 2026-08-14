# -tkw_2551050088_Hung
# 🎬 WEBSITE XEM PHIM - NETFLIX CLONE
---

## 📌 Tổng Quan Dự Án (Project Overview)

Dự án thiết kế và phát triển giao diện dịch vụ giải trí / xem phim trực tuyến dựa trên phong cách thiết kế của **Netflix**.

- **Figma Template:** [Link Figma Netflix Clone](#) *(Thay link Figma của bạn vào đây)*
- **Công nghệ sử dụng:** HTML5 (Semantic HTML), Tailwind CSS (v4), JavaScript (ES6), Git / GitHub.

---

## 💡 Thông Tin Sản Phẩm & Giá Trị

### 1. Sản phẩm gì?
- **Tên sản phẩm:** Netflix
- **Mô hình SaaS:** Doanh nghiệp đến Người tiêu dùng (B2C SaaS) - Nền tảng phát phim và nội dung giải trí trực tuyến theo chu kỳ đăng ký (*Video Streaming Platform*).

### 2. Hướng đến đối tượng nào?
- Cá nhân hoặc gia đình có nhu cầu giải trí xem đủ thể loại phim tại nhà hoặc khi di chuyển ngoài đường.
- Dành cho những tín đồ mê phim ảnh muốn trải nghiệm đa dạng các thể loại nội dung giải trí.

### 3. Giá trị mang lại
- **Trải nghiệm giải trí không gián đoạn:** Xem phim chất lượng cao (lên tới 4K), không bị ngắt quãng bởi quảng cáo (đối với các gói tiêu chuẩn).
- **Tiện lợi & Linh hoạt:** Đồng bộ tài khoản và giải trí trên mọi thiết bị (Smart TV, Smartphone, Laptop, Máy tính bảng) ở bất kỳ đâu.
- **Tối ưu thời gian lựa chọn:** Thuật toán gợi ý thông minh giúp người dùng dễ dàng tìm thấy bộ phim ưng ý mà không mất nhiều thời gian.

---

## 🎨 1. Design System (Quy Chuẩn Thiết Kế)

### 🔴 Bảng màu (Color Palette)

#### 1. Màu thương hiệu & Nền (Brand Colors - Dark Mode)
- `--color-brand-300`: `#D4D4D8` (Xám sáng / Chữ phụ)
- `--color-brand-400`: `#3F3F46` (Xám viền / Đường phân cách)
- `--color-brand-500`: `#18181B` (Đen xám / Nền Card & Section)
- `--color-brand-600`: `#09090B` (Đen sâu / Nền chính)

#### 2. Màu nhấn (Accent Colors - Đỏ Netflix)
- `--color-accent-500`: `#E50914` (Đỏ Netflix chính / Button CTA)
- `--color-accent-600`: `#B81D24` (Đỏ đậm khi Hover)

#### 3. Màu chữ (Ink) & Muted
- `--color-ink`: `#FFFFFF` (Chữ trắng chính)
- `--color-ink-muted`: `#A1A1AA` (Chữ xám phụ)

---

### 🔤 2. Font Chữ & Cỡ Chữ (Typography)

- **Font chính:** `"Inter"`, `"Helvetica Neue"`, `Arial`, `sans-serif`

#### Kích thước Heading
- **h1:** `48px` - `60px` (`text-4xl` đến `text-6xl`)
- **h2:** `30px` - `36px` (`text-3xl` đến `text-4xl`)
- **h3:** `20px` - `24px` (`text-xl` đến `text-2xl`)

#### Kích thước Body
- `text-lg`: `18px`
- `text-base`: `16px`
- `text-sm`: `14px`
- `text-xs`: `12px`

---

### 📐 3. Bo Góc (Border Radius) & Spacing

| Figma / Kích thước | Tailwind CSS Class | Ứng dụng |
| :--- | :--- | :--- |
| `4px` | `rounded` | Ô nhập liệu (Input), Nút bấm nhỏ |
| `6px` | `rounded-md` | Nút Đăng nhập, Badge trạng thái |
| `8px` | `rounded-lg` | Khung câu hỏi FAQ (`<details>`) |
| `12px` | `rounded-xl` | Khung chi tiết gói dịch vụ |
| `16px` | `rounded-2xl` | Thẻ tính năng (Feature Cards), Bảng giá |
| `24px` | `rounded-3xl` | Card nổi bật Hero Section |
| `999px` | `rounded-full` | Nút số thứ tự, Avatar |

---

## 👥 4. Phân Công Công Việc (Task Division)

| Thành viên | Trang / Phần phụ trách | Tính năng & Công việc chi tiết |
| :--- | :--- | :--- |
| **Thành viên A** | Header & Hero Section | Sticky Navbar, Banner quảng cáo chính, Nút kêu gọi hành động (CTA) |
| **Thành viên B** | Features & How It Works | Danh sách phim thịnh hành, Layout tính năng độc quyền, Các bước đăng ký |
| **Thành viên C** | Pricing, FAQ & Footer | Bảng so sánh các gói cước, Khung câu hỏi FAQ (xổ xuống), Chân trang |

---

## 🛠️ 5. Quy Trình Git & Workflow

- ⚠️ **Không push trực tiếp vào branch `main`.**
- Luôn cập nhật code mới nhất từ `main` trước khi thực hiện task mới:

## 6. Checklist Buổi 2
Đạt đủ các mục sau mới coi như xong buổi:

[] Đủ 10 section có bố cục, khớp Figma ở màn hình từ 1280px
[] Không dùng absolute để xếp bố cục chính (chỉ cho badge)
[] Không có giá trị spacing tùy ý ngoài scale
[] Khoảng cách dùng gap, không dùng margin trên từng phần tử con
[] Ba thẻ bảng giá cao bằng nhau, ba nút thẳng hàng
[] Cảm nhận giữ <figure> / <blockquote> / <cite>; số liệu giữ <dl>
[] Mọi SVG trang trí có aria-hidden="true"
[] Ít nhất 4 commit, có tag buoi-2

```bash
git checkout main
git pull origin main
git checkout -b feature/ten-tinh-nang
