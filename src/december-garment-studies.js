const sandJacket = "/san-pham/ao-khoac-mau-cat-tui-dap/";
export const champagneWrapDress = "/san-pham/dam-quan-mau-vang-kem/";
export const champagneWrapDressTie = `${champagneWrapDress}vi-tri-that-dai-va-nep-vat/`;
export const birdMotifJacket = "/san-pham/ao-khoac-xanh-lam-hoa-tiet-chim/";
export const birdMotifCutting = `${birdMotifJacket}dat-huong-hoa-tiet/`;
const photo = (name) => `/media/2026/12/st-tailor-${name}.webp`;

const entries = [
  {
    id: "dam-quan-mau-vang-kem",
    route: champagneWrapDress,
    album: "womenswear",
    section: "womenswear",
    labels: ["Champagne wrap dress", "Đầm quấn màu vàng kem"],
    title: "Champagne Wrap Dress with a Tie Belt | S.T Tailor",
    description: "Explore a sleeveless champagne wrap dress with a notched collar and tie waist, and learn what to check when fitting a long wrap silhouette.",
    summary: [
      "A sleeveless dress study in champagne, with a notched collar, a cloth tie at the waist and a long overlapping front.",
      "Mẫu đầm quấn không tay màu vàng kem, với cổ bẻ chữ K, đai vải thắt eo và hai vạt dài chồng lên nhau."
    ],
    photos: [[
      photo("champagne-wrap-dress"),
      "Sleeveless champagne wrap dress on a dress form, with a notched collar, fabric tie belt and overlapping skirt panels.",
      "Đầm quấn không tay màu vàng kem trên ma-nơ-canh, với cổ bẻ chữ K, đai vải và hai vạt váy chồng lên nhau."
    ]],
    details: [
      [
        "Collar and waist tie", "Cổ bẻ và đai eo",
        "The collar follows the line of the wrap to the waist. The knot holds the two front panels together and leaves the ends of the tie visible against the skirt. During a fitting, try the knot at the tension you would wear and check that the collar sits flat when you move your arms.",
        "Đường cổ bẻ chạy theo vạt chéo xuống eo. Nút thắt giữ hai vạt trước, để hai đầu đai rủ trên thân váy. Khi thử đầm, hãy thắt đai vừa như lúc mặc và cử động tay để kiểm tra cổ có nằm phẳng không."
      ],
      [
        "Skirt overlap and hem", "Độ chồng vạt và đường lai",
        "The front opens below the tie, where the panels part as you walk. Check the overlap seated and on a step. Bring the shoes you plan to wear so the tailor can judge the hem and let you test the length in motion.",
        "Hai vạt mở dần bên dưới đai và tách ra khi bước đi. Hãy kiểm tra độ chồng vạt khi ngồi và khi bước lên bậc. Mang theo đôi giày dự định phối để thợ may canh lai và để bạn thử chiều dài khi di chuyển."
      ]
    ],
    related: [champagneWrapDressTie, "/dich-vu/trang-phuc-nu/", "/cam-nang-may-do/thu-dam-va-chan-vay/", "/san-pham/dam-mau-dao-theu-la/", "/gallery/lua-va-trang-phuc-du-tiec/"]
  },
  {
    id: "ao-khoac-cat-quan-ngan-va-quan-dai",
    route: `${sandJacket}quan-ngan-va-quan-dai/`,
    album: "suits",
    section: "suits-and-jackets",
    labels: ["A sand jacket with trousers or shorts", "Áo khoác màu cát phối quần dài hoặc quần short"],
    title: "Sand Jacket with Pleated Trousers or Cuffed Shorts | S.T Tailor",
    description: "Compare a sand patch-pocket jacket with full-length pleated trousers and cuffed shorts. See how the waist, hem and footwear affect each pairing.",
    summary: [
      "Two rack views compare a sand jacket with pleated full-length trousers and with cuffed shorts. In both, the jacket has notch lapels and patch pockets.",
      "Hai góc ảnh trên giá treo so sánh cách phối áo khoác màu cát với quần dài xếp ly và quần short có gấu lật. Cả hai mẫu áo đều có ve chữ K và túi đắp."
    ],
    photos: [
      [
        photo("sand-jacket-pleated-trousers"),
        "Sand two-button jacket with rounded patch pockets beside full-length pleated trousers on a brass-toned rack.",
        "Áo khoác hai khuy màu cát có túi đắp bo tròn treo cạnh quần dài xếp ly trên giá màu đồng."
      ],
      [
        photo("sand-jacket-cuffed-shorts"),
        "Sand notch-lapel jacket with patch pockets beside pleated shorts with turned-up hems.",
        "Áo khoác màu cát ve chữ K và túi đắp treo cạnh quần short xếp ly có gấu lật."
      ]
    ],
    photoCollectionHeading: ["The jacket with cuffed shorts", "Áo khoác phối cùng quần short gấu lật"],
    details: [
      [
        "The full-length trouser", "Phối với quần dài xếp ly",
        "The pleats under the waistband lead into a long, tapered leg. At a fitting, sit and stand to check how the pleats settle. Try the trousers with your chosen shoes to decide where the hem should meet the uppers.",
        "Các ly từ dưới cạp chạy xuống ống quần dài thu nhẹ về phía gấu. Khi thử, hãy ngồi rồi đứng dậy để xem ly quần có trở về nếp không. Thử cùng đôi giày dự định mang để chọn điểm gấu quần chạm mu giày."
      ],
      [
        "The cuffed short", "Phối với quần short gấu lật",
        "The turned-up hem adds a visible edge below the pleats. Compare the hem with the length of the jacket while standing and seated. A small change in the shorts’ length can shift the balance of the outfit, especially with a flat shoe.",
        "Gấu lật tạo một đường viền rõ bên dưới các ly. So sánh vị trí gấu với chiều dài áo khoác cả khi đứng và khi ngồi. Chỉ một thay đổi nhỏ ở chiều dài quần cũng có thể làm khác tỷ lệ tổng thể, nhất là khi phối giày đế thấp."
      ]
    ],
    related: [sandJacket, `${sandJacket}phoi-quan-va-so-mi/`, "/cam-nang-may-do/chon-cap-va-ly-quan-tay/", "/cam-nang-may-do/chon-tui-ao-khoac/", "/dich-vu/ao-khoac-may-do/"]
  },
  {
    id: "ao-khoac-xanh-lam-hoa-tiet-chim",
    route: birdMotifJacket,
    album: "occasionwear",
    section: "suits-and-jackets",
    labels: ["Royal-blue bird-motif jacket", "Áo khoác xanh lam đậm họa tiết chim"],
    title: "Royal-Blue Bird-Motif Jacket with Flap Pockets | S.T Tailor",
    description: "See a royal-blue jacket with a tonal bird motif, notch lapels and flap pockets. Use the design study to plan patterned evening tailoring.",
    summary: [
      "A royal-blue jacket study with a tonal bird-and-branch motif, notch lapels, flap pockets and a blue pocket square.",
      "Mẫu áo khoác xanh lam đậm với họa tiết chim và cành cùng tông, ve chữ K, túi có nắp và khăn túi ngực màu xanh."
    ],
    photos: [[
      photo("royal-blue-bird-motif-jacket"),
      "Royal-blue jacket with dark bird-and-branch motifs, notch lapels, flap pockets and a tonal pocket square on a wooden hanger.",
      "Áo khoác xanh lam đậm có họa tiết chim và cành sẫm màu, ve chữ K, túi có nắp và khăn túi ngực cùng tông, treo trên móc gỗ."
    ]],
    details: [
      [
        "Pattern across the front", "Họa tiết trên thân trước",
        "The dark motif is visible along the lapels and sleeves, with small highlights where the cloth catches the light. For a patterned jacket, look at a full repeat during the cloth consultation and discuss where the main motifs will sit near the pockets and front edge.",
        "Họa tiết sẫm hiện rõ dọc ve và tay áo, với những khoảng ánh nhẹ ở chỗ vải bắt sáng. Khi chọn vải may áo họa tiết, hãy xem một chu kỳ hoa văn trọn vẹn và trao đổi về vị trí các hình chính quanh túi và mép vạt."
      ],
      [
        "Shirt and pocket square", "Phối sơ mi và khăn túi ngực",
        "The blue pocket square stays close to the colour of the jacket. A plain shirt lets the pattern read from a distance. Review the combination in daylight and under lighting similar to the event, where the sheen and depth of the blue may look different.",
        "Khăn túi ngực xanh gần màu áo khoác. Sơ mi trơn giúp họa tiết hiện rõ khi nhìn từ xa. Hãy xem cách phối dưới ánh sáng ban ngày và dưới nguồn sáng tương tự nơi tổ chức sự kiện, vì độ óng và sắc xanh có thể thay đổi."
      ]
    ],
    related: [birdMotifCutting, "/dich-vu/ao-khoac-may-do/", "/du-an/thu-vien-vai/vai-hoa-van-hac-va-paisley/", "/chon-vai-may-do/so-sanh-vai-duoi-anh-sang/", "/cam-nang-may-do/chon-tui-ao-khoac/", "/gallery/le-phuc/"]
  }
];

export const decemberGarmentCollections = entries.map(({ id, route, album, labels, summary, photos }) => ({
  id, route, album, labels, summary, photos, includeReferencedPhotos: true, fitGalleryImageWidth: true
}));

export const decemberGarmentStories = entries.map(({ route, section, title, description, details, related, photoCollectionHeading }) => ({
  route, section, title, description, details, related, photoCollectionHeading
}));
