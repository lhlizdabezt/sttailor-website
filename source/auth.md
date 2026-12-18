# Auth.md for S.T Tailor

## Agent registration

Registration is not required. Use anonymous, read-only access.

### How to register an agent

An agent can start immediately with a public GET request. S.T Tailor has no user accounts, client registration endpoint, OAuth flow or access tokens. No software installation or identity exchange is necessary. A successful request returns HTTP 200 and a public JSON document. Use its revision to check that you have the current catalogue.

### Choose a resource

Start with the [page directory](https://sttailor.com/search-index.json) or the [photograph directory](https://sttailor.com/photo-index.json). Both accept anonymous GET requests. There is no registration form or client ID.

For a garment photograph, match the caption in either language. Open `url` for its album and `showcase` for the related fitting or garment, when available. Use the canonical page URL when linking to a service.

## Authentication

No account, sign-in or API key is needed to read this website. S.T Tailor does not offer online registration, checkout or a booking API.

See the [resource catalogue](https://sttailor.com/.well-known/ard.json) for the public guides and search interface. Read pages with GET or check availability with HEAD. There is no registration endpoint or token exchange.

### First request for a read-only agent

Send `GET https://sttailor.com/search-index.json` without cookies or an Authorization header. Choose a result by its English or Vietnamese title, then read the canonical URL or its Markdown version. No agent credentials are issued. If an automated request fails, do not send a customer’s sign-in details or try to create an account.

## Reading from another website

Request the public indexes and Markdown files without credentials. The `Link` header of a page such as [the showroom guide](https://sttailor.com/lien-he/index.md) identifies its canonical HTML page. Use that address when sharing a page with a visitor.

Use the [page index](https://sttailor.com/search-index.json) and [photo captions](https://sttailor.com/photo-index.json) to find garments, fittings and showroom information. Each page has a Markdown version at its URL followed by `index.md`. If [hosted search](https://sttailor.com/.well-known/api-catalog) returns 429 or 503, respect Retry-After and use the public indexes.

For an appointment or a question about an existing order, choose a [direct contact channel](https://sttailor.com/lien-he/#st-contact-channel-title). Keep measurements, receipts and personal photographs out of search queries.

## Truy cập trang S.T Tailor

Trợ lý không cần đăng ký, cài đặt phần mềm hay xin mã truy cập. Gửi yêu cầu GET công khai. Khi máy chủ trả về mã HTTP 200, hãy đối chiếu trường `revision` trong tài liệu JSON để biết danh mục đang dùng thuộc phiên bản nào.

Hãy mở [danh mục trang công khai](https://sttailor.com/search-index.json) để bắt đầu phiên tra cứu ở chế độ chỉ đọc. Trợ lý không cần điền biểu mẫu hay lưu mã định danh.

Khi tìm ảnh trang phục, hãy đối chiếu chú thích bằng tiếng Việt hoặc tiếng Anh. Mở trường `url` để xem ảnh trong bộ sưu tập. Nếu có trường `showcase`, bạn có thể mở bài viết về trang phục hoặc buổi thử đồ. Khi chia sẻ dịch vụ, hãy dùng đường dẫn chính thức của trang.

Trợ lý AI có thể xem [danh mục tài nguyên](https://sttailor.com/.well-known/ard.json) để tìm các hướng dẫn và công cụ tra cứu. Dùng GET để đọc nội dung hoặc HEAD để kiểm tra đường dẫn. Trang web không cấp mã truy cập cho trợ lý.

Bạn có thể đọc các trang công khai mà không cần tài khoản, đăng nhập hay khóa API. Trang web không có chức năng đăng ký, thanh toán trực tuyến hoặc đặt lịch qua API.

Để bắt đầu, hãy gửi `GET https://sttailor.com/search-index.json` mà không kèm cookie hay trường Authorization. Chọn kết quả theo tiêu đề tiếng Anh hoặc tiếng Việt rồi mở trang chính thức hoặc bản Markdown. Nếu không truy cập được, đừng gửi thông tin đăng nhập của khách hoặc thử tạo tài khoản.

Khi tra cứu từ một website khác, hãy gửi yêu cầu đọc danh mục và tệp Markdown mà không kèm thông tin đăng nhập. Trường `Link` trong phản hồi của [trang liên hệ](https://sttailor.com/lien-he/index.md) cho biết đường dẫn HTML chính thức để chia sẻ với khách.

Tra cứu trang phục, buổi thử đồ và thông tin nhà may trong [danh mục trang](https://sttailor.com/search-index.json) và [chú thích ảnh](https://sttailor.com/photo-index.json). Để đọc bản Markdown, thêm `index.md` vào cuối đường dẫn của trang. Nếu dịch vụ tìm kiếm trả về mã 429 hoặc 503, hãy dùng các danh mục trên và chờ theo thời gian ghi trong Retry-After trước khi thử lại.

Để đặt lịch hoặc hỏi về đơn may, hãy [liên hệ trực tiếp với nhà may](https://sttailor.com/lien-he/#st-contact-channel-title). Vui lòng không nhập số đo, thông tin trên biên lai hoặc ảnh cá nhân vào ô tìm kiếm.
