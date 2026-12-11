const crimsonRoute = "/san-pham/so-mi-do-tham-hoa-tiet/";
const petrolRoute = "/san-pham/so-mi-xanh-co-vit-phoi-sac-man/";
const crimsonDetails = `${crimsonRoute}co-ao-mang-set-va-hoa-tiet/`;
const petrolDetails = `${petrolRoute}co-ao-lai-va-hoa-tiet/`;
const showroomRoute = "/du-an/so-mi-do-tham-va-xanh-co-vit-khi-mac/";
const standCollarShirt = "/san-pham/so-mi-trang-co-dung/";
export const standCollarAndShoulder = `${standCollarShirt}khuy-co-va-duong-vai/`;

const shirtService = "/dich-vu/so-mi-may-do/";
const fitGuide = "/cam-nang-may-do/kiem-tra-phom-so-mi/";
const clothGuide = "/chon-vai-may-do/chon-vai-may-so-mi/";
const lightGuide = "/chon-vai-may-do/so-sanh-vai-duoi-anh-sang/";

const photoPath = (slug) => `/media/2026/12/st-tailor-${slug}.webp`;
const photos = {
  crimsonFront: [photoPath("crimson-shirt-front"), "Front view of a crimson long-sleeved shirt with swirling dark motifs on a dress form.", "Mặt trước sơ mi đỏ thẫm tay dài với họa tiết xoáy sẫm màu trên ma-nơ-canh."],
  crimsonAngle: [photoPath("crimson-shirt-three-quarter"), "Angled view of a crimson patterned shirt showing the pointed collar, shoulder and front buttons on a dress form.", "Sơ mi đỏ thẫm họa tiết nhìn nghiêng trên ma-nơ-canh, thấy rõ cổ nhọn, đường vai và hàng khuy trước."],
  petrolFront: [photoPath("petrol-plum-shirt-front"), "Petrol-blue short-sleeved shirt on a dress form, with a plum floral panel beside the front buttons.", "Sơ mi xanh cổ vịt tay ngắn trên ma-nơ-canh, với dải hoa văn màu mận cạnh hàng khuy trước."],
  petrolAngle: [photoPath("petrol-plum-shirt-three-quarter"), "Three-quarter view of a short-sleeved petrol-blue shirt with plum motifs on the front and sleeve.", "Sơ mi xanh cổ vịt tay ngắn nhìn nghiêng, với họa tiết màu mận trên thân trước và tay áo."],
  crimsonWorn: [photoPath("crimson-shirt-on-body"), "Man in a crimson patterned long-sleeved shirt worn untucked over light shorts in the showroom.", "Người mặc sơ mi đỏ thẫm họa tiết tay dài thả ngoài quần lửng sáng màu tại nhà may."],
  petrolWorn: [photoPath("petrol-plum-shirt-on-body"), "Man in a short-sleeved petrol-blue and plum shirt with light shorts in the showroom.", "Người mặc sơ mi tay ngắn xanh cổ vịt pha sắc mận cùng quần lửng sáng màu tại nhà may."],
  crimsonCollar: [photoPath("crimson-collar-and-buttons"), "Close-up of two tonal buttons between the crimson collar points and dark concentric swirls.", "Cận cảnh hai khuy cùng tông giữa hai đầu cổ nhọn và các vòng xoáy sẫm trên nền đỏ thẫm."],
  petrolCollar: [photoPath("petrol-plum-collar"), "Pointed collar, upper buttons and plum floral pattern on petrol-blue cloth.", "Cổ nhọn, các khuy trên và họa tiết hoa lá màu mận trên nền vải xanh cổ vịt."],
  crimsonHem: [photoPath("crimson-cuff-and-hem"), "Long crimson sleeve with a wide cuff beside the rounded shirt hem.", "Tay sơ mi đỏ thẫm với măng sét bản rộng buông cạnh đường lai cong."],
  petrolHem: [photoPath("petrol-plum-hem-and-folds"), "Rounded petrol-blue shirt hem with plum motifs following the folds.", "Lai sơ mi xanh cổ vịt bo cong, họa tiết màu mận chạy theo các nếp rủ."],
  crimsonShoulder: [photoPath("crimson-shoulder-pattern"), "Crimson shoulder seam and sleeve head with dark swirling motifs across the fabric.", "Đường ráp vai và đầu tay sơ mi đỏ thẫm, với họa tiết xoáy sẫm trên mặt vải."],
  petrolPattern: [photoPath("petrol-plum-pattern-detail"), "Close view of plum floral motifs beside the central button placket of a petrol-blue shirt.", "Cận họa tiết hoa lá màu mận bên cạnh nẹp khuy giữa thân sơ mi xanh cổ vịt."]
};

const entries = [
  {
    id: "khuy-co-va-duong-vai-so-mi-trang",
    route: standCollarAndShoulder,
    album: "shirts-trousers",
    section: "shirts-and-trousers",
    labels: ["White shirt collar button and shoulder seam", "Khuy cổ và đường vai sơ mi trắng"],
    title: "White Stand-Collar Shirt Button and Shoulder | S.T Tailor",
    description: "See the rounded collar tab and the shoulder-to-sleeve seam on S.T Tailor’s white stand-collar shirt, with two checks for your shirt fitting.",
    summary: [
      "A pale four-hole button closes the rounded tab of this low stand collar. A view from behind shows where the shoulder meets the sleeve and how the white cloth hangs below the seam.",
      "Khuy sáng bốn lỗ cài đầu bo tròn của cổ đứng thấp. Góc nhìn từ sau cho thấy chỗ vai ráp với tay áo và độ rủ của vải trắng bên dưới đường ráp."
    ],
    photos: [
      [photoPath("white-stand-collar-button-and-opening"), "Rounded white collar tab with a matching four-hole button, a narrow front opening and fine stitching along the edge.", "Đầu cổ đứng trắng bo tròn với khuy bốn lỗ cùng tông, khe mở hẹp phía trước và đường chỉ mảnh dọc mép."],
      [photoPath("white-stand-collar-shoulder-and-sleeve-seam"), "Rear shoulder of the white shirt where the curved sleeve seam meets the upper back.", "Phần vai sau của sơ mi trắng, nơi đường ráp tay cong tiếp giáp lưng trên."]
    ],
    details: [
      [
        "Check the collar with the button fastened", "Thử cổ áo khi đã cài khuy",
        "Close the top button and look at the small opening at the centre front. Turn your head, then open the collar to compare the two positions. If you plan to wear the shirt beneath a jacket, try both positions with the jacket on.",
        "Cài khuy trên cùng và quan sát khe nhỏ giữa thân trước. Xoay đầu, rồi mở khuy để so sánh hai vị trí. Nếu định mặc sơ mi dưới áo khoác, hãy thử cài và mở khuy khi mặc cùng áo khoác."
      ],
      [
        "Follow the shoulder into the sleeve", "Quan sát từ vai xuống tay áo",
        "Use the rear angle to see where the sleeve starts. In the fitting, let your arms hang naturally, then reach forward at chest height. Tell your tailor if the fabric pulls across the upper back or if the collar shifts with the movement.",
        "Quan sát từ phía sau để thấy vị trí tay áo bắt đầu. Khi thử, hãy buông tay tự nhiên rồi đưa tay ra trước ngang ngực. Hãy nói với thợ may nếu vải căng ngang lưng trên hoặc cổ áo xô lệch khi cử động."
      ]
    ],
    related: [standCollarShirt, `${standCollarShirt}co-nep-khuy-va-lai-ao/`, "/gallery/so-mi-may-do/", fitGuide, shirtService]
  },
  {
    id: "so-mi-do-tham-hoa-tiet", route: crimsonRoute, album: "shirts-trousers", section: "shirts-and-trousers",
    labels: ["Crimson patterned shirt", "Sơ mi đỏ thẫm họa tiết"],
    title: "Crimson Patterned Shirt with Tonal Buttons | S.T Tailor",
    description: "A crimson shirt made to measure at S.T Tailor in Ho Chi Minh City, with dark swirls, a pointed collar, tonal buttons, long sleeves and a curved hem.",
    summary: ["This crimson patterned shirt from S.T Tailor has a pointed collar, tonal buttons and a curved hem. The front view shows how the dark swirls cross the cloth. The angled view shows how the long sleeve falls from the shoulder.", "Chiếc sơ mi họa tiết đỏ thẫm của S.T Tailor có cổ nhọn, hàng khuy cùng tông và lai cong. Ảnh chính diện cho thấy họa tiết xoáy sẫm trải trên mặt vải. Ảnh góc nghiêng làm rõ độ rủ của tay áo dài từ vai xuống."],
    photos: [photos.crimsonFront, photos.crimsonAngle],
    details: [
      ["A pointed collar and tonal buttons", "Cổ nhọn và hàng khuy cùng tông", "The collar points frame the top button, with the dark motif visible below. Crimson buttons run down the centre front. At a fitting, try the collar with the top button both fastened and open to see how it frames the neck.", "Hai đầu cổ tạo khung quanh khuy trên cùng, để lộ họa tiết sẫm phía dưới. Hàng khuy đỏ thẫm chạy dọc giữa thân trước. Khi thử áo, hãy cài rồi mở khuy trên cùng để xem cổ áo ôm quanh cổ như thế nào."],
      ["Long sleeves and a curved hem", "Tay dài và đường lai cong", "The front view shows the wide cuffs framing the curved hem. The angled view shows how the upper sleeve falls from the shoulder. If you plan to wear the shirt untucked, try it with the trousers you wear most often, then bend your elbows to check where the cuffs settle.", "Ảnh chính diện cho thấy hai măng sét bản rộng buông hai bên đường lai cong. Ảnh góc chếch làm rõ độ rủ của tay áo từ đường vai. Nếu định mặc áo bỏ ngoài quần, hãy thử với chiếc quần bạn hay phối, rồi gập khuỷu tay để xem măng sét dừng ở đâu."]
    ],
    related: [petrolRoute, showroomRoute, shirtService, clothGuide, fitGuide]
  },
  {
    id: "so-mi-xanh-co-vit-phoi-sac-man", route: petrolRoute, album: "shirts-trousers", section: "shirts-and-trousers",
    labels: ["Petrol-blue and plum shirt", "Sơ mi xanh cổ vịt phối sắc mận"],
    title: "Petrol Blue and Plum Tailored Shirt | S.T Tailor",
    description: "See front and three-quarter views of S.T Tailor’s petrol-blue short-sleeved shirt, with a pointed collar and plum florals placed on one side.",
    summary: ["The petrol-blue cloth of this short-sleeved shirt takes on a deeper, purplish cast in the shadows. Plum floral motifs run down one side of the front and continue onto the sleeve.", "Nền vải xanh cổ vịt của chiếc sơ mi tay ngắn ánh tím đậm hơn ở vùng khuất sáng. Họa tiết hoa lá màu mận chạy dọc một bên thân trước và tiếp nối lên tay áo."],
    photos: [photos.petrolFront, photos.petrolAngle],
    details: [
      ["Pattern on one side of the front", "Họa tiết trên một bên thân trước", "The plain petrol-blue area beside the buttons sets off the dense plum motif on the other side. At the consultation, hold the cloth against your chest and discuss where the patterned section should sit between the collar and hem.", "Mảng xanh cổ vịt trơn cạnh hàng khuy làm nổi rõ họa tiết hoa lá màu mận ở bên kia. Trong buổi tư vấn, hãy ướm mẫu vải trước ngực để cùng thợ may chọn vị trí mảng họa tiết từ cổ xuống lai áo."],
      ["Short sleeves and a relaxed outline", "Tay ngắn và dáng áo thả tự nhiên", "The angled photograph shows how the short sleeve hangs from the shoulder and how the hem curves up at the side. At your fitting, try similar proportions with your usual trousers or shorts. Bend your elbow to check for room around the upper arm.", "Góc chụp nghiêng cho thấy độ rủ của tay ngắn từ vai và đường lai cong lên ở sườn. Khi thử áo, hãy phối với quần dài hoặc quần lửng thường mặc, rồi gập khuỷu tay để kiểm tra độ rộng quanh bắp tay."]
    ],
    related: [crimsonRoute, showroomRoute, `${shirtService}so-mi-tay-ngan/`, lightGuide, fitGuide]
  },
  {
    id: "co-ao-mang-set-va-hoa-tiet-do-tham", route: crimsonDetails, album: "shirts-trousers", section: "shirts-and-trousers",
    labels: ["Crimson collar, cuff and shoulder details", "Chi tiết cổ, măng sét và vai áo đỏ thẫm"],
    title: "Crimson Shirt Collar, Cuff and Pattern | S.T Tailor",
    description: "Inspect the crimson shirt’s pointed collar, matching buttons, wide cuff, curved hem and the dark swirl motif across the shoulder seam.",
    summary: ["Three close-ups show how the dark motif is placed on the collar and across the shoulder seam, and where the cuff sits beside the curved hem.", "Ba ảnh cận cảnh cho thấy cách bố trí họa tiết sẫm ở cổ và hai bên đường ráp vai, cùng vị trí măng sét cạnh đường lai cong."],
    photos: [photos.crimsonCollar, photos.crimsonHem, photos.crimsonShoulder],
    details: [
      ["Pattern around the collar and shoulder", "Họa tiết quanh cổ và vai áo", "Different parts of the swirl appear on the collar and upper front. At the shoulder seam, the motif on the body meets a different part of the pattern at the sleeve head. View both areas in light from the side, where the motif is easier to judge.", "Cổ áo và phần trên thân trước lấy những phần khác nhau của họa tiết xoáy. Tại đường ráp vai, họa tiết trên thân áo gặp một phần hoa văn khác ở đầu tay. Quan sát dưới ánh sáng chiếu từ bên hông để dễ thấy độ nét của họa tiết ở cả hai vị trí."],
      ["Where the cuff falls", "Vị trí măng sét", "The wide cuff defines the end of the sleeve beside a hem that curves up at the side. At a fitting, wear your usual watch and reach forward to check how much of the watch the sleeve reveals.", "Măng sét bản rộng tạo đường viền rõ ở cửa tay, bên cạnh lai áo cong lên ở sườn. Khi thử áo, hãy đeo chiếc đồng hồ bạn thường dùng và đưa tay ra trước để xem tay áo để lộ bao nhiêu phần đồng hồ."]
    ],
    related: [crimsonRoute, petrolDetails, "/cam-nang-may-do/chon-co-ao-so-mi/", "/cam-nang-may-do/chon-mang-set-so-mi/", lightGuide]
  },
  {
    id: "co-ao-lai-va-hoa-tiet-xanh-co-vit", route: petrolDetails, album: "shirts-trousers", section: "shirts-and-trousers",
    labels: ["Petrol-blue collar, hem and plum pattern", "Cổ, lai áo xanh cổ vịt và họa tiết sắc mận"],
    title: "Petrol Blue Shirt Collar, Hem and Pattern | S.T Tailor",
    description: "Look closely at the pointed collar, upper buttons, curved hem and plum floral motifs on S.T Tailor’s petrol-blue short-sleeved shirt.",
    summary: ["These close-ups show the plum motif at the collar, beside the buttons and at the curved hem. Light brings out brighter petrol-blue tones along the folds.", "Các ảnh cận cảnh làm rõ họa tiết màu mận ở cổ áo, cạnh hàng khuy và dọc đường lai cong. Sắc xanh cổ vịt sáng lên ở những nếp vải đón ánh sáng."],
    photos: [photos.petrolCollar, photos.petrolHem, photos.petrolPattern],
    details: [
      ["From the collar to the front buttons", "Từ cổ áo đến hàng khuy trước", "The angled close-up shows the plum motif at the collar point, shoulder and upper front. In the second detail, a narrow patterned border runs alongside the placket, separating the buttons from the larger floral forms.", "Ảnh cận góc chếch cho thấy họa tiết màu mận ở đầu cổ, vai và phần trên thân trước. Ở ảnh chi tiết thứ hai, một dải hoa văn hẹp chạy dọc nẹp khuy, ngăn hàng khuy với mảng hoa lá lớn hơn."],
      ["Folds at the curved hem", "Nếp rủ ở đường lai cong", "The lower view shows the pattern where the cloth folds and the hem curves. If you are choosing a cloth with a similar finish, hold the swatch upright and turn it slightly under both daylight and indoor lighting before deciding where to place the colour.", "Ảnh phần dưới cho thấy họa tiết trên nếp rủ và đường lai cong. Nếu chọn vải có bề mặt tương tự, hãy giữ mẫu vải thẳng đứng rồi hơi xoay mẫu dưới ánh sáng tự nhiên và dưới đèn trong nhà trước khi chọn vị trí mảng màu."]
    ],
    related: [petrolRoute, crimsonDetails, "/cam-nang-may-do/chon-lai-ao-so-mi/", clothGuide, lightGuide]
  },
  {
    id: "so-mi-do-tham-va-xanh-co-vit-khi-mac", route: showroomRoute, album: "client-portraits", section: "client-work",
    labels: ["Crimson and petrol blue in the showroom", "Sơ mi đỏ thẫm và xanh cổ vịt khi mặc"],
    title: "Crimson and Petrol-Blue Shirts in the Showroom | S.T Tailor",
    description: "Compare the long-sleeved crimson shirt and the short-sleeved petrol-blue and plum shirt on the same wearer at S.T Tailor’s Tân Định showroom.",
    summary: ["Two portraits from our Tân Định showroom show the shirts worn untucked over light shorts. The angled view shows the long crimson sleeve in profile. The front view of the petrol-blue shirt shows the plum pattern down one side.", "Hai ảnh tại nhà may ở Tân Định ghi lại hai chiếc sơ mi mặc thả ngoài quần lửng sáng màu. Ảnh chụp nghiêng cho thấy dáng tay dài của áo đỏ thẫm. Ảnh chính diện của áo xanh cổ vịt làm rõ dải họa tiết màu mận dọc một bên thân trước."],
    photos: [photos.crimsonWorn, photos.petrolWorn],
    details: [
      ["Compare the sleeves at rest", "So sánh tay áo khi thả lỏng", "The crimson sleeve reaches the wrist, while the petrol-blue sleeve ends above the elbow. The two views also show different angles, so use them to decide what to check in person, from the shoulder seam to space around the arm.", "Tay áo đỏ thẫm dài tới cổ tay, còn tay áo xanh cổ vịt dừng trên khuỷu. Hai ảnh chụp từ các góc khác nhau, gợi ý những vị trí nên xem trực tiếp khi thử, từ đường ráp vai đến khoảng thoáng quanh tay."],
      ["Check the hem with your usual trousers", "Thử lai áo với chiếc quần bạn thường mặc", "Light shorts make the outline of both shirts easy to see. At your fitting, wear the trousers or shorts you plan to pair with the shirt. Sit, reach forward and stand again to see how the hem moves and whether the button placket stays flat.", "Quần lửng sáng màu giúp thấy rõ dáng của cả hai chiếc sơ mi. Khi thử áo, hãy mặc chiếc quần dài hoặc quần lửng mà bạn định phối cùng. Thử ngồi, đưa tay ra trước rồi đứng dậy để xem lai áo dịch chuyển ra sao và nẹp khuy có nằm phẳng không."]
    ],
    related: [crimsonRoute, petrolRoute, crimsonDetails, petrolDetails, fitGuide, shirtService]
  }
];

export const decemberShirtCollections = entries.map(({ id, route, album, labels, summary, photos }) => ({
  id, route, album, labels, summary, photos, includeReferencedPhotos: true
}));

export const decemberShirtStories = entries.map(({ route, section, title, description, details, related }) => ({
  route, section, title, description, details, related
}));

export const decemberShirtCloseUps = new Map([
  [photos.petrolCollar[0], [photos.petrolAngle[0], "See the petrol-blue collar and buttons", "Xem cổ và khuy áo xanh cổ vịt"]],
  [photos.petrolHem[0], [photos.petrolFront[0], "See the petrol-blue hem and folds", "Xem lai và nếp rủ áo xanh cổ vịt"]],
  [photos.petrolPattern[0], [photos.petrolFront[0], "See the plum floral motif", "Xem cận cảnh họa tiết hoa lá màu mận"]]
]);
