const eveningJacket = "/san-pham/tuxedo-den-ve-sam/";
const ninaCampos = "/du-an/nina-campos/";
const redWaistcoat = "/du-an/ao-ghi-le-do/";
const greyFloralJacket = "/san-pham/ao-khoac-xam-lot-hoa/";
const goldLinedJacket = "/san-pham/ao-khoac-navy-lot-vang/";
const chooseLining = "/cam-nang-may-do/chon-lot-ao-khoac/";
const suitService = "/dich-vu/suit-may-do/";

const tuxedoViews = eveningJacket + "ve-ao-va-co-tay/";
const ninaPortrait = ninaCampos + "ao-khoac-sang-phoi-ao-den/";
const marinaViews = redWaistcoat + "anh-buoi-toi-ben-bo-nuoc/";
const charcoalJacket = "/san-pham/ao-khoac-than-chi-phoi-so-mi-hong/";
const goldenLiningJacket = goldLinedJacket + "ve-ao-hai-khuy-va-tui-trong/";
const floralLiningViews = greyFloralJacket + "mat-trong-lot-hoa/";

export const novemberPhotoCollections = [
  {
    id: "tuxedo-den-ve-sam-va-co-tay", route: tuxedoViews, album: "tuxedo",
    labels: ["Black tuxedo lapels and cuffs", "Ve sam tuxedo đen và măng sét sơ mi"],
    summary: ["Three views of a black evening jacket over a white shirt show the continuous curve of the shawl lapel and the shirt cuff beyond the jacket sleeve.", "Ba góc chụp áo tuxedo đen phối sơ mi trắng cho thấy đường cong liền của ve sam và phần măng sét lộ dưới tay áo khoác."],
    photos: [
      ["black-shawl-tuxedo-front-on-form", "Front of a black single-button tuxedo with satin shawl lapels, a white shirt and white cuffs in view.", "Mặt trước tuxedo đen một khuy với ve sam satin, sơ mi trắng và hai măng sét lộ dưới tay áo."],
      ["black-shawl-tuxedo-three-quarter", "Three-quarter view of a black tuxedo on a tailoring form, showing the curved satin lapel and flap pocket.", "Góc ba phần tư của tuxedo đen trên ma-nơ-canh, thấy ve satin cong và túi có nắp."],
      ["black-shawl-tuxedo-side-white-cuff", "Side view of the black tuxedo sleeve with dark buttons and a white shirt cuff below.", "Góc nghiêng tay áo tuxedo đen, thấy hàng khuy tối và măng sét sơ mi trắng phía dưới."]
    ]
  },
  {
    id: "nina-campos-chan-dung-ao-khoac-sang", route: ninaPortrait, album: "appointments",
    labels: ["Niña Campos styles her light jacket", "Niña Campos phối áo khoác sáng màu"],
    summary: ["In a mirror portrait shared by the singer, the light jacket is worn open over a fitted black top.", "Trong ảnh chụp qua gương do ca sĩ chia sẻ, áo khoác sáng màu được mở vạt để lộ áo đen ôm bên trong."],
    photos: [
      ["nina-campos-light-jacket-social-portrait", "Niña Campos takes a mirror portrait in her light S.T Tailor jacket worn open over a black top.", "Niña Campos chụp ảnh qua gương, mặc áo khoác sáng màu của S.T Tailor mở vạt ngoài áo đen."]
    ]
  },
  {
    id: "ghi-le-do-bo-hoa-ben-bo-nuoc", route: marinaViews, album: "appointments",
    labels: ["Evening tailoring by the waterfront", "Trang phục buổi tối bên bờ nước"],
    summary: ["Three photographs show a blue jacket, a red patterned waistcoat and a bright bouquet against a marina after dark.", "Ba bức ảnh ghi lại áo khoác xanh, áo ghi-lê đỏ họa tiết và bó hoa rực màu bên bến du thuyền về đêm."],
    photos: [
      ["marina-red-waistcoat-bouquet-rear", "Rear view of a red patterned waistcoat over a white shirt, with a bouquet raised beside the head at night.", "Góc sau áo ghi-lê đỏ họa tiết mặc ngoài sơ mi trắng, khách nâng bó hoa ngang đầu vào buổi tối."],
      ["marina-blue-jacket-bouquet-profile", "Side and rear view of a blue jacket with a bouquet over the shoulder beside a marina at night.", "Góc nghiêng từ phía sau áo khoác xanh, với bó hoa đặt trên vai bên bến du thuyền về đêm."],
      ["marina-bouquet-over-blue-jacket", "Evening photograph of a blue jacket from behind as a bright bouquet moves across the wearer’s shoulder.", "Ảnh buổi tối chụp áo khoác xanh từ phía sau khi bó hoa rực màu chuyển động ngang vai."]
    ]
  },
  {
    id: "ao-khoac-than-chi-so-mi-hong-ca-vat", route: charcoalJacket, album: "suits",
    labels: ["Charcoal jacket with a pink shirt", "Áo khoác than chì phối sơ mi hồng"],
    summary: ["An open charcoal notch-lapel jacket frames a pink pinstripe shirt with a white collar and a multicoloured geometric tie.", "Áo khoác than chì ve chữ K mở vạt, phối sơ mi hồng sọc mảnh cổ trắng và cà vạt họa tiết hình học nhiều màu."],
    photos: [
      ["charcoal-jacket-pink-shirt-patterned-tie-front", "Front view of a charcoal notch-lapel jacket with a pale pink shirt and multicoloured geometric tie.", "Mặt trước áo khoác than chì ve chữ K phối sơ mi hồng nhạt và cà vạt họa tiết hình học nhiều màu."],
      ["charcoal-jacket-pink-shirt-patterned-tie-angle", "Angled view of the charcoal jacket showing a flap pocket, dark sleeve buttons and the patterned tie.", "Góc nghiêng áo khoác than chì, thấy túi có nắp, khuy tay áo màu tối và cà vạt họa tiết."]
    ]
  },
  {
    id: "ao-khoac-xanh-dam-lot-vang", route: goldenLiningJacket, album: "jacket-craft",
    labels: ["Two-button navy jacket with gold lining", "Áo khoác navy hai khuy lót vàng"],
    summary: ["A dark blue two-button jacket has notch lapels with a small gold-toned detail. An inside-out view reveals golden lining, dark facings and inside pockets.", "Áo khoác xanh đậm hai khuy có ve chữ K với chi tiết nhỏ tông vàng. Góc lộn mặt trong cho thấy lớp lót vàng, nẹp tối màu và các túi trong."],
    photos: [
      ["dark-blue-jacket-two-button-front", "Front of a dark blue two-button jacket with notch lapels, a jetted hip pocket and a flap pocket.", "Mặt trước áo khoác xanh đậm hai khuy với ve chữ K, một túi hông viền và một túi có nắp."],
      ["dark-blue-jacket-notch-lapel-pin", "Close view of the dark blue jacket’s notch lapel, small gold-toned detail and breast welt.", "Ảnh cận ve chữ K có chi tiết tông vàng nhỏ và miệng túi ngực của áo khoác xanh đậm."],
      ["dark-blue-jacket-golden-lining-pockets", "Dark blue jacket turned inside out to show golden lining, contrasting pocket trim and the S.T Tailor label.", "Áo khoác xanh đậm lộn mặt trong, thấy lớp lót vàng, viền túi phối tương phản và nhãn S.T Tailor."]
    ]
  },
  {
    id: "ao-khoac-xam-bac-mat-trong-lot-hoa", route: floralLiningViews, album: "jacket-craft",
    labels: ["Inside a silver-grey floral-lined jacket", "Mặt trong áo khoác xám bạc lót hoa"],
    summary: ["The jacket is shown right side out with a white shirt and yellow pocket square, then turned to reveal grey floral lining at the inside pocket, back and sleeve.", "Áo khoác được chụp mặt ngoài cùng sơ mi trắng và khăn túi ngực vàng, sau đó lộn mặt trong để thấy lót hoa xám ở túi, lưng và tay áo."],
    photos: [
      ["silver-grey-floral-jacket-front-yellow-square", "Front of a silver-grey notch-lapel jacket over an open white shirt with a yellow pocket square.", "Mặt trước áo khoác xám bạc ve chữ K phối sơ mi trắng mở cổ và khăn túi ngực vàng."],
      ["silver-grey-floral-jacket-lapel-and-shirt", "Angled close-up of a silver-grey notch lapel beside an open white shirt with a striped inner collar.", "Góc nghiêng cận ve chữ K xám bạc cạnh sơ mi trắng mở cổ, để lộ lớp vải sọc phía trong cổ."],
      ["silver-grey-floral-jacket-inside-pocket-and-label", "Grey floral paisley lining with a button fastening at the inside pocket and an S.T Tailor label.", "Lớp lót hoa paisley màu xám, túi trong có khuy và nhãn S.T Tailor."],
      ["silver-grey-floral-jacket-lining-back-and-sleeve", "Rear angle of the jacket turned inside out, showing floral lining across the back and around the sleeve.", "Góc sau áo khoác lộn mặt trong, thấy lớp lót hoa chạy qua lưng và quanh tay áo."]
    ]
  }
];

export const novemberPhotoStories = [
  {
    route: tuxedoViews, section: "suits-and-jackets",
    title: "Black Tuxedo Shawl Lapels and Shirt Cuffs | S.T Tailor",
    description: "See a black shawl-lapel tuxedo from the front, side and three-quarter angles. Compare the satin lapel, single fastening and exposed white shirt cuff.",
    details: [
      ["The shawl lapel from three angles", "Ve sam qua ba góc nhìn", "The satin follows an unbroken curve from the neck towards the button. It catches more light than the body cloth at the three-quarter angle. From the front, the white shirt fills the opening above the fastening. At a fitting, look from both directions to see how much of the shirt you want in view.", "Ve satin cong liền từ cổ xuống vị trí cài khuy. Ở góc ba phần tư, satin bắt sáng hơn vải thân áo. Nhìn chính diện, sơ mi trắng hiện ra trong khoảng mở phía trên khuy. Khi thử, hãy quan sát cả hai góc để chọn mức độ lộ sơ mi phù hợp."],
      ["Sleeve length with the dress shirt", "Thử chiều dài tay áo cùng sơ mi lễ phục", "The side photograph shows a band of white cuff beneath the black sleeve. Try the intended shirt and cufflinks together with the jacket. Let both arms rest, then bend them and reach forward. Compare the sleeve on each side while the jacket is fastened and again with it open.", "Ảnh nghiêng cho thấy một dải măng sét trắng phía dưới tay áo đen. Hãy thử cùng sơ mi và khuy măng sét dự định mặc. Thả hai tay, sau đó gập tay và đưa về trước. So chiều dài hai tay áo khi cài khuy và khi mở vạt."]
    ],
    related: [eveningJacket, eveningJacket + "phoi-so-mi-va-no/", eveningJacket + "tui-va-vat-truoc/", "/san-pham/so-mi-le-phuc-xep-ly/", "/cam-nang-may-do/kiem-tra-phom-suit/"]
  },
  {
    route: ninaPortrait, section: "client-work",
    title: "Niña Campos in a Light Jacket Over Black | S.T Tailor",
    description: "A mirror portrait shared by singer Niña Campos shows her pale S.T Tailor jacket over a fitted black top. Compare the styling with her stage photographs.",
    details: [
      ["The portrait she shared", "Bức chân dung do ca sĩ chia sẻ", "Niña Campos shared this mirror portrait of the light jacket S.T Tailor made for her. The jacket is open over a black top, leaving the pale lapels visible on either side. The closer framing makes it easy to see where the neckline of the top sits in relation to the jacket.", "Niña Campos chia sẻ ảnh chụp qua gương trong chiếc áo khoác sáng màu do S.T Tailor may cho cô. Áo mở vạt ngoài áo đen, để lộ hai đường ve sáng. Khung hình chụp gần giúp thấy rõ vị trí đường cổ áo trong so với áo khoác."],
      ["Compare the portrait with the stage", "So sánh ảnh chân dung và ảnh sân khấu", "The project photographs show the same light-and-dark combination from farther away. If you are commissioning an outfit for a performance, bring the top you intend to wear and take a close portrait as well as a full-length photo at the fitting. The two photographs show different aspects of the same outfit.", "Bộ ảnh dự án cho thấy cách phối sáng và tối này ở khoảng cách xa hơn. Nếu đặt may đồ biểu diễn, hãy mang áo trong dự định mặc và chụp cả chân dung cận lẫn ảnh toàn thân khi thử. Hai khung hình làm rõ những chi tiết khác nhau của cùng một bộ trang phục."]
    ],
    related: [ninaCampos, ninaCampos + "mau-vai-duoi-den-san-khau/", ninaCampos + "thu-do-voi-micro/", "/du-an/trang-phuc-san-khau/", "/dich-vu/trang-phuc-nu/"]
  },
  {
    route: marinaViews, section: "client-work",
    title: "Red Waistcoat and Blue Jacket by the Waterfront | S.T Tailor",
    description: "Three evening photographs by the waterfront show a red patterned waistcoat, a blue jacket and how both look against a bright bouquet after dark.",
    details: [
      ["The back of the waistcoat", "Mặt lưng áo ghi-lê", "The rear view keeps the red pattern visible below the bouquet and between the white sleeves. If you expect to take your jacket off at an event, look at the waistcoat from behind during the fitting. Check how the back cloth lies at the waist while both arms rest and again with one arm raised.", "Góc sau cho thấy họa tiết đỏ bên dưới bó hoa, nằm giữa hai tay sơ mi trắng. Nếu định cởi áo khoác trong buổi tiệc, hãy xem mặt lưng ghi-lê khi thử. Kiểm tra cách vải nằm ở eo khi thả lỏng hai tay và khi nâng một tay."],
      ["Colour in evening photographs", "Sắc vải trong ảnh buổi tối", "In the two blue-jacket views, the camera light brings out the fabric at the shoulder against the darker waterfront. One photograph catches the bouquet in motion. If photographs matter for your event, check your chosen colours and accessories in lighting comparable to the venue.", "Trong hai ảnh áo khoác xanh, ánh sáng máy ảnh làm rõ vải ở vai trên nền bờ nước tối. Một ảnh bắt được lúc bó hoa đang chuyển động. Nếu ảnh là phần quan trọng của sự kiện, hãy thử các màu và phụ kiện dưới nguồn sáng gần với không gian tổ chức."]
    ],
    related: [redWaistcoat, "/du-an/suit-le-phuc-navy/", "/dich-vu/le-phuc-cuoi/", "/cam-nang-may-do/chon-suit-hai-manh-ba-manh/"]
  },
  {
    route: charcoalJacket, section: "suits-and-jackets",
    title: "Charcoal Jacket, Pink Shirt and Patterned Tie | S.T Tailor",
    description: "See a charcoal tailored jacket with a pale pink shirt and geometric tie from the front and side, with attention to the notch lapel and pockets.",
    details: [
      ["A patterned tie and a contrast collar", "Cà vạt họa tiết và cổ sơ mi tương phản", "Pink pinstripes sit between the charcoal jacket and the tie’s repeating greens, yellows and reds. The white contrast collar frames the knot. Bring your preferred tie to the fitting and try it with the jacket fastened as well. The smaller opening changes how much of the pattern shows.", "Sọc hồng mảnh nằm giữa màu than chì của áo khoác và các mảng xanh, vàng, đỏ lặp lại trên cà vạt. Cổ sơ mi trắng làm nổi nút thắt. Hãy mang cà vạt định dùng đến buổi thử rồi cài khuy áo khoác để xem phần họa tiết còn lộ trong khoảng mở hẹp hơn."],
      ["The lapel, pockets and sleeve", "Ve áo, túi và tay áo", "The angled photograph shows the distance between the notch and the shirt collar, as well as the height of the flap pocket and the sleeve buttons. If you intend to wear the jacket with more than one shirt, bring both to see where their collar points meet the jacket’s lapels.", "Ảnh nghiêng cho thấy khoảng cách giữa khe ve và cổ sơ mi, vị trí túi có nắp và hàng khuy tay. Nếu định phối áo khoác với nhiều sơ mi, hãy mang hai kiểu cổ khác nhau để xem lá cổ nằm ở đâu so với ve áo."]
    ],
    related: ["/san-pham/so-mi-soc-nho-co-trang/", "/du-an/phoi-ca-vat-hoa-tiet/", suitService, "/dich-vu/so-mi-may-do/", "/san-pham/suit-den-ve-chu-k/"]
  },
  {
    route: goldenLiningJacket, section: "suits-and-jackets",
    title: "Dark Blue Two-Button Jacket With Golden Lining | S.T Tailor",
    description: "See a finished navy two-button jacket with notch lapels and gold lining. Compare its two exterior pocket styles and contrasting inside trim.",
    details: [
      ["Notch lapels and a two-button front", "Ve chữ K và thân trước hai khuy", "The navy cloth makes the gold-toned detail on the lapel easy to see. At hip level, one pocket has a narrow welt and the other has a flap. Compare the two pocket openings with the jacket fastened, then try reaching each pocket with the jacket open.", "Nền vải navy làm nổi chi tiết tông vàng nhỏ trên ve. Ngang hông, một túi có miệng viền hẹp, túi kia có nắp. Hãy so hai miệng túi khi cài khuy rồi mở vạt và thử đưa tay vào từng túi."],
      ["Golden lining and inside pockets", "Lót vàng và túi bên trong", "The inside-out photograph shows the golden lining across the body and sleeve. Dark and gold pocket trim contrast with the cloth around each opening. Bring the phone or slim wallet you expect to carry to check access and see how it affects the front when you fasten the jacket.", "Ảnh lộn mặt trong cho thấy lót vàng ở thân và tay áo. Viền túi tối và vàng tạo tương phản với vải quanh từng miệng túi. Hãy mang điện thoại hoặc ví mỏng bạn thường dùng để kiểm tra túi có thuận tay và thân trước rủ ra sao khi cài khuy."]
    ],
    related: [goldLinedJacket, "/san-pham/ao-khoac-navy-hai-kieu-tui/", chooseLining, "/du-an/buoi-thu-suit-lot-vang/", "/du-an/thu-tui-trong-ao-khoac/", suitService]
  },
  {
    route: floralLiningViews, section: "suits-and-jackets",
    title: "Inside a Silver-Grey Floral-Lined Tailored Jacket | S.T Tailor",
    description: "See the silver-grey jacket with its white shirt and yellow pocket square, then follow the floral lining from the inside pocket around the back and sleeve.",
    details: [
      ["The front and the facing", "Thân trước và nẹp trong", "The yellow pocket square is the brightest accent against the silver-grey face and white shirt. Once the jacket is turned, the solid facing marks the boundary between the outer cloth and floral lining. Compare the swatches side by side if you want the lining to echo the outside tone.", "Khăn túi ngực vàng là điểm màu sáng nhất trên nền áo xám bạc và sơ mi trắng. Khi lộn áo, nẹp trơn tạo ranh giới giữa vải ngoài và lót hoa. Hãy đặt hai mẫu vải cạnh nhau nếu muốn sắc lót gần với tông mặt ngoài."],
      ["The lining around the sleeve", "Lớp lót quanh tay áo", "The rear angle follows the floral paisley pattern across the back and around the sleeve. The closer photograph shows the inside pocket fastening and the tailor’s label. At the fitting, try the pocket with the jacket on and move both arms to judge how the lining feels against the shirt you plan to wear.", "Ảnh góc sau cho thấy họa tiết hoa paisley chạy qua lưng và quanh tay áo. Ảnh cận cho thấy khuy túi trong và nhãn nhà may. Khi thử, hãy dùng túi ngay lúc đang mặc áo và cử động hai tay để xem cảm giác của lớp lót khi phối với sơ mi dự định mặc."]
    ],
    related: [greyFloralJacket, chooseLining, "/du-an/thu-tui-trong-ao-khoac/", goldenLiningJacket]
  }
];
