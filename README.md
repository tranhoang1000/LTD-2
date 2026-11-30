# EventHub - Lập trình di động 2

Ứng dụng khám phá, lưu và đặt vé sự kiện được xây dựng bằng **React Native + Expo SDK 58** (`react-native` 0.88, `react` 19.3, `@react-navigation/native`).

## Cài đặt & Chạy project

```bash
npm install
npx expo start -c
```

Sau đó:
- Quét mã QR bằng **Expo Go (SDK 58)** trên iOS hoặc Android.
- Nhấn `a` để chạy trên Android Emulator.
- Nhấn `w` để chạy trên trình duyệt web.

## Tài khoản demo

Ứng dụng lưu phiên và dữ liệu cục bộ bằng `AsyncStorage` (chưa kết nối backend):
- **Đăng nhập (Sign in)**: Nhập email đúng định dạng bất kỳ (ví dụ `abc@gmail.com`) và mật khẩu tối thiểu **6 ký tự** (ví dụ `123456`).
- **Đăng ký (Sign up) / Quên mật khẩu**: Sau khi điền thông tin hợp lệ, nhập **4 chữ số bất kỳ** (ví dụ `1234`) ở màn hình **Verification** để hoàn tất.

## Các màn hình & Chức năng chính (13 màn hình)

- **Splash & Onboarding**: Màn chờ khởi động và 3 slide giới thiệu (`Skip` / `Next` / `Get Started`).
- **Xác thực tài khoản**: `Login`, `SignUp`, `ResetPassword`, `Verification` (hỗ trợ validate form và dán mã OTP 4 số).
- **Khám phá (Explore / Home)**: Xem sự kiện sắp tới & lân cận, lọc theo danh mục (`All`, `Music`, `Tech`, `Sports`, `Workshop`, `Food`), lọc sự kiện miễn phí (`Free Only`), tìm kiếm nhanh và chia sẻ lời mời (`Share`).
- **Tìm kiếm (Search)**: Tìm theo tên, danh mục, địa điểm kết hợp bộ lọc nhanh.
- **Chi tiết sự kiện (Event Detail)**: Xem thời gian, địa điểm, giá vé, mô tả, lưu yêu thích và đặt vé.
- **Yêu thích (Favorites)**: Danh sách sự kiện đã lưu, đồng bộ trực tiếp với màn hình chính và chi tiết.
- **Vé của tôi (Tickets)**: Xem mã vé đã đặt (`CONFIRMED`), mở lại chi tiết sự kiện hoặc hủy vé.
- **Hồ sơ & Menu (Profile & Menu)**: Thống kê số sự kiện đã lưu / vé đã đặt, cài đặt menu mở rộng và đăng xuất.

## Hướng phát triển tiếp theo

- Tích hợp backend thật hoặc Firebase Authentication + Firestore.
- Tích hợp đăng nhập OAuth (Google / Facebook), thông báo đẩy (Push Notifications) và cổng thanh toán.
- Hoàn thiện Dark Mode toàn ứng dụng cho các màn hình.

*app by tranhoang*
