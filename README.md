# Soundwave
Đồ án nghe thử nhạc, phi thương mại. HTML, CSS, JavaScript thuần. Phong cách tham khảo ncs.io.

## Chạy
- Chép file demo do NCS cung cấp vào `audio/`, đặt tên đúng như trong `data.js`.
- Mở thẳng `index.html` hoặc chạy trên GitHub Pages.
- Tài khoản: `demo` / `123456`.

## GitHub Pages
Upload toàn bộ file lên repository Public, rồi vào Settings > Pages > Deploy from a branch > main > / (root).

## File
index.html (khung), style.css (giao diện), data.js (bài hát), auth.js (đăng nhập), app.js (tìm kiếm, playlist, nghe thử), img/ (ảnh bìa), audio/ (nhạc demo).

## Câu hỏi khi bảo vệ
- **Nghe thử hoạt động thế nào?** Phát file MP3 bằng `Audio`, dừng khi đến giây 30.
- **Bản quyền?** Nhạc và ảnh dùng với sự cho phép của NCS. Nên lưu lại văn bản cho phép.
- **Nghe full?** Mở link YouTube hoặc SoundCloud.

## Phân loại và tìm kiếm
Mỗi bài trong `data.js` có `genre` và `moods`. Nút lọc được tạo tự động từ dữ liệu bằng `Set`. `searchText()` gộp tên, nghệ sĩ, thể loại, tâm trạng rồi bỏ dấu, nên gõ "vui" hay "trap" đều ra kết quả. Ô tìm kiếm và nút lọc được áp dụng cùng lúc.
