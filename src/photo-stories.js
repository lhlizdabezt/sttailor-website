import { portfolioCollections, portfolioStories } from "./portfolio-stories.js";
import { garmentCollections, garmentStories } from "./garment-collections.js";
import { commissionCollections, commissionStories } from "./commission-stories.js";
import { novemberPhotoCollections, novemberPhotoStories } from "./november-photo-stories.js";
import { rawPhotoCollections, rawPhotoStories } from "./raw-photo-collections.js";
import { fittingDetailCollections, fittingDetailsRoute, fittingDetailStories } from "./fitting-detail-stories.js";
import { showroomDetailCloseUps, showroomDetailCollections, showroomDetailStories } from "./showroom-detail-bundles.js";
import { decemberShirtCloseUps, decemberShirtCollections, decemberShirtStories, standCollarAndShoulder } from "./december-shirt-stories.js";
import { decemberClothAndSuitCollections, decemberClothAndSuitStories } from "./december-cloth-and-suit-stories.js";
import { decemberGarmentCollections, decemberGarmentStories } from "./december-garment-studies.js";
import { jacketPhotoCollections, jacketPhotoStories } from "./jacket-photo-studies.js";
import { decemberStillCollections, decemberStillStories } from "./december-still-studies.js";
import { pairingCollections, pairingStories } from "./showroom-pairings.js";
import { collectionPhotos, collectionStories } from "./collection-studies.js";
import { heritagePhotos, heritageStories } from "./heritage-studies.js";
import { detailPhotos, detailStories } from "./detail-studies.js";
import { craftPhotos, craftStories } from "./craft-studies.js";
import { tailoringPhotos, tailoringStories } from "./tailoring-studies.js";
import { showroomPhotos, showroomStories } from "./showroom-collection.js";
import { garmentDetailPhotos, garmentDetailStories } from "./garment-details.js";
import { clothBookPhotos, clothBookStories } from "./cloth-books.js";
import { studioCollections, studioStories } from "./studio-studies.js";
import { gallerySeriesMoves } from "./gallery-albums.js";

const blazer = "/san-pham/blazer-xanh-hai-hang-khuy/";
const navyBlazer = "/du-an/phoi-blazer-xanh-navy/";
const navySuit = "/san-pham/suit-navy-mot-hang-khuy/";
const plum = "/san-pham/blazer-mau-man/";
const greyJacket = "/san-pham/ao-khoac-xam-ve-chu-k/";
const fittingRoom = "/du-an/chi-tiet-phong-thu-do/";
const navyFitting = "/du-an/buoi-thu-suit-navy/";
const paleGrey = "/du-an/buoi-thu-suit-xam-nhat/";
const threePiece = "/du-an/suit-ba-manh-xam-bac/";
const dress = "/san-pham/dam-mau-dao-theu-la/";
const crimson = "/san-pham/ao-khoac-den-lot-do/";
const greenSuitFitting = "/du-an/thu-suit-xanh-la-dam/";
const shortSleeveShirt = "/san-pham/so-mi-xanh-nhat-tay-ngan/";
const lightGreyNotchSuit = "/san-pham/suit-xam-nhat-ve-chu-k/";
const whiteStandCollarShirt = "/san-pham/so-mi-trang-co-dung/";
const lilacPatternedBlouse = "/san-pham/ao-tim-nhat-hoa-tiet/";
const tealSetFitting = "/du-an/thu-trang-phuc-xanh-co-vit/";
const thaiGreyJacket = "/du-an/ao-khoac-xam-cua-anh-thai/";
const thaiGreyJacketCrop = "/media/2026/09/st-tailor-gallery-client-charcoal-suit.jpg";

export const photoCollections = [
  ...jacketPhotoCollections,
  ...decemberGarmentCollections,
  ...decemberClothAndSuitCollections,
  ...decemberShirtCollections,
  ...showroomDetailCollections,
  ...fittingDetailCollections,
  {
    id: "anh-thai-ao-khoac-xam", route: thaiGreyJacket, album: "appointments",
    labels: ["Thái’s grey jacket", "Áo khoác xám của anh Thái"],
    summary: ["Thái, a Vietnamese client based in Germany, wears a textured grey jacket over a black roll-neck. Three showroom photographs show the jacket from the front and side, standing and seated. A detail crop brings the sleeve and trouser pleat closer.", "Anh Thái, một khách hàng người Việt sinh sống tại Đức, phối áo khoác xám có vân với áo cổ lọ đen. Ba ảnh tại nhà may ghi lại góc chính diện và góc nghiêng khi anh đứng và ngồi. Ảnh cận cho thấy rõ hơn tay áo và ly quần."],
    photos: [
      ["thai-grey-jacket-seated", "Thái seated in a textured grey notch-lapel jacket and black roll-neck, with one foot on the stool rung.", "Anh Thái ngồi mặc áo khoác xám có vân, ve chữ K và áo cổ lọ đen, một chân đặt trên thanh ngang của ghế."],
      ["thai-grey-jacket-standing-profile", "Full-length side view of Thái in a grey jacket, dark cuffed trousers and black lace-up shoes.", "Góc nghiêng toàn thân anh Thái mặc áo khoác xám, quần tối màu lai lật và giày đen buộc dây."],
      ["thai-grey-jacket-three-quarter", "Thái looks down in an open grey jacket, with sleeve buttons and a front trouser pleat visible.", "Anh Thái nhìn xuống khi mặc áo khoác xám mở vạt, để lộ hàng khuy tay áo và ly trước của quần."],
      [thaiGreyJacketCrop, "Detail of Thái’s open grey jacket, black roll-neck and front trouser pleat.", "Ảnh cận áo khoác xám mở vạt, áo cổ lọ đen và ly trước quần của anh Thái."]
    ]
  },
  {
    id: "mau-vai-xam-va-xanh-navy", route: thaiGreyJacket, album: "cloth",
    labels: ["Grey and navy cloth swatches", "Mẫu vải xám và xanh navy"],
    summary: ["Open cloth books show shades from pale grey to charcoal and navy. Compare the samples side by side to see their undertones and texture.", "Các sổ mẫu mở ra với nhiều sắc độ, từ xám nhạt đến xám than và xanh navy. Đặt các mẫu cạnh nhau để thấy rõ sắc độ và bề mặt vải."],
    photos: [
      ["grey-and-navy-cloth-books", "Overhead view of open cloth books with grey, navy and charcoal swatches on a wooden table.", "Góc nhìn từ trên xuống các sổ mẫu vải mở trên bàn gỗ, với mẫu màu xám, xanh navy và xám than."]
    ]
  },
  ...rawPhotoCollections,
  ...novemberPhotoCollections,
  {
    id: "so-mi-trang-co-dung", route: whiteStandCollarShirt, album: "shirts-trousers",
    includeReferencedPhotos: true, fitGalleryImageWidth: true,
    labels: ["White stand-collar shirt", "Sơ mi trắng cổ đứng"],
    summary: ["A white long-sleeved shirt with a low stand collar, tonal buttons and a softly curved hem, seen from the front and side on a dress form.", "Sơ mi trắng tay dài với cổ đứng thấp, khuy cùng tông và lai cong nhẹ, nhìn từ phía trước và bên hông trên ma-nơ-canh."],
    photos: [
      ["white-stand-collar-shirt-front", "White shirt on a dress form, with a low stand collar, tonal front buttons and a curved hem.", "Sơ mi trắng trên ma-nơ-canh, có cổ đứng thấp, hàng khuy cùng tông và lai cong nhẹ."],
      ["/media/2026/12/st-tailor-white-shirt-hem-and-open-cuff-in-profile.webp",
        "Side view of a white shirt with a curved hem and an open cuff falling slightly below it.",
        "Nhìn nghiêng sơ mi trắng, măng sét để mở buông thấp hơn một chút so với đường lai cong."]
    ]
  },
  {
    id: "ao-tim-nhat-hoa-tiet", route: lilacPatternedBlouse, album: "womenswear",
    labels: ["Lilac patterned blouse", "Áo tím nhạt họa tiết"],
    summary: ["A lilac blouse with looping motifs, a short neckline opening and full sleeves gathered into cuffs.", "Áo tím nhạt với họa tiết uốn lượn, đường xẻ ngắn ở cổ và tay áo rộng thu về măng sét."],
    photos: [
      ["lilac-patterned-long-sleeve-blouse", "Lilac blouse on a hanger, with looping motifs, a split neckline and gathered sleeve cuffs.", "Áo tím nhạt trên móc treo, có họa tiết uốn lượn, cổ xẻ và tay áo nhún vào măng sét."]
    ]
  },
  {
    id: "thu-trang-phuc-xanh-co-vit", route: tealSetFitting, album: "fitting",
    labels: ["Fitting a dark teal two-piece set", "Thử bộ trang phục xanh cổ vịt"],
    summary: ["Front and side views of a dark teal button-front shirt and matching trousers during a showroom fitting.", "Góc chính diện và góc nghiêng của áo cài khuy xanh cổ vịt đậm cùng quần đồng bộ trong buổi thử tại showroom."],
    photos: [
      ["dark-teal-matching-set-fitting-front", "Front view of a client in a dark teal button-front shirt with pale collar trim and matching trousers.", "Góc chính diện khách mặc áo cài khuy xanh cổ vịt đậm, cổ viền sáng, cùng quần đồng bộ."],
      ["dark-teal-matching-set-fitting-side", "Side view of the dark teal outfit, showing the sleeve, shirt hem and fall of the trousers.", "Góc nghiêng bộ trang phục xanh cổ vịt đậm, thấy rõ tay áo, lai áo và độ rủ của quần."]
    ]
  },
  {
    id: "suit-xam-nhat-ve-chu-k", route: lightGreyNotchSuit, album: "suits",
    labels: ["Light grey notch-lapel suit", "Suit xám nhạt ve chữ K"],
    summary: ["A light grey two-piece suit with notch lapels and contrasting front pocket styles. One photograph shows the jacket with its matching trousers, and the other isolates the jacket’s construction.", "Bộ suit hai mảnh xám nhạt với ve chữ K và hai kiểu túi thân trước. Một ảnh chụp áo cùng quần đồng bộ, ảnh còn lại cho thấy rõ cấu tạo thân trước áo khoác."],
    photos: [
      ["light-grey-notch-lapel-suit-with-trousers", "Light grey notch-lapel jacket hanging with matching trousers and pale front buttons.", "Áo khoác xám nhạt ve chữ K với khuy sáng màu, treo cùng quần đồng bộ."],
      ["light-grey-notch-lapel-jacket-front-pocket-detail", "Front of the light grey jacket with curved shaping seams, a flap pocket and a jetted pocket.", "Thân trước áo khoác xám nhạt với đường may tạo dáng cong, một túi có nắp và một túi viền không nắp."]
    ]
  },
  {
    id: "thu-suit-xanh-la-dam", route: greenSuitFitting, album: "fitting",
    labels: ["Fitting a deep green suit", "Thử suit xanh lá đậm"],
    summary: ["Front, angled and rear views of a deep green suit with a matching waistcoat, followed by a portrait with a garment bag at S.T Tailor.", "Các góc chính diện, góc nghiêng và góc sau của bộ suit xanh lá đậm có ghi-lê đồng màu, cùng ảnh chụp với túi đựng trang phục tại S.T Tailor."],
    photos: [
      ["deep-green-suit-fitting-front", "Full-length front view of a deep green suit and matching waistcoat worn over a white crew-neck shirt.", "Ảnh toàn thân chính diện bộ suit xanh lá đậm có ghi-lê đồng màu phối áo cổ tròn trắng."],
      ["deep-green-suit-fitting-angle", "Angled view of the deep green suit showing the jacket lapel, sleeve and jacket length.", "Góc nghiêng bộ suit xanh lá đậm, thấy ve áo, tay áo và chiều dài áo khoác."],
      ["deep-green-suit-fitting-back", "Rear view of the deep green suit as the client faces the showroom mirror.", "Góc sau bộ suit xanh lá đậm khi khách quay về phía gương trong showroom."],
      ["showroom-tailoring-garment-bag", "Two people hold a brown garment bag in the S.T Tailor showroom after the fitting.", "Hai người cầm túi đựng trang phục màu nâu tại showroom S.T Tailor sau buổi thử."]
    ]
  },
  {
    id: "so-mi-xanh-nhat-tay-ngan", route: shortSleeveShirt, album: "shirts-trousers",
    labels: ["Light blue short-sleeve shirt", "Sơ mi xanh nhạt tay ngắn"],
    summary: ["An open collar, short sleeves and softly lustrous light blue cloth, photographed with beige shorts at the showroom.", "Cổ áo mở, tay ngắn và vải xanh nhạt ánh nhẹ, chụp cùng quần short màu be tại showroom."],
    photos: [
      ["light-blue-short-sleeve-shirt-front", "Three-quarter front of a light blue short-sleeve shirt with an open collar and visible front buttons.", "Góc ba phần tư từ trước của sơ mi xanh nhạt tay ngắn, thấy cổ mở và hàng khuy trước."],
      ["light-blue-short-sleeve-shirt-right-profile", "Right-side profile of the light blue shirt, showing the sleeve edge and untucked hem above beige shorts.", "Góc nhìn từ bên phải của sơ mi xanh nhạt, thấy mép tay áo và lai thả ngoài quần short be."],
      ["light-blue-short-sleeve-shirt-left-profile", "Left-side profile of the light blue shirt with the wearer’s arm relaxed, showing how the cloth drapes at the side.", "Góc nhìn từ bên trái của sơ mi xanh nhạt khi người mặc thả lỏng tay, thấy độ rủ của vải ở thân bên."]
    ]
  },
  {
    id: "blazer-xanh-hai-hang-khuy", route: blazer, album: "suits",
    labels: ["Blue double-breasted blazer", "Blazer xanh hai hàng khuy"],
    summary: ["A blue blazer with peak lapels, worn with an open white collar and grey trousers.", "Blazer xanh ve nhọn, phối sơ mi trắng mở cổ và quần xám."],
    photos: [
      ["double-breasted-blue-blazer-portrait", "Three-quarter portrait in a blue double-breasted blazer over an open-collar white shirt.", "Chân dung góc ba phần tư với blazer xanh hai hàng khuy và sơ mi trắng mở cổ."],
      ["double-breasted-blue-blazer-profile", "Side view of the blue blazer, showing the shoulder and the angle of the peak lapel.", "Blazer xanh nhìn nghiêng, thấy rõ đường vai và góc ve nhọn."],
      ["double-breasted-blue-blazer-grey-trousers", "Full-length view of the blue blazer with grey trousers and black shoes.", "Ảnh toàn thân với blazer xanh, quần xám và giày đen."]
    ]
  },
  {
    id: "phoi-blazer-xanh-navy", route: navyBlazer, album: "appointments",
    labels: ["A client’s navy blazer", "Blazer xanh navy của khách hàng"],
    summary: ["A navy blazer, open-collar white shirt and grey trousers, photographed standing and seated at the showroom.", "Blazer xanh navy, sơ mi trắng mở cổ và quần xám, chụp lúc đứng và ngồi tại showroom."],
    photos: [
      ["navy-blazer-client-standing", "Client standing in a navy blazer, grey trousers and brown leather shoes.", "Khách đứng trong blazer xanh navy, quần xám và giày da nâu."],
      ["navy-blazer-client-profile", "Profile of the client, showing the blazer’s shoulder, sleeve and side line.", "Khách nhìn nghiêng, cho thấy đường vai, tay và thân bên của blazer."],
      ["navy-blazer-fastening", "Close view of the client’s hands at the front fastening of the navy blazer.", "Cận cảnh tay khách đặt ở phần cài khuy của blazer xanh navy."],
      ["navy-blazer-client-at-table", "Client leaning forward at a small showroom table in a navy blazer.", "Khách mặc blazer xanh navy, hơi nghiêng người về phía bàn nhỏ tại showroom."],
      ["/media/2026/09/st-tailor-gallery-duk-9807.jpg", "Seated portrait in the navy blazer, with grey trousers and crossed legs.", "Chân dung ngồi bắt chéo chân trong blazer xanh navy và quần xám."]
    ]
  },
  {
    id: "suit-navy-mot-hang-khuy", route: navySuit, album: "suits",
    labels: ["Single-breasted navy suit", "Suit xanh navy một hàng khuy"],
    summary: ["A single-breasted navy suit with a white shirt, diagonally striped tie and white pocket square.", "Suit xanh navy một hàng khuy, phối sơ mi trắng, cà vạt sọc chéo và khăn túi ngực trắng."],
    photos: [
      ["navy-single-breasted-suit-portrait", "Client in a navy suit with one hand in his pocket, a striped tie and a white pocket square.", "Khách mặc suit xanh navy, một tay trong túi, phối cà vạt sọc và khăn túi ngực trắng."],
      ["navy-single-breasted-suit-front", "Front view of the navy suit with the client’s hand beside the jacket button.", "Mặt trước suit xanh navy, tay khách đặt cạnh khuy áo khoác."],
      ["navy-single-breasted-suit-cuff", "Client looks down while adjusting the cuff of the navy suit.", "Khách nhìn xuống khi chỉnh cổ tay áo suit xanh navy."],
      ["navy-single-breasted-suit-fastening", "Client checks the front fastening, with the white pocket square still visible.", "Khách kiểm tra phần cài khuy mặt trước, vẫn thấy khăn túi ngực trắng."]
    ]
  },
  {
    id: "blazer-mau-man", route: plum, album: "suits",
    labels: ["Plum blazer", "Blazer màu mận"],
    summary: ["A plum blazer worn with a patterned shirt and light trousers, shown from standing and seated positions.", "Blazer màu mận phối sơ mi họa tiết và quần sáng màu, qua các góc đứng và ngồi."],
    photos: [
      ["plum-blazer-client-portrait", "Standing portrait in a plum blazer, patterned open-collar shirt and light trousers.", "Chân dung đứng với blazer màu mận, sơ mi họa tiết mở cổ và quần sáng."],
      ["plum-blazer-profile", "Three-quarter profile showing the open collar and the shoulder of the plum blazer.", "Góc nghiêng ba phần tư cho thấy cổ sơ mi mở và đường vai blazer màu mận."],
      ["plum-blazer-cuff", "Client looks down towards his cuff while wearing the plum blazer.", "Khách mặc blazer màu mận và nhìn xuống phía cổ tay áo."],
      ["plum-blazer-seated-crossed-legs", "Seated client crosses his legs, showing the pale trousers and dark shoes beneath the plum blazer.", "Khách ngồi bắt chéo chân, để lộ quần sáng và giày tối dưới blazer màu mận."],
      ["plum-blazer-seated", "Client seated near the window with the plum jacket open over a patterned shirt.", "Khách ngồi gần cửa kính, mở blazer màu mận để lộ sơ mi họa tiết."]
    ]
  },
  {
    id: "ao-khoac-xam-ve-chu-k", route: greyJacket, album: "jacket-craft",
    labels: ["Grey notch-lapel jacket", "Áo khoác xám ve chữ K"],
    summary: ["The grey jacket is photographed over a white spread-collar shirt, with close views of the lapel and buttons.", "Áo khoác xám được chụp cùng sơ mi trắng cổ mở rộng, kèm ảnh cận ve áo và hàng khuy."],
    photos: [
      ["grey-jacket-on-form", "Grey jacket and white spread-collar shirt on a tailoring form.", "Áo khoác xám và sơ mi trắng cổ mở rộng trên ma-nơ-canh."],
      ["grey-jacket-lapel-and-collar", "Close view of the grey notch lapel and its buttonhole below the white collar.", "Cận ve chữ K màu xám và khuyết ve bên dưới cổ sơ mi trắng."],
      ["grey-jacket-sleeve-buttons", "Row of dark buttons at the grey jacket cuff, beside the outer pocket.", "Hàng khuy tối ở cổ tay áo khoác xám, cạnh túi ngoài."],
      ["grey-jacket-front-fastening", "Two dark buttons and a welt pocket on the grey jacket front.", "Hai khuy tối và túi viền ở mặt trước áo khoác xám."]
    ]
  },
  {
    id: "chi-tiet-phong-thu-do", route: fittingRoom, album: "fitting",
    labels: ["Inside the fitting room", "Bên trong phòng thử đồ"],
    summary: ["Tailor’s chalk, a gold pocket square and views from the side show different checks made during fittings.", "Phấn may, khăn túi ngực vàng và góc nhìn nghiêng cho thấy những bước kiểm tra khác nhau khi thử đồ."],
    photos: [
      ["fitting-waistcoat-shoulder-check", "Tailor checking the shoulder of a dark waistcoat over a pale shirt.", "Thợ may kiểm tra vai áo ghi-lê tối màu mặc ngoài sơ mi sáng."],
      ["/media/2026/09/st-tailor-client-shoulder-fitting.jpg", "Tailor’s hand marking the edge of the armhole on a dark garment over a pink shirt.", "Tay thợ may đánh dấu mép vòng nách trang phục tối màu trên sơ mi hồng."],
      ["fitting-dark-suit-gold-pocket-square", "Hands adjust a gold pocket square on a dark suit over a yellow shirt.", "Chỉnh khăn túi ngực vàng trên suit tối màu phối sơ mi vàng."],
      ["fitting-dark-jacket-side", "Side view of a dark jacket while its front is adjusted.", "Góc nghiêng áo khoác tối màu trong lúc chỉnh thân trước."],
      ["fitting-dark-suit-portrait", "Client in a dark suit standing near the showroom entrance.", "Khách mặc suit tối màu đứng gần lối vào showroom."]
    ]
  },
  {
    id: "buoi-thu-suit-navy", route: navyFitting, album: "fitting",
    labels: ["A navy suit at its fitting", "Thử phom suit xanh navy"],
    summary: ["A navy suit over a dark crew-neck shirt, with views of the lapel adjustment, side profile and sleeve buttons.", "Suit xanh navy phối áo cổ tròn tối màu, qua các góc chỉnh ve, thử nghiêng và cận khuy tay áo."],
    photos: [
      ["navy-suit-fitting-portrait", "Client wearing a navy suit over a dark crew-neck shirt beside the tailor.", "Khách mặc suit xanh navy với áo cổ tròn tối màu, đứng cạnh thợ may."],
      ["navy-suit-lapel-adjustment", "Tailor’s hands adjusting the navy jacket lapel at the chest.", "Tay thợ may chỉnh ve áo khoác xanh navy ở ngực."],
      ["navy-suit-fitting-profile", "Tailor examines the jacket’s side as the client turns.", "Thợ may quan sát thân bên áo khoác khi khách xoay người."],
      ["navy-suit-sleeve-buttons", "Close-up of the row of navy jacket sleeve buttons.", "Cận cảnh hàng khuy tay áo khoác xanh navy."]
    ]
  },
  {
    id: "ghi-chep-phom-xam-nhat", route: paleGrey, album: "fitting",
    labels: ["Fitting notes in pale grey", "Ghi chép buổi thử suit xám nhạt"],
    summary: ["The sleeveless fitting jacket shows the shoulder and jacket length clearly. Blue chalk marks remain on the lapel.", "Áo thử chưa tra tay giúp quan sát đường vai và độ dài thân áo. Dấu phấn xanh vẫn còn trên ve."],
    photos: [
      ["pale-grey-fitting-full-length", "Full-length view of a client in a pale grey fitting jacket and trousers with a straw hat.", "Ảnh toàn thân khách đội mũ cói, thử áo khoác và quần xám nhạt."],
      ["pale-grey-fitting-side-profile", "Side view of the open armhole and jacket hem as the tailor faces the client.", "Góc nghiêng cho thấy vòng nách chưa tra tay và lai áo khi thợ may đứng đối diện khách."],
      ["pale-grey-fitting-shoulder-line", "Tailor checks the shoulder from behind while the client holds the jacket fronts together.", "Thợ may kiểm tra đường vai từ phía sau khi khách giữ hai vạt áo khép lại."],
      ["pale-grey-fitting-chalk-lapel", "Blue tailor’s chalk on the pale grey lapel beside the client’s hands.", "Dấu phấn may xanh trên ve xám nhạt, cạnh tay khách."],
      ["pale-grey-fitting-reaching-forward", "The jacket front shifts as the client reaches forward with both arms.", "Thân trước áo chuyển động khi khách đưa cả hai tay về phía trước."],
      ["pale-grey-fitting-holding-fronts", "Client stands holding the pale grey jacket fronts at the waist.", "Khách đứng giữ hai vạt áo xám nhạt ngang eo."]
    ]
  },
  {
    id: "thu-do-qua-chuyen-dong", route: paleGrey, album: "fitting",
    labels: ["At the fitting", "Qua các tư thế khi thử đồ"],
    summary: ["Four views show the jacket at rest, with one arm raised, at the hem and during a turn.", "Bốn góc ghi lại áo khi đứng yên, lúc nâng một tay, ở phần lai và khi xoay người."],
    photos: [
      ["pale-grey-fitting-standing", "Client standing at ease while the tailor observes the shoulder of the fitting jacket.", "Khách đứng thả lỏng để thợ may quan sát đường vai áo thử."],
      ["pale-grey-fitting-hat-adjustment", "Client adjusts his hat with one hand while wearing the pale grey fitting jacket.", "Khách nâng một tay chỉnh mũ trong lúc mặc áo thử xám nhạt."],
      ["pale-grey-fitting-jacket-hem", "Close view of where the jacket hem sits above the pale grey trousers.", "Cận cảnh vị trí lai áo phía trên quần xám nhạt."],
      ["pale-grey-fitting-turn", "Client turns towards the tailor, showing the pale grey jacket from an angle.", "Khách xoay về phía thợ may, để lộ áo khoác xám nhạt từ góc nghiêng."]
    ]
  },
  {
    id: "suit-ba-manh-xam-bac", route: threePiece, album: "suits",
    labels: ["Finished silver-grey three-piece", "Suit ba mảnh xám bạc hoàn thiện"],
    summary: ["Three views record a coordinated jacket, waistcoat and trousers, from the complete outfit to the cloth drape.", "Ba góc ghi lại áo khoác, ghi-lê và quần đồng bộ, từ tổng thể khi mặc đến độ rủ của vải."],
    photos: [
      ["silver-grey-three-piece-front", "Client in a silver-grey three-piece suit, light blue shirt and straw hat.", "Khách mặc suit ba mảnh xám bạc, sơ mi xanh nhạt và mũ cói."],
      ["silver-grey-three-piece-rear", "Rear three-quarter view of the finished jacket and trousers with the client’s arm bent.", "Góc ba phần tư từ sau của áo khoác và quần hoàn thiện khi khách gập tay."],
      ["silver-grey-three-piece-trouser-drape", "Trouser cloth in close-up, showing a pressed crease, fine texture and soft folds.", "Cận vải quần với đường ly ép, bề mặt mịn và nếp rủ nhẹ."]
    ]
  },
  {
    id: "dam-mau-dao-theu-la", route: dress, album: "womenswear",
    labels: ["Peach dress with embroidered leaves", "Đầm màu đào thêu lá"],
    summary: ["Yellow and rust-toned leaves frame the neckline and gather on one side of the skirt.", "Lá thêu vàng và nâu gạch điểm quanh cổ đầm rồi tụ thành cụm dọc một bên thân váy."],
    photos: [
      ["peach-dress-embroidered-leaves", "Full view of a short-sleeved peach dress with embroidered leaves on one side.", "Toàn cảnh đầm màu đào tay ngắn với họa tiết lá thêu dọc một bên."],
      ["peach-dress-neckline-embroidery", "Yellow and rust leaves sit below the rounded neckline of the peach dress.", "Lá vàng và nâu gạch nằm ngay dưới đường cổ tròn của đầm màu đào."],
      ["peach-dress-skirt-embroidery", "Cluster of yellow and rust leaf embroidery follows the skirt.", "Cụm lá thêu vàng và nâu gạch chạy dọc thân váy."],
      ["peach-dress-sleeve-seam", "Close view of the turned sleeve hem and fine stitching on the peach cloth.", "Cận lai tay áo gập vào trong và đường chỉ nhỏ trên nền vải màu đào."]
    ]
  },
  {
    id: "ao-khoac-den-lot-do", route: crimson, album: "jacket-craft",
    labels: ["Black jacket with crimson lining", "Áo khoác đen lót đỏ thẫm"],
    summary: ["A dark outer cloth opens to a crimson lining with birds, blossoms and a welted inside pocket.", "Lớp vải ngoài tối màu mở ra lớp lót đỏ thẫm có họa tiết chim, hoa và túi trong viền."],
    photos: [
      ["black-jacket-crimson-lining", "Crimson lining and dark facing visible inside the opened jacket.", "Lớp lót đỏ thẫm và nẹp màu tối lộ ra khi mở áo khoác."],
      ["black-jacket-crimson-project-front", "Front of the dark jacket with two buttons and a narrow welt pocket.", "Mặt trước áo khoác tối màu với hai khuy và túi viền hẹp."],
      ["black-jacket-lining-reveal", "Hand opens the dark jacket to show the crimson lining beside a pale shirt.", "Tay mở áo khoác tối màu, để lộ lớp lót đỏ thẫm cạnh sơ mi sáng."],
      ["black-jacket-inside-pocket-and-label", "Close-up of a welted inside pocket, S.T Tailor label and red bird-and-flower pattern.", "Cận túi trong viền, nhãn S.T Tailor và họa tiết chim hoa đỏ."]
    ]
  },
  ...portfolioCollections,
  ...garmentCollections,
  ...commissionCollections,
  ...decemberStillCollections,
  ...pairingCollections,
  ...studioCollections,
  ...collectionPhotos,
  ...heritagePhotos,
  ...detailPhotos,
  ...craftPhotos,
  ...tailoringPhotos,
  ...showroomPhotos,
  ...garmentDetailPhotos,
  ...clothBookPhotos
].map((collection) => {
  const album = gallerySeriesMoves.get(collection.id);
  return album ? { ...collection, album, previousAlbum: collection.album } : collection;
});

const stories = [
  {
    route: thaiGreyJacket, section: "client-work",
    title: "Thái’s Tailored Grey Jacket in Ho Chi Minh City | S.T Tailor",
    description: "See how Thái, a Vietnamese client based in Germany, wears a textured grey jacket with a black roll-neck in three S.T Tailor showroom photographs.",
    details: [
      ["Grey over black", "Áo khoác xám phối cổ lọ đen", "The grey cloth has enough texture to stand out against the plain black roll-neck. In the seated portrait, the open jacket frames the knit while the notch lapels keep a clean line across the chest. Dark pleated trousers and black lace-ups carry the same restrained palette through to the hem.", "Vải xám có vân nổi rõ trên nền áo cổ lọ đen trơn. Trong ảnh ngồi, hai vạt áo mở ôm lấy phần áo len bên trong, còn ve chữ K giữ đường nét gọn ở ngực. Quần tối màu có ly trước và giày đen buộc dây tiếp nối bảng màu trầm đến tận lai quần."],
      ["What the side views show", "Chi tiết nhìn từ góc nghiêng", "The full-length profile shows where the jacket ends and how the trouser turn-ups sit above the shoes. In the other standing photograph, the bend of the arm brings the sleeve buttons into view. If you usually wear a jacket over knitwear, bring that layer to your fitting and check how the sleeves and fronts settle after you sit, stand and reach.", "Ảnh nghiêng toàn thân cho thấy vị trí lai áo khoác và cách lai lật của quần nằm trên giày. Trong ảnh đứng còn lại, tay hơi gập nên thấy rõ hàng khuy tay áo. Nếu thường mặc áo khoác ngoài đồ len, hãy mang lớp áo đó đến buổi thử và xem tay áo, hai vạt áo trở về vị trí ra sao sau khi ngồi, đứng và với tay."],
      ["Compare cloth with the layers you wear", "So màu vải với lớp áo bạn thường mặc", 'The swatch photograph gives a separate view of cool greys, charcoal and navy. At a consultation, hold the samples beside the knit or shirt you plan to wear and view them together in daylight and under indoor lights. If you will be in Ho Chi Minh City for a short stay, our <a href="/cam-nang-may-do/thu-do-khi-du-lich/">travel fitting guide</a> explains what to share before you arrive.', 'Ảnh chụp sổ vải cho thấy các tông xám lạnh, xám than và xanh navy. Trong buổi tư vấn, hãy đặt mẫu vải cạnh áo len hoặc sơ mi bạn định phối rồi xem dưới ánh sáng tự nhiên và ánh đèn trong nhà. Nếu chỉ ở TP. Hồ Chí Minh trong thời gian ngắn, <a href="/cam-nang-may-do/thu-do-khi-du-lich/">cẩm nang thử đồ khi đi xa</a> gợi ý những thông tin nên gửi trước khi đến.']
    ],
    related: ["/dich-vu/ao-khoac-may-do/", "/chon-vai-may-do/so-sanh-vai-duoi-anh-sang/", "/cham-soc-khach-hang/tu-van-may-do-tu-xa/"]
  },
  {
    route: whiteStandCollarShirt, section: "shirts-and-trousers",
    title: "White Stand-Collar Shirt | S.T Tailor",
    description: "See a finished white stand-collar shirt by S.T Tailor in Ho Chi Minh City, with tonal buttons, long sleeves and a gently curved hem.",
    details: [
      ["The collar and button front", "Cổ đứng và hàng khuy trước", "A low collar band follows the base of the neck and closes with a single matching button. The other pale buttons run down a straight placket, while the light cloth shows a fine surface texture in the showroom photograph.", "Dải cổ đứng thấp ôm theo chân cổ và cài bằng một khuy cùng tông. Các khuy sáng còn lại nằm dọc nẹp thẳng, còn ảnh chụp tại showroom cho thấy vân mảnh trên mặt vải."],
      ["Cuffs, length and ease", "Măng sét, chiều dài và độ rộng cử động", "The long sleeves end in neat cuffs and the hem curves gently at the sides. At a fitting, fasten the collar and turn your head, then reach forward to check ease across the back. Try the shirt with the trousers you expect to wear so you can choose a hem length for tucking it in or wearing it loose.", "Tay dài kết thúc bằng măng sét gọn, lai áo cong nhẹ về hai bên. Khi thử, hãy cài khuy cổ, quay đầu rồi đưa tay ra trước để kiểm tra độ thoải mái ở lưng áo. Thử cùng chiếc quần định phối để chọn chiều dài lai phù hợp khi sơ vin hoặc mặc thả ngoài."]
    ],
    related: [standCollarAndShoulder, "/dich-vu/so-mi-may-do/", "/san-pham/so-mi-trang-co-mo-rong/", shortSleeveShirt, "/du-an/chi-tiet-so-mi-may-do/"]
  },
  {
    route: lilacPatternedBlouse, section: "womenswear",
    title: "Lilac Patterned Blouse | S.T Tailor",
    description: "Explore a finished lilac blouse by S.T Tailor, with looping motifs, a split neckline and long sleeves gathered into cuffs.",
    details: [
      ["Pattern placement and neckline", "Bố cục hoa văn và đường cổ", "Light, looping motifs run across the front and sleeves. A short opening breaks the neckline at the centre, where a narrow lilac trim follows the edge of the split. When choosing a patterned cloth, hold it at the neckline to see how the scale looks against your shoulders.", "Họa tiết uốn lượn màu sáng trải trên thân trước và tay áo. Cổ áo có đường xẻ ngắn ở giữa, viền tím nhạt chạy dọc mép xẻ. Khi chọn vải có hoa văn, hãy ướm mẫu lên cổ để nhìn rõ tỷ lệ họa tiết so với vai."],
      ["Sleeve fullness and cuffs", "Độ phồng tay áo và măng sét", "The sleeves keep their fullness through the forearm before gathering at the cuffs. If you commission a similar blouse, try it with the skirt or trousers you intend to wear. Check where the hem sits when standing and whether the cuffs feel comfortable as you bend your arms.", "Tay áo giữ độ phồng dọc cẳng tay rồi nhún gọn vào măng sét. Nếu đặt may áo tương tự, hãy thử cùng chân váy hoặc quần dự định phối. Xem lai áo nằm ở đâu khi đứng và măng sét có thoải mái khi gập tay hay không."]
    ],
    related: [`${lilacPatternedBlouse}nep-co-xe-va-khuy/`, `${lilacPatternedBlouse}do-phong-tay-va-mang-set/`, "/dich-vu/trang-phuc-nu/", "/san-pham/ao-khong-tay-sang-mau-hoa-tiet-nho/", dress, "/chon-vai-may-do/"]
  },
  {
    route: tealSetFitting, section: "fittings",
    title: "Dark Teal Two-Piece Fitting | S.T Tailor",
    description: "Compare front and side views of a dark teal shirt and matching trousers during a fitting at S.T Tailor in Ho Chi Minh City.",
    details: [
      ["The shirt and trousers from the front", "Áo và quần qua góc chính diện", "Pale trim traces the open collar above the line of front buttons. The shirt is worn over a crew-neck top, with matching trousers falling straight beneath. The full-length photograph lets you compare the open neckline, the shirt hem and the proportion of the trouser leg.", "Đường viền sáng chạy quanh cổ áo mở, ngay trên hàng khuy trước. Áo mặc ngoài một lớp áo cổ tròn, đi cùng quần đồng màu có ống rủ thẳng. Ảnh toàn thân cho thấy tương quan giữa cổ mở, lai áo và chiều dài ống quần."],
      ["What the side view shows", "Chi tiết có thể xem từ góc nghiêng", "With the client’s arms relaxed, the side view shows where the sleeve ends, how the shirt hangs over the hip and where the trouser hem meets the foot. At your fitting, bring the shoes you plan to wear and take a few steps to check trouser length and ease in motion.", "Khi khách thả lỏng tay, góc nghiêng cho thấy vị trí cửa tay, độ rủ của áo qua hông và điểm lai quần chạm bàn chân. Khi đến thử, hãy mang theo đôi giày dự định phối và đi vài bước để kiểm tra chiều dài quần cùng độ thoải mái khi di chuyển."]
    ],
    related: [`${tealSetFitting}thu-co-ao-va-lop-ao-trong/`, `${tealSetFitting}can-doi-lai-ao-va-cap-quan/`, "/quy-trinh-thu-do/", "/du-an/thu-so-mi-trang-va-quan-toi-mau/", greenSuitFitting, "/dich-vu/quan-tay-may-do/"]
  },
  {
    route: lightGreyNotchSuit, section: "suits-and-jackets",
    title: "Light Grey Notch-Lapel Two-Piece Suit | S.T Tailor",
    description: "Examine a light grey two-piece suit from S.T Tailor in Ho Chi Minh City. See its notch lapels, curved jacket seams, two pocket finishes and matching trousers.",
    details: [
      ["Curved seams and two pocket finishes", "Đường may tạo dáng và hai kiểu túi", "In the front view, the curved seams follow the jacket from the armhole toward the waist. One hip pocket has a flap. The other is finished with a narrow welt and leaves the front line uninterrupted. Pale buttons sit close to the shade of the cloth. The jacket-only image makes these details easier to compare.", "Ở góc chính diện, đường may cong chạy từ vòng nách về eo để tạo dáng cho thân áo. Một túi ngang hông có nắp. Túi bên kia dùng viền hẹp để giữ mặt trước gọn. Khuy sáng gần tông màu vải. Ảnh chụp riêng áo khoác giúp nhìn rõ các chi tiết này."],
      ["Check the jacket and trousers together", "Thử áo khoác cùng quần đồng bộ", "The trousers continue the same light grey below the jacket. Bring the shoes and the shirt or top you intend to wear. With the jacket fastened, check whether the lapels lie flat and the front feels comfortable as you move. With your shoes on, check the trouser hem while standing and after a few steps.", "Quần cùng tông xám nhạt nối tiếp màu của áo khoác. Hãy mang theo giày và sơ mi hoặc áo mặc trong dự định phối. Khi cài khuy, kiểm tra ve có nằm phẳng và thân trước có thoải mái khi cử động hay không. Mang giày rồi xem lại lai quần khi đứng và sau vài bước đi."]
    ],
    related: ["/cam-nang-may-do/chon-suit-hai-manh-ba-manh/", "/san-pham/suit-xam-nhat-hai-hang-khuy/", "/quy-trinh-thu-do/", "/dich-vu/suit-may-do/"]
  },
  {
    route: greenSuitFitting, section: "fittings",
    title: "Deep Green Suit Fitting in Ho Chi Minh City | S.T Tailor",
    description: "See a deep green suit during a fitting at S.T Tailor. Compare the jacket, waistcoat and trouser line from the front, side and back.",
    details: [
      ["Checking the front and back", "Kiểm tra thân trước và thân sau", "From the front, you can see where the jacket ends and how the trousers taper. The angled view makes the lapel and sleeve length easier to compare. In the mirror, check that the collar sits close and that the upper back stays smooth when your arms are relaxed.", "Góc chính diện cho thấy vị trí lai áo và độ thuôn của ống quần. Góc nghiêng giúp quan sát ve áo và chiều dài tay áo. Khi nhìn qua gương, hãy thả lỏng hai tay để kiểm tra cổ áo có ôm sát và phần lưng trên có nằm phẳng hay không."],
      ["Before taking the suit home", "Trước khi nhận bộ suit", "Bring the shirt and shoes you plan to wear so you can check the sleeve opening and how the trouser hem rests on the shoe. At collection, try the jacket and trousers together and mention any spot that still feels tight as you sit or reach. The series ends with a portrait in the showroom holding a garment bag.", "Mang theo sơ mi và giày dự định phối để kiểm tra cửa tay áo và vị trí lai quần trên giày. Khi nhận đồ, hãy thử áo khoác cùng quần và trao đổi nếu có chỗ còn căng khi ngồi hoặc với tay. Bộ ảnh khép lại bằng một tấm chụp cùng túi đựng trang phục tại showroom."]
    ],
    related: [`${greenSuitFitting}thu-voi-ao-co-tron/`, `${greenSuitFitting}thu-phom-quan-nhin-tu-sau/`, navyFitting, "/cam-nang-may-do/kiem-tra-phom-suit/", "/quy-trinh-thu-do/", "/dich-vu/suit-may-do/"]
  },
  {
    route: shortSleeveShirt, section: "shirts-and-trousers",
    title: "Light Blue Short-Sleeve Shirt by S.T Tailor",
    description: "Study a made-to-measure light blue short-sleeve shirt from S.T Tailor, with an open collar, clean button front and a hem worn untucked.",
    details: [
      ["The collar and sleeve line", "Cổ và đường tay áo", "The open collar sits above a row of tonal buttons. Each sleeve ends above the elbow. The two profile photographs show where the sleeve sits against the upper arm and how the fabric falls when the arm hangs naturally.", "Cổ áo mở nằm trên hàng khuy cùng tông. Tay áo kết thúc trên khuỷu tay. Hai góc nghiêng cho thấy vị trí mép tay trên bắp tay và độ rủ của vải khi thả lỏng tay."],
      ["Length when worn untucked", "Chiều dài khi mặc thả ngoài", "The client wears the shirt loose over beige shorts, keeping the full hem visible. At a fitting, raise your arms and sit down to check the sleeve opening and where the hem returns. If you plan to wear the shirt with trousers as well, bring a pair to compare the proportions.", "Khách mặc sơ mi thả ngoài quần short be nên có thể thấy rõ toàn bộ lai áo. Khi thử, hãy nâng tay rồi ngồi xuống để kiểm tra độ rộng cửa tay và vị trí lai sau khi cử động. Nếu định phối thêm với quần dài, hãy mang theo một chiếc để so tỷ lệ."]
    ],
    related: ["/du-an/chi-tiet-so-mi-may-do/", "/san-pham/so-mi-trang-vien-ca-ro/", "/chon-vai-may-do/", "/dich-vu/"]
  },
  {
    route: blazer, section: "suits-and-jackets",
    description: "See how a blue double-breasted blazer with peak lapels pairs with grey trousers and an open white collar at S.T Tailor in Ho Chi Minh City.",
    details: [
      ["A blazer worn as a separate", "Phối blazer với quần khác màu", "The grey trousers contrast with the blue of the blazer, drawing the eye to the two rows of buttons. An open white shirt collar softens the neckline and leaves the peak lapels in view.", "Sắc xám của quần tôn lên màu xanh của blazer và hai hàng khuy phía trước. Cổ sơ mi trắng để mở tạo vẻ thư thái mà vẫn làm nổi bật đôi ve nhọn."],
      ["Checking the fastening", "Kiểm tra vị trí cài khuy", "Try the jacket with the trousers and shirt you plan to wear. Check that the front closes comfortably and that the bottom edge stays level when you move your arms.", "Hãy thử áo khoác cùng chiếc quần và áo sơ mi bạn định mặc. Khi cài khuy, hai vạt áo cần ôm vừa người. Thử cử động tay để xem lai áo có còn ngang đều không."]
    ],
    related: ["/san-pham/suit-navy-hai-hang-khuy/", "/dich-vu/suit-may-do/"]
  },
  {
    route: navyBlazer, section: "client-work",
    description: "A S.T Tailor client shows how a navy blazer sits when standing, fastening the jacket, and sitting. See the full look with grey trousers and leather shoes.",
    details: [
      ["Navy, grey and brown", "Xanh navy, xám và nâu", "The outfit keeps a tailored line with an open collar. Grey trousers and brown leather shoes bring a softer contrast to the dark blazer.", "Tổng thể vẫn gọn gàng khi để cổ sơ mi mở. Quần xám và giày da nâu tạo độ tương phản vừa phải với blazer tối màu."],
      ["The same jacket at rest", "Phom áo khi ngồi", "The seated views show how the sleeve and front crease as the wearer leans forward or crosses his legs. Bring the shirt and trousers you expect to wear most often to the fitting.", "Ảnh ngồi cho thấy nếp tay áo và thân trước khi khách nghiêng người hoặc bắt chéo chân. Khi thử đồ, hãy mang sơ mi và quần bạn thường dự định phối."]
    ],
    related: [`${navyBlazer}thu-tui-quan-cung-ao-khoac/`, blazer, "/du-an/kiem-tra-phom-ao-khoac-khi-ngoi/", "/quy-trinh-thu-do/"]
  },
  {
    route: navySuit, section: "suits-and-jackets",
    description: "Explore S.T Tailor’s single-breasted navy suit with a striped tie and white pocket square. See how the jacket looks at the cuff and fastening.",
    details: [
      ["A considered shirt and tie", "Cách phối sơ mi và cà vạt", "The angled stripes give the tie definition against the white shirt. The narrow line of the pocket square repeats the white without adding another pattern.", "Sọc chéo giúp cà vạt nổi rõ trên nền sơ mi trắng. Mép khăn túi ngực nhắc lại sắc trắng mà vẫn giữ tổng thể tinh gọn."],
      ["Cuff and button in use", "Cổ tay và khuy khi mặc", "The close views show how the sleeve shifts as the client reaches for his cuff and what the front looks like as he fastens it. If you wear a watch, bring it to check clearance at the cuff.", "Ảnh cận cho thấy tay áo thay đổi khi khách chỉnh cổ tay và thân trước khi cài khuy. Nếu thường đeo đồng hồ, hãy mang theo để thử độ rộng ở cổ tay áo."]
    ],
    related: [navyFitting, "/cam-nang-may-do/kiem-tra-phom-suit/"]
  },
  {
    route: plum, section: "suits-and-jackets",
    title: "Plum Tailored Blazer | S.T Tailor",
    description: "See S.T Tailor’s plum blazer styled with a patterned shirt and light trousers. Compare the jacket’s standing and seated silhouettes.",
    details: [
      ["Colour around the face", "Phối màu quanh cổ áo", "The open shirt collar places a small area of pattern between the plum lapels. Pale trousers leave the stronger colour concentrated in the jacket.", "Cổ sơ mi mở để lộ một khoảng họa tiết giữa hai ve áo màu mận. Quần sáng giúp sắc đậm tập trung ở phần blazer."],
      ["Seated fit", "Phom áo khi ngồi", "The two seated photographs show the jacket open and the trousers in different positions. Try sitting during a fitting to see how the waist, jacket front and trouser crease feel together.", "Hai ảnh ngồi ghi lại áo khoác mở vạt với quần ở các tư thế khác nhau. Hãy thử ngồi để cảm nhận đồng thời độ thoải mái ở eo, thân trước áo và đường ly quần."]
    ],
    related: [navyBlazer, "/du-an/kiem-tra-phom-ao-khoac-khi-ngoi/", "/chon-vai-may-do/"]
  },
  {
    route: greyJacket, section: "suits-and-jackets",
    description: "View a S.T Tailor grey jacket on the form, then see its notch lapel, welt pocket, stitched buttonhole and dark front and sleeve buttons in detail.",
    details: [
      ["From collar to lapel", "Từ cổ đến ve áo", "The white spread collar leaves room to see the notch and its stitched buttonhole. The grey weave is easier to read in the closer photographs.", "Cổ sơ mi trắng mở rộng để lộ góc ve và khuyết ve được may chỉn chu. Các ảnh cận cho thấy rõ hơn bề mặt dệt của vải xám."],
      ["Where the buttons sit", "Vị trí hàng khuy", "The dark cuff buttons echo the two front buttons. At your fitting, judge the jacket length and button position together so the front looks balanced over the trousers.", "Khuy tối ở cổ tay hài hòa với hai khuy thân trước. Khi thử, nên xem cùng lúc độ dài áo và vị trí khuy để thân trước cân đối với quần."]
    ],
    related: [crimson, "/chon-vai-may-do/vai-len-y/"]
  },
  {
    route: fittingRoom, section: "fittings",
    description: "Go inside S.T Tailor’s fitting room in Ho Chi Minh City, from chalk at the armhole to checking the jacket’s side and setting a pocket square.",
    details: [
      ["Marks for the next adjustment", "Dấu phấn cho lần chỉnh tiếp theo", "A chalk mark records the point the tailor has checked on the wearer. At the armhole, check whether you can move your arm without pulling the shoulder or jacket front out of place.", "Dấu phấn ghi lại vị trí thợ may vừa kiểm tra trên người mặc. Ở vòng nách, hãy thử cử động tay để xem đường vai và thân trước có bị kéo lệch không."],
      ["The details of a finished look", "Chi tiết hoàn thiện khi phối đồ", "The gold pocket square is adjusted with the shirt and jacket already on. A side view shows how the two front edges sit after the adjustment.", "Khăn túi ngực vàng được chỉnh sau khi khách đã mặc sơ mi và áo khoác. Góc nghiêng cho thấy hai vạt trước nằm thế nào sau khi chỉnh."]
    ],
    related: [fittingDetailsRoute, greenSuitFitting, navyFitting, shortSleeveShirt, "/du-an/trang-phuc-khi-mac/", "/phim-thu-do/"]
  },
  {
    route: navyFitting, section: "fittings",
    description: "Follow a navy suit fitting at S.T Tailor, with the tailor adjusting the lapel and checking the jacket in profile. See the sleeve and button details.",
    details: [
      ["The lapel over a crew neck", "Ve áo trên nền áo cổ tròn", "The dark top makes the two edges of the open navy jacket easy to compare. The tailor sets the lapel with the client standing naturally.", "Áo tối màu bên trong giúp dễ so sánh hai vạt áo xanh navy khi mở. Thợ may chỉnh ve lúc khách đứng tự nhiên."],
      ["The jacket from the side", "Quan sát áo từ bên hông", "Once the client turns, the tailor can see the shoulder, sleeve and fall of the back. The close-up then records the row of dark cuff buttons.", "Khi khách xoay người, thợ may có thể quan sát vai, tay và độ rủ của thân sau. Ảnh cận ghi lại hàng khuy tối ở cổ tay áo."]
    ],
    related: [fittingDetailsRoute, navySuit, greenSuitFitting, "/quy-trinh-thu-do/"]
  },
  {
    route: paleGrey, section: "fittings",
    labels: ["Checking a pale grey suit in motion", "Thử phom suit xám nhạt qua chuyển động"],
    description: "Two photo studies document a pale grey suit fitting at S.T Tailor. See the chalked lapel, open armhole, jacket hem and fit as the client turns and reaches.",
    details: [
      ["Chalk marks and the shoulder line", "Dấu phấn và đường vai", "The fitting jacket has open armholes, so the shoulder and depth of the opening are visible. In the first sequence, blue chalk at the lapel records the area being reviewed. The side view shows the hem with the client standing naturally.", "Vì áo thử chưa tra tay, có thể thấy rõ đường vai và độ sâu vòng nách. Trong loạt đầu, vết phấn xanh trên ve đánh dấu khu vực đang kiểm tra. Góc nghiêng cho thấy vị trí lai áo khi khách đứng tự nhiên."],
      ["Reach, turn and settle", "Đưa tay, xoay người và thả lỏng", "Compare the jacket at rest with the views of the client reaching forward, lifting one hand and turning. The changes at the front edge and hem show why these movements belong in a fitting.", "So sánh áo lúc đứng yên với khi khách đưa tay ra trước, nâng một tay và xoay người. Thay đổi ở mép vạt và lai áo cho thấy lý do nên thử những chuyển động này."]
    ],
    related: [`${paleGrey}dau-phan-tren-ve-ao/`, threePiece, "/du-an/thu-ao-ghi-le-xam-bac/", "/cam-nang-may-do/kiem-tra-phom-suit/"]
  },
  {
    route: threePiece, section: "client-work",
    description: "See a finished silver-grey three-piece suit worn with a light blue shirt at S.T Tailor. Photographs show the jacket from behind and the drape of the trousers.",
    details: [
      ["The finished three-piece", "Bộ suit ba mảnh khi hoàn thiện", "A light blue open-neck shirt sits inside the matching waistcoat and jacket. The full view shows the balance between the layered upper half and the matching trousers.", "Sơ mi xanh nhạt mở cổ nằm bên trong ghi-lê và áo khoác đồng bộ. Góc nhìn toàn thân cho thấy tỷ lệ giữa các lớp áo phía trên và quần cùng màu."],
      ["The back and trouser drape", "Thân sau và độ rủ quần", "With the client’s arm bent, the rear view shows the back seam, shoulder and sleeve folds. A closer view shows a long pressed trouser crease and subtle cloth texture.", "Khi khách gập tay, góc sau cho thấy đường ráp lưng, vai và nếp tay áo. Ảnh cận làm rõ đường ly quần kéo dài và bề mặt vải nhẹ."],
      ["Checking the jacket on the client", "Kiểm tra áo khoác trên người khách", "The tailor checks the shoulder while the client wears the jacket over the waistcoat. The rear view gives a second look at the centre back and hem. The sleeve close-up records the spacing of the dark cuff buttons beside the pocket.", "Thợ may kiểm tra đường vai khi khách mặc áo khoác ngoài ghi-lê. Góc sau giúp quan sát thêm đường giữa lưng và lai áo. Ảnh cận tay áo ghi lại khoảng cách giữa các khuy tối cạnh túi."]
    ],
    related: ["/san-pham/suit-ba-manh-xam-bac/", paleGrey, "/du-an/thu-ao-ghi-le-xam-bac/", "/du-an/chi-tiet-ao-khoac-xam-bac/", "/dich-vu/suit-may-do/", "/cam-nang-may-do/chon-suit-hai-manh-ba-manh/"]
  },
  {
    route: dress, section: "womenswear",
    description: "Explore a short-sleeved peach dress by S.T Tailor, with yellow and rust leaf embroidery at the neckline and skirt, and a close view of the sleeve finish.",
    details: [
      ["Leaves along the neckline and skirt", "Lá thêu dọc cổ và thân váy", "The neckline holds a small group of leaves. The motif gathers again down one side of the skirt, leaving the other side mostly open so the placement is easy to read. The archive photograph shows how that placement looks from farther away.", "Cổ đầm điểm một nhóm lá nhỏ. Họa tiết tụ lại dọc một bên thân váy, chừa khoảng thoáng ở phía còn lại để bố cục rõ ràng. Ảnh lưu trữ cho thấy cách bố trí họa tiết khi nhìn đầm từ xa hơn."],
      ["Checking the sleeve finish", "Kiểm tra đường hoàn thiện tay áo", "The sleeve close-up shows the stitching and folded edge. When planning embroidery on a new commission, try the garment in motion and review the motif placement at the neckline and sleeve before finishing.", "Ảnh cận tay áo cho thấy đường chỉ và mép gập. Khi đặt may đầm thêu, hãy thử cử động và xem lại vị trí họa tiết ở cổ, tay áo trước khi hoàn thiện."]
    ],
    related: [`${dress}bo-cuc-hoa-tiet-theu/`, `${dress}lai-tay-ngan/`, "/san-pham/dam-lua-hong-phan-theu-hoa/", "/dich-vu/trang-phuc-nu/"]
  },
  {
    route: crimson, section: "suits-and-jackets",
    cover: 2,
    description: "See a dark S.T Tailor jacket with crimson bird-and-blossom lining, dark front buttons and a welted inside pocket. Explore options for jacket lining.",
    details: [
      ["The lining inside the jacket", "Lớp lót bên trong áo", "The dark front and pale shirt keep the exterior understated. When the jacket opens, birds and blossoms run across the crimson lining and stop at the dark facing.", "Thân áo tối màu và sơ mi sáng tạo vẻ trang nhã bên ngoài. Khi mở áo, họa tiết chim và hoa hiện ra trên lớp lót đỏ thẫm và dừng ở nẹp tối màu."],
      ["An inside pocket in use", "Vị trí và công dụng túi trong", "The pocket and label show how the pattern meets the internal construction. When choosing lining, check how it feels against your shirt and whether the inside pocket is placed for easy use.", "Túi và nhãn cho thấy vị trí họa tiết tiếp giáp phần kết cấu bên trong. Khi chọn lót, hãy thử cảm giác khi mặc cùng sơ mi và kiểm tra túi trong có thuận tay không."]
    ],
    related: ["/cam-nang-may-do/chon-lot-ao-khoac/", "/du-an/buoi-thu-suit-lot-vang/"]
  },
  ...portfolioStories,
  ...jacketPhotoStories,
  ...decemberGarmentStories,
  ...decemberClothAndSuitStories,
  ...decemberShirtStories,
  ...showroomDetailStories,
  ...fittingDetailStories,
  ...garmentStories,
  ...commissionStories,
  ...novemberPhotoStories,
  ...rawPhotoStories,
  ...decemberStillStories,
  ...pairingStories,
  ...studioStories,
  ...collectionStories,
  ...heritageStories,
  ...detailStories,
  ...craftStories,
  ...tailoringStories,
  ...showroomStories,
  ...garmentDetailStories,
  ...clothBookStories
];

export function photoSource(file) {
  return file.startsWith("/") ? file : "/media/2026/11/st-tailor-" + file + ".webp";
}

export const galleryCloseUps = new Map([
  ...showroomDetailCloseUps,
  ...decemberShirtCloseUps,
  [thaiGreyJacketCrop, ["thai-grey-jacket-three-quarter", "See the jacket and trouser pleat up close", "Xem cận áo khoác và ly quần"]]
]);

export const photoStoryPages = stories.map((story) => {
  const collections = photoCollections.filter(({ route }) => route === story.route);
  const { labels, summary, photos } = story.coverCollection
    ? collections.find(({ id }) => id === story.coverCollection)
    : collections[0];
  const [file, en, vi] = photos[story.cover ?? 0];
  const pageLabels = story.labels ?? labels;
  return {
    ...story,
    collections,
    source: "ShowcasePhotoStory.html",
    labels: pageLabels,
    title: story.title ?? pageLabels[0] + " | S.T Tailor",
    image: photoSource(file),
    imageAlt: en + " | " + vi,
    summary: story.summary ?? summary
  };
});
