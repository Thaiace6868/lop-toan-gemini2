# Cổng chấm bài Lớp Toán THPT • v29

Gói này chạy riêng trên Vercel. Trang chính, tài khoản, tệp và điểm vẫn nằm trên Sites. Cổng nhận đề, tiêu chí và bài làm sau khi giáo viên xác nhận. Vercel xử lý yêu cầu tại sin1. Khu vực xử lý tiếp theo của Google phụ thuộc dịch vụ Google. Chỉ bật khi tài khoản, khu vực sử dụng và quy định của lớp cho phép. Kiểm tra chi phí, bảo mật và điều khoản của hai dịch vụ trước khi gửi dữ liệu.

## Tạo dự án

1. Giải nén, giữ nguyên thư mục api. Tạo kho GitHub riêng tư mới, tải nội dung thư mục đã giải nén lên để vercel.json, package.json, package-lock.json và thư mục api nằm ngay cấp đầu. Không thêm tệp .env hoặc khóa bí mật.
2. Vào https://vercel.com/new và chọn Import kho vừa tạo. Chọn Other, thư mục gốc chứa vercel.json, dùng thiết lập cài đặt mặc định. Đây là API, trang chủ của dự án Vercel có thể trả 404.
3. Trong Environment Variables đặt GEMINI_API_KEY dùng cho Production. Tạo khóa trong https://aistudio.google.com/app/apikey nếu cần. Chỉ cấp quyền cần thiết cho Gemini. Không gửi khóa trong trò chuyện. Đặt GEMINI_MODEL nếu muốn dùng mô hình khác hỗ trợ ảnh, PDF và JSON có cấu trúc. Mặc định dùng gemini-2.5-flash theo ví dụ, hãy chọn mô hình đang được hỗ trợ cho dự án nếu gặp NOT_FOUND.
4. Chọn Deploy. Sau mỗi lần đổi biến môi trường hãy triển khai lại. Kiểm tra vùng của Function là Singapore (sin1). Dùng địa chỉ Production ổn định dạng https://ten-du-an.vercel.app của chính bạn. Không dùng preview, tên miền chuyển hướng, đường dẫn /api/grade hay dấu / cuối. API phải nhận được POST từ Sites. Ứng dụng xác minh chữ ký trước khi gọi Google.
5. Trong cấu hình máy chủ Sites của Lớp Toán THPT, thêm GRADE_URL bằng địa chỉ Production trên. Có thể yêu cầu Codex đặt biến này và chỉ cung cấp URL công khai. Giữ nguyên REGION_SIGNER của Sites. Không chuyển nó sang Vercel, không đặt REGION_URL cho cổng này. Không thay đổi cài đặt duyệt ảnh. Nếu Sites yêu cầu, xuất bản lại phiên bản đã cập nhật.
6. Đăng nhập quản trị viên, mở Chấm bài → Kiểm tra kết nối. Xác nhận có dòng đã cấu hình cổng Vercel. Chọn Chấm thử bài mẫu. Yêu cầu có thể phát sinh phí. Kiểm tra điểm, bước làm tốt và lỗi cần sửa trước khi thử với bài đã ẩn danh. Điểm chỉ được trả sau khi giáo viên duyệt.

## Khi gặp lỗi

- LOCATION_BLOCKED có nghĩa Google từ chối vị trí. Kiểm tra vùng, tài khoản và danh sách hỗ trợ tại https://ai.google.dev/gemini-api/docs/available-regions. Dùng chế độ thủ công nếu chưa đáp ứng điều kiện.
- GATEWAY_AUTH hoặc GATEWAY_ACCESS thường do sai tên miền, chuyển hướng, bảo vệ truy cập hoặc sai cặp khóa. Khóa công khai trong api/grade.js ghép với REGION_SIGNER của trang này. Không gửi khóa riêng để nhờ hỗ trợ.
- GATEWAY_SIZE nghĩa là thân yêu cầu JSON vượt 4.200.000 byte. Tệp sau khi mã hóa Base64 lớn hơn bản gốc. Giảm tổng tệp gốc xuống dưới 3 MB hoặc dùng Chỉ gửi văn bản đã chỉnh sửa.
- GATEWAY_KEY, API_KEY_INVALID, RESOURCE_EXHAUSTED hoặc NOT_FOUND cần kiểm tra khóa, hạn mức và mô hình trên Vercel và Google AI Studio.
- Để ngừng dùng cổng, xóa GRADE_URL trên Sites và áp dụng lại cấu hình. Nếu có khóa trực tiếp trên Sites, trang sẽ dùng lại đường gọi cũ. Không có tự động chuyển tiếp bài sang dịch vụ khác khi cổng gặp lỗi.

Cổng chỉ nhận yêu cầu ký bằng ECDSA P-256 của trang này và giới hạn thời gian 60 giây. Chặn gửi lại cùng mã trong từng tiến trình, không chia sẻ bộ nhớ giữa các máy chủ. Không ghi nội dung bài hoặc khóa vào log ứng dụng. Tránh gửi thông tin định danh trong văn bản, ảnh và PDF. Kiểm tra chính sách lưu trữ của Google và Vercel trước khi sử dụng.
