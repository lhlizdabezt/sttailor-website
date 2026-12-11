const jacketConstruction = "/du-an/duong-cat-va-chi-tiet-may/";
export const jacketLiningPiping = `${jacketConstruction}vien-lot-mau-ho-phach/`;
const pipingPhoto = "/media/2026/12/st-tailor-dark-jacket-patterned-lining-and-amber-piping.webp";

export const jacketPhotoCollections = [
  {
    id: "vien-lot-mau-ho-phach",
    route: jacketLiningPiping,
    album: "jacket-linings",
    labels: ["Amber piping on a patterned lining", "Viền màu hổ phách trên lớp lót hoa văn"],
    summary: [
      "A narrow amber edge runs between the dark patterned lining and the outer cloth. From close range, the curved motif contrasts with the finer grid of the jacket cloth.",
      "Đường viền hổ phách mảnh nằm giữa lớp lót hoa văn tối màu và vải ngoài. Nhìn gần, các nét cong của hoa văn nổi bật cạnh vân ô nhỏ của thân áo."
    ],
    photos: [[pipingPhoto,
      "Amber piping along the curved edge of a dark patterned jacket lining beside finely textured outer cloth.",
      "Đường viền hổ phách men theo mép cong của lớp lót áo khoác hoa văn tối màu, cạnh lớp vải ngoài có vân dệt mịn."]],
    includeReferencedPhotos: true,
    fitGalleryImageWidth: true
  }
];

export const jacketPhotoStories = [
  {
    route: jacketLiningPiping,
    section: "craft-and-style",
    title: "Amber Contrast Piping on a Dark Jacket Lining | S.T Tailor",
    description: "Explore the amber piping that follows a dark patterned jacket lining, and see how to compare trim, lining and outer cloth at S.T Tailor.",
    details: [
      [
        "Follow the curved seam", "Quan sát đường ráp cong",
        "The amber trim traces the line between the patterned interior and the finely textured outer cloth. Hold a trim sample against both fabrics and curve the samples slightly. This gives a closer impression of how much of the trim will show when the jacket opens.",
        "Viền hổ phách chạy dọc đường tiếp giáp giữa lớp lót hoa văn và vải ngoài có vân dệt mịn. Đặt mẫu viền cạnh cả hai mẫu vải rồi uốn nhẹ để hình dung phần viền sẽ lộ ra khi mở áo."
      ],
      [
        "Compare the lining in the light", "So sánh lớp lót dưới ánh sáng",
        "The lining motif becomes easier to see when light strikes it at an angle. Compare the lining and trim under daylight and indoor lighting. Bring the shirt you intend to wear if you want to see how all three colours work together.",
        "Hoa văn lớp lót dễ thấy hơn khi ánh sáng chiếu xiên. Hãy so lớp lót và viền dưới ánh sáng ban ngày và ánh đèn trong nhà. Có thể mang theo sơ mi dự định phối để nhìn ba màu cạnh nhau."
      ]
    ],
    related: [jacketConstruction, "/gallery/lop-lot-va-tui-trong/", "/cam-nang-may-do/chon-lot-ao-khoac/", "/chon-vai-may-do/so-sanh-vai-duoi-anh-sang/"]
  }
];
