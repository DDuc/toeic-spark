# TOEIC Spark

Website luyện TOEIC cá nhân (mục tiêu 650–750), responsive cho máy tính và điện thoại.

## Chức năng
- Dashboard theo dõi số câu đã làm, độ chính xác và số ngày học.
- Listening Part 1–4: phát nội dung tiếng Anh bằng Speech Synthesis của trình duyệt.
- Reading Part 5–7: câu hỏi ngữ pháp, hoàn thành văn bản, đọc hiểu.
- Vocabulary: chọn nghĩa từ vựng TOEIC.
- Quick Mock Test: 10 câu ngẫu nhiên, giới hạn 12 phút, chấm điểm và giải thích.
- Lưu tiến độ bằng localStorage trên thiết bị, không cần tài khoản hay database.

## Đưa lên GitHub Pages
1. Tải toàn bộ thư mục trong ZIP này lên repository GitHub.
2. Giữ đúng cấu trúc thư mục: `index.html`, `assets/app.js`, `assets/style.css`, `data/questions.json`.
3. Vào Settings → Pages, chọn Deploy from a branch, branch `main`, folder `/ (root)`.
4. Truy cập URL GitHub Pages của repository.

## Cấu trúc
- `index.html`: trang chính.
- `assets/style.css`: giao diện responsive.
- `assets/app.js`: điều hướng, làm bài, chấm điểm, lưu tiến độ, thi thử.
- `data/questions.json`: ngân hàng câu hỏi mẫu.

## Lưu ý
- Tiến độ được lưu trong localStorage của trình duyệt hiện tại; không tự đồng bộ giữa thiết bị hoặc trình duyệt.
- Listening dùng giọng đọc tiếng Anh có sẵn trong thiết bị/trình duyệt (Speech Synthesis), không phải audio thu âm TOEIC chính thức.
- Đây là bộ câu hỏi luyện tập tự biên soạn, không phải đề thi TOEIC chính thức.
