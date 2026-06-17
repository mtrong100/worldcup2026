# 🏆 Lịch Thi Đấu World Cup 2026 / FIFA World Cup 2026 Schedule

---

## 🇻🇳 Tiếng Việt

### Giới thiệu
Ứng dụng web hiển thị lịch thi đấu FIFA World Cup 2026 với giao diện đẹp, hiện đại theo phong cách Material Design 3. Hỗ trợ đầy đủ tiếng Việt và tiếng Anh.

### Tính năng
- **Lịch thi đấu**: Xem toàn bộ 104 trận đấu từ vòng bảng đến chung kết
- **Bảng xếp hạng**: 12 bảng đấu với thống kê chi tiết (thắng, hòa, thua, bàn thắng, điểm số)
- **Đội tuyển**: Thông tin 48 đội tuyển tham dự từ 6 liên đoàn
- **Sân vận động**: 16 sân thi đấu tại Mỹ, Canada và Mexico
- **Lọc trận đấu**: Theo vòng đấu, bảng, sân
- **Chủ đề sáng/tối/hệ thống**: Tự động theo hệ thống hoặc chọn thủ công
- **Song ngữ**: Chuyển đổi Tiếng Việt / English ngay lập tức
- **PWA**: Cài đặt như ứng dụng native trên điện thoại
- **Skeleton loading**: Hiệu ứng tải mượt mà
- **Responsive**: Tương thích mọi thiết bị

### Công nghệ
- HTML5, CSS3, JavaScript (Vanilla)
- Material Design 3 tokens & components
- Font: Inter (Google Fonts)
- Icons: Material Symbols Rounded
- PWA (Progressive Web App) với Service Worker
- LocalStorage để lưu tuỳ chỉnh người dùng

### Cài đặt & Chạy
```bash
# Chỉ cần mở file index.html trong trình duyệt
# Hoặc chạy server local:
npx serve .
# Hoặc:
python3 -m http.server 8080
```

### Cấu trúc thư mục
```
worldcup2026/
├── index.html          # Trang chính
├── manifest.json       # PWA manifest
├── sw.js               # Service Worker
├── favicon.ico         # Favicon
├── css/
│   └── style.css       # Toàn bộ styles (MD3)
├── js/
│   ├── i18n.js         # Hệ thống đa ngôn ngữ
│   └── app.js          # Logic ứng dụng
├── data/
│   └── data.js         # Dữ liệu World Cup 2026
└── icons/
    ├── icon-192.png    # PWA icon (One UI 8 squircle)
    └── icon-512.png    # PWA icon lớn
```

### Tác giả
- **Tên**: trongsigmaprovip
- **AI hỗ trợ**: Claude (Anthropic)

---

## 🇬🇧 English

### Overview
A modern web application displaying the FIFA World Cup 2026 schedule with a beautiful Material Design 3 interface. Full bilingual support for Vietnamese and English.

### Features
- **Match Schedule**: View all 104 matches from Group Stage to Final
- **Group Standings**: 12 groups with detailed statistics (W/D/L, GF/GA, GD, Points)
- **Teams**: Information on all 48 teams from 6 confederations
- **Venues**: 16 stadiums across USA, Canada, and Mexico
- **Filters**: Filter by round, group, and venue
- **Light/Dark/System Theme**: Automatically follows system or manual selection
- **Bilingual**: Instant Vietnamese / English toggle
- **PWA**: Install as a native app on any device
- **Skeleton loading**: Smooth loading animations
- **Responsive**: Works on all devices

### Tech Stack
- HTML5, CSS3, Vanilla JavaScript
- Material Design 3 tokens & components
- Font: Inter (Google Fonts)
- Icons: Material Symbols Rounded
- PWA (Progressive Web App) with Service Worker
- LocalStorage for user preferences

### Running the App
```bash
# Open index.html directly in browser, or serve locally:
npx serve .
# Or:
python3 -m http.server 8080
```

### Project Structure
```
worldcup2026/
├── index.html          # Main HTML
├── manifest.json       # PWA manifest
├── sw.js               # Service Worker
├── favicon.ico         # Favicon
├── css/
│   └── style.css       # All styles (MD3 design system)
├── js/
│   ├── i18n.js         # Internationalization system
│   └── app.js          # Application logic
├── data/
│   └── data.js         # World Cup 2026 data
└── icons/
    ├── icon-192.png    # PWA icon (One UI 8 squircle)
    └── icon-512.png    # PWA icon large
```

### World Cup 2026 Info
- **Host Countries**: USA, Canada, Mexico
- **Dates**: June 11 – July 19, 2026
- **Teams**: 48
- **Total Matches**: 104
- **Venues**: 16 stadiums
- **Final Venue**: MetLife Stadium, New York/New Jersey

### Author
- **Handle**: trongsigmaprovip
- **AI Assistant**: Claude (Anthropic)

---

*Data based on official FIFA World Cup 2026 draw. Subject to change.*
