const foldedShirtsAndTrousersRoute = "/du-an/chi-tiet-so-mi-may-do/khuyet-mang-set-va-ly-quan/";

const foldedTrouserDetails = {
  // The source album supplies the legacy fragment redirect after the split.
  id: "khuyet-mang-set-va-ly-quan", route: foldedShirtsAndTrousersRoute, album: "shirts-trousers",
  labels: ["Pressed creases and pocket openings", "Nếp ly ủi và miệng túi quần"],
  summary: ["Three views of folded trousers show the pressed line at the front of a leg and the narrow pocket opening on the blue-grey pair.", "Ba góc chụp quần tây gấp gọn cho thấy nếp ly ủi dọc thân trước và miệng túi hẹp trên chiếc quần xanh xám."],
  photos: [
    ["dark-trouser-fold-waist-and-front-crease", "Dark trousers folded to show the waistband and front crease.", "Quần tây tối màu gấp để lộ cạp và ly giữa thân trước."],
    ["blue-grey-trousers-folded-pocket-detail", "Folded blue-grey trousers with a close view of the pocket and pressed cloth.", "Quần tây xanh xám gấp gọn, chụp cận túi và bề mặt vải đã là."],
    ["black-trousers-folded-pair-from-above", "Black tailored trousers folded lengthwise on a pale surface.", "Quần tây đen may đo gấp dọc trên nền sáng."]
  ]
};

const collections = [
  {
    id: "so-mi-xanh-xam-nep-mo",
    route: "/san-pham/so-mi-xanh-xam-nep-mo/",
    album: "shirts-trousers", section: "shirts-and-trousers", includeReferencedPhotos: true,
    labels: ["Sage-green shirt with an open placket", "Sơ mi xanh xám nẹp mở ngắn"],
    summary: ["The sage-green cloth has a soft sheen. The pointed collar opens into a short placket, while long sleeves and a rounded hem give the shirt a relaxed outline. Five views show the front, shoulder, cuff and back yoke.", "Vải xanh xám ánh nhẹ. Cổ nhọn nối với nẹp mở ngắn, còn tay dài và lai cong tạo dáng áo thả tự nhiên. Năm góc ảnh cho thấy thân trước, vai áo, măng sét và cầu vai sau."],
    description: "Explore a sage-green tailored shirt at S.T Tailor in Ho Chi Minh City, with an open collar, short placket, curved hem and sewn back yoke.",
    photos: [
      ["/media/2026/12/st-tailor-sage-shirt-three-quarter.webp", "Three-quarter view of a sage-green long-sleeved shirt on a dress form, with an open pointed collar and curved hem.", "Góc chếch của sơ mi xanh xám tay dài trên ma-nơ-canh, có cổ nhọn mở và lai cong."],
      ["/media/2026/12/st-tailor-sage-shirt-open-placket.webp", "Close view of the sage-green shirt’s collar points and short open placket, with stitching visible at its base.", "Cận hai đầu cổ nhọn và nẹp mở ngắn của sơ mi xanh xám, thấy đường chỉ ở chân nẹp."],
      ["/media/2026/12/st-tailor-sage-shirt-shoulder-and-sleeve.webp", "Shoulder and upper sleeve of the sage-green shirt seen from the side beside a pointed collar tip.", "Góc nghiêng vai và đầu tay sơ mi xanh xám, cạnh một đầu cổ nhọn."],
      ["/media/2026/12/st-tailor-sage-shirt-cuff-and-curved-hem.webp", "Sage-green cuff hanging beside the shirt’s rounded lower edge on the dress form.", "Măng sét xanh xám rủ cạnh đường lai cong của áo trên ma-nơ-canh."],
      ["/media/2026/12/st-tailor-sage-shirt-back-yoke.webp", "Back of the sage-green shirt with a stitched yoke across the shoulders below the collar.", "Thân sau sơ mi xanh xám với đường ráp cầu vai chạy ngang dưới cổ áo."]
    ],
    details: [
      ["The collar and short placket", "Cổ áo và nẹp mở ngắn", "The placket ends partway down the front and leaves an uninterrupted length of cloth below. The close view shows the stitch line along the opening and the end of the placket. Try the neckline with the layer you expect to wear underneath and check how much of it shows when seated.", "Nẹp chỉ kéo xuống một đoạn ở thân trước, để phần vải phía dưới liền mạch. Ảnh cận cho thấy đường chỉ dọc miệng mở và ở chân nẹp. Hãy thử cổ áo cùng lớp áo dự định mặc bên trong rồi ngồi xuống xem lớp áo đó lộ ra bao nhiêu."],
      ["The shoulder and back yoke", "Vai áo và cầu vai sau", "From the side, the sleeve hangs from a visible shoulder seam. The rear photograph shows the yoke below the collar and the cloth falling away beneath it. At a fitting, reach both arms forward, then relax them to check for pulling across the upper back.", "Khi nhìn nghiêng, tay áo rủ từ đường ráp vai. Ảnh sau cho thấy cầu vai nằm dưới cổ và phần thân áo rủ xuống từ đó. Khi thử áo, hãy đưa cả hai tay ra trước rồi thả lỏng để kiểm tra xem lưng trên có bị kéo căng không."],
      ["Cuff length and the curved hem", "Chiều dài tay và lai áo cong", "The cuff and the curved hem sit side by side in the detail view. If you plan to wear the shirt untucked, try it with your usual trousers and lower your arms before checking where the cuff ends and how the hem falls over the hip.", "Ảnh cận cho thấy măng sét nằm cạnh đường lai cong. Nếu định mặc thả ngoài, hãy thử áo cùng chiếc quần bạn thường mặc rồi hạ tay tự nhiên để xem măng sét dừng ở đâu và lai áo rủ qua hông thế nào."]
    ],
    related: ["/dich-vu/so-mi-may-do/", "/cam-nang-may-do/kiem-tra-phom-so-mi/", "/cam-nang-may-do/chon-co-ao-so-mi/", "/cam-nang-may-do/chon-mang-set-so-mi/", "/chon-vai-may-do/chon-vai-may-so-mi/"]
  },
  {
    id: "so-mi-xanh-anh-bac-hoa-tiet",
    route: "/san-pham/so-mi-xanh-anh-bac-hoa-tiet/",
    album: "shirts-trousers", section: "shirts-and-trousers", includeReferencedPhotos: true,
    labels: ["Silver-blue patterned shirt", "Sơ mi xanh ánh bạc có họa tiết"],
    summary: ["The silver-blue shirt pairs a small repeating floral motif with a pointed collar and pale buttons. The photograph shows it tucked into denim at the showroom.", "Sơ mi xanh ánh bạc có họa tiết hoa nhỏ lặp lại, cổ nhọn và khuy sáng. Ảnh tại nhà may cho thấy áo sơ vin cùng quần denim."],
    description: "See a silver-blue patterned shirt at S.T Tailor in Ho Chi Minh City and compare its pointed collar, pale buttons, cuffs and subtle floral motif.",
    photos: [
      ["/media/2026/12/st-tailor-silver-blue-patterned-shirt-front.webp", "Silver-blue floral shirt showing a pointed collar, pale buttons and both cuffs, tucked into jeans with a dark belt.", "Sơ mi xanh ánh bạc họa tiết hoa với cổ nhọn, khuy sáng và hai măng sét, sơ vin cùng quần jeans và thắt lưng tối màu."]
    ],
    details: [
      ["How the motif reads at different distances", "Họa tiết khi nhìn gần và nhìn xa", "From a step back the pattern reads as a soft silver-blue surface. At close range, small floral shapes appear across the chest and inside the shadow near the button line. Hold a swatch upright in daylight and again under indoor lights before choosing a similar cloth.", "Lùi lại một bước, bề mặt vải hiện lên với sắc xanh ánh bạc dịu. Khi nhìn gần, có thể thấy các hình hoa nhỏ trên ngực và ở vùng đổ bóng cạnh hàng khuy. Nếu chọn vải tương tự, hãy dựng mẫu lên xem dưới ánh sáng tự nhiên rồi xem lại dưới đèn trong nhà."],
      ["Check ease above the waistband", "Kiểm tra độ rộng phía trên cạp quần", "The tucked front shows where the shirt settles over the belt. When comparing fit, start with arms relaxed, then sit and reach forward. Check whether the front stays tucked with enough room through the chest and whether the sleeve lets you bend your wrist comfortably.", "Phần thân trước sơ vin cho thấy áo rủ đến đâu phía trên thắt lưng. Khi thử phom, hãy thả lỏng tay rồi ngồi xuống và đưa tay ra trước. Kiểm tra xem thân áo có còn nằm gọn trong quần và đủ rộng ở ngực không, đồng thời thử gập cổ tay để xem tay áo có vướng không."]
    ],
    related: ["/dich-vu/so-mi-may-do/", "/san-pham/so-mi-xanh-co-vit-hoa-tiet/", "/cam-nang-may-do/kiem-tra-phom-so-mi/", "/cam-nang-may-do/chon-mang-set-so-mi/", "/chon-vai-may-do/chon-vai-may-so-mi/"]
  },
  {
    id: "so-hoa-tiet-tren-cuon-vai",
    route: "/du-an/thu-vien-vai/so-hoa-tiet-tren-cuon-vai/",
    album: "cloth", section: "craft-and-style", includeReferencedPhotos: true,
    labels: ["Comparing motifs across fabric rolls", "So họa tiết trên các cuộn vải"],
    summary: ["One rack shows broad floral motifs in gold, pink and charcoal. The second shows small medallion repeats in several colour combinations. The rolls give a sense of scale before a swatch is draped over the body.", "Một giá vải cho thấy họa tiết hoa lớn trên nền vàng, hồng và xám than. Giá còn lại tập hợp họa tiết tròn nhỏ lặp lại với nhiều cách phối màu. Nhìn cả cuộn giúp hình dung tỷ lệ họa tiết trước khi ướm mẫu lên người."],
    description: "Compare broad floral motifs and small repeating medallions across fabric rolls. See how to assess colour and pattern scale before commissioning a garment at S.T Tailor.",
    photos: [
      ["/media/2026/12/st-tailor-fabric-rolls-large-floral-motifs.webp", "Fabric rolls with large flowers on dark, gold and pink grounds, above blue cloth with pale round motifs.", "Các cuộn vải có họa tiết hoa lớn trên nền tối, vàng và hồng, phía trên cuộn xanh có họa tiết tròn sáng."],
      ["/media/2026/12/st-tailor-fabric-rolls-repeating-medallions.webp", "Rows of fabric rolls in blue, cream, green and pink with small repeating medallion motifs.", "Các hàng vải cuộn màu xanh dương, kem, xanh lá và hồng có họa tiết tròn nhỏ lặp lại."]
    ],
    details: [
      ["Compare the repeat at garment scale", "So nhịp lặp trên khổ trang phục", "Open a length of cloth beyond the size of a swatch and find where its pattern repeats. A large flower may span most of a jacket front or change at a seam. A smaller repeat will show several motifs across a cuff or pocket. Decide which part of the garment you want to draw attention to before choosing the scale.", "Hãy mở một đoạn vải rộng hơn miếng mẫu để tìm chỗ họa tiết bắt đầu lặp lại. Một bông hoa lớn có thể chiếm gần hết vạt áo khoác hoặc đổi hướng tại đường ráp. Họa tiết nhỏ hơn sẽ lặp nhiều lần trên măng sét hoặc túi. Chọn phần trang phục bạn muốn làm nổi bật trước khi chốt cỡ họa tiết."],
      ["Check colour and fibre information separately", "Xem riêng màu sắc và thông tin thành phần sợi", "Hold the chosen cloth next to your planned layers, then fold or angle it to see how its surface responds to light. The photographs record the visible patterns and colours. At the showroom, ask to see the available composition and origin details for the cloth you choose.", "Đặt vải đã chọn cạnh các lớp áo định phối rồi gấp hoặc nghiêng vải để xem bề mặt thay đổi ra sao dưới ánh sáng. Ảnh ghi lại màu sắc và họa tiết nhìn thấy trên cuộn. Tại nhà may, bạn có thể xem thông tin hiện có về thành phần và xuất xứ của mẫu vải đã chọn."]
    ],
    related: ["/du-an/thu-vien-vai/", "/du-an/chon-vai-cung-khach/", "/chon-vai-may-do/doc-thong-tin-mau-vai/", "/chon-vai-may-do/lua-viet-nam/"]
  },
  {
    id: "hai-phom-ao-va-giay-den",
    route: "/du-an/khong-gian-trung-bay-le-thanh-ton/hai-phom-ao-va-giay-den/",
    album: "showroom", section: "client-work", includeReferencedPhotos: true,
    labels: ["A dark suit and navy jacket on display", "Suit tối màu và áo khoác navy trưng bày tại nhà may"],
    summary: ["A dark two-piece suit and a navy jacket stand on separate forms at the Lê Thánh Tôn showroom. The black shoes beside the suit draw the eye down the trouser line, while the second display shows the navy jacket on its own.", "Tại nhà may trên đường Lê Thánh Tôn, bộ suit hai mảnh tối màu và áo khoác navy được trưng bày trên hai ma-nơ-canh riêng. Đôi giày đen cạnh bộ suit giúp hình dung đường rủ của ống quần, còn góc trưng bày phía sau cho thấy dáng riêng của áo khoác navy."],
    description: "See a dark two-piece suit, black shoes and a navy jacket displayed together at S.T Tailor’s Lê Thánh Tôn showroom in Ho Chi Minh City.",
    photos: [
      ["/media/2026/12/st-tailor-dark-suit-navy-jacket-showroom-display.webp", "Dark two-piece suit over a white shirt beside black shoes, with a navy jacket on a separate form behind it at S.T Tailor.", "Suit hai mảnh tối màu phối sơ mi trắng cạnh đôi giày đen, phía sau là áo khoác navy trên ma-nơ-canh riêng tại S.T Tailor."]
    ],
    details: [
      ["Look at the jacket and trousers together", "Quan sát áo khoác cùng quần tây", "The pale collar and cuffs make it easier to read the edges of the dark jacket. Step back from the display to see where the jacket ends relative to the trousers. At a fitting, bring the shoes you plan to wear so the tailor can check where the trouser hems meet them.", "Cổ áo và măng sét sáng giúp nhìn rõ các đường viền của áo khoác tối màu. Hãy lùi lại để nhìn chiều dài áo khoác trong tương quan với quần. Khi thử đồ, mang đôi giày dự định sử dụng để thợ may kiểm tra vị trí lai quần trên giày."],
      ["Compare dark cloths side by side", "Đặt hai tông vải tối cạnh nhau", "The showroom lighting brings out different undertones in the suit and the navy jacket. Hold the cloths side by side under the same light, then look at them again in daylight. Compare them with the shirt and shoes you expect to wear.", "Ánh đèn nhà may làm hiện rõ sắc độ riêng của bộ suit và áo khoác navy. Hãy đặt hai mẫu vải cạnh nhau dưới cùng một nguồn sáng, rồi xem lại dưới ánh sáng ban ngày. So màu vải với sơ mi và giày bạn dự định phối."]
    ],
    related: ["/du-an/khong-gian-trung-bay-le-thanh-ton/", "/san-pham/ao-khoac-xanh-tren-ma-no-canh/", "/chon-vai-may-do/so-sanh-vai-duoi-anh-sang/", "/lien-he/"]
  },
  {
    id: "ca-vat-xanh-nhat-va-khan-vang",
    route: "/san-pham/ao-khoac-navy-ve-chu-k/ca-vat-xanh-nhat-va-khan-vang/",
    album: "suits", section: "suits-and-jackets", includeReferencedPhotos: true,
    labels: ["A pale blue tie and gold square on a navy jacket", "Áo khoác navy phối cà vạt xanh nhạt và khăn vàng"],
    summary: ["In this straight-on photograph, a white shirt and pale blue tie sit between the navy lapels. A gold pocket square brings out the line of the chest pocket, while the full view shows where that detail sits in the jacket’s proportions.", "Trong ảnh chính diện, sơ mi trắng và cà vạt xanh nhạt nằm giữa hai ve áo navy. Khăn vàng làm nổi đường miệng túi ngực. Góc chụp trọn thân áo giúp thấy vị trí của điểm nhấn này trong tổng thể."],
    description: "See a navy notch-lapel jacket straight on with a white shirt, pale blue patterned tie and gold pocket square. Compare the fold and the visible colours.",
    photos: [
      ["/media/2026/12/st-tailor-navy-jacket-gold-square-pale-blue-tie-front.webp", "Straight-on photograph of a navy jacket with notch lapels, a pale blue tie and a gold pocket square on a dress form.", "Ảnh chính diện áo khoác navy ve chữ K trên ma-nơ-canh, phối cà vạt xanh nhạt và khăn túi ngực vàng."]
    ],
    details: [
      ["Judge the fold at jacket distance", "Xem nếp gấp khi nhìn cả áo khoác", "The peaks of the gold square are distinct from a few steps away. Try a low fold first if you want just a line of colour, then lift the cloth a little to compare. Check that the pocket still lies flat after the cloth is in place.", "Các chóp khăn vàng hiện rõ khi nhìn từ vài bước chân. Nếu chỉ muốn một đường màu mảnh, hãy thử nếp gấp thấp rồi nâng khăn lên một chút để so sánh. Sau khi đặt khăn, kiểm tra xem miệng túi có còn nằm phẳng không."],
      ["Compare the tie with the shirt", "So cà vạt với sơ mi", "The pale tie is easiest to read against the white shirt inside the dark lapels. Bring the shirt and tie you plan to wear. Look at both together in daylight and under indoor light before deciding how much of the gold square to show.", "Cà vạt xanh nhạt hiện rõ trên nền sơ mi trắng giữa hai ve áo tối. Hãy mang theo sơ mi và cà vạt dự định mặc. Xem cả hai dưới ánh sáng tự nhiên lẫn đèn trong nhà trước khi chọn phần khăn vàng muốn để lộ."]
    ],
    related: ["/san-pham/ao-khoac-navy-ve-chu-k/", "/du-an/phoi-khan-tui-nguc/", "/du-an/phoi-ca-vat-hoa-tiet/", "/cam-nang-may-do/chon-ve-ao-khoac/"]
  },
  {
    id: "xem-vai-ao-khi-gap-khuyu",
    route: "/du-an/thu-ao-khoac-tu-dung-den-ngoi/xem-vai-ao-khi-gap-khuyu/",
    album: "fitting", section: "fittings", includeReferencedPhotos: true,
    labels: ["Checking a suit shoulder with the elbow raised", "Kiểm tra vai áo suit khi nâng khuỷu tay"],
    summary: ["A client lifts his hand to adjust his glasses during a navy suit fitting. The photograph shows how the sleeve bends at the elbow and how the jacket sits across the shoulders during a familiar movement.", "Khách đưa tay chỉnh kính trong buổi thử suit navy. Ảnh cho thấy tay áo gập ở khuỷu và phần vai áo nằm ra sao khi người mặc thực hiện một động tác quen thuộc."],
    description: "See how a navy suit sleeve and shoulder move when the wearer raises an elbow. Use the photograph to prepare for a fitting at S.T Tailor.",
    photos: [
      ["/media/2026/12/st-tailor-navy-suit-bent-elbow-fitting.webp", "A client wearing a navy suit and striped tie lifts his elbow to adjust his glasses at an S.T Tailor fitting.", "Khách mặc suit navy phối cà vạt sọc, nâng khuỷu tay để chỉnh kính trong buổi thử tại S.T Tailor."]
    ],
    details: [
      ["Watch the collar as the sleeve bends", "Quan sát cổ áo khi gập tay", "Start with both arms relaxed. Bend one elbow and lift your hand as you would to adjust your glasses. Look for movement at the back of the collar and feel for pressure around the upper arm. Tell the tailor where you feel resistance as you repeat the movement.", "Bắt đầu khi thả lỏng hai tay. Gập một khuỷu rồi đưa tay lên như khi chỉnh kính. Quan sát cổ áo phía sau và để ý xem bắp tay có bị cấn không. Khi lặp lại động tác, cho thợ may biết vị trí bạn thấy vướng."],
      ["Lower the arm before judging the drape", "Hạ tay rồi mới xem độ rủ", "Cloth naturally folds at the elbow while the arm is bent. Lower your hand and check whether the sleeve and jacket front settle back into place. Try the movement in the shirt you intend to wear so its cuff and sleeve are part of the fitting.", "Vải thường gấp nếp ở khuỷu khi gập tay. Hạ tay rồi xem tay áo và thân trước có trở về vị trí tự nhiên không. Hãy thử động tác với chiếc sơ mi dự định mặc để thợ may kiểm tra cả tay áo và măng sét sơ mi."]
    ],
    related: ["/du-an/thu-ao-khoac-tu-dung-den-ngoi/", "/du-an/thu-ao-khoac-tu-dung-den-ngoi/dua-tay-ra-truoc/", "/quy-trinh-thu-do/", "/cam-nang-may-do/kiem-tra-phom-suit/"]
  },
  {
    id: "so-mi-xanh-co-vit-hoa-tiet",
    route: "/san-pham/so-mi-xanh-co-vit-hoa-tiet/",
    album: "shirts-trousers", section: "shirts-and-trousers", includeReferencedPhotos: true,
    labels: ["Teal patterned shirt with a pointed collar", "Sơ mi xanh cổ vịt họa tiết, cổ nhọn"],
    summary: ["Front, three-quarter and side views show a long-sleeved teal shirt with a small repeating pattern. Indoors, the front catches the light, while the profile brings the shoulder line and the fall of the sleeve into view.", "Ba góc chụp chính diện, chếch và nghiêng cho thấy chiếc sơ mi dài tay màu xanh cổ vịt với họa tiết nhỏ lặp lại. Dưới ánh đèn trong nhà, thân trước bắt sáng, còn góc nghiêng cho thấy đường vai và độ rủ của tay áo."],
    description: "See a teal patterned shirt at S.T Tailor from three angles, with fitting notes on the pointed collar, sleeve length and the way the cloth catches light.",
    photos: [
      ["/media/2026/12/st-tailor-teal-patterned-shirt-front.webp", "Front view of a visitor wearing a teal patterned shirt with a pointed collar and dark buttons.", "Góc chính diện của khách mặc sơ mi xanh cổ vịt có họa tiết, cổ nhọn và khuy tối màu."],
      ["/media/2026/12/st-tailor-teal-patterned-shirt-three-quarter.webp", "Three-quarter view of a teal patterned shirt with the front hem, long sleeves and cuffs visible.", "Góc chếch của sơ mi xanh cổ vịt có họa tiết, thấy lai trước, tay dài và măng sét."],
      ["/media/2026/12/st-tailor-teal-patterned-shirt-profile.webp", "Side view of a teal patterned shirt showing the shoulder and the sleeve falling towards the wrist.", "Góc nghiêng của sơ mi xanh cổ vịt có họa tiết, thấy đường vai và tay áo rủ về phía cổ tay."]
    ],
    details: [
      ["How the pattern reads in the light", "Họa tiết hiện lên thế nào dưới ánh đèn", "The pattern reflects more light across the chest than along the side of the sleeve. To choose a similar cloth, hold a sample upright by a window and under the light where you expect to wear the shirt. Compare it beside the jacket or trousers you plan to pair it with.", "Họa tiết bắt sáng rõ hơn ở ngực so với mặt bên tay áo. Nếu chọn vải tương tự, hãy giữ mẫu vải thẳng đứng cạnh cửa sổ rồi xem dưới ánh đèn ở nơi bạn định mặc. Đặt cạnh áo khoác hoặc quần dự định phối để dễ so màu."],
      ["Where to check sleeve length", "Kiểm tra chiều dài tay áo ở đâu", "Start with both arms relaxed. The side view helps you see the line from the shoulder to the cuff, while the front shows how the collar points and button row sit. Bend an elbow and reach forward to check whether the cuff shifts comfortably before deciding the final sleeve length.", "Bắt đầu bằng cách thả lỏng hai tay. Góc nghiêng giúp nhìn đường từ vai đến măng sét, còn góc chính diện cho thấy vị trí hai đầu cổ và hàng khuy. Gập khuỷu rồi đưa tay ra trước để xem măng sét dịch chuyển có thoải mái không trước khi chốt chiều dài tay áo."]
    ],
    related: ["/dich-vu/so-mi-may-do/", "/cam-nang-may-do/kiem-tra-phom-so-mi/", "/cam-nang-may-do/chon-co-ao-so-mi/", "/chon-vai-may-do/chon-vai-may-so-mi/"]
  },
  {
    id: "ao-khoac-navy-hai-hang-khuy-tren-ke",
    route: "/san-pham/suit-navy-hai-hang-khuy/duong-ve-va-hang-khuy/",
    album: "suits", section: "suits-and-jackets", includeReferencedPhotos: true,
    labels: ["Peak lapels and button stance on a navy jacket", "Ve nhọn và cách bố trí khuy trên áo khoác navy"],
    summary: ["On the showroom stand, a pale pink shirt sits inside the navy jacket’s peak lapels. A measuring tape hangs at the collar. The front view shows how the dark buttons follow the overlap above a pair of jetted pockets.", "Trên ma-nơ-canh tại nhà may, sơ mi hồng nhạt nằm giữa đôi ve nhọn của áo khoác navy. Thước dây vắt qua cổ áo. Góc chính diện cho thấy các khuy sẫm nằm dọc phần vạt chồng nhau, phía trên hai túi viền."],
    description: "See the peak lapels, two rows of dark buttons and jetted pockets on a navy double-breasted jacket in the S.T Tailor showroom.",
    photos: [
      ["/media/2026/12/st-tailor-navy-double-breasted-jacket-on-showroom-stand.webp", "Navy double-breasted jacket with a pale pink shirt and yellow measuring tape on a showroom stand.", "Áo khoác navy hai hàng khuy phối sơ mi hồng nhạt và thước dây vàng trên ma-nơ-canh tại nhà may."]
    ],
    details: [
      ["The line from shoulder to lapel", "Đường nét từ vai đến ve áo", "The pointed tips lead the eye out towards the shoulders, while the pale pink shirt makes the inner edges easier to see. At a fitting, bring the shirt you plan to wear and compare how different lapel widths frame the collar.", "Đầu ve nhọn hướng ra đường vai, còn sơ mi hồng nhạt làm rõ hai mép ve trong. Khi đi thử, hãy mang chiếc sơ mi dự định mặc để so cách các độ rộng ve khác nhau ôm lấy cổ áo."],
      ["The overlapping front", "Độ chồng của hai vạt trước", "The two rows of dark buttons trace the overlap. Try the jacket fastened over the shirt and tie you plan to wear. Look at how the fabric lies across the chest and whether the two front hems hang level.", "Hai hàng khuy sẫm đánh dấu phần vạt chồng nhau. Hãy cài áo khoác khi mặc cùng sơ mi và cà vạt dự định phối. Quan sát độ phẳng của vải qua ngực và xem hai lai trước có rủ ngang nhau không."]
    ],
    related: ["/san-pham/suit-navy-hai-hang-khuy/", "/du-an/phoi-ca-vat-hoa-tiet/", "/cam-nang-may-do/kiem-tra-phom-suit/"]
  },
  {
    id: "suit-nu-trang-nga-ben-bo-nuoc",
    route: "/san-pham/suit-nu-trang/phoi-ao-hong-san-ho-ngoai-troi/",
    album: "womenswear", section: "womenswear", includeReferencedPhotos: true,
    labels: ["Ivory suit with a coral-pink top", "Suit trắng ngà phối áo hồng san hô"],
    summary: ["The ivory suit is worn with a coral-pink top outdoors. With the jacket held open, the photograph shows the lapel, flap pocket and light lining in daylight.", "Bộ suit trắng ngà phối áo hồng san hô ngoài trời. Khi người mặc mở vạt áo, ảnh cho thấy ve áo, túi nắp và lớp lót sáng dưới ánh sáng tự nhiên."],
    description: "See an ivory women’s suit styled outdoors with a coral-pink top. The photograph shows the jacket lapel, lining and flap pocket in daylight.",
    photos: [
      ["/media/2026/12/st-tailor-ivory-womens-suit-coral-top-outdoors.webp", "Ivory women’s suit with a coral-pink top, photographed outdoors with one jacket front open to reveal the lining.", "Suit nữ trắng ngà phối áo hồng san hô ngoài trời, một vạt áo khoác mở để thấy lớp lót."]
    ],
    details: [
      ["Colour in daylight", "Màu vải dưới ánh sáng tự nhiên", "Under the open sky, the ivory cloth sits between the bright top and the pale lining. Bring your intended top to the fitting and look at the fabrics together by a window. The light makes it easier to judge how distinct the layers look and whether the inner colour shows through.", "Dưới ánh sáng ngoài trời, sắc trắng ngà nằm giữa màu áo trong nổi bật và lớp lót sáng. Hãy mang áo trong dự định phối đến buổi thử rồi xem các lớp vải cạnh cửa sổ. Ánh sáng tự nhiên giúp nhận rõ độ tương phản và xem màu áo trong có hiện xuyên qua vải không."],
      ["Jacket drape when open", "Độ rủ của áo khi mở vạt", "The open front shows how the lapel leads into the side of the jacket above the flap pocket. At a fitting, try the same outfit with the jacket open and closed to see where the inner hem sits in relation to the trousers.", "Khi mở vạt, có thể thấy đường ve chạy xuống thân bên phía trên túi nắp. Trong buổi thử, hãy mặc cùng một bộ với áo khoác mở rồi cài khuy để xem lai áo trong nằm ở đâu so với quần."]
    ],
    related: ["/san-pham/suit-nu-trang/", "/san-pham/suit-trang-nga-quan-ong-rong/", "/cam-nang-may-do/thu-suit-nu-voi-ao-trong/", "/dich-vu/trang-phuc-nu/"]
  },
  {
    id: "suit-navy-phoi-ao-toi-tai-nha-may",
    route: "/du-an/suit-navy-phoi-ao-toi-tai-nha-may/",
    album: "appointments", section: "client-work", includeReferencedPhotos: true,
    labels: ["A navy suit worn with a dark crew neck", "Suit navy phối áo cổ tròn tối tại nhà may"],
    summary: ["A full-length showroom portrait shows a navy suit over a dark crew-neck top. With the jacket open, the straight front of the top and the line of the matching trousers are visible together.", "Ảnh toàn thân tại nhà may cho thấy bộ suit navy mặc ngoài áo cổ tròn tối màu. Khi áo khoác mở vạt, có thể thấy thân áo trong và đường quần đồng bộ cùng lúc."],
    description: "See a finished navy suit styled with a dark crew-neck top in a full-length S.T Tailor showroom photograph.",
    photos: [
      ["/media/2026/12/st-tailor-navy-suit-dark-crew-neck-showroom-portrait.webp", "Two people at the S.T Tailor showroom, one wearing an open navy suit over a dark crew-neck top.", "Hai người đứng trong nhà may S.T Tailor, một người mặc suit navy mở vạt bên ngoài áo cổ tròn tối màu."]
    ],
    details: [
      ["Look at the whole outfit", "Xem tỷ lệ của cả bộ", "From the shoulders to the trouser hems, the navy cloth gives the outfit one continuous colour. With the jacket open, the dark top creates a narrow break at the centre. Check the outfit from a few steps back to judge where the jacket hem and trouser crease fall.", "Từ vai đến gấu quần, vải navy tạo một đường màu liền mạch. Khi mở áo khoác, áo trong tối tạo một khoảng hẹp ở giữa. Hãy lùi lại vài bước để xem vị trí lai áo và đường ly quần trong tổng thể."],
      ["Bring the intended top", "Mang theo áo trong dự định mặc", "Try the jacket over the top you expect to wear most. A crew neck changes the amount of cloth visible between the lapels, and its thickness matters when the jacket is fastened.", "Hãy thử áo khoác với chiếc áo trong bạn thường định phối. Áo cổ tròn thay đổi phần vải nhìn thấy giữa đôi ve, còn độ dày của áo trong ảnh hưởng đến cảm giác khi cài khuy."]
    ],
    related: ["/du-an/buoi-thu-suit-navy/", "/san-pham/suit-navy-mot-hang-khuy/", "/quy-trinh-thu-do/"]
  },
  {
    id: "suit-toi-mau-ca-vat-do-ben-bo-nuoc",
    route: "/du-an/suit-toi-mau-ca-vat-do-ben-bo-nuoc/",
    album: "tuxedo", section: "client-work", includeReferencedPhotos: true,
    labels: ["A dark suit and red tie after dusk", "Suit tối màu phối cà vạt đỏ lúc lên đèn"],
    summary: ["In an evening waterfront portrait, a white shirt and red tie frame the lapels of a dark suit. Light from the waterfront catches the shoulders, while the darker background lets the colour at the collar stand out.", "Trong ảnh chân dung bên bờ nước lúc lên đèn, sơ mi trắng và cà vạt đỏ làm nổi đôi ve của bộ suit tối màu. Ánh đèn chiếu lên phần vai, còn nền tối giúp màu ở cổ áo nổi rõ."],
    description: "See a dark suit worn with a white shirt and red tie in an evening waterfront portrait, with guidance on judging contrast after dusk.",
    photos: [
      ["/media/2026/12/st-tailor-dark-suit-red-tie-evening-waterfront-portrait.webp", "Person in a dark suit, white shirt and red tie holding flowers beside a lit waterfront at night.", "Người mặc suit tối màu, sơ mi trắng và cà vạt đỏ, cầm bó hoa bên bờ nước lúc lên đèn."]
    ],
    details: [
      ["Contrast after dark", "Độ tương phản khi lên đèn", "The white collar catches the light and separates the red tie from the dark lapels. If an event continues after sunset, compare the intended shirt and tie under daylight and warm indoor lighting before you make your choice.", "Cổ sơ mi trắng bắt sáng và tách sắc đỏ của cà vạt khỏi đôi ve sẫm màu. Nếu sự kiện kéo dài sau khi trời tối, hãy so sơ mi và cà vạt dự định mặc dưới ánh sáng tự nhiên và đèn trong nhà tông ấm trước khi chọn."],
      ["How the upper body reads in a portrait", "Đường nét phần thân trên trong ảnh chân dung", "A jacket’s shoulder and lapel line matter when a portrait is framed above the knee. Try a sample photograph at your fitting to see whether the collar and tie remain in proportion with the jacket.", "Đường vai và ve áo hiện rõ khi ảnh chân dung lấy khung hình trên đầu gối. Hãy thử chụp một ảnh trong buổi thử để xem cổ áo và cà vạt có cân đối với áo khoác không."]
    ],
    related: ["/du-an/suit-le-phuc-navy/", "/san-pham/suit-den-ve-chu-k/", "/dich-vu/suit-may-do/"]
  },
  {
    id: "mat-tien-le-thanh-ton", route: "/du-an/mat-tien-nha-may-le-thanh-ton/", album: "showroom", section: "client-work",
    labels: ["The Lê Thánh Tôn showroom from the street", "Mặt tiền nhà may trên đường Lê Thánh Tôn"],
    summary: ["Street photographs show S.T Tailor’s first-floor windows, projecting signs and slatted frontage in daylight and after dusk.", "Ảnh từ đường phố cho thấy ô cửa tầng một, các biển hiệu nhô ra và mặt tiền nan gỗ của S.T Tailor ban ngày lẫn lúc lên đèn."],
    description: "See the street approach to S.T Tailor in Tân Định, from its first-floor windows and brass-coloured lettering to the sign above the pavement.",
    photos: [
      ["le-thanh-ton-shopfronts-at-dusk", "Street-level view of the lit storefronts on Lê Thánh Tôn with the S.T Tailor window above.", "Góc đường Lê Thánh Tôn lúc lên đèn, với ô cửa S.T Tailor ở tầng trên."],
      ["tall-showroom-frontage-at-dusk", "Vertical view of the building and lit first-floor tailoring display at dusk.", "Góc dọc tòa nhà lúc chạng vạng, thấy gian trưng bày may đo sáng đèn ở tầng một."],
      ["tailoring-sign-approach-from-pavement", "Pavement approach to the showroom, with the projecting bespoke tailoring sign and neighbouring awnings.", "Lối tiếp cận từ vỉa hè, với bảng may đo nhô ra cạnh các mái hiên."],
      ["tailoring-sign-over-street-level-window", "Upward view from the pavement beside the glass shopfront below S.T Tailor.", "Góc nhìn lên từ vỉa hè bên cửa kính ở tầng trệt phía dưới S.T Tailor."],
      ["tailoring-vest-sign-from-below", "Daylight close-up of the hanging waistcoat-shaped tailoring sign seen from below.", "Cận cảnh ban ngày của bảng hiệu hình áo ghi-lê nhìn từ dưới lên."],
      ["projecting-tailoring-crest", "Side view of the projecting tailoring sign and its bracket on the exterior wall.", "Góc nghiêng bảng hiệu may đo và giá đỡ gắn trên tường ngoài."],
      ["daylight-showroom-building-from-across-street", "The first-floor showroom balcony and street-level windows seen from across Lê Thánh Tôn.", "Ban công tầng một và các cửa kính tầng trệt nhìn từ phía đối diện đường Lê Thánh Tôn."],
      ["tailoring-lettering-on-wooden-slats", "S.T Tailor lettering across the slatted first-floor facade seen from pavement level.", "Dòng chữ S.T Tailor trên mặt tiền nan gỗ tầng một nhìn từ vỉa hè."],
      ["le-thanh-ton-pavement-tailoring-sign-at-night", "The bespoke tailoring sign and waistcoat emblem above the lit Lê Thánh Tôn pavement at night.", "Bảng hiệu may đo và biểu tượng ghi-lê phía trên vỉa hè Lê Thánh Tôn lúc lên đèn."]
    ],
    details: [
      ["Find the first-floor showroom", "Nhận ra nhà may ở tầng một", "Look for the tailoring lettering across the slatted frontage above the street-level shops. The projecting signs are easier to see from the pavement. Use the entrance photos on Contact to locate the stairs after you reach 258 Lê Thánh Tôn.", "Hãy tìm dòng chữ may đo trên mặt tiền nan gỗ phía trên các cửa hàng tầng trệt. Biển hiệu nhô ra dễ thấy hơn khi đứng trên vỉa hè. Khi đến số 258 Lê Thánh Tôn, xem ảnh lối vào ở trang Liên hệ để tìm cầu thang."]
    ],
    related: ["/du-an/mat-tien-nha-may-le-thanh-ton/tu-loi-di-den-cua-phong-thu/", "/lien-he/", "/du-an/khong-gian-trung-bay-le-thanh-ton/", "/cham-soc-khach-hang/chuan-bi-khi-can-ho-tro-di-lai/"]
  },
  {
    id: "trung-bay-le-thanh-ton", route: "/du-an/khong-gian-trung-bay-le-thanh-ton/", album: "showroom", section: "client-work",
    labels: ["Inside the Lê Thánh Tôn showroom", "Bên trong nhà may trên đường Lê Thánh Tôn"],
    summary: ["Follow the garment rails from the showroom entrance to the fitting area. The displays bring finished jackets, shirts and shoes into view at different heights.", "Theo dãy giá treo từ cửa nhà may đến khu vực thử đồ. Áo khoác, sơ mi và giày hoàn thiện được trưng bày ở nhiều độ cao."],
    description: "Tour the S.T Tailor showroom in Ho Chi Minh City through photographs of the garment rails, dress forms, shoe shelves and fitting area.",
    photos: [
      ["showroom-light-jackets-under-brass-rail", "Light jackets under the upper brass rail, with the darker garments above in view.", "Các áo khoác sáng dưới thanh đồng, phía trên là hàng trang phục tối màu."],
      ["black-jacket-beside-white-shirt-display", "A black evening jacket and a white shirt displayed on separate tailoring forms.", "Áo lễ phục đen và sơ mi trắng trưng bày trên hai ma-nơ-canh riêng."],
      ["rail-of-jackets-along-textured-wall", "Tailored jackets on two levels along the textured showroom wall.", "Áo khoác may đo treo trên hai tầng giá dọc theo tường vân nổi."],
      ["showroom-aisle-toward-curtains-and-chair", "View along the garment rail towards the curtain and chair in the showroom.", "Góc dọc giá treo trang phục hướng về rèm và ghế trong nhà may."],
      ["rust-and-neutral-tailored-garments", "A rust-coloured garment beside pale jackets on the showroom rail.", "Trang phục màu đỏ gạch cạnh các áo khoác sáng trên giá trưng bày."],
      ["showroom-garment-rail-and-purple-patterned-sleeve", "A purple patterned sleeve in the foreground of a showroom rail holding blue, ivory and rust-coloured garments.", "Tay áo tím có họa tiết ở tiền cảnh, phía sau là giá treo trang phục xanh, trắng ngà và đỏ gạch."],
      ["evening-and-ivory-jackets-on-forms", "Ivory and dark evening jackets on forms beside a pair of brown shoes.", "Áo khoác trắng ngà và áo lễ phục tối trên ma-nơ-canh cạnh đôi giày nâu."],
      ["showroom-waistcoat-emblem-and-gold-lettering", "The black waistcoat emblem and gold S.T Tailor lettering mounted on a showroom wall.", "Biểu tượng ghi-lê đen và dòng chữ S.T Tailor màu vàng gắn trên tường nhà may."]
    ],
    details: [
      ["Compare the whole outfit", "Đối chiếu tổng thể trang phục", "A jacket on a form lets you compare the lapel and shoulder alongside the shirt. Looking from farther away brings in the trouser line and the balance of the whole outfit. Bring the footwear you plan to use if you also want to check the length of your trousers.", "Áo khoác trên ma-nơ-canh giúp nhìn ve và đường vai cùng với sơ mi. Lùi lại một chút để quan sát đường quần và sự cân đối của cả bộ. Nếu muốn kiểm tra chiều dài quần, hãy mang đôi giày dự định sử dụng."],
      ["See colour at garment scale", "Xem màu sắc trên trang phục", "The purple sleeve in front of the rail shows how a repeating motif reads across a piece larger than a swatch. View a cloth at arm’s length and again next to the pieces you plan to wear. The ivory, rust and blue garments behind the sleeve give you several colours to compare under the same light.", "Tay áo tím trước giá treo cho thấy họa tiết lặp lại trông thế nào trên một mảng vải lớn hơn mẫu thử. Hãy nhìn vải từ khoảng cách một cánh tay rồi đặt cạnh những món đồ dự định phối. Các trang phục trắng ngà, đỏ gạch và xanh phía sau cho phép bạn so màu dưới cùng một nguồn sáng."]
    ],
    related: ["/du-an/mat-tien-nha-may-le-thanh-ton/", "/du-an/thu-vien-vai/", "/chon-vai-may-do/so-sanh-vai-duoi-anh-sang/", "/quy-trinh-thu-do/"]
  },
  {
    id: "mau-vai-va-co-so-mi", route: "/du-an/ke-mau-vai-va-co-so-mi/", album: "cloth", section: "craft-and-style",
    labels: ["Cloth books and shirt-collar samples", "Sách mẫu vải và mẫu cổ sơ mi"],
    summary: ["Cloth books and an open swatch card show how fabrics can be compared before choosing a shirt collar.", "Sách mẫu vải và thẻ mẫu mở cho thấy cách so sánh chất vải trước khi chọn cổ sơ mi."],
    description: "Browse cloth books and a woven swatch, then see how to compare shirt collars at a fitting in the S.T Tailor showroom.",
    photos: [
      ["suiting-cloth-books-on-recessed-shelf", "Rows of cloth sample books in different colours on the recessed shelf.", "Các sách mẫu vải nhiều màu đặt liền nhau trên kệ âm."],
      ["woven-cloth-sample-and-book-covers", "Fabric books alongside an open blue sample card and a roll of light cloth.", "Sách mẫu vải đặt cạnh thẻ mẫu xanh đang mở và cuộn vải sáng."],
      ["fabric-focus-collection-archive-cover", "S.T Tailor Fabric Focus cover introducing a featured cloth collection.", "Bìa Fabric Focus của S.T Tailor với dòng chữ Giới thiệu một dòng vải nổi bật."]
    ],
    details: [
      ["Compare cloth and collar together", "So sánh vải và cổ áo cùng nhau", "Hold a swatch next to your intended jacket or shirt, then look at both in daylight. When choosing a shirt collar, place the example under the jacket lapels and check the space around the neck with the intended tie or an open top button.", "Đặt mẫu vải cạnh áo khoác hoặc sơ mi dự định phối rồi quan sát cả hai dưới ánh sáng ban ngày. Khi chọn cổ sơ mi, đặt mẫu dưới ve áo khoác và xem khoảng trống quanh cổ khi đeo cà vạt hoặc mở khuy trên cùng."]
    ],
    related: ["/du-an/thu-vien-vai/", "/chon-vai-may-do/vai-len-y/", "/du-an/chi-tiet-so-mi-may-do/"]
  },
  {
    id: "phoi-so-mi-va-ao-le-phuc", route: "/san-pham/so-mi-trang-va-ao-le-phuc-den/", album: "tuxedo", section: "suits-and-jackets",
    labels: ["White shirt and black evening jacket", "Sơ mi trắng và áo lễ phục đen"],
    summary: ["A white shirt and dark trousers on a form show the base of a formal outfit. A closer sleeve photograph shows how the pale cuff appears under a black jacket.", "Sơ mi trắng và quần tối trên ma-nơ-canh thể hiện lớp nền của bộ lễ phục. Ảnh cận phần tay cho thấy măng sét sáng lộ dưới áo khoác đen."],
    description: "See how a white shirt, black trousers and an evening jacket work together. Check the cuff and the shoulder line before a formal fitting.",
    photos: [
      ["white-formal-shirt-and-trousers-side-view", "Side view of a white formal shirt tucked into black trousers on a dress form.", "Góc nghiêng sơ mi lễ phục trắng sơ vin cùng quần tây đen trên ma-nơ-canh."],
      ["black-evening-sleeve-and-white-cuff", "Black evening jacket sleeve with a white shirt cuff visible below the dark button row.", "Tay áo lễ phục đen để lộ măng sét trắng bên dưới hàng khuy tối màu."]
    ],
    details: [
      ["Keep the shirt cuff visible", "Quan sát phần măng sét lộ ra", "Try the shirt and the jacket together. With both arms resting at your sides, compare the visible band of shirt cuff on each arm, then bend your elbows. The cuff should move freely beneath the jacket sleeve.", "Hãy thử sơ mi và áo khoác cùng nhau. Khi thả hai tay, so phần măng sét lộ ra ở mỗi bên, sau đó gập khuỷu tay. Măng sét cần cử động thoải mái dưới tay áo khoác."]
    ],
    related: ["/san-pham/tuxedo-den-ve-sam/", "/san-pham/so-mi-le-phuc-xep-ly/", "/cam-nang-may-do/kiem-tra-phom-suit/"]
  },
  {
    id: "ao-khoac-xanh-tren-phom", route: "/san-pham/ao-khoac-xanh-tren-ma-no-canh/", album: "suits", section: "suits-and-jackets",
    labels: ["Blue jackets from front to profile", "Áo khoác xanh từ chính diện đến góc nghiêng"],
    summary: ["Blue jackets on dress forms show different front fastenings, lapel shapes and ways to style a pale shirt.", "Các áo khoác xanh trên ma-nơ-canh cho thấy sự khác biệt về hàng khuy, dáng ve và cách phối sơ mi sáng màu."],
    description: "Compare blue tailored jackets shown straight on and in profile, with single- and double-breasted fronts, light shirts and pocket-square styling.",
    photos: [
      ["blue-double-breasted-jacket-three-quarter-on-form", "Three-quarter view of a blue double-breasted jacket and white shirt on a dress form.", "Góc ba phần tư áo khoác xanh hai hàng khuy và sơ mi trắng trên ma-nơ-canh."],
      ["blue-jacket-with-yellow-square-close-front", "Front of a blue jacket with a yellow pocket square and an open-collar white shirt.", "Thân trước áo khoác xanh phối khăn túi ngực vàng và sơ mi trắng mở cổ."],
      ["blue-jacket-angled-shoulder-with-yellow-square", "Three-quarter view of the blue jacket with its shoulder, sleeve, pale blue tie and yellow pocket square visible.", "Góc ba phần tư của áo khoác xanh, thấy rõ vai áo, tay áo, cà vạt xanh nhạt và khăn túi ngực vàng."],
      ["blue-jacket-with-white-shirt-in-profile", "Side view of a dark blue jacket over a white shirt on the showroom form.", "Góc nghiêng áo khoác xanh đậm phối sơ mi trắng trên ma-nơ-canh."],
      ["blue-jacket-with-white-shirt-and-welt", "Front view of a dark blue jacket and white shirt, with the chest welt and cuffs visible.", "Mặt trước áo khoác xanh đậm và sơ mi trắng, thấy miệng túi ngực cùng măng sét."]
    ],
    details: [
      ["Look at the shoulder from the side", "Quan sát đường vai từ bên hông", "The frontal photographs show the distance between the lapels and the chest welt. The side photographs show how the sleeve falls from the shoulder. Compare both views before deciding how defined you want the shoulder to look on your own jacket.", "Ảnh chính diện cho thấy khoảng cách giữa ve áo và miệng túi ngực. Ảnh nghiêng thể hiện cách tay áo rủ xuống từ vai. Hãy so cả hai góc trước khi chọn mức độ rõ nét cho đường vai áo của mình."]
    ],
    related: ["/san-pham/blazer-xanh-hai-hang-khuy/", "/san-pham/suit-navy-mot-hang-khuy/", "/du-an/phom-ao-khoac/"]
  },
  {
    id: "ao-khoac-tong-sang-tren-phom", route: "/san-pham/ao-khoac-tong-sang/", album: "suits", section: "suits-and-jackets",
    labels: ["Light-coloured jacket details", "Chi tiết áo khoác tông sáng"],
    summary: ["Pale cloth brings the front fastening, lapel edges and stitching into view. See a jacket on a form and the cloth close up.", "Vải sáng làm rõ hàng khuy trước, mép ve và đường may. Xem áo trên ma-nơ-canh và ảnh cận chất vải."],
    description: "See how a light-coloured tailored jacket shows its lapel edge, tonal fastening and fabric surface in close-up photographs.",
    photos: [
      ["ivory-jacket-quarter-view-by-curtain", "Side angle of an ivory jacket with a tonal shirt near the dark showroom curtain.", "Góc nghiêng áo khoác màu ngà cùng sơ mi đồng tông cạnh rèm tối."],
      ["pale-jacket-front-button-stitched-edge", "Close view of a pale jacket’s front fastening, lapel edge and weave.", "Cận khuy thân trước, mép ve và vân dệt trên áo khoác sáng màu."]
    ],
    details: [
      ["Check pale cloth in the intended light", "Xem vải sáng dưới ánh sáng phù hợp", "Look at the jacket upright as well as in a close photograph. A light surface makes the shape of the front and the tonal buttons easier to see. For a daylight occasion, bring the shirt or top you intend to wear and compare the shades side by side.", "Hãy xem cả dáng áo thẳng đứng lẫn ảnh cận. Mặt vải sáng giúp nhìn rõ dáng thân trước và khuy đồng tông. Nếu mặc ban ngày, mang theo sơ mi hoặc áo trong dự định phối để so hai sắc độ cạnh nhau."]
    ],
    related: ["/san-pham/ao-khoac-mau-nga/", "/san-pham/ao-khoac-mau-cat-tui-dap/", "/san-pham/suit-trang-nga-quan-ong-rong/"]
  },
  {
    id: "ao-khoac-tu-dung-den-ngoi", route: "/du-an/thu-ao-khoac-tu-dung-den-ngoi/", album: "fitting", section: "fittings",
    labels: ["A fitting from standing to sitting", "Thử áo khoác khi đứng và khi ngồi"],
    summary: ["Showroom photographs capture clients turning, checking cuffs or sitting while discussing cloth. Each position reveals something different about the fit.", "Ảnh tại nhà may ghi lại khách xoay người, kiểm tra măng sét hoặc ngồi trao đổi về vải. Mỗi tư thế cho thấy một khía cạnh khác của phom đồ."],
    description: "See client fittings at S.T Tailor in standing, seated and side views. Compare jacket fronts, sleeve movement and the trouser line.",
    photos: [
      ["navy-blazer-fitting-hand-in-trouser-pocket", "Standing client in a navy blazer and grey trousers with both hands in the trouser pockets.", "Khách đứng trong blazer navy và quần xám, hai tay đặt trong túi quần."],
      ["navy-blazer-fitting-waist-and-lower-sleeve", "Client with one hand at the front of his navy blazer and the other arm lowered beside grey trousers.", "Khách đặt một tay trước blazer navy, tay còn lại buông dọc bên quần xám."],
      ["navy-blazer-fitting-shoulder-in-profile", "Client turns in a navy blazer to check sleeve and shoulder from the side.", "Khách xoay người trong blazer navy để quan sát tay và vai áo từ bên hông."],
      ["navy-blazer-fitting-forward-reach", "Side view of a client reaching forward to check sleeve movement in a navy blazer.", "Góc nghiêng khách đưa tay ra trước để thử độ thoải mái của tay blazer navy."],
      ["navy-blazer-seated-with-cloth-at-table", "Client in a navy blazer leans towards cloth samples on a small showroom table.", "Khách mặc blazer navy nghiêng người xem mẫu vải trên bàn nhỏ tại nhà may."],
      ["plum-blazer-open-collar-front-portrait", "Client standing in a plum blazer over a patterned open-collar shirt.", "Khách đứng trong blazer màu mận phối sơ mi họa tiết mở cổ."],
      ["plum-blazer-full-length-cuff-check", "Full-length photograph of a client checking the sleeve of a plum blazer with pale trousers.", "Ảnh toàn thân khách kiểm tra tay blazer màu mận khi phối quần sáng."],
      ["plum-blazer-side-view-in-showroom-chair", "Seated profile of a client in a plum blazer, light trousers and dark shoes.", "Góc nghiêng khách ngồi trong blazer màu mận, quần sáng và giày tối."],
      ["navy-suit-striped-tie-standing-gesture", "A client in a dark suit and striped tie raises a hand while standing at the fitting.", "Khách mặc suit tối và cà vạt sọc giơ một tay khi đứng thử đồ."],
      ["blue-double-breasted-blazer-side-fitting", "Side portrait of a client wearing a blue double-breasted blazer with grey trousers.", "Chân dung nghiêng khách mặc blazer xanh hai hàng khuy cùng quần xám."],
      ["white-open-collar-shirt-and-trouser-stance", "Client in an open-collar white shirt and dark trousers stands in the showroom aisle.", "Khách mặc sơ mi trắng mở cổ và quần tối, đứng giữa lối đi nhà may."],
      ["deep-green-suit-straight-rear-fitting", "Rear view of a client standing in a deep green suit in the showroom.", "Khách đứng trong bộ suit xanh lá đậm tại nhà may, nhìn từ phía sau."],
      ["plum-jacket-front-pin-adjustment", "Tailor checks the fastening and front drape of a plum jacket on a standing client.", "Thợ may kiểm tra vị trí khuy và độ rủ thân trước áo khoác màu mận trên người khách."]
    ],
    details: [
      ["Move as you normally do", "Cử động như khi mặc hằng ngày", "Stand naturally first, then sit or reach the way you would when wearing the jacket. The tailor can look for tension at the shoulder, sleeve and front fastening while you describe what you feel. Bring the shirt and trousers you expect to wear most often with the piece.", "Trước tiên hãy đứng tự nhiên, rồi ngồi hoặc đưa tay như khi thực sự mặc áo. Thợ may có thể quan sát độ căng ở vai, tay và vị trí cài khuy khi bạn mô tả cảm giác. Hãy mang theo sơ mi và quần bạn thường dự định phối cùng áo."]
    ],
    related: ["/quy-trinh-thu-do/", "/du-an/chi-tiet-phong-thu-do/", "/cam-nang-may-do/kiem-tra-phom-suit/"]
  },
  {
    id: "co-ao-va-mang-set-so-mi-da-gap", route: foldedShirtsAndTrousersRoute, album: "shirts-trousers", section: "craft-and-style",
    labels: ["Collars and cuffs on folded shirts", "Cổ áo và măng sét sơ mi gấp gọn"],
    summary: ["With the shirts folded on the worktable, you can see the points of the collar and the checks inside the collar and cuff.", "Khi sơ mi được gấp gọn trên bàn, bạn có thể nhìn rõ hai chóp lá cổ và lớp vải ca rô bên trong cổ áo và măng sét."],
    storyLabels: ["Shirt cuffs and trouser creases", "Măng sét sơ mi và ly quần tây"],
    storySummary: ["Folded shirts and trousers reveal details that can be easy to miss in wear, from a blue check inside a white cuff to a pressed trouser crease.", "Khi gấp sơ mi và quần tây, bạn dễ thấy những chi tiết ít để ý lúc mặc, từ lớp vải ca rô xanh trong măng sét trắng đến đường ly trên ống quần."],
    description: "Look closely at folded S.T Tailor shirts and trousers, including a checked inner collar, blue checks inside a white cuff and a pressed trouser crease.",
    photos: [
      ["white-shirt-dark-trousers-on-worktable", "Folded white shirt and dark trousers laid side by side on a worktable.", "Sơ mi trắng và quần tối đã gấp, đặt cạnh nhau trên bàn làm việc."],
      ["folded-pale-shirt-on-navy-surface", "Pale folded shirt with a pointed collar and cuff against a navy surface.", "Sơ mi sáng gấp gọn với cổ nhọn và măng sét trên nền navy."],
      ["folded-shirt-and-checked-collar-overhead", "Overhead view of a folded pale shirt with a checked inner collar and cuff laid across the front.", "Góc từ trên xuống của sơ mi sáng gấp gọn, cổ trong ca rô và măng sét đặt ngang thân."],
      ["shirt-cuff-buttonhole-and-tonal-buttons", "A fine blue check shows inside the folded white cuff beside two pale shirt buttons.", "Mặt trong măng sét trắng gấp lại để lộ vải ca rô xanh nhỏ cạnh hai khuy sơ mi sáng màu."]
    ],
    details: [
      ["Decide where contrast belongs", "Chọn vị trí dùng chi tiết tương phản", "A contrast detail can sit discreetly inside the collar or appear on the cuff at the wrist. If you like a restrained effect, try the shirt with the jacket and check which details show when you wear them together.", "Chi tiết tương phản có thể nằm kín trong cổ hoặc hiện ở măng sét nơi cổ tay. Nếu thích cách phối tiết chế, hãy mặc thử sơ mi cùng áo khoác để xem chi tiết nào lộ ra khi phối cả hai."]
    ],
    related: ["/du-an/chi-tiet-so-mi-may-do/", "/du-an/ben-trong-cap-quan-tay/", "/san-pham/quan-tay-xanh-xam-xep-ly/"]
  },
  {
    id: "so-mi-trang-va-mau-kem", route: "/du-an/chi-tiet-so-mi-may-do/so-mi-trang-va-mau-kem/", album: "shirts-trousers", section: "craft-and-style",
    labels: ["White and cream shirts with checked trim", "Sơ mi trắng và màu kem phối vải ca rô"],
    summary: ["Seen from the front, these two folded shirts show how checked fabric frames the inside of a pointed collar. On the cream shirt, the folded cuff leaves a narrow line of dark trim beside the pale buttons.", "Hai chiếc sơ mi gấp gọn được chụp chính diện để thấy rõ phần vải ca rô ở mặt trong cổ nhọn. Trên chiếc sơ mi màu kem, măng sét gấp để lộ một đường viền sẫm cạnh hàng khuy sáng."],
    description: "Compare white and cream shirts from the S.T Tailor photo archive. See the checked collar trim, button colour and cuff finish.",
    photos: [
      ["cream-shirt-checked-inner-collar-front", "Front view of a folded cream shirt with a checked inner collar, pale buttons and narrow dark trim at the cuff.", "Ảnh chính diện sơ mi màu kem gấp gọn, có mặt trong cổ ca rô, khuy sáng và viền sẫm ở măng sét."],
      ["/media/2026/09/st-tailor-gallery-duk-9905.jpg", "Folded white shirt with blue checks inside the collar and one cuff laid across the front on navy cloth.", "Sơ mi trắng gấp trên nền xanh navy, có vải ca rô xanh ở mặt trong cổ và một măng sét đặt ngang thân trước."]
    ],
    details: [
      ["See where the pattern shows", "Xem họa tiết lộ ra ở đâu", "Fasten the top button, then open it while looking in a mirror. Checked fabric along the inner collar becomes more visible as the collar opens. If you wear the shirt with a tie, check the collar again with your usual knot.", "Hãy cài khuy trên cùng rồi mở ra khi soi gương. Lớp vải ca rô ở mặt trong hiện rõ hơn khi cổ mở. Nếu thường đeo cà vạt, hãy thử lại với kiểu thắt nút bạn hay dùng."],
      ["Compare the two shades in daylight", "So hai màu dưới ánh sáng tự nhiên", "Hold the shirting and buttons against the jacket you plan to wear. Compare them by a window, then under indoor light. At the fitting, turn back the cuff to see how much of the inner fabric shows when the sleeve is rolled.", "Đặt vải sơ mi và khuy cạnh chiếc áo khoác dự định mặc. Hãy so màu cạnh cửa sổ rồi xem lại dưới đèn trong nhà. Khi thử áo, lật măng sét để xem lớp vải bên trong hiện ra nhiều hay ít lúc xắn tay."]
    ],
    related: ["/du-an/chi-tiet-so-mi-may-do/", "/san-pham/so-mi-trang-vien-ca-ro/", "/cam-nang-may-do/chon-co-ao-so-mi/", "/cam-nang-may-do/chon-mang-set-so-mi/", "/chon-vai-may-do/chon-vai-may-so-mi/"]
  },
  {
    id: "lot-vang-tu-tren-phom", route: "/san-pham/ao-khoac-navy-lot-vang/mat-trong-tren-ma-no-canh/", album: "jacket-craft", section: "suits-and-jackets",
    labels: ["Navy jacket lining on the dress form", "Mặt lót áo khoác navy trên ma-nơ-canh"],
    summary: ["See the navy jacket on a form from the front and side, then look inside to see where the gold lining meets the navy facings and pocket openings.", "Xem áo khoác navy trên ma-nơ-canh từ góc chính diện và góc nghiêng, rồi quan sát vị trí lót vàng tiếp giáp nẹp navy và miệng túi ở mặt trong."],
    description: "Compare the S.T Tailor navy jacket laid flat with its inside-out view on a dress form. See the gold lining, dark facings and pockets.",
    photos: [
      ["navy-jacket-flat-with-glimpse-of-gold", "Overhead view of a navy jacket with a strip of gold lining visible at the front.", "Góc từ trên xuống áo khoác navy, lộ một dải lót vàng ở thân trước."],
      ["gold-lining-label-and-pocket-from-below", "Low-angle view of the label and pocket welt against the jacket’s gold lining.", "Góc thấp thấy nhãn và viền túi trên lớp lót vàng của áo khoác."],
      ["navy-jacket-gold-lining-straight-on-form", "Straight-on view of the navy jacket turned inside out, showing both gold-lined fronts.", "Mặt trước áo khoác navy lộn mặt trong trên ma-nơ-canh, thấy hai vạt lót vàng."],
      ["navy-jacket-profile-lapel-and-cuff", "Profile of the navy jacket showing the gold lapel stitch, flap pocket and four dark cuff buttons.", "Góc nghiêng áo khoác navy, thấy chỉ vàng trên ve, túi nắp và bốn khuy tay sẫm màu."],
      ["navy-two-button-jacket-pale-shirt-on-form", "Front of the navy jacket over a pale shirt, showing its two buttons and two different pocket finishes.", "Mặt trước áo khoác navy phối sơ mi sáng, thấy hai khuy và hai kiểu túi khác nhau."]
    ],
    cover: 2,
    details: [
      ["Follow the lining around the pocket", "Quan sát lớp lót quanh miệng túi", "On the inside-out jacket, the two fronts can be compared side by side. The navy facing separates the outside cloth from the gold lining. Check the height and depth of your inside pockets with the jacket on, when your hand can reach them naturally.", "Khi lộn áo, có thể so hai vạt trong cạnh nhau. Nẹp navy ngăn vải ngoài với lớp lót vàng. Hãy kiểm tra độ cao và độ sâu của túi trong khi mặc áo để biết tay có thể với tới thoải mái hay không."],
      ["Read the outside from two angles", "Quan sát mặt ngoài từ hai góc", "From the front, compare the flap pocket and the jetted pocket below the two buttons. The side view brings the dark cuff buttons and the gold lapel stitch into clearer view.", "Từ phía trước, so túi nắp với túi viền bên dưới hàng hai khuy. Ở góc nghiêng, các khuy tay sẫm màu và đường chỉ vàng trên ve hiện rõ hơn."]
    ],
    related: ["/san-pham/ao-khoac-navy-lot-vang/", "/san-pham/ao-khoac-navy-lot-vang/ve-ao-hai-khuy-va-tui-trong/", "/cam-nang-may-do/chon-lot-ao-khoac/"]
  },
  {
    id: "tui-trong-va-khuy-tay", route: "/du-an/duong-cat-va-chi-tiet-may/tui-trong-va-khuy-tay/", album: "jacket-craft", section: "craft-and-style",
    labels: ["Inside pockets, facings and sleeve buttons", "Túi trong, nẹp áo và khuy tay"],
    summary: ["Close photographs show where pocket welts, labels and jacket facings meet linings in different colours and prints.", "Ảnh cận cho thấy vị trí viền túi, nhãn và nẹp áo tiếp giáp những lớp lót khác nhau về màu và họa tiết."],
    description: "Explore close photographs of S.T Tailor jacket construction, including patterned lining, contrasting pocket welts and dark sleeve buttons.",
    photos: [
      ["patterned-blue-lining-pocket-and-fastening", "Dark blue patterned lining with a gold-trimmed inside pocket and dark fastening.", "Lót xanh đậm có hoa văn, túi trong viền vàng và khuy tối màu."],
      ["blue-lining-welt-and-inside-tag", "Angled view of the gold-trimmed pocket welt and a pale interior label on blue lining.", "Góc nghiêng miệng túi viền vàng và nhãn sáng trên lớp lót xanh."],
      ["blue-lined-jacket-open-white-shirt", "Jacket opened over a white shirt to show the patterned blue lining and tailor’s label.", "Áo khoác mở vạt ngoài sơ mi trắng, để lộ lót xanh hoa văn và nhãn nhà may."],
      ["light-jacket-bold-printed-lining", "Light jacket laid open with a multicoloured printed lining across the interior.", "Áo khoác sáng trải mở, để lộ lớp lót in nhiều màu bên trong."],
      ["light-jacket-three-button-sleeve", "Light sleeve with three dark buttons in a close view of the cuff.", "Cận măng sét của tay áo sáng màu với ba khuy tối."],
      ["pale-jacket-front-fastening-and-cuff-buttons", "Pale jacket laid open with the dark cuff and front buttons in view, above a glimpse of printed lining.", "Áo khoác sáng trải mở, thấy khuy tay và khuy thân tối màu phía trên một phần lớp lót in."],
      ["light-jacket-laid-flat-lapels-and-shirt", "Light jacket laid flat, with the notch lapels and shirt collar visible together.", "Áo khoác sáng trải phẳng, thấy cả ve chữ K và cổ sơ mi."],
      ["light-jacket-inner-facing-fold", "Close-up of overlapping pale cloth and the folded inner facing of a light jacket.", "Cận các lớp vải sáng chồng lên nhau và nếp gập nẹp trong của áo khoác."],
      ["pale-jacket-inside-welt-and-black-label", "Pale jacket lining with a welt pocket and black S.T Tailor label.", "Lớp lót áo khoác sáng với túi viền và nhãn S.T Tailor màu đen."]
    ],
    details: [
      ["Inspect the places you will use", "Xem kỹ những vị trí thường dùng", "Look at how the pocket opening meets the lining and check what fits inside before agreeing on placement. On the outside, compare the scale and colour of the sleeve buttons with the front fastening. Small details read differently against pale cloth and dark cloth.", "Hãy xem cách miệng túi tiếp giáp lớp lót và thử để vật dụng vào trước khi chốt vị trí túi. Ở mặt ngoài, so kích thước và màu khuy tay với khuy thân trước. Chi tiết nhỏ hiện ra khác nhau trên vải sáng và vải tối."]
    ],
    related: ["/du-an/duong-cat-va-chi-tiet-may/", "/cam-nang-may-do/chon-lot-ao-khoac/", "/san-pham/ao-khoac-navy-lot-vang/mat-trong-tren-ma-no-canh/"]
  },
  {
    id: "suit-nga-quan-ong-rong", route: "/san-pham/suit-trang-nga-quan-ong-rong/", album: "womenswear", section: "womenswear",
    labels: ["Ivory suit with wide-leg trousers", "Suit trắng ngà phối quần ống rộng"],
    summary: ["A full-length view against a warm studio backdrop shows an ivory notch-lapel jacket and matching wide-leg trousers. A red layer is visible at the neckline.", "Góc nhìn toàn thân trên phông nền tông ấm cho thấy áo khoác trắng ngà ve chữ K và quần ống rộng đồng màu. Một phần áo đỏ hiện ở đường cổ."],
    description: "Explore an ivory S.T Tailor suit with a one-button notch-lapel jacket, flap pockets and wide-leg trousers, with fitting notes on layers and hems.",
    photos: [
      ["ivory-suit-wide-trousers-full-length", "Ivory notch-lapel jacket with matching wide-leg trousers and a red neckline accent on a dress form.", "Áo khoác trắng ngà ve chữ K phối quần ống rộng đồng màu và điểm đỏ ở đường cổ trên ma-nơ-canh."]
    ],
    details: [
      ["Balance the jacket and trouser lengths", "Cân đối chiều dài áo và quần", "The wide legs create a continuous pale line below the jacket. Try the outfit with your intended shoes to judge how close the trouser hems sit to the floor. Compare the full silhouette with the jacket fastened and open before the final fitting.", "Ống rộng tạo một đường sáng liên tục bên dưới áo khoác. Hãy thử cùng đôi giày dự định mang để xem gấu quần cách sàn bao nhiêu. Trước lần thử cuối, hãy so dáng cả bộ khi cài khuy và khi mở vạt."],
      ["See how the jacket closes", "Quan sát phom khi cài áo khoác", "The notch lapels frame a small triangle of red above one matching ivory button. Below it, the two flap pockets sit on either side of the curved jacket fronts. Bring your own inner layer to the fitting and check how the neckline looks at eye level. Sit down and stand again to see how the front settles over the trousers.", "Hai ve chữ K ôm lấy một khoảng đỏ hình tam giác phía trên khuy trắng ngà đồng màu. Bên dưới, hai túi nắp nằm hai bên vạt áo cong. Hãy mang chiếc áo trong dự định mặc đến buổi thử để xem đường cổ ở ngang tầm mắt. Ngồi xuống rồi đứng lên để quan sát thân trước áo rủ thế nào trên quần."],
      ["Check the pale cloth in daylight", "Xem vải sáng dưới ánh sáng tự nhiên", "The warm background makes the ivory tone easy to see. If you are choosing a similar cloth, hold it against the planned lining and inner layer in daylight. Move from the mirror to the window and check how much the layers show through. This is especially useful if you expect to wear the suit outdoors or in photographs.", "Phông nền tông ấm giúp thấy rõ sắc trắng ngà. Nếu chọn vải tương tự, hãy đặt mẫu lên lớp lót và áo trong dự kiến dưới ánh sáng tự nhiên. Từ gương, bước đến gần cửa sổ để xem các lớp bên dưới hiện rõ đến mức nào. Bước này đặc biệt hữu ích nếu bạn sẽ mặc suit ngoài trời hoặc khi chụp ảnh."]
    ],
    related: ["/san-pham/suit-trang-nga-quan-ong-rong/phoi-ao-va-quan-roi/", "/dich-vu/quan-tay-may-do/quan-tay-nu/", "/dich-vu/trang-phuc-nu/", "/san-pham/suit-nu-trang/", "/san-pham/ao-khoac-tong-sang/", "/cam-nang-may-do/thu-suit-nu-voi-ao-trong/", "/du-an/thu-quan-ong-rong-nu/", "/du-an/thu-vien-vai/phoi-len-y-va-lua-viet/"]
  },
  {
    id: "ao-khoac-than-chi-nhin-nghieng", route: "/san-pham/ao-khoac-than-chi-phoi-so-mi-hong/goc-nghieng-tai-showroom/", album: "suits", section: "suits-and-jackets",
    labels: ["Charcoal jacket in two showroom profiles", "Hai góc nghiêng áo khoác than chì tại nhà may"],
    summary: ["Photographed from opposite sides, the charcoal jacket shows the shoulder, sleeve and hem. The second view brings the pale shirt and geometric tie into view.", "Hai ảnh chụp từ hai phía cho thấy vai, tay và lai áo khoác than chì. Ở góc thứ hai, có thể thấy sơ mi sáng và cà vạt họa tiết hình học."],
    description: "Compare two showroom profiles of the S.T Tailor charcoal jacket with a pale shirt and geometric tie. See the shoulder, sleeve buttons and flap pocket.",
    photos: [
      ["charcoal-jacket-showroom-side-silhouette", "Side profile of the charcoal jacket on a form, with cuff buttons and hem in view.", "Góc nghiêng áo khoác than chì trên ma-nơ-canh, thấy hàng khuy tay và lai áo."],
      ["charcoal-jacket-pale-shirt-showroom-profile", "Opposite showroom profile of the charcoal jacket, with the pale shirt, patterned tie and flap pocket in view.", "Góc nghiêng đối diện của áo khoác than chì tại nhà may, thấy sơ mi sáng, cà vạt họa tiết và túi nắp."]
    ],
    cover: 1,
    details: [
      ["Read the sleeve from the side", "Xem dáng tay áo từ bên hông", "Both angles show where the sleeve falls from the shoulder. The cuff buttons give a point of reference near the hem. During a fitting, let the arm rest at your side before comparing how the sleeve and jacket front sit together.", "Cả hai góc đều cho thấy tay áo rủ xuống từ vai. Hàng khuy tay giúp xác định vị trí gần gấu tay. Khi thử, hãy thả tay tự nhiên rồi quan sát tay áo và thân trước nằm cạnh nhau ra sao."]
    ],
    related: ["/san-pham/ao-khoac-than-chi-phoi-so-mi-hong/", "/du-an/phoi-ca-vat-hoa-tiet/", "/cam-nang-may-do/kiem-tra-phom-suit/"]
  }
];

export const rawPhotoCollections = [...collections, foldedTrouserDetails].map(({ id, route, album, labels, summary, photos, includeReferencedPhotos }) => ({
  id, route, album, labels, summary, photos, includeReferencedPhotos
}));

export const rawPhotoStories = collections.map(({ route, section, description, cover, details, related, storyLabels, storySummary }) => ({
  route, section, description, cover, details, related, labels: storyLabels, summary: storySummary
}));
