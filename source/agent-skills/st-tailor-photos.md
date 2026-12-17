# Looking up a garment or a tailoring detail

Use the [photograph index](https://sttailor.com/photo-index.json) for visual questions. For a browser that supports WebMCP, the [Gallery](https://sttailor.com/gallery/) also provides the read-only tool `search_st_tailor_photos` with a single `query` string.

1. Match the garment, colour or detail against `photos[].caption.en` and `photos[].caption.vi`. Try a specific phrase such as “welt pocket” or “ve áo”. For an unaccented query, compare normalized text while keeping the original captions.
2. Return a small selection of distinct views. Each `url` includes an anchor to the image in its album. Keep that anchor. If `showcase` is present, open it for the related garment or project description.
3. Use `thumbnailUrl` for a lightweight WebP preview when present. For a closer look, open `image` in the index or `originalImage.url` in a browser tool result. The dimensions describe the original.
4. Use the description to check fibre content and construction. Colour and sheen alone cannot identify a fibre or mill. A photograph of a past commission does not indicate current stock or a quoted price.

## Tìm ảnh theo chi tiết may

Ví dụ, khi khách muốn xem “túi trong áo khoác”, hãy tìm theo cụm “túi trong” rồi xem chú thích từng ảnh. Chọn ảnh cho thấy rõ miệng túi và lớp lót. Giữ phần sau dấu # trong đường dẫn để khách mở đúng ảnh. Nếu có bài giới thiệu trang phục, hãy kiểm tra chất liệu trong bài trước khi mô tả.

If hosted search returns HTTP 429 or 503, use the index directly. If it is unavailable, the Gallery links to all fifteen albums. Do not send customer photographs, measurements or contact information to search.

Nếu có `thumbnailUrl`, bạn có thể xem trước ảnh WebP dung lượng nhỏ. Để xem đường may hoặc vân vải, mở ảnh gốc qua `image` trong danh mục hoặc `originalImage.url` trong kết quả tra cứu. Kích thước hiển thị là của ảnh gốc. Khi dịch vụ tìm kiếm gián đoạn, hãy tra danh mục hoặc mở một trong 15 bộ ảnh. Không đưa ảnh riêng, số đo hay thông tin liên lạc của khách vào truy vấn.
