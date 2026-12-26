import { birdMotifCutting, champagneWrapDressTie } from "./december-garment-studies.js";
import { blackSuitLapel, geometricTieReverse, greyJacketDottedTie, navySleeveSeam, sandSlubJacket } from "./jacket-photo-studies.js";

export const galleryRoute = "/gallery/";

export const galleryAlbums = [
  {
    id: "tuxedo",
    slug: "le-phuc",
    labels: ["Evening tailoring", "Lễ phục"],
    subjects: ["Tuxedos, dinner jackets and dress shirts", "Tuxedo, áo khoác dự tiệc và sơ mi lễ phục"],
    title: "Tuxedos and Evening Tailoring Photos | S.T Tailor",
    description: "See black tuxedos, dinner jackets and ceremonial tailoring at S.T Tailor in Ho Chi Minh City, with close views of a white pleated dress shirt.",
    descriptionVi: "Xem tuxedo đen, áo khoác dự tiệc và trang phục nghi lễ của S.T Tailor tại TP. Hồ Chí Minh, cùng ảnh cận cảnh sơ mi lễ phục trắng xếp ly.",
    cover: "2026/09/st-tailor-gallery-brocade-dinner-jacket.jpg",
    introduction: [
      "Compare the satin lapels of a black tuxedo with the textured cloth of a dinner jacket. On the white shirt, follow the narrow pleats from the collar down to the seam across the chest panel. Photographs on the stand and after dark show how a pleated shirt or a patterned waistcoat changes the ensemble.",
      "So sánh ve satin của tuxedo đen với bề mặt dệt nổi của áo khoác dự tiệc. Trên sơ mi trắng, hãy nhìn dọc theo các nếp ly nhỏ từ cổ áo đến đường may ngang ở mép dưới mảng ngực. Ảnh lễ phục trên ma-nơ-canh và ảnh chụp buổi tối cho thấy sơ mi xếp ly hay ghi-lê họa tiết làm thay đổi tổng thể ra sao."
    ],
    related: ["/san-pham/tuxedo-den-ve-sam/", "/san-pham/so-mi-le-phuc-xep-ly/", "/san-pham/ao-le-phuc-do-ruou-co-dung/"]
  },
  {
    id: "suits",
    slug: "suit-va-blazer",
    labels: ["Suits and blazers", "Suit và blazer"],
    subjects: ["Jacket silhouettes, lapels and pocket details", "Dáng áo, kiểu ve và chi tiết túi"],
    title: "Bespoke Suits and Blazers in Photographs | S.T Tailor",
    description: "Compare single- and double-breasted suits, blazers, lapels and pocket styles in S.T Tailor’s Ho Chi Minh City photo archive.",
    descriptionVi: "So sánh suit một và hai hàng khuy, blazer, kiểu ve và kiểu túi qua bộ ảnh may đo S.T Tailor tại TP. Hồ Chí Minh.",
    cover: "2026/09/st-tailor-gallery-grey-suit.jpg",
    introduction: [
      "Full-length photographs show the balance of each suit, while the side and back views reveal how the jacket falls. Close views make it easier to compare notch and peak lapels, pocket placement and the overlap of a double-breasted front.",
      "Ảnh toàn thân cho thấy tỷ lệ của từng bộ suit, còn góc nghiêng và góc sau giúp quan sát độ rủ của áo khoác. Ảnh cận cảnh cho phép so sánh ve chữ K, ve nhọn, vị trí túi và độ chồng của hai thân trước trên áo hai hàng khuy."
    ],
    related: ["/san-pham/suit-mau-nga-so-mi-xanh-nhat/", "/du-an/duong-cat-va-chi-tiet-may/ve-ao-va-khuyet-khuy/", sandSlubJacket, "/cam-nang-may-do/chon-suit-hai-manh-ba-manh/", "/san-pham/suit-xam-nhat-hai-hang-khuy/", "/san-pham/ao-khoac-xanh-da-troi/", "/san-pham/suit-den-ve-chu-k/", "/du-an/suit-le-phuc-navy/", "/san-pham/blazer-mau-man/phoi-so-mi-hoa-tiet/", "/san-pham/ao-khoac-mau-cat-tui-dap/quan-ngan-va-quan-dai/"]
  },
  {
    id: "womenswear",
    slug: "trang-phuc-nu",
    labels: ["Womenswear", "Trang phục nữ"],
    subjects: ["Women’s suits, wide-leg trousers and separates", "Suit nữ, quần ống rộng và áo may đo"],
    title: "Made-to-Measure Womenswear Photos | S.T Tailor",
    description: "Browse women’s suits, wide-leg trousers and tailored separates. See how S.T Tailor checks shoulder, hem and movement during a fitting.",
    descriptionVi: "Xem suit nữ, quần ống rộng và áo may đo. Quan sát cách S.T Tailor kiểm tra đường vai, lai và độ chuyển động khi thử đồ.",
    cover: "2026/09/st-tailor-womens-white-suit.jpg",
    introduction: [
      "See how a white suit frames the shoulder and how wide-leg trousers fall when worn. The fitting photographs and film show how the hem and balance change as the wearer moves. On the champagne wrap dress, look at where the waist tie holds the two front panels together. For embroidered dresses and jacquard jackets, see the silk and occasionwear album.",
      "Quan sát đường vai của suit trắng và độ rủ của quần ống rộng khi mặc. Ảnh và phim thử đồ cho thấy lai và độ cân bằng thay đổi ra sao khi người mặc cử động. Ở mẫu đầm quấn màu vàng kem, hãy xem vị trí đai eo giữ hai vạt trước. Album lụa và trang phục dự tiệc có thêm ảnh đầm thêu và áo khoác jacquard."
    ],
    related: ["/san-pham/ao-so-mi-nu-dang-dai-mau-nga/do-rong-tay-ao-khi-cu-dong/", "/san-pham/ao-so-mi-nu-dang-dai-mau-nga/cau-vai-va-ly-lung/", "/san-pham/ao-so-mi-nu-dang-dai-mau-nga/", "/san-pham/ao-nu-mau-nga-ru-cheo/duong-co-lech-vai/", "/san-pham/jumpsuit-mau-nga-tui-dap/", "/du-an/trang-phuc-sang-mau/ao-ru-va-so-mi-trang/", "/dich-vu/trang-phuc-nu/", champagneWrapDressTie, "/dich-vu/quan-tay-may-do/quan-tay-nu/", "/cam-nang-may-do/thu-dam-va-chan-vay/", "/du-an/thu-quan-ong-rong-nu/", "/san-pham/ao-nu-mau-nga-ru-cheo/", "/san-pham/ao-co-cao-trang-hoa-thuc-vat/", "/gallery/lua-va-trang-phuc-du-tiec/"]
  },
  {
    id: "occasionwear",
    slug: "lua-va-trang-phuc-du-tiec",
    labels: ["Silk and occasionwear", "Lụa và trang phục dự tiệc"],
    subjects: ["Wrap dresses, silk satin and jacquard", "Đầm quấn, lụa satin và vải jacquard"],
    title: "Vietnamese Silk & Occasionwear Photos | S.T Tailor",
    description: "Explore S.T Tailor’s 100% silk collection, embroidered dresses, patterned silk satin sets and floral jacquard jackets in Ho Chi Minh City.",
    descriptionVi: "Khám phá bộ sưu tập lụa 100%, đầm thêu, các bộ lụa satin họa tiết và áo khoác jacquard hoa của S.T Tailor tại TP. Hồ Chí Minh.",
    cover: "2026/09/st-tailor-gallery-blush-silk-floral-dress.jpg",
    introduction: [
      "The blush silk dress places leaf embroidery at the neckline and along the skirt. On the floral wrap dress, compare the full silhouette with the close view of the overlap. The silk satin sets and jacquard jackets show two other ways to work with pattern. On the royal-blue jacket, follow the bird-and-branch motif around the lapels and pocket flaps.",
      "Đầm lụa hồng phấn điểm họa tiết lá thêu ở cổ và dọc thân váy. Với đầm quấn hoa, hãy đối chiếu phom toàn thân với ảnh cận phần vạt chồng. Các bộ lụa satin và áo khoác jacquard cho thấy hai cách xử lý họa tiết khác. Trên áo khoác xanh lam đậm, hãy quan sát cách họa tiết chim và cành hiện lên quanh ve áo và nắp túi."
    ],
    related: ["/san-pham/bo-suu-tap-lua-100/", birdMotifCutting, "/san-pham/bo-suu-tap-lua-100/ao-khoac-lua-mau-nga-khong-co/", "/chon-vai-may-do/lua-viet-nam/", "/chon-vai-may-do/lua-satin-to-tam/", "/san-pham/dam-mau-dao-theu-la/", "/san-pham/trang-phuc-lua-satin-hoa-tiet/", "/san-pham/trang-phuc-lua-satin-hoa-tiet/bo-so-mi-quan-short-hoa-tim/co-mo-va-nep-than-truoc/", "/du-an/chi-tiet-theu-va-jacquard/", "/gallery/trang-phuc-nu/"]
  },
  {
    id: "shirts-trousers",
    slug: "so-mi-may-do",
    labels: ["Tailored shirts", "Sơ mi may đo"],
    subjects: ["Collars, cuffs, plackets and shirting details", "Cổ áo, măng sét, nẹp khuy và chi tiết sơ mi"],
    title: "Made-to-Measure Shirt Photos | S.T Tailor",
    description: "Compare S.T Tailor shirts in copper and deep plum, from the stand collar to the short sleeve. Explore cuffs, plackets and shirts worn at fittings.",
    descriptionVi: "So sánh cổ đứng và tay ngắn trên hai mẫu sơ mi màu đồng và màu mận đậm của S.T Tailor. Xem cận cảnh măng sét, nẹp khuy và phom áo khi khách mặc thử.",
    cover: "2026/09/st-tailor-gallery-patterned-shirt.jpg",
    introduction: [
      "The copper and plum shirts share a stand collar. A dark edge shows inside the copper sleeve and a warm copper facing peeks out of the plum one. On the folded shirts, follow the placket to the hem and look for the checked trim inside the cuff. The fitting photographs show how the sleeve falls from the shoulder. On the crimson and petrol-blue shirts, follow the motifs from the shoulder seam to the curved hem.",
      "Hai chiếc sơ mi màu đồng và màu mận cùng có cổ đứng. Sơ mi màu đồng có viền sẫm bên trong cửa tay, còn sơ mi màu mận lại để lộ đáp tay màu đồng. Trên những chiếc áo gấp, hãy nhìn dọc nẹp khuy xuống lai áo và để ý viền ca rô bên trong măng sét. Ảnh khách mặc thử cho thấy tay áo rủ từ vai xuống ra sao. Với sơ mi đỏ thẫm và xanh cổ vịt, hãy nhìn theo họa tiết từ đường ráp vai đến lai áo cong."
    ],
    related: ["/san-pham/so-mi-mau-dong-co-dung/", "/san-pham/so-mi-mau-man-dam-co-dung/", "/du-an/chi-tiet-so-mi-may-do/duong-vong-nach-tren-so-mi-trang/", "/san-pham/so-mi-hong-nhat-soc-min/nep-khuy-va-soc-doc/", "/san-pham/ao-so-mi-nu-dang-dai-mau-nga/mang-set-ban-rong/", "/san-pham/so-mi-xanh-xam-nep-mo/mau-vai-qua-guong/", "/du-an/thu-so-mi-trang-va-quan-toi-mau/so-mi-so-vin-khi-di-lai/", "/san-pham/so-mi-le-phuc-xep-ly/co-ao-va-nep-ly/", "/san-pham/so-mi-do-tham-hoa-tiet/", "/san-pham/so-mi-xanh-co-vit-phoi-sac-man/", "/du-an/so-mi-do-tham-va-xanh-co-vit-khi-mac/", "/du-an/chi-tiet-so-mi-may-do/", "/san-pham/so-mi-xanh-nhat-tay-ngan/cua-tay-va-do-ru/", "/san-pham/so-mi-mau-nga-co-nhon/lai-ao-khi-mac-ngoai/", "/san-pham/so-mi-xanh-co-vit-hoa-tiet/phoi-so-mi-hoa-tiet-nho/", "/chon-vai-may-do/chon-vai-may-so-mi/", "/gallery/quan-tay/"]
  },
  {
    id: "trousers",
    slug: "quan-tay",
    labels: ["Tailored trousers", "Quần tây may đo"],
    subjects: ["Waistbands, pockets, pleats and pressed creases", "Cạp, túi, ly xếp và nếp ly ủi"],
    title: "Tailored Trousers and Waistband Photos | S.T Tailor",
    description: "Compare grey checked and dark tailored trousers, with close views of waistbands, pocket openings, pleats and pressed creases.",
    descriptionVi: "So sánh quần tây ca rô xám và quần tông tối qua ảnh cận cạp, miệng túi, ly xếp và nếp ly ủi.",
    cover: "2026/09/tailored-trouser-check.jpg",
    introduction: [
      "Follow the crease from the front of the leg to where it meets the folded cloth. The open waistband shows the fastening and its inner finish. Use the checked trousers and darker pairs to compare how pocket openings read in different cloths.",
      "Quan sát nếp ly ủi dọc thân trước đến chỗ vải gấp. Ảnh cạp mở cho thấy cách cài và đường hoàn thiện bên trong. Hãy đối chiếu quần ca rô với quần tông tối để thấy miệng túi hiện ra khác nhau trên từng chất vải."
    ],
    related: ["/du-an/hai-nguoi-ban-hai-bo-suit/lai-quan-va-giay-luoi/", "/dich-vu/quan-tay-may-do/", "/san-pham/quan-tay-ca-ro-xam/", "/san-pham/quan-tay-xanh-xam-xep-ly/", "/san-pham/quan-tay-xanh-xam-xep-ly/tui-va-duong-vien/", "/du-an/ben-trong-cap-quan-tay/", "/cam-nang-may-do/chon-cap-va-ly-quan-tay/", "/gallery/so-mi-may-do/"]
  },
  {
    id: "jacket-craft",
    slug: "ky-thuat-may-ao-khoac",
    labels: ["Jacket construction", "Kỹ thuật may áo khoác"],
    subjects: ["Basting, shoulder shape, lapels and outer pockets", "Đường lược, dáng vai, ve áo và túi ngoài"],
    title: "Jacket Construction and Tailoring Details | S.T Tailor",
    description: "See how S.T Tailor shapes a jacket, from basted seams and the shoulder line to rolled lapels, sleeve buttons and outer pockets.",
    descriptionVi: "Xem cách S.T Tailor tạo dáng áo khoác, từ đường chỉ lược, đường vai và độ cuộn ve đến khuy tay và túi ngoài.",
    cover: "2026/09/st-tailor-gallery-shoulder-lapel-detail.jpg",
    introduction: [
      "Basting stitches show how a jacket takes shape before the final seams are sewn. Follow the curve of the sleeve head at the shoulder, then trace the seam down to the cuff buttons. Compare the roll of a finished lapel with the straight edge of a jetted pocket. The lining album shows the work inside the jacket.",
      "Đường chỉ lược cho thấy áo khoác dần thành hình trước khi thợ may ráp cố định. Hãy nhìn theo đường cong của đầu tay áo ở vai rồi lần theo đường ráp đến hàng khuy ở cửa tay. Đối chiếu độ cuộn của ve áo đã hoàn thiện với mép thẳng của túi viền. Album lớp lót cho thấy cách hoàn thiện mặt trong áo."
    ],
    related: ["/du-an/chi-tiet-ve-va-lop-lot/khuyet-ve-va-van-vai-toi-mau/", navySleeveSeam, blackSuitLapel, "/gallery/lop-lot-va-tui-trong/", "/cam-nang-may-do/chon-lot-ao-khoac/", "/du-an/duong-luoc-tren-ao-khoac/", "/san-pham/ao-khoac-xam-ve-chu-k/khuyet-tren-ve-ao/", "/san-pham/ao-khoac-den-lot-do/tui-trong-vien/", "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/phoi-phu-kien-cua-doan/"]
  },
  {
    id: "jacket-linings",
    slug: "lop-lot-va-tui-trong",
    labels: ["Jacket linings and inside pockets", "Lớp lót và túi trong áo khoác"],
    subjects: ["Patterned linings, facings and pocket welts", "Lót họa tiết, nẹp đáp và viền miệng túi"],
    title: "Jacket Linings and Inside Pockets | S.T Tailor Gallery",
    description: "Compare ivory and crimson pocket welts, navy facings and gold, floral or crane-patterned jacket linings at S.T Tailor in Ho Chi Minh City.",
    descriptionVi: "So sánh viền túi trong màu ngà và đỏ thẫm, nẹp đáp xanh navy cùng lớp lót ánh vàng, họa tiết hoa hoặc chim hạc tại S.T Tailor, TP. Hồ Chí Minh.",
    cover: "2026/09/st-tailor-gallery-jacket-lining-mannequin.jpg",
    introduction: [
      "An ivory welt almost disappears against a matching lining. On a navy facing, the same pale edge outlines the pocket. Compare the gold-toned lining with the floral and crane patterns, first across the open jacket and then where the motifs meet a seam or the crimson edge of a pocket.",
      "Viền túi màu ngà gần như hòa vào lớp lót cùng màu. Trên nẹp đáp xanh navy, đường viền sáng lại làm nổi rõ miệng túi. Hãy so sánh lớp lót ánh vàng với các mẫu lót họa tiết hoa và chim hạc khi mở rộng hai vạt áo, rồi nhìn gần chỗ họa tiết chạm đường ráp hoặc viền túi đỏ thẫm."
    ],
    related: ["/gallery/ky-thuat-may-ao-khoac/", "/gallery/thu-vien-chat-lieu/", "/cam-nang-may-do/chon-lot-ao-khoac/", "/san-pham/ao-khoac-navy-lot-vang/chon-sac-lot-canh-vai-ngoai/", "/san-pham/ao-khoac-den-lot-do/tui-trong-vien/", "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/kiem-tra-lop-lot-ao-khoac/"]
  },
  {
    id: "cloth",
    slug: "thu-vien-chat-lieu",
    labels: ["The cloth library", "Thư viện chất liệu"],
    subjects: ["Italian suiting wool, Vietnamese silk and lining samples", "Vải len may suit của Ý, lụa Việt Nam và mẫu lót"],
    title: "Italian Suiting Wool and Vietnamese Silk Photos | S.T Tailor",
    description: "Explore swatch books, Vitale Barberis Canonico suiting wool, Vietnamese silk and linings in the S.T Tailor cloth library.",
    descriptionVi: "Xem sổ mẫu, vải len may suit Vitale Barberis Canonico, lụa Việt Nam và các mẫu lót trong thư viện chất liệu S.T Tailor.",
    cover: "2026/09/st-tailor-gallery-canonico-cloth-books.jpg",
    introduction: [
      "Compare the scale of a weave in a swatch with its appearance across a larger piece of cloth. In the Perennial book from Vitale Barberis Canonico, look for the fine stripes on grey and navy. The showroom also uses silk and lining samples to show how colour and drape work together.",
      "So sánh kích thước vân dệt trên mẫu nhỏ với cách vân hiện ra trên một mảng vải lớn. Trong sổ mẫu Perennial của Vitale Barberis Canonico, hãy để ý những đường sọc mảnh trên nền xám và navy. Nhà may còn dùng mẫu lụa và vải lót để bạn xem màu sắc thay đổi thế nào theo độ rủ của vải."
    ],
    related: ["/du-an/thu-vien-vai/so-mau-lanh-va-am-tren-cuon/", "/du-an/thu-vien-vai/vitale-barberis-canonico-perennial/", "/du-an/chi-tiet-ve-va-lop-lot/vien-tui-tren-hai-nen-lot/", "/du-an/buoi-tu-van-may-do/doi-chieu-ma-vai/", "/chon-vai-may-do/vai-len-y/", "/chon-vai-may-do/lua-viet-nam/", "/du-an/thu-vien-vai/phoi-len-y-va-lua-viet/", "/du-an/thu-vien-vai/doc-thong-tin-tren-bien-vai/", "/chon-vai-may-do/vai-suit-cho-thoi-tiet-nong-am/", "/du-an/chon-vai-cung-khach/", "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/anh-tap-the-chinh-thuc/"]
  },
  {
    id: "fitting",
    slug: "phong-thu-do",
    labels: ["The fitting room", "Phòng thử đồ"],
    subjects: ["Measurements, pinning and fitting adjustments", "Lấy số đo, ghim vải và chỉnh phom"],
    title: "Inside a Bespoke Tailoring Fitting | S.T Tailor Gallery",
    description: "See S.T Tailor’s fittings in Ho Chi Minh City, from taking measurements to checking jacket balance and adjusting the first fit.",
    descriptionVi: "Xem các buổi thử đồ tại S.T Tailor, từ lấy số đo, kiểm tra cân bằng áo khoác đến những lần chỉnh phom đầu tiên.",
    cover: "2026/09/st-tailor-client-fitted-suit.jpg",
    introduction: [
      "These photographs show the tailor comparing measurements with the garment on the wearer. Look at how the shoulder settles, how the two front edges fall and where the tailor marks a change. For seated and reaching checks, see the companion album.",
      "Các ảnh cho thấy thợ may đối chiếu số đo với trang phục khi khách mặc thử. Hãy quan sát đường vai, độ rủ của hai vạt trước và vị trí thợ may đánh dấu để chỉnh. Album kế bên ghi lại bước kiểm tra khi ngồi và đưa tay."
    ],
    related: ["/du-an/thu-ao-so-mi-dang-dai/", "/du-an/chi-tiet-phong-thu-do/dau-phan-tren-vai-ao/", "/du-an/buoi-thu-suit-navy/tay-ao-khi-co-khuyu/", "/gallery/thu-do-khi-cu-dong/", "/cam-nang-may-do/kiem-tra-phom-suit/", "/du-an/thu-suit-den-tai-showroom/", "/du-an/kiem-tra-phom-ao-khoac-khi-ngoi/", "/du-an/buoi-thu-suit-xam-nhat/kiem-tra-vong-nach-truoc-khi-tra-tay/"]
  },
  {
    id: "fit-in-motion",
    slug: "thu-do-khi-cu-dong",
    labels: ["Fit in motion", "Thử phom khi cử động"],
    subjects: ["Seated fit, forward reach and sleeve movement", "Phom khi ngồi, đưa tay và cử động tay áo"],
    title: "Suit Fittings in Motion | S.T Tailor Gallery",
    description: "See how a jacket sleeve folds at the elbow and how the shoulder moves as a client sits, reaches or turns during an S.T Tailor fitting in Ho Chi Minh City.",
    descriptionVi: "Xem nếp gấp ở khuỷu tay và chuyển động của vai áo khi khách ngồi, đưa tay hoặc xoay người trong buổi thử đồ tại S.T Tailor, TP. Hồ Chí Minh.",
    cover: "2026/11/st-tailor-navy-blazer-fitting-forward-reach.webp",
    introduction: [
      "Compare the navy blazer at rest and with the wearer’s arm extended. The side views show where folds form at the elbow as the client bends his arm. On the pale grey jacket, the open armhole reveals how the shoulder moves when the client turns before the sleeves are set.",
      "So sánh blazer xanh navy khi khách thả tay và khi đưa tay ra trước. Góc chụp nghiêng cho thấy vị trí các nếp gấp hình thành khi khách gập khuỷu tay. Ở áo khoác xám nhạt chưa tra tay, vòng nách còn mở cho thấy vai áo chuyển động ra sao khi khách xoay người."
    ],
    related: ["/du-an/buoi-thu-suit-lot-vang/than-sau-khi-xoay-nguoi/", "/du-an/thu-ao-so-mi-dang-dai/vat-ao-khi-xoay-nguoi/", "/san-pham/suit-nu-trang/tui-xach-va-chieu-dai-tay-ao/", "/san-pham/suit-xam-than-ca-vat-navy/", "/du-an/thu-suit-xanh-la-dam/tu-the-tay-va-vat-ao/", "/du-an/phom-ao-khoac/tu-dau-vai-den-cua-tay/", "/gallery/phong-thu-do/", "/du-an/thu-ao-khoac-tu-dung-den-ngoi/", "/du-an/kiem-tra-phom-ao-khoac-khi-ngoi/", "/cam-nang-may-do/kiem-tra-phom-suit/", "/phim-thu-do/"]
  },
  {
    id: "appointments",
    slug: "khach-hang-va-lich-hen",
    labels: ["Consultations and handovers", "Tư vấn và bàn giao"],
    subjects: ["Tailoring consultants, cloth selection, private appointments and handovers", "Đội ngũ tư vấn, chọn vải, buổi hẹn riêng và bàn giao trang phục"],
    title: "Tailoring Consultations and Handovers | S.T Tailor",
    description: "Meet the tailoring team and see private consultations, cloth selection and finished-garment handovers at S.T Tailor in Ho Chi Minh City.",
    descriptionVi: "Gặp đội ngũ may đo và xem các buổi tư vấn riêng, chọn vải và bàn giao trang phục hoàn thiện tại S.T Tailor, TP. Hồ Chí Minh.",
    cover: "2026/09/st-tailor-client-private-consultation.jpg",
    introduction: [
      "Meet the showroom’s tailoring consultants and follow a commission from a private appointment and a look through fabric swatches to the handover. The collection guide explains what to check when you pick up the finished pieces.",
      "Album giới thiệu đội ngũ tư vấn may đo và ghi lại các bước từ buổi hẹn riêng, trao đổi về mẫu vải đến bàn giao trang phục. Cẩm nang nhận đồ hướng dẫn bạn kiểm tra từng món đã hoàn thiện khi đến lấy."
    ],
    related: ["/du-an/lay-so-do-may-suit/vi-tri-cap-va-vong-mong/", "/du-an/hai-nguoi-ban-hai-bo-suit/chup-anh-cho-ban/", "/du-an/chi-tiet-khong-gian-nha-may/tu-ke-vai-den-gia-treo/", "/du-an/khach-hang-quoc-te/", "/gioi-thieu/", "/gallery/chan-dung-khach-hang/", "/du-an/ban-giao-trang-phuc-tai-showroom/", "/du-an/ban-giao-trang-phuc-tai-showroom/nhan-va-doi-chieu-tung-mon/", "/du-an/thu-so-mi-trang-va-quan-toi-mau/", "/cam-nang-may-do/nhan-trang-phuc-may-do/", "/gallery/trang-phuc-bieu-dien/"]
  },
  {
    id: "client-portraits",
    slug: "chan-dung-khach-hang",
    labels: ["Client portraits and styling", "Chân dung và cách phối đồ"],
    subjects: ["Finished garments on clients, with shoes and accessories", "Trang phục khách mặc, phối cùng giày và phụ kiện"],
    title: "Client Portraits and Bespoke Styling | S.T Tailor",
    description: "See S.T Tailor garments worn by clients, from a grey jacket over a roll-neck to navy blazers styled with ties, shoes and trousers.",
    descriptionVi: "Xem khách hàng mặc trang phục S.T Tailor, từ áo khoác xám phối áo cổ lọ đến blazer xanh navy phối cà vạt, giày và quần tây.",
    cover: "2026/09/st-tailor-gallery-client-white-jacket.jpg",
    introduction: [
      "See how clients wear tailored jackets, shirts and suits in the showroom and outdoors. A roll-neck changes the neckline of a grey jacket, while a patterned tie or a different pair of shoes can shift the balance of the whole outfit.",
      "Xem cách khách phối áo khoác, sơ mi và suit may đo tại nhà may và ngoài trời. Áo cổ lọ làm thay đổi đường nét quanh cổ áo khoác xám, còn cà vạt họa tiết hoặc một đôi giày khác có thể thay đổi tỷ lệ của cả bộ trang phục."
    ],
    related: ["/du-an/buoi-thu-suit-lot-vang/hai-vat-ao-truoc-va-sau-khi-cai-khuy/", "/du-an/hai-nguoi-ban-hai-bo-suit/", "/du-an/trang-phuc-khi-mac/so-mi-trang-va-so-mi-anh-vang/", "/gallery/khach-hang-va-lich-hen/", "/du-an/ao-khoac-xam-cua-anh-thai/", "/du-an/phoi-blazer-xanh-navy/", "/du-an/phoi-ca-vat-hoa-tiet/", "/du-an/phoi-giay-voi-suit/", "/du-an/khach-hang-quoc-te/chon-giay-truoc-buoi-thu/", "/san-pham/"]
  },
  {
    id: "stagewear",
    slug: "trang-phuc-bieu-dien",
    labels: ["Stagewear and collaborations", "Trang phục biểu diễn và hợp tác"],
    subjects: ["Niña Campos in portraits and on stage", "Chân dung và ảnh biểu diễn của Niña Campos"],
    title: "Stagewear & Niña Campos Collaboration | S.T Tailor",
    description: "See S.T Tailor’s stagewear collaboration with Niña Campos in performance, group photographs and portraits. Explore the pale suit from jacket to trouser hem.",
    descriptionVi: "Xem dự án trang phục biểu diễn của S.T Tailor cùng Niña Campos qua ảnh sân khấu, ảnh nhóm và chân dung. Quan sát bộ suit sáng từ áo khoác đến lai quần.",
    cover: "2026/11/st-tailor-nina-campos-light-suit-on-stage.webp",
    introduction: [
      "The same light suit appears in portraits, with the other performers and under blue and red stage lights. Compare the open jacket and the fall of the trousers in each setting. The project notes describe how seating, shoes and microphone placement informed the fit.",
      "Bộ suit sáng màu xuất hiện trong ảnh chân dung, ảnh cùng các nghệ sĩ và dưới đèn sân khấu xanh đỏ. Hãy so độ mở vạt áo và độ rủ quần ở từng bối cảnh. Ghi chép dự án giải thích cách tư thế ngồi, giày và vị trí micro ảnh hưởng đến phom."
    ],
    related: ["/du-an/nina-campos/", "/du-an/nina-campos/thu-suit-khi-bieu-dien-ngoi/", "/du-an/nina-campos/thu-do-voi-micro/", "/du-an/trang-phuc-san-khau/", "/du-an/trang-phuc-hoi-nghi/"]
  },
  {
    id: "showroom",
    slug: "khong-gian-nha-may",
    labels: ["The showroom", "Không gian nhà may"],
    subjects: ["The entrance, jacket displays, ties and pocket squares", "Lối vào, khu trưng bày áo khoác, cà vạt và khăn túi ngực"],
    title: "S.T Tailor Showroom and Suit Displays on Le Thanh Ton",
    description: "Find the entrance to S.T Tailor at 258 Le Thanh Ton, Tan Dinh Ward. See the first-floor cloth wall, suit displays, patterned ties and pocket squares.",
    descriptionVi: "Tìm lối vào S.T Tailor tại 258 Lê Thánh Tôn, Phường Tân Định. Xem tủ vải, khu trưng bày suit, cà vạt họa tiết và khăn túi ngực trên lầu 1.",
    cover: "2026/09/st-tailor-showroom-exterior-evening.jpg",
    introduction: [
      "Follow the photographs from the street entrance at 258 Le Thanh Ton to the first-floor showroom. At the consultation table, compare samples from the cloth wall with finished jackets on the rail. On the navy jacket, see how the yellow pocket square picks up a small patch of colour in the patterned tie.",
      "Theo ảnh từ lối vào ở mặt đường số 258 Lê Thánh Tôn lên nhà may tại lầu 1. Ở bàn tư vấn, bạn có thể so mẫu vải lấy từ tủ với những chiếc áo khoác đã may xong trên giá. Trên áo khoác xanh navy, chiếc khăn túi ngực màu vàng cùng tông với một chi tiết nhỏ trên cà vạt họa tiết."
    ],
    related: ["/du-an/chi-tiet-khong-gian-nha-may/ca-vat-va-giay-cho-suit-toi-mau/", "/du-an/mat-tien-nha-may-le-thanh-ton/tu-loi-di-den-cua-phong-thu/", "/du-an/khong-gian-trung-bay-le-thanh-ton/ma-no-canh-va-phom-ao/", geometricTieReverse, greyJacketDottedTie, "/du-an/phoi-ca-vat-hoa-tiet/ca-vat-va-khan-vang/", "/du-an/buoi-tu-van-may-do/", "/lien-he/#loi-vao-nha-may", "/lien-he/loi-vao-nha-may/", "/lien-he/"]
  }
].map(({ slug, ...album }) => ({ ...album, route: `${galleryRoute}${slug}/` }));

export const galleryGroups = [
  { id: "garments", labels: ["Garments", "Trang phục"], albums: ["tuxedo", "suits", "womenswear", "occasionwear", "shirts-trousers", "trousers"] },
  { id: "cloth-and-fitting", labels: ["Cloth and construction", "Chất liệu và kỹ thuật may"], albums: ["jacket-craft", "jacket-linings", "cloth"] },
  { id: "fittings-and-appointments", labels: ["Fittings and appointments", "Buổi thử đồ và lịch hẹn"], albums: ["fitting", "fit-in-motion", "appointments"] },
  { id: "clients-and-showroom", labels: ["Clients, collaborations and the showroom", "Khách hàng, dự án hợp tác và nhà may"], albums: ["client-portraits", "stagewear", "showroom"] }
];

// Series keep their original fragment when moving to a more specific album.
export const gallerySeriesMoves = new Map([
  ["buoi-tu-van-may-do", "appointments"],
  ["ca-vat-va-khan-vang", "showroom"],
  ["cai-khuy-ao-khoac-tren-ma-no-canh", "jacket-craft"],
  ["hoa-tiet-o-co-va-cua-tay", "occasionwear"],
  ["dam-mau-dao-theu-la", "occasionwear"],
  ["duong-ve-va-nap-tui-ao-jacquard", "occasionwear"],
  ["chi-tiet-theu-va-jacquard", "occasionwear"],
  ["trang-phuc-lua-satin-hoa-tiet", "occasionwear"],
  ["khuyet-mang-set-va-ly-quan", "trousers"],
  ["quan-tay-toi-mau", "trousers"],
  ["nina-campos-chan-dung-ao-khoac-sang", "stagewear"],
  ["suit-san-khau-nina-campos", "stagewear"],
  ["nep-dap-va-vien-tui-trong", "jacket-linings"],
  ["lot-vang-tu-tren-phom", "jacket-linings"],
  ["tui-trong-va-khuy-tay", "jacket-linings"],
  ["ao-khoac-xanh-dam-lot-vang", "jacket-linings"],
  ["ao-khoac-xam-bac-mat-trong-lot-hoa", "jacket-linings"],
  ["ao-khoac-den-lot-do", "jacket-linings"],
  ["ao-khoac-navy-lot-vang", "jacket-linings"],
  ["chi-tiet-ve-va-lop-lot", "jacket-linings"],
  ["ao-khoac-navy-lot-xanh", "jacket-linings"],
  ["ao-khoac-xam-lot-hoa", "jacket-linings"],
  ["xem-vai-ao-khi-gap-khuyu", "fit-in-motion"],
  ["ao-khoac-tu-dung-den-ngoi", "fit-in-motion"],
  ["ghi-chep-phom-xam-nhat", "fit-in-motion"],
  ["thu-do-qua-chuyen-dong", "fit-in-motion"],
  ["lan-thu-ghi-le-dau", "fit-in-motion"],
  ["anh-thai-ao-khoac-xam", "client-portraits"],
  ["suit-navy-phoi-ao-toi-tai-nha-may", "client-portraits"],
  ["ghi-le-do-bo-hoa-ben-bo-nuoc", "client-portraits"],
  ["phoi-blazer-xanh-navy", "client-portraits"],
  ["suit-nau-nhat-qua-anh-chan-dung", "client-portraits"],
  ["phoi-ca-vat-hoa-tiet", "client-portraits"],
  ["phoi-giay-voi-suit", "client-portraits"],
  ["trang-phuc-khi-mac", "client-portraits"],
  ["trang-phuc-sang-mau", "client-portraits"],
  ["so-mi-xanh-o-liu-khi-mac", "client-portraits"]
]);

export function galleryAlbumRoute(id) {
  const album = galleryAlbums.find((candidate) => candidate.id === id);
  if (!album) throw new Error(`Unknown Gallery album: ${id}`);
  return album.route;
}
