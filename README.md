# Vision Tale Frontend 🎬✨

Frontend ứng dụng tạo phim hoạt hình AI phù hợp với trẻ em - Vision Tale

## Tính năng

- 🎨 **Giao diện thân thiện với trẻ em** - Thiết kế colorful, dễ sử dụng
- 🔐 **Xác thực người dùng** - Đăng ký và đăng nhập an toàn
- 📝 **Tạo và quản lý dự án** - Quản lý câu chuyện của bạn
- 🤖 **Trợ giúp AI** - Gợi ý câu chuyện từ AI Seradiel
- 🎬 **Quản lý video** - Theo dõi các video được tạo
- 📱 **Responsive Design** - Hoạt động tốt trên mọi thiết bị

## Công nghệ

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Axios** - API client
- **Next.js App Router** - Routing

## Bắt đầu

### Prerequisites
- Node.js 16+
- npm hoặc yarn

### Installation

1. Clone repository:
```bash
git clone <repository-url>
cd vision-tale-frontend
```

2. Cài đặt dependencies:
```bash
npm install
```

3. Tạo file `.env.local` dựa trên `.env.example`:
```bash
cp .env.example .env.local
```

4. Thay đổi `NEXT_PUBLIC_API_URL` để trỏ đến backend:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

5. Chạy development server:
```bash
npm run dev
```

6. Mở browser và truy cập [http://localhost:3000](http://localhost:3000)

## API Endpoints

Frontend kết nối với các endpoints sau:

### Authentication
- `POST /api/v1/auth/register` - Tạo tài khoản
- `POST /api/v1/auth/login` - Đăng nhập
- `GET /api/v1/auth/me` - Lấy thông tin người dùng

### Projects
- `GET /api/v1/projects` - Danh sách dự án
- `POST /api/v1/projects` - Tạo dự án
- `GET /api/v1/projects/:id` - Chi tiết dự án
- `PUT /api/v1/projects/:id` - Cập nhật dự án
- `DELETE /api/v1/projects/:id` - Xóa dự án

### AI Suggestions
- `POST /api/v1/seradiel/suggest/:projectId` - Gợi ý tiếp tục câu chuyện
- `POST /api/v1/seradiel/chat` - Chat với AI

## Cấu trúc dự án

```
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Trang chủ
│   ├── login/               # Trang đăng nhập
│   ├── signup/              # Trang tạo tài khoản
│   ├── dashboard/           # Dashboard chính
│   ├── create-project/      # Tạo dự án mới
│   └── project/             # Chi tiết dự án
├── lib/
│   └── api.ts               # API client
├── public/                  # Static files
├── globals.css              # Global styles
└── tailwind.config.ts       # Tailwind config
```

## Giao diện

### Trang chủ
- Hero section với call-to-action
- Các tính năng chính
- Hướng dẫn cách hoạt động

### Đăng nhập / Tạo tài khoản
- Form xác thực đơn giản
- Validation lỗi rõ ràng
- Link chuyển đổi giữa login/signup

### Dashboard
- Danh sách các dự án
- Nút tạo dự án mới
- Hiển thị trạng thái dự án

### Chi tiết dự án
- Thông tin dự án
- Tabs: Tổng quan, Chương, Video, AI Trợ giúp
- Chỉnh sửa dự án
- Gợi ý từ AI

## Thiết kế cho trẻ em

- 🎨 **Màu sắc tươi sáng** - Sử dụng gradient hồng, tím, xanh
- ✨ **Emoji** - Sử dụng emoji làm icon
- 🎯 **Đơn giản** - Giao diện sạch sẽ, dễ hiểu
- 🌈 **Thú vị** - Animation nhẹ và hover effects
- 📱 **Mobile-first** - Thiết kế responsive

## Styling

Sử dụng Tailwind CSS với theme tùy chỉnh:
- Primary: `#FF6B6B` (Hồng)
- Secondary: `#4ECDC4` (Xanh da trời)
- Accent: `#FFE66D` (Vàng)

Fonts:
- Headings: Fredoka (Display font)
- Body: Inter (Sans-serif)

## Development

### Build
```bash
npm run build
```

### Production
```bash
npm run start
```

## Hỗ trợ

Nếu bạn gặp vấn đề, vui lòng:
1. Kiểm tra API server đang chạy
2. Xác minh `NEXT_PUBLIC_API_URL` đúng
3. Xem console log để tìm lỗi

## License

MIT

## Contributors

Made with ❤️ for kids who love storytelling 🎬✨
