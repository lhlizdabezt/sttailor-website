const crimsonRoute = "/san-pham/so-mi-do-tham-hoa-tiet/";
const petrolRoute = "/san-pham/so-mi-xanh-co-vit-phoi-sac-man/";
const crimsonDetails = `${crimsonRoute}co-ao-mang-set-va-hoa-tiet/`;
const petrolDetails = `${petrolRoute}co-ao-lai-va-hoa-tiet/`;
const showroomRoute = "/du-an/so-mi-do-tham-va-xanh-co-vit-khi-mac/";

const shirtService = "/dich-vu/so-mi-may-do/";
const fitGuide = "/cam-nang-may-do/kiem-tra-phom-so-mi/";
const clothGuide = "/chon-vai-may-do/chon-vai-may-so-mi/";
const lightGuide = "/chon-vai-may-do/so-sanh-vai-duoi-anh-sang/";

const photoPath = (slug) => `/media/2026/12/st-tailor-${slug}.webp`;
const photos = {
  crimsonFront: [photoPath("crimson-shirt-front"), "Front view of a crimson long-sleeved shirt with swirling dark motifs on a dress form.", "Mặt trước sơ mi đỏ thẫm tay dài với họa tiết xoáy sẫm màu trên ma-nơ-canh."],
  crimsonAngle: [photoPath("crimson-shirt-three-quarter"), "Angled view of a crimson patterned shirt showing the pointed collar, shoulder and front buttons on a dress form.", "Sơ mi đỏ thẫm họa tiết nhìn nghiêng trên ma-nơ-canh, thấy rõ cổ nhọn, đường vai và hàng khuy trước."],
  petrolFront: [photoPath("petrol-plum-shirt-front"), "Front view of a short-sleeved petrol-blue shirt with plum motifs down one side.", "Mặt trước sơ mi xanh cổ vịt tay ngắn với họa tiết màu mận chạy dọc một bên thân."],
  petrolAngle: [photoPath("petrol-plum-shirt-three-quarter"), "Three-quarter view of a short-sleeved petrol-blue shirt with plum motifs on the front and sleeve.", "Sơ mi xanh cổ vịt tay ngắn nhìn nghiêng, với họa tiết màu mận trên thân trước và tay áo."],
  crimsonWorn: [photoPath("crimson-shirt-on-body"), "Man in a crimson patterned long-sleeved shirt worn untucked over light shorts in the showroom.", "Người mặc sơ mi đỏ thẫm họa tiết tay dài thả ngoài quần lửng sáng màu tại nhà may."],
  petrolWorn: [photoPath("petrol-plum-shirt-on-body"), "Man in a short-sleeved petrol-blue and plum shirt with light shorts in the showroom.", "Người mặc sơ mi tay ngắn xanh cổ vịt pha sắc mận cùng quần lửng sáng màu tại nhà may."],
  crimsonCollar: [photoPath("crimson-collar-and-buttons"), "Pointed crimson collar and tonal buttons above a dark swirling motif.", "Cổ nhọn và khuy cùng tông đỏ thẫm phía trên họa tiết xoáy sẫm màu."],
  petrolCollar: [photoPath("petrol-plum-collar"), "Pointed collar, upper buttons and plum floral pattern on petrol-blue cloth.", "Cổ nhọn, các khuy trên và họa tiết hoa lá màu mận trên nền vải xanh cổ vịt."],
  crimsonHem: [photoPath("crimson-cuff-and-hem"), "Long crimson sleeve with a wide cuff beside the rounded shirt hem.", "Tay sơ mi đỏ thẫm với măng sét bản rộng buông cạnh đường lai cong."],
  petrolHem: [photoPath("petrol-plum-hem-and-folds"), "Rounded petrol-blue shirt hem with plum motifs following the folds.", "Lai sơ mi xanh cổ vịt bo cong, họa tiết màu mận chạy theo các nếp rủ."],
  crimsonShoulder: [photoPath("crimson-shoulder-pattern"), "Crimson shoulder seam and sleeve head with dark swirling motifs across the fabric.", "Đường ráp vai và đầu tay sơ mi đỏ thẫm, với họa tiết xoáy sẫm trên mặt vải."],
  petrolPattern: [photoPath("petrol-plum-pattern-detail"), "Close view of plum floral motifs beside the central button placket of a petrol-blue shirt.", "Cận họa tiết hoa lá màu mận bên cạnh nẹp khuy giữa thân sơ mi xanh cổ vịt."]
};

const entries = [
  {
    id: "so-mi-do-tham-hoa-tiet", route: crimsonRoute, album: "shirts-trousers", section: "shirts-and-trousers",
    labels: ["Crimson patterned shirt", "Sơ mi đỏ thẫm họa tiết"],
    title: "Crimson Patterned Tailored Shirt | S.T Tailor, Ho Chi Minh City",
    description: "Explore a tailored crimson shirt with dark swirling motifs, long sleeves, tonal buttons and a rounded hem, photographed at S.T Tailor in Ho Chi Minh City.",
    summary: ["Dark swirls run across the crimson cloth of this long-sleeved shirt. The front view shows the pointed collar, tonal buttons and curved hem. The angled view shows how the sleeve hangs from the shoulder.", "Họa tiết xoáy sẫm trải trên nền vải đỏ thẫm của chiếc sơ mi tay dài. Ảnh chính diện cho thấy cổ nhọn, khuy cùng tông và đường lai cong. Ảnh góc nghiêng cho thấy độ rủ của tay áo từ vai xuống."],
    photos: [photos.crimsonFront, photos.crimsonAngle],
    details: [
      ["A pointed collar and tonal fastening", "Cổ nhọn và hàng khuy cùng tông", "The collar points frame the top button and leave room for the dark motif below. The crimson buttons follow the centre front. When considering a similar design, look at the cloth upright, first fastened and then with the top button open.", "Hai đầu cổ ôm quanh khuy trên cùng, để lộ họa tiết sẫm phía dưới. Hàng khuy đỏ thẫm chạy giữa thân trước. Nếu chọn thiết kế tương tự, hãy dựng vải lên để xem cổ khi cài khuy và khi mở khuy trên."],
      ["Long sleeves and a curved hem", "Tay dài và đường lai cong", "In the front view, both cuffs sit just above the lowest point of the hem. The angled view shows the shoulder line and upper sleeve. For a shirt you plan to wear untucked, check where the hem falls over your usual trousers and bend your arms to see how the cuffs move.", "Ảnh chính diện cho thấy hai măng sét dừng ngay trên điểm thấp nhất của lai áo. Ảnh nghiêng làm rõ đường vai và phần trên của tay áo. Nếu định mặc áo thả ngoài quần, hãy xem lai áo nằm ở đâu khi mặc với quần thường dùng, rồi gập tay để quan sát độ xê dịch của măng sét."]
    ],
    related: [petrolRoute, showroomRoute, shirtService, clothGuide, fitGuide]
  },
  {
    id: "so-mi-xanh-co-vit-phoi-sac-man", route: petrolRoute, album: "shirts-trousers", section: "shirts-and-trousers",
    labels: ["Petrol blue and plum shirt", "Sơ mi xanh cổ vịt phối sắc mận"],
    title: "Petrol Blue and Plum Tailored Shirt | S.T Tailor",
    description: "See S.T Tailor’s petrol-blue and plum short-sleeved shirt from the front and side, with a pointed collar and an asymmetrical floral motif.",
    summary: ["A petrol-blue ground deepens towards purple where the short-sleeved shirt turns from the light. Plum floral motifs run down one side of the front and continue onto the sleeve.", "Nền xanh cổ vịt ngả tím ở những chỗ sơ mi tay ngắn quay khỏi nguồn sáng. Họa tiết hoa lá màu mận chạy dọc một bên thân trước và tiếp nối lên tay áo."],
    photos: [photos.petrolFront, photos.petrolAngle],
    details: [
      ["Pattern on one side of the front", "Họa tiết trên một bên thân trước", "The petrol-blue area beside the buttons leaves a quieter field, while the other side carries a dense plum motif. At a consultation, hold the cloth at chest height to see how consistently you want the pattern to run from collar to hem.", "Khoảng xanh cổ vịt cạnh hàng khuy giữ bề mặt dịu hơn, trong khi phía bên kia có họa tiết màu mận dày hơn. Khi tư vấn, hãy đặt vải ngang ngực để xem bạn muốn họa tiết nối từ cổ xuống lai ra sao."],
      ["Short sleeves and a relaxed outline", "Tay ngắn và dáng áo thả tự nhiên", "The angled photograph shows where the sleeve projects from the shoulder and where the side hem turns up. Try similar proportions with your usual trousers or shorts and raise your forearm once to check the opening at the upper arm.", "Ảnh góc nghiêng cho thấy tay áo rời khỏi vai ở đâu và lai cong lên ở vị trí nào bên sườn. Hãy thử tỷ lệ tương tự với quần dài hoặc quần lửng thường mặc rồi nâng cẳng tay để kiểm tra độ thoáng ở bắp tay."]
    ],
    related: [crimsonRoute, showroomRoute, `${shirtService}so-mi-tay-ngan/`, lightGuide, fitGuide]
  },
  {
    id: "co-ao-mang-set-va-hoa-tiet-do-tham", route: crimsonDetails, album: "shirts-trousers", section: "shirts-and-trousers",
    labels: ["Crimson collar, cuff and shoulder details", "Chi tiết cổ, măng sét và vai áo đỏ thẫm"],
    title: "Crimson Shirt Collar, Cuff and Pattern | S.T Tailor",
    description: "Inspect the crimson shirt’s pointed collar, matching buttons, wide cuff, curved hem and the dark swirl motif across the shoulder seam.",
    summary: ["Three close views show where the dark motif crosses the collar and shoulder, and how the sleeve cuff sits beside the curved lower edge of the shirt.", "Ba ảnh cận cho thấy họa tiết sẫm đi qua cổ và đường vai ở đâu, cùng vị trí của măng sét bên cạnh đường lai cong của áo."],
    photos: [photos.crimsonCollar, photos.crimsonHem, photos.crimsonShoulder],
    details: [
      ["Pattern around the collar and shoulder", "Họa tiết quanh cổ và vai áo", "The collar and upper front use different portions of the swirl. At the shoulder, the seam separates the motif on the body from the one on the sleeve head. Look at both areas under side lighting to decide how strongly you want the motif to show.", "Cổ áo và phần trên thân trước sử dụng các phần khác nhau của họa tiết xoáy. Ở vai, đường ráp phân tách họa tiết trên thân và phần đầu tay. Quan sát cả hai dưới ánh sáng xiên để chọn độ nổi của họa tiết theo ý bạn."],
      ["Where the cuff falls", "Vị trí của măng sét", "The wide cuff gives the sleeve a defined edge, beside a hem that curves upwards at the side. To check your own cuff length, bring the watch you normally wear and see how much of it shows when you reach forward.", "Măng sét bản rộng tạo mép rõ ở cửa tay, bên cạnh phần lai cong lên ở sườn. Để kiểm tra chiều dài tay của mình, hãy mang chiếc đồng hồ thường đeo và xem mặt đồng hồ lộ ra bao nhiêu khi đưa tay về trước."]
    ],
    related: [crimsonRoute, petrolDetails, "/cam-nang-may-do/chon-co-ao-so-mi/", "/cam-nang-may-do/chon-mang-set-so-mi/", lightGuide]
  },
  {
    id: "co-ao-lai-va-hoa-tiet-xanh-co-vit", route: petrolDetails, album: "shirts-trousers", section: "shirts-and-trousers",
    labels: ["Petrol-blue collar, hem and plum pattern", "Cổ, lai áo xanh cổ vịt và họa tiết sắc mận"],
    title: "Petrol Blue Shirt Collar, Hem and Pattern | S.T Tailor",
    description: "Look closely at the pointed collar, upper buttons, curved hem and plum floral motifs on S.T Tailor’s petrol-blue short-sleeved shirt.",
    summary: ["The close views follow the plum motif from the collar, beside the buttons and down to the curved hem. The lighter petrol blue catches the light on the smoother folds.", "Các ảnh cận theo dấu họa tiết màu mận từ cổ áo, qua hàng khuy rồi xuống lai cong. Sắc xanh cổ vịt hiện sáng hơn trên những phần nếp vải bắt sáng."],
    photos: [photos.petrolCollar, photos.petrolHem, photos.petrolPattern],
    details: [
      ["From the collar to the front buttons", "Từ cổ áo đến hàng khuy trước", "The angled upper view shows the plum motif across one collar point and one side of the front. Compare it with the view beside the middle buttons. The change in scale reveals how the floral shapes sit at different heights.", "Ảnh cận góc nghiêng cho thấy họa tiết màu mận trên một bên cổ và thân trước. Hãy đối chiếu với ảnh ở hàng khuy giữa thân. Hai góc nhìn cho thấy hình hoa lá hiện ra khác nhau ở từng vị trí."],
      ["Follow the folds to the hem", "Theo nếp rủ xuống lai áo", "The lower view shows the pattern where the cloth folds and the hem curves. If you are choosing cloth with a similar finish, hold it vertically and tilt it slowly from daylight to indoor light before deciding on colour placement.", "Ảnh phần dưới cho thấy họa tiết đổi sắc ở nếp rủ và đường lai cong. Nếu chọn vải có bề mặt tương tự, hãy dựng mẫu và từ từ đổi góc giữa ánh sáng tự nhiên và đèn trong nhà trước khi chọn vị trí các mảng màu."]
    ],
    related: [petrolRoute, crimsonDetails, "/cam-nang-may-do/chon-lai-ao-so-mi/", clothGuide, lightGuide]
  },
  {
    id: "so-mi-do-tham-va-xanh-co-vit-khi-mac", route: showroomRoute, album: "client-portraits", section: "client-work",
    labels: ["Crimson and petrol blue in the showroom", "Sơ mi đỏ thẫm và xanh cổ vịt khi mặc"],
    title: "Crimson and Petrol Blue Shirts on the Wearer | S.T Tailor",
    description: "Compare two patterned shirts on the same wearer at S.T Tailor, one crimson with long sleeves and one petrol blue and plum with short sleeves.",
    summary: ["Two showroom portraits show the shirts worn untucked over light shorts. The crimson view shows the long sleeve in profile. The petrol-blue view shows how the plum pattern falls along one side of the front.", "Hai ảnh tại nhà may ghi lại sơ mi mặc thả ngoài quần lửng sáng màu. Ảnh đỏ thẫm cho thấy dáng tay dài ở góc nghiêng. Ảnh xanh cổ vịt cho thấy họa tiết màu mận rủ dọc một bên thân trước."],
    photos: [photos.crimsonWorn, photos.petrolWorn],
    details: [
      ["Compare the sleeves at rest", "So sánh tay áo khi thả lỏng", "The crimson sleeve reaches the wrist, while the petrol-blue sleeve ends above the elbow. The two views also show different angles, so use them to decide what to check in person, from the shoulder seam to space around the arm.", "Tay áo đỏ thẫm dài tới cổ tay, còn tay áo xanh cổ vịt dừng trên khuỷu. Hai ảnh chụp từ các góc khác nhau, gợi ý những vị trí nên xem trực tiếp khi thử, từ đường ráp vai đến khoảng thoáng quanh tay."],
      ["Check the hem with everyday separates", "Thử lai áo với trang phục thường mặc", "Light shorts make the outline of both shirts easy to see. For your own fitting, wear trousers or shorts you plan to pair with the shirt. Sit, reach and stand to see how the hem moves and whether the front buttons sit flat.", "Quần lửng sáng màu giúp thấy rõ đường nét của cả hai sơ mi. Khi thử, hãy mặc cùng quần dài hoặc quần lửng dự định phối. Thử ngồi, đưa tay và đứng lên để xem lai dịch chuyển ra sao và hàng khuy trước có nằm phẳng không."]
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
