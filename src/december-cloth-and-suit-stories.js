const brickSuit = "/san-pham/suit-do-gach-hai-manh/";
const patternStudy = "/du-an/thu-vien-vai/vai-hoa-van-hac-va-paisley/";
const clothLibrary = "/du-an/thu-vien-vai/";
export const clothBooksOnTheShelf = `${clothLibrary}sach-mau-tren-ke/`;
const photo = (name) => "/media/2026/12/st-tailor-" + name + ".webp";

const entries = [
  {
    id: "sach-mau-tren-ke-thu-vien-vai",
    route: clothBooksOnTheShelf,
    album: "cloth",
    section: "craft-and-style",
    labels: ["Swatch books in the cloth library", "Sách mẫu trong thư viện vải"],
    title: "Swatch Books in the S.T Tailor Cloth Library",
    description: "Look inside S.T Tailor’s Ho Chi Minh City cloth library and learn how to compare swatch books, check fabric labels and shortlist cloth for a fitting.",
    summary: [
      "A close view records the titles on burgundy and navy swatch-book spines. A wider view shows books gathered in a curved stone-finish shelf at S.T Tailor.",
      "Ảnh cận ghi lại tên bộ mẫu trên gáy sách màu đỏ rượu và xanh navy. Ảnh rộng cho thấy các sách mẫu đặt trong hốc kệ cong có bề mặt vân đá tại S.T Tailor."
    ],
    photos: [
      [photo("cloth-books-in-curved-showroom-niche"), "Blue and plum fabric swatch books arranged in a curved stone-finish niche in the S.T Tailor showroom.", "Sách mẫu vải màu xanh và tím mận trong hốc kệ cong hoàn thiện vân đá tại showroom S.T Tailor."],
      [photo("cloth-books-burgundy-and-blue-spines"), "Close view of burgundy and navy fabric-book spines with gold lettering on a showroom shelf.", "Cận gáy sách mẫu vải màu đỏ rượu và xanh navy có chữ ánh vàng trên kệ tại showroom."]
    ],
    details: [
      [
        "Open the book to compare the cloth", "Mở sách để so sánh mẫu vải",
        "Use the spine to locate a collection, then place two or three swatches together. Hold each one upright to see how its surface takes the light. An unlined fold can give an early impression of body, which you can discuss alongside the intended jacket or trousers.",
        "Dùng tên trên gáy sách để tìm bộ mẫu, rồi đặt hai hoặc ba mẫu cạnh nhau. Giữ từng mẫu thẳng đứng để xem mặt vải bắt sáng ra sao. Gập thử mẫu có thể cho cảm nhận ban đầu về độ đứng của vải để trao đổi theo loại áo khoác hoặc quần dự định may."
      ],
      [
        "Record the swatch code", "Ghi mã mẫu vải",
        "Once you have a shortlist, record the code printed beside each swatch. Use the selected sample’s label to check its stated fibre content and origin. Compare the same cloth with your planned lining, shirt or shoes before deciding.",
        "Khi đã chọn được vài mẫu, hãy ghi lại mã in cạnh từng mẫu. Xem nhãn của mẫu đã chọn để kiểm tra thông tin thành phần sợi và xuất xứ. Hãy đặt mẫu vải cạnh lớp lót, sơ mi hoặc giày dự định phối trước khi quyết định."
      ]
    ],
    related: [clothLibrary, patternStudy, "/gallery/thu-vien-chat-lieu/", "/chon-vai-may-do/doc-thong-tin-mau-vai/", "/chon-vai-may-do/so-sanh-vai-duoi-anh-sang/"]
  },
  {
    id: "suit-do-gach-hai-manh",
    route: brickSuit,
    album: "suits",
    section: "suits-and-jackets",
    labels: ["Brick-red two-piece suit", "Suit hai mảnh màu đỏ gạch"],
    title: "Brick-Red Two-Piece Suit with Notch Lapels | S.T Tailor",
    description: "See a brick-red two-piece suit with notch lapels, flap pockets and matching trousers, styled with an ivory shirt. Explore suit fittings at S.T Tailor.",
    summary: [
      "A brick-red jacket and matching trousers are shown with an ivory shirt. The light collar and cuffs stand out against the cloth’s warm red.",
      "Áo khoác đỏ gạch và quần đồng bộ được treo cùng sơ mi màu ngà. Cổ và cửa tay sơ mi sáng màu nổi bật trên nền đỏ ấm của bộ suit."
    ],
    photos: [
      [
        photo("brick-red-two-piece-suit"),
        "Brick-red two-piece suit with notch lapels and flap pockets, hung with matching trousers and an ivory shirt on a brass-toned rail.",
        "Bộ suit hai mảnh đỏ gạch với ve chữ K và túi có nắp, treo trên giá màu đồng cùng quần đồng bộ và sơ mi màu ngà."
      ]
    ],
    details: [
      [
        "Notch lapels and flap pockets",
        "Ve chữ K và túi có nắp",
        "Notch lapels frame the open collar of the shirt. Two dark front buttons and a pair of flap pockets give the jacket a defined front. At a fitting, bring the shirt you intend to wear with the suit so you can compare the collar opening and jacket closure together.",
        "Ve chữ K tạo khung quanh cổ sơ mi mở. Hai khuy trước màu sẫm và cặp túi có nắp định hình thân trước áo khoác. Khi thử suit, hãy mang theo chiếc sơ mi định phối để xem độ mở của cổ áo cùng vị trí cài khuy áo khoác."
      ],
      [
        "Matching trousers and a lighter shirt",
        "Quần đồng bộ và sơ mi sáng màu",
        "The trousers show belt loops and a buttoned back pocket. The ivory shirt brings light to the neckline and cuffs. Compare the brick-red cloth in daylight and under the lighting of your venue before choosing a shirt, shoes or accessories.",
        "Quần có đỉa thắt lưng và túi sau cài khuy. Sơ mi màu ngà làm sáng vùng cổ và cửa tay áo. Hãy xem vải đỏ gạch dưới ánh sáng ban ngày và dưới đèn ở nơi tổ chức sự kiện trước khi chọn sơ mi, giày hoặc phụ kiện."
      ]
    ],
    related: [
      "/dich-vu/suit-may-do/",
      "/cam-nang-may-do/kiem-tra-phom-suit/",
      "/cam-nang-may-do/chon-suit-hai-manh-ba-manh/",
      "/chon-vai-may-do/so-sanh-vai-duoi-anh-sang/"
    ]
  },
  {
    id: "vai-hoa-van-hac-va-paisley",
    route: patternStudy,
    album: "cloth",
    section: "craft-and-style",
    labels: ["Crane, paisley and dragon motifs", "Họa tiết hạc, paisley và rồng"],
    title: "Crane, Paisley and Dragon Motifs on Fabric Rolls | S.T Tailor",
    description: "Compare crane-and-blossom, paisley and dragon-medallion motifs across fabric rolls, and see how pattern scale and colour can guide a tailoring consultation.",
    summary: [
      "Two views of stacked fabric rolls show how repeated motifs change with colour, scale and contrast. Pale cranes and blossoms stand out against slate and olive. Gold and green paisleys appear beside silver dragon medallions on charcoal.",
      "Hai góc ảnh chụp các cuộn vải xếp lớp cho thấy họa tiết lặp thay đổi theo màu sắc, kích thước và độ tương phản. Hạc và cành hoa sáng nổi trên nền xám xanh và xanh ô liu. Họa tiết paisley trên nền vàng, xanh lá nằm cạnh các ô tròn hình rồng ánh bạc trên nền xám than."
    ],
    photos: [
      [
        photo("crane-and-blossom-fabric-rolls"),
        "Stacked slate and olive cloth rolls with pale cranes and flowering branches, alongside cream, pink and blue fabrics.",
        "Các cuộn vải xám xanh và xanh ô liu có hình hạc và cành hoa sáng, xếp cùng vải màu kem, hồng và xanh dương."
      ],
      [
        photo("paisley-and-dragon-medallion-fabric-rolls"),
        "Close view of gold and green paisley cloth rolls above charcoal fabric with silver dragon medallions.",
        "Cận cảnh các cuộn vải họa tiết paisley màu vàng và xanh lá, phía trên vải xám than có họa tiết rồng ánh bạc trong ô tròn."
      ]
    ],
    details: [
      [
        "Pattern scale and placement",
        "Tỷ lệ và vị trí họa tiết",
        "A crane gives the repeat a clear direction across the cloth. Paisleys are more closely spaced, while each dragon is framed by a circle. During a consultation, open enough cloth to see a full repeat and decide where to place the motif around a centre front, pocket or seam.",
        "Dáng hạc tạo hướng rõ rệt cho nhịp lặp trên vải. Các họa tiết paisley nằm gần nhau hơn, còn mỗi hình rồng được viền trong một ô tròn. Khi tư vấn, hãy mở đủ vải để thấy một nhịp lặp trọn vẹn rồi chọn vị trí họa tiết quanh giữa thân trước, túi hoặc đường ráp."
      ],
      [
        "Compare the cloth in changing light",
        "So sánh mặt vải dưới các nguồn sáng",
        "The pale motifs on slate and olive remain distinct across the roll. The sheen on the gold and green rolls shifts where the fabric curves. Try a swatch in daylight and indoor light, and review the available fibre and origin information for the selected cloth with S.T Tailor.",
        "Họa tiết sáng trên nền xám xanh và xanh ô liu hiện rõ trên cả cuộn. Ánh óng của các cuộn vàng và xanh lá thay đổi ở chỗ vải uốn cong. Hãy xem mẫu dưới ánh sáng ban ngày và dưới đèn trong nhà, rồi cùng S.T Tailor xem thông tin hiện có về thành phần sợi và xuất xứ của mẫu đã chọn."
      ]
    ],
    related: [
      clothLibrary,
      clothLibrary + "so-hoa-tiet-tren-cuon-vai/",
      "/chon-vai-may-do/doc-thong-tin-mau-vai/",
      "/chon-vai-may-do/so-sanh-vai-duoi-anh-sang/",
      "/chon-vai-may-do/lua-viet-nam/",
      "/chon-vai-may-do/vai-len-y/"
    ]
  }
];

export const decemberClothAndSuitCollections = entries.map(({ id, route, album, labels, summary, photos }) => ({
  id, route, album, labels, summary, photos, includeReferencedPhotos: true, fitGalleryImageWidth: true
}));

export const decemberClothAndSuitStories = entries.map(({ route, section, title, description, details, related }) => ({
  route, section, title, description, details, related
}));
