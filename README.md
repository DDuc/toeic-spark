# TOEIC Spark

Website luyện TOEIC cá nhân (mục tiêu 650–750), responsive cho máy tính và điện thoại.

## Chức năng
- Dashboard theo dõi số câu đã làm, độ chính xác và số ngày học.
- Listening Part 1–4: phát nội dung tiếng Anh bằng Speech Synthesis của trình duyệt.
- Reading Part 5–7: câu hỏi ngữ pháp, hoàn thành văn bản, đọc hiểu.
- Vocabulary: chọn nghĩa từ vựng TOEIC.
- Quick Mock Test: 10 câu ngẫu nhiên, giới hạn 12 phút, chấm điểm và giải thích.
- Lưu tiến độ bằng localStorage trên thiết bị, không cần tài khoản hay MySQL.

## Cài đặt trên XAMPP (Windows)
1. Tải và cài XAMPP nếu máy chưa có.
2. Giải nén thư mục `toeic_spark` vào `C:\xampp\htdocs\`.
3. Mở XAMPP Control Panel, nhấn **Start** ở Apache.
4. Mở trình duyệt và truy cập: `http://localhost/toeic_spark/`
5. Không cần bật MySQL và không cần tạo database.

## Cấu trúc thư mục
- `index.php`: trang chính, nạp ngân hàng câu hỏi.
- `assets/style.css`: giao diện responsive.
- `assets/app.js`: điều hướng, làm bài, chấm điểm, lưu tiến độ, thi thử.
- `data/questions.json`: ngân hàng câu hỏi mẫu.

## Lưu ý
- Dữ liệu học tập được lưu trong localStorage của trình duyệt hiện tại. Nếu xóa dữ liệu trình duyệt hoặc dùng thiết bị/trình duyệt khác, tiến độ sẽ không tự đồng bộ.
- Listening hiện dùng giọng đọc tiếng Anh có sẵn trong thiết bị/trình duyệt (Speech Synthesis), không phải audio thu âm TOEIC chính thức. Chất lượng giọng đọc tùy thiết bị.
- Đây là bộ câu hỏi luyện tập tự biên soạn để học và làm quen dạng bài, không phải đề thi TOEIC chính thức. Có thể bổ sung thêm câu hỏi bằng cách thêm object theo cấu trúc trong `data/questions.json`.
- Nếu Google Fonts không tải được, website vẫn sử dụng font dự phòng trên thiết bị.
