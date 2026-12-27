import { photoCollections, photoSource, photoStoryPages } from "./photo-stories.js";
import { archiveStudies } from "./archive-studies.js";
import { ninaCampos, ninaCamposPortraits } from "./commission-stories.js";
import { sandPatchPocketJacket } from "./garment-collections.js";
import { birdMotifCutting, birdMotifJacket, champagneWrapDress, champagneWrapDressTie } from "./december-garment-studies.js";

const [ninaCover, ...ninaCoverAlt] = ninaCampos.photos[0];
const [ninaGroupPortrait, ...ninaGroupPortraitAlt] = ninaCamposPortraits.photos[0];
const [ninaMirrorPortrait, ...ninaMirrorPortraitAlt] = ninaCamposPortraits.photos[1];
const [sandJacketCover, ...sandJacketCoverAlt] = sandPatchPocketJacket.photos[0];
const sagePlacketShirt = photoCollections.find(({ id }) => id === "so-mi-xanh-xam-nep-mo");
const [sageShirtFullView, sageShirtPlacket] = sagePlacketShirt.photos;

export const showcaseHubs = [
  {
    route: "/san-pham/",
    source: "ShowcaseGarments.html",
    labels: ["Finished garments", "Trang phục hoàn thiện"],
    title: "Finished Bespoke Garments in Ho Chi Minh City | S.T Tailor",
    description: "Compare finished bespoke garments by S.T Tailor in Ho Chi Minh City, from double-breasted suits and silk occasionwear to tailored shirts and trousers.",
    image: "/media/2026/09/st-tailor-gallery-beige-double-breasted-suit.png",
    imageAlt: "Beige double-breasted blazer and trousers on a tailoring form | Blazer be hai hàng khuy và quần đồng bộ trên ma-nơ-canh",
    sections: [
      { id: "suits-and-jackets", labels: ["Suits and jackets", "Suit và áo khoác"] },
      { id: "womenswear", labels: ["Women’s wear", "Trang phục nữ"] },
      { id: "shirts-and-trousers", labels: ["Shirts and trousers", "Sơ mi và quần tây"] }
    ]
  },
  {
    route: "/du-an/",
    source: "ShowcaseProjects.html",
    labels: ["Projects and collaborations", "Dự án và hợp tác"],
    title: "Tailoring Projects and Collaborations | S.T Tailor",
    description: "See S.T Tailor’s finished commissions, conference formalwear, client fittings and collaboration with singer Niña Campos in Ho Chi Minh City.",
    image: photoSource(ninaCover),
    imageAlt: ninaCoverAlt.join(" | "),
    sections: [
      { id: "collaborations", labels: ["Collaborations", "Hợp tác"] },
      { id: "client-work", labels: ["Client commissions", "Trang phục của khách"] },
      { id: "fittings", labels: ["Fitting studies", "Ghi chép thử đồ"] },
      { id: "craft-and-style", labels: ["Cloth, craft and styling", "Vải, kỹ thuật may và phối đồ"] }
    ]
  }
];

// Reuse the Gallery captions and links while selecting only the views that illustrate each comparison.
function illustratedStudy({ views, related, ...page }) {
  const collections = views.map(([id, ...files]) => {
    const collection = photoCollections.find((item) => item.id === id);
    const photos = files.map((file) => collection?.photos.find(([name]) => name === file));
    if (!collection || photos.some((photo) => !photo)) throw new Error(`Missing photo in ${id} for ${page.route}`);
    return { ...collection, photos };
  });
  const [file, english, vietnamese] = collections[0].photos[0];
  return {
    ...page, source: "ShowcasePhotoStory.html", image: photoSource(file), imageAlt: english + " | " + vietnamese,
    collections, related: [...new Set([...collections.map(({ route }) => route), ...related])]
  };
}

// When several stories share a lead photograph, choose another view from
// that story for its listing card. Keep the article and link preview intact.
const listingThumbnails = new Map([
  ["/san-pham/suit-navy-hai-hang-khuy/sac-xanh-duoi-anh-sang/", "/media/2026/09/st-tailor-navy-lapel-detail.jpeg"],
  ["/san-pham/ao-khoac-jacquard-hoa/", "/media/2026/09/st-tailor-floral-dinner-jacket-texture.jpg"],
  ["/san-pham/ao-khoac-navy-tui-trong-vien-hoa-van/", "inside-pocket-with-gold-patterned-trim"],
  ["/san-pham/ao-khoac-den-lot-do/", "black-jacket-crimson-lining"],
  ["/san-pham/suit-ba-manh-xam-bac/ao-khoac/", "silver-grey-three-piece-rear"],
  ["/san-pham/suit-nu-trang/", "/media/2026/09/st-tailor-client-womens-white-suit.jpg"],
  ["/san-pham/suit-nu-trang/chon-ao-mac-trong/", "/media/2026/09/st-tailor-archive-womens-suit-window.jpg"],
  ["/san-pham/quan-tay-toi-mau/", "/media/2026/09/st-tailor-gallery-duk-9926.jpg"],
  ["/san-pham/so-mi-mau-nga-co-nhon/", "/media/2026/11/st-tailor-ivory-point-collar-shirt-front.jpg"],
  ["/du-an/nina-campos/", "/media/2026/09/st-tailor-gallery-singer-feedback-one.jpg"],
  ["/du-an/nina-campos/hai-goc-chan-dung/", ninaMirrorPortrait],
  ["/du-an/nina-campos/quan-xep-ly/", "/media/2026/09/st-tailor-owner-client-white-suit.jpg"],
  ["/du-an/suit-le-phuc-navy/", "/media/2026/09/st-tailor-archive-navy-formal-back.jpg"],
  ["/du-an/ao-khoac-xam-cua-anh-thai/", "thai-grey-jacket-three-quarter"],
  ["/du-an/ban-giao-trang-phuc-tai-showroom/", "/media/2026/09/st-tailor-client-handshake.jpg"],
  ["/du-an/trang-phuc-sang-mau/ao-ru-va-so-mi-trang/", "open-collar-white-shirt-with-dark-trousers"],
  ["/du-an/thu-quan-ong-rong-nu/", "/media/2026/09/st-tailor-client-womens-fitting.jpg"],
  ["/du-an/thu-tui-trong-ao-khoac/", "blue-lining-inside-pockets-and-trim"],
  ["/du-an/thu-ao-khoac-tu-dung-den-ngoi/", "plum-blazer-full-length-cuff-check"],
  ["/du-an/thu-ao-khoac-tu-dung-den-ngoi/gau-quan-khi-ngoi/", "plum-blazer-seated-crossed-legs"],
  ["/du-an/hai-nguoi-ban-hai-bo-suit/", "/media/2026/12/st-tailor-client-in-ivory-and-friend-in-charcoal-at-the-showroom.webp"],
  ["/du-an/thu-vien-vai/phoi-len-y-va-lua-viet/", "/media/2026/09/st-tailor-gallery-blush-silk-floral-dress.jpg"]
]);

export const showcaseEntries = [
  illustratedStudy({
    route: "/san-pham/ao-khoac-mau-o-liu/chon-khuy-cung-mau-hay-tuong-phan/",
    section: "suits-and-jackets",
    labels: ["Buttons for a pale olive jacket", "Chọn khuy cho áo khoác xanh ô liu nhạt"],
    title: "Matching or Contrasting Buttons on an Olive Jacket | S.T Tailor",
    description: "Compare a tonal fastening with a darker button on pale olive cloth. See the finished jacket close up and decide how much contrast to carry to the cuffs.",
    summary: [
      "On this pale olive jacket the button almost disappears into the front. The eye goes first to the dotted tie, then to the curved ends of the pocket flaps. A dark button would draw attention down towards the waist.",
      "Chiếc khuy gần như hòa vào thân áo khoác xanh ô liu nhạt. Nhìn từ trước, bạn dễ chú ý đến cà vạt chấm bi rồi mới thấy hai góc bo tròn trên nắp túi. Nếu đổi sang khuy sẫm, điểm nhấn sẽ chuyển xuống eo."
    ],
    views: [
      ["khuy-va-nap-tui", "/media/2026/12/st-tailor-pale-olive-button-and-pocket.webp", "/media/2026/12/st-tailor-pale-olive-shoulder-and-dotted-tie.webp"],
      ["ao-khoac-mau-o-liu", "pale-olive-jacket-on-showroom-form"]
    ],
    details: [
      ["Pin two samples at the waist", "Ướm hai mẫu khuy ở eo",
        "At the showroom, ask to see one button close to the cloth colour and one in dark brown. Hold each in turn over the fastening and step away from the mirror. A polished rim can catch more light than the centre, so turn slightly before choosing.",
        "Tại nhà may, bạn có thể chọn thử một chiếc khuy gần màu vải và một chiếc nâu đậm. Lần lượt đặt từng chiếc vào vị trí cài áo rồi lùi ra xa gương. Viền khuy bóng có thể bắt sáng hơn lòng khuy, nên hãy xoay người một chút để xem cả hai góc."],
      ["Compare a row at the wrist", "Xem cả hàng khuy ở cổ tay",
        "A single dark button at the waist can look discreet. Several together on a pale sleeve read as a stripe. Lay the smaller buttons side by side on the swatch and place your shirt cuff beside them. If you like the colour but find the reflections distracting, try a matt finish.",
        "Một chiếc khuy sẫm ở eo có thể trông khá nhẹ nhàng. Khi xếp liền nhau trên tay áo sáng màu, cả hàng khuy lại tạo thành một vệt đậm. Hãy đặt các khuy nhỏ lên mẫu vải, cạnh măng sét sơ mi. Nếu ưng màu nhưng thấy khuy quá bóng, bạn có thể thử loại có bề mặt mờ."]
    ],
    related: ["/cam-nang-may-do/chon-khuy-ao-khoac/", "/san-pham/ao-khoac-mau-o-liu/phoi-so-mi-va-ca-vat/"]
  }),
  illustratedStudy({
    route: "/san-pham/dam-quan-mau-vang-kem/do-chong-vat-khi-buoc-len-bac/",
    section: "womenswear",
    labels: ["Walking up steps in a wrap dress", "Thử độ chồng vạt đầm khi lên bậc"],
    title: "Checking the Overlap of a Champagne Wrap Dress | S.T Tailor",
    description: "See the crossing fronts on a champagne wrap dress and learn how to check the skirt overlap on a step, in a chair and with your preferred shoes.",
    summary: [
      "The long diagonal on this champagne dress starts at the neckline and ends at a knot just off centre. Below the knot, one panel of the skirt lies over the other. A step up shows how much of that overlap stays in place.",
      "Trên chiếc đầm màu vàng kem, đường chéo chạy từ cổ áo đến nút buộc hơi lệch giữa eo. Bên dưới nút buộc, vạt ngoài phủ lên vạt trong. Khi bước lên một bậc, bạn sẽ thấy hai vạt còn chồng lên nhau bao nhiêu."
    ],
    views: [
      ["dam-quan-mau-vang-kem", "/media/2026/12/st-tailor-champagne-wrap-dress.webp"]
    ],
    details: [
      ["Try both legs", "Thử bước lên bằng từng chân",
        "Tie the waist where you find it comfortable. In the shoes you plan to wear, take a normal step up and pause. Try again with the other foot leading. The leg nearer the free edge can lift the outer panel a little higher. Show us where you would like the edge to fall.",
        "Buộc đai ở vị trí bạn thấy thoải mái. Mang đôi giày định đi cùng đầm, bước lên một bậc như thường ngày rồi dừng lại. Đổi chân và thử lần nữa. Chân gần mép vạt rời có thể nâng vạt ngoài lên cao hơn một chút. Bạn hãy chỉ cho thợ vị trí mình muốn mép vạt dừng lại."],
      ["Leave room to sit", "Chừa độ rộng khi ngồi",
        "Sit down without holding the skirt closed. If you keep reaching for the hem, ask the tailor to pin a deeper overlap for comparison. Check the neckline again before settling on the tie position. Pulling the knot tighter can change both the neckline and the way the skirt hangs.",
        "Ngồi xuống và để hai vạt rơi tự nhiên. Nếu cứ phải đưa tay giữ lai đầm, bạn hãy nhờ thợ ghim thử cho hai vạt chồng sâu hơn. Trước khi chốt vị trí dây buộc, hãy xem lại phần cổ. Thắt dây chặt hơn có thể làm thay đổi cả độ mở cổ lẫn dáng rủ của chân đầm."]
    ],
    related: ["/cam-nang-may-do/thu-dam-va-chan-vay/", "/dich-vu/trang-phuc-nu/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-suit-xanh-la-dam/thu-tui-quan-voi-chum-chia-khoa/",
    section: "fittings",
    labels: ["A trouser pocket for everyday keys", "Thử túi quần với chùm chìa khóa"],
    title: "Trouser Pocket Depth at a Green Suit Fitting | S.T Tailor",
    description: "Follow the crease of a deep green suit from hip to knee. Try your keys in a side pocket and check the opening, depth and position when seated.",
    summary: [
      "In the side view of this deep green suit, the jacket opens just enough to let a hand reach the trouser pocket. For a pocket you use every day, bring the things that will go inside it. Even a small key ring can change the line of the leg.",
      "Nhìn nghiêng, vạt áo suit xanh lá đậm mở vừa đủ để khách đưa tay vào túi quần. Khi thử quần, bạn có thể mang theo những vật thường để trong túi. Chỉ một chùm chìa khóa nhỏ cũng có thể làm thay đổi đường nét của ống quần."
    ],
    views: [
      ["nhin-nghieng-khi-bo-tay-vao-tui", "/media/2026/12/st-tailor-green-jacket-open-at-hip.webp"],
      ["tu-tui-quan-den-dau-goi", "/media/2026/12/st-tailor-green-trouser-crease-at-side.webp", "/media/2026/12/st-tailor-deep-green-trousers-from-pocket-to-knee.webp"]
    ],
    details: [
      ["Follow the crease from the front", "Nhìn đường ly từ phía trước",
        "Start with an empty pocket and let the leg hang freely. Put your keys on the side you normally use and walk a few paces. If the ring swings across the crease, show the tailor where it settles. Moving the bottom of the pocket bag a little towards the side seam can help keep the weight off the front.",
        "Để túi trống và đứng thả lỏng. Bỏ chìa khóa vào bên túi bạn hay dùng rồi đi vài bước. Nếu khoen chìa khóa đung đưa qua đường ly, hãy chỉ cho thợ xem nó dừng ở đâu. Đưa đáy lót túi về phía đường sườn một chút có thể giúp chìa khóa bớt kéo căng thân trước."],
      ["Reach in from a chair", "Lấy chìa khóa khi đang ngồi",
        "Sit down, take out the keys and put them back. If the opening catches your knuckles, check its angle with the tailor. If the keys press into your thigh, try a different depth. These are two separate adjustments, so it helps to say which part of the movement feels awkward.",
        "Ngồi xuống, lấy chìa khóa ra rồi bỏ lại vào túi. Nếu các khớp ngón tay vướng vào miệng túi, hãy cùng thợ xem lại độ xéo. Nếu chìa khóa cấn vào đùi, hãy thử thay đổi độ sâu của túi. Đây là hai vị trí chỉnh khác nhau nên bạn cứ nói rõ mình thấy vướng ở động tác nào."]
    ],
    related: ["/dich-vu/quan-tay-may-do/", "/cham-soc-khach-hang/thu-do-khi-ngoi/"]
  }),
  illustratedStudy({
    route: "/du-an/so-mi-xanh-o-liu-khi-mac/lop-lot-tui-quan-mau-nga/",
    section: "client-work",
    labels: ["Pocket linings under ivory trousers", "Lót túi cho quần màu ngà"],
    title: "Choosing a Pocket Lining for Ivory Trousers | S.T Tailor",
    description: "See ivory trousers worn with an olive shirt. Compare lining samples in daylight and check where the pocket edges show through light trouser cloth.",
    summary: [
      "A dark belt separates the olive shirt from the ivory trousers in this outdoor portrait. Below the belt, a second, subtler line can appear on pale trousers where the pocket lining ends. You can check for it while the cloth is still on the table.",
      "Trong ảnh chụp ngoài trời, chiếc thắt lưng sẫm màu nằm giữa sơ mi xanh ô liu và quần màu ngà. Với vải quần sáng màu, đôi khi còn thấy một đường mờ ở chỗ kết thúc lớp lót túi. Bạn có thể kiểm tra ngay từ lúc chọn vải."
    ],
    views: [
      ["so-mi-xanh-o-liu-khi-mac", "olive-shirt-ivory-trousers-front", "olive-shirt-yoke-and-back-drape"],
      ["dia-quan-va-mieng-tui-xeo", "/media/2026/12/st-tailor-side-pocket-and-back-welt-on-silver-grey-trousers.webp"]
    ],
    details: [
      ["Use one layer of trouser cloth", "Thử dưới một lớp vải quần",
        "Lay a white lining and a warmer shade under a single layer of the ivory cloth. Leave a strip of cloth uncovered between them and hold the samples against your leg near a window. The least visible sample may surprise you. Try the same comparison under the lights where you usually dress.",
        "Đặt hai mẫu lót, một trắng và một có sắc ấm hơn, dưới một lớp vải màu ngà. Chừa một khoảng không lót ở giữa rồi áp vải lên đùi gần cửa sổ. Mẫu ít lộ nhất có thể khác với màu bạn nghĩ lúc đầu. Hãy so lại dưới ánh đèn quen thuộc khi thay đồ."],
      ["Check the edge as well as the colour", "Xem cả đường viền lẫn màu lót",
        "The silver-grey trousers in the close view show how near the side pocket sits to the back welt. At your own fitting, turn sideways and sit. A narrow ridge along the bottom of the pocket may come from the folded seam. Ask to feel the edge before changing the colour of the lining.",
        "Ảnh cận chiếc quần xám bạc cho thấy miệng túi bên nằm gần viền túi sau đến đâu. Khi thử quần, bạn hãy xoay nghiêng rồi ngồi xuống. Nếu thấy một gờ nhỏ chạy theo đáy túi, nguyên nhân có thể là mép đường may gập lại. Hãy sờ thử mép túi trước khi quyết định đổi màu lót."]
    ],
    related: ["/chon-vai-may-do/kiem-tra-do-xuyen-sang-cua-vai/", "/dich-vu/quan-tay-may-do/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-mau-dong-co-dung/chon-tui-nguc-co-khuy/",
    section: "shirts-and-trousers",
    labels: ["A buttoned pocket on a copper shirt", "Túi ngực cài khuy trên sơ mi màu đồng"],
    title: "Choosing a Chest Pocket for a Copper Shirt | S.T Tailor",
    description: "Compare a buttoned patch pocket with a plain shirt front. See how to choose the height, width and fastening of a pocket on a short-sleeve shirt.",
    summary: [
      "The burgundy button is easier to spot than the pocket itself. Look below it and you can trace a line of copper stitching around two rounded corners. The same dark buttons run down the front of the shirt.",
      "Trên nền vải màu đồng, bạn dễ nhận ra chiếc khuy đỏ rượu vang trước khi thấy đường viền túi. Nhìn xuống một chút sẽ thấy đường chỉ cùng màu vải lượn qua hai góc túi. Dọc nẹp áo là hàng khuy cùng màu với khuy túi."
    ],
    views: [
      ["so-mi-mau-dong-co-dung", "/media/2026/12/st-tailor-copper-shirt-buttoned-patch-pocket.webp", "/media/2026/12/st-tailor-copper-stand-collar-shirt-front.webp", "/media/2026/12/st-tailor-dark-buttons-on-copper-shirt-placket.webp"]
    ],
    details: [
      ["Try the outline first", "Ướm dáng túi lên thân áo",
        "A paper pattern gives you a good idea of how much of the chest the pocket will cover. Try it on the shirt with the front buttoned. Leave one arm relaxed while the tailor moves the pattern towards the sleeve. Stop where you can still see the outer edge of the pocket from the front.",
        "Bạn có thể ướm rập giấy lên áo để hình dung chiếc túi sẽ chiếm bao nhiêu diện tích trên ngực. Hãy cài khuy áo rồi buông lỏng tay để thợ dịch rập dần về phía tay áo. Nhìn thẳng vào gương và chọn vị trí mà bạn vẫn thấy được cạnh ngoài của túi."],
      ["Where a pen clip will sit", "Chừa chỗ cho kẹp bút",
        "If you carry a pen, bring it with you. Clip it to the sample beside the centre button and check whether the tip reaches the curved base. A deeper pocket can keep the clip close to the top edge. An open pocket leaves the whole width free if you often change sides. You can also leave the chest plain and keep the dark buttons along the placket alone.",
        "Nếu thường mang bút, bạn hãy đem theo cây bút hay dùng. Kẹp bút vào miệng túi mẫu cạnh chiếc khuy ở giữa và xem đầu bút có chạm đáy túi không. May túi sâu hơn một chút có thể giúp kẹp bút nằm sát miệng túi. Nếu hay đổi vị trí kẹp, bạn có thể chọn túi không khuy. Với áo không túi, chỉ còn hàng khuy sẫm màu dọc nẹp áo."]
    ],
    related: ["/dich-vu/so-mi-may-do/so-mi-tay-ngan/", "/du-an/thu-tui-trong-ao-khoac/vi-tri-tui-dung-but/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-mau-man-dam-co-dung/phoi-quan-mau-cat-hay-xanh-navy/",
    section: "shirts-and-trousers",
    labels: ["Sand or navy trousers with a plum shirt", "Phối sơ mi màu mận với quần màu cát hay xanh navy"],
    title: "Sand or Navy Trousers with a Plum Shirt | S.T Tailor",
    description: "See the copper facing of a plum shirt beside sand and navy trouser swatches. Compare the two colours at the hem and again with the shirt tucked in.",
    summary: [
      "Inside the short sleeve of this plum shirt is a band of copper. It catches the eye when the wearer lifts an arm. The Pontex book shows two trouser colours worth trying with that small flash of warmth, sand and deep navy.",
      "Bên trong cửa tay ngắn của chiếc sơ mi màu mận có một dải vải đáp màu đồng. Khi người mặc nhấc tay, dải màu ấm ấy mới hiện rõ. Trong sổ Pontex có hai màu vải quần đáng thử cùng chiếc áo này là màu cát và xanh navy đậm."
    ],
    views: [
      ["so-mi-mau-man-dam-co-dung", "/media/2026/12/st-tailor-copper-facing-inside-plum-sleeve.webp", "/media/2026/12/st-tailor-plum-short-sleeve-shirt-in-profile.webp", "/media/2026/12/st-tailor-plum-stand-collar-shirt-front.webp"],
      ["so-sanh-lanh-va-cotton", "/media/2026/12/st-tailor-pontex-sand-navy-and-olive-swatches.webp"]
    ],
    details: [
      ["Sand under a loose hem", "Quần màu cát khi thả áo ngoài",
        "Hold the sand swatch under the side seam of the shirt. The pale cloth makes it easy to see exactly where the shirt ends. If you like that clear line, try the shirt over your own light trousers and turn sideways. Check how much of the pocket opening the hem covers when you reach for it.",
        "Đặt mẫu màu cát ngay dưới đường sườn sơ mi. Nền quần sáng làm nổi rõ đường lai áo. Nếu thích cách phối này, bạn hãy mặc thử sơ mi thả ngoài chiếc quần sáng màu của mình rồi đứng nghiêng. Khi đưa tay vào túi quần, hãy xem lai áo che bao nhiêu phần miệng túi."],
      ["Navy at the waist", "Sắc xanh navy ở cạp quần",
        "Bring the navy sample up to the lowest button that will show when you tuck the shirt in. From across the room, the two dark cloths may look almost continuous. If you plan to wear a belt, lay it across the join. A light brown belt picks up the copper inside the sleeve, while a dark belt keeps the waist less conspicuous.",
        "Đưa mẫu xanh navy lên sát chiếc khuy thấp nhất còn lộ ra khi sơ vin. Nhìn từ xa, hai mảng vải sẫm màu có thể gần như liền nhau. Nếu định đeo thắt lưng, bạn hãy đặt thử ngang chỗ hai mẫu vải tiếp giáp. Thắt lưng nâu nhạt gợi lại sắc đồng bên trong tay áo, còn thắt lưng sẫm giúp phần eo ít nổi bật hơn."]
    ],
    related: ["/cam-nang-may-do/chon-lai-ao-so-mi/", "/san-pham/quan-tay-toi-mau/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-ghi-le-den-hoa-tiet-nho/chon-mau-lot-ghi-le/",
    section: "suits-and-jackets",
    labels: ["Dark and ivory waistcoat linings", "Lót ghi lê màu tối và màu ngà"],
    title: "Choosing a Lining for a Bespoke Waistcoat | S.T Tailor",
    description: "Look inside a black waistcoat and a silver-grey one. See where the lining meets the hem and how to judge a pale pattern against the outer cloth.",
    summary: [
      "Two rows of dark stitches end at the turned hem of our black waistcoat. On a silver-grey waistcoat, small ivory fans stand out beside the woven label. The photographs show how different the inside of a waistcoat can look when you take it off.",
      "Hai đường chỉ sẫm màu chạy xuống nếp gập lai của chiếc ghi lê đen. Bên trong chiếc ghi lê xám bạc, họa tiết hình quạt màu ngà nổi rõ cạnh nhãn dệt. Khi cởi áo, bạn sẽ thấy hai cách chọn vải lót tạo nên sự khác biệt ở mặt trong."
    ],
    views: [
      ["dai-chinh-lung-va-lai-ao", "/media/2026/12/st-tailor-dark-waistcoat-back-lining-hem.webp", "/media/2026/12/st-tailor-small-back-buckle-on-black-waistcoat.webp"],
      ["lot-ghi-le-va-ao-khoac-xam", "/media/2026/12/st-tailor-silver-waistcoat-ivory-lining-with-label.webp"]
    ],
    details: [
      ["Choose the two sides separately", "Chọn riêng vải lưng và vải lót",
        "The photograph with the small buckle shows the side of the back that other guests see when you remove your jacket. The close view of the hem shows the inside. At the cloth table, ask to see the front, back and lining samples together. You might like a dark back for dinner and a lighter pattern against your shirt.",
        "Ảnh có khóa nhỏ cho thấy mặt lưng mà người khác sẽ nhìn thấy khi bạn cởi áo khoác. Ảnh cận lai áo chụp từ bên trong. Tại bàn tư vấn, bạn có thể xem cùng lúc vải thân trước, vải lưng và vải lót. Với ghi lê mặc dự tiệc tối, bạn có thể chọn lưng áo sẫm màu và lót hoa văn sáng ở mặt tiếp xúc với sơ mi."],
      ["Look along the armhole", "Nhìn dọc vòng nách",
        "Fold the outer cloth over one edge of the lining sample, leaving a narrow strip of the pattern visible. That gives you a sense of the contrast at a turned edge. At the fitting, wear your lightest shirt, raise an arm and lower it again. Ask the tailor to check any spot where the lining rolls to the outside.",
        "Gấp vải chính lên một mép vải lót, chừa một dải hoa văn nhỏ để xem hai màu tương phản thế nào ở chỗ lộn mép. Khi thử ghi lê, bạn hãy mặc chiếc sơ mi sáng màu nhất của mình, nhấc tay rồi hạ xuống. Nếu thấy lót trồi ra ngoài ở đoạn nào trên vòng nách, hãy nhờ thợ kiểm tra ngay chỗ đó."]
    ],
    related: ["/san-pham/ao-ghi-le-den-hoa-tiet-nho/", "/san-pham/ao-ghi-le-xam-bac/vong-nach-khi-mac-cung-so-mi/", "/cam-nang-may-do/thu-ao-ghi-le/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-so-mi-trang-va-quan-toi-mau/thu-so-mi-khi-ngoi-lam-viec/",
    section: "fittings",
    labels: ["A white shirt for a day at the desk", "Thử sơ mi trắng khi ngồi làm việc"],
    title: "Fitting a White Shirt for Desk Work | S.T Tailor",
    description: "Use a white shirt fitting at S.T Tailor to see how to check the back, cuffs and tucked hem with your hands at a keyboard and one arm reaching forward.",
    summary: [
      "A little fabric sits above the waistband in this client’s white shirt. The side view shows what happens to it as his arms reach forward. If you spend much of the day at a keyboard, try the same movement from a chair before deciding how closely to cut the waist.",
      "Trong buổi thử sơ mi trắng, một phần vải buông nhẹ trên cạp quần của khách. Nhìn nghiêng sẽ thấy phần vải này dịch chuyển khi anh đưa hai tay ra trước. Nếu thường ngồi làm việc với máy tính, bạn hãy thử động tác ấy trên ghế trước khi quyết định may áo ôm eo đến đâu."
    ],
    views: [
      ["do-cu-dong-than-sau", "/media/2026/12/st-tailor-white-shirt-reach-and-dark-trouser-waistband.webp", "/media/2026/12/st-tailor-white-shirt-yoke-and-back-over-dark-trousers.webp", "/media/2026/12/st-tailor-white-shirt-sleeve-with-hands-at-collar.webp"]
    ],
    details: [
      ["Put your hands where you type", "Đặt hai tay như khi gõ phím",
        "Tuck the shirt into your usual work trousers and sit at a table. Rest your forearms where they would be at a keyboard. Move one hand out to the side as if reaching for a mouse. If the cuff slides up, hold that position and show the tailor where you first feel a pull, at the wrist, under the arm or across the shoulder blades.",
        "Sơ vin với chiếc quần bạn thường mặc đi làm rồi ngồi vào bàn. Đặt hai cẳng tay như khi gõ phím và đưa một tay sang bên như lúc dùng chuột. Nếu măng sét bị kéo lên, bạn hãy giữ nguyên tư thế và chỉ cho thợ nơi bắt đầu thấy căng ở cổ tay, dưới nách hay ngang hai bả vai."],
      ["Stand up before smoothing the shirt", "Đứng lên và để nguyên áo",
        "Reach across the table for a notebook, then stand up without tucking the shirt in again. A small fold above the trousers and a shirt tail that has slipped out call for different changes. Show where the hem came free so the tailor can check its length at that point before taking fabric out of the back.",
        "Hãy với lấy cuốn sổ ở phía bên kia bàn rồi đứng dậy, khoan chỉnh lại áo. Một nếp vải nhỏ trên cạp quần và một đoạn vạt áo tuột hẳn ra ngoài cần hai cách chỉnh khác nhau. Bạn hãy chỉ chỗ vạt áo tuột để thợ kiểm tra chiều dài ngay tại đó trước khi quyết định có thu bớt thân sau hay không."]
    ],
    related: ["/du-an/thu-so-mi-trang-va-quan-toi-mau/", "/cam-nang-may-do/kiem-tra-phom-so-mi/", "/cam-nang-may-do/chon-lai-ao-so-mi/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-suit-toi-mau-voi-so-mi-trang/thu-mang-set-don-va-kep/",
    section: "fittings",
    labels: ["One suit with two styles of shirt cuff", "Thử cùng một bộ suit với măng sét đơn và kép"],
    title: "Single and Double Cuffs Under a Dark Suit | S.T Tailor",
    description: "Try a button cuff and a folded French cuff under the same suit jacket. Check the room for a cufflink and how both shirt cuffs sit when you lower your arm.",
    summary: [
      "A sliver of white shows below the dark sleeve as the client bends his elbow. You might want that same glimpse of shirt at work and at a wedding. If you switch from a buttoned cuff to a double cuff for the occasion, bring both shirts to the jacket fitting.",
      "Khi khách co khuỷu tay, một dải sơ mi trắng lộ dưới tay áo khoác sẫm màu. Bạn có thể muốn để lộ chừng ấy măng sét cả khi đi làm lẫn lúc dự tiệc cưới. Nếu đổi từ măng sét đơn cài khuy sang măng sét kép dùng khuy rời, hãy mang cả hai sơ mi đến buổi thử áo khoác."
    ],
    views: [
      ["thu-suit-toi-mau-voi-so-mi-trang", "/media/2026/12/st-tailor-side-view-of-a-dark-sleeve-and-white-cuff.webp", "/media/2026/12/st-tailor-white-shirt-between-dark-lapels-at-a-fitting.webp"],
      ["co-tay-va-nep-gap-so-mi", "shirt-collar-and-cuff-samples"]
    ],
    details: [
      ["Start in shirt sleeves", "Thử riêng hai chiếc sơ mi",
        "Fasten the first shirt on the button you normally use. With your arm relaxed, note where the cuff ends in relation to your wrist bone. Change shirts, fold the double cuff back and put in your cufflinks. If the two cuffs already end at different heights, point this out before the tailor marks the jacket.",
        "Cài măng sét chiếc sơ mi đầu tiên ở nấc khuy bạn thường dùng. Buông tay và xem mép măng sét nằm ở đâu so với xương cổ tay. Đổi sang sơ mi thứ hai, gập măng sét kép rồi cài khuy rời. Nếu hai măng sét đã dài ngắn khác nhau, hãy cho thợ biết trước khi đánh dấu tay áo khoác."],
      ["Make room for the link", "Chừa chỗ cho khuy rời",
        "Put the jacket on over the double cuff. Bend your arm to reach the lapel and then let it fall. If the cuff catches, show the tailor whether the folded corner or the head of the link touches the sleeve lining. You can try a little more width at the sleeve opening and repeat the movement in your everyday shirt.",
        "Mặc áo khoác ngoài sơ mi măng sét kép. Co tay chạm vào ve áo rồi thả lỏng. Nếu măng sét mắc lại, hãy chỉ cho thợ xem góc gập hay mặt khuy rời vướng vào lót tay áo. Bạn có thể thử nới cửa tay áo khoác một chút rồi làm lại động tác ấy với chiếc sơ mi mặc hằng ngày."]
    ],
    related: ["/cam-nang-may-do/chon-mang-set-so-mi/", "/du-an/chi-tiet-so-mi-may-do/thu-mang-set-voi-khuy-roi/", "/du-an/thu-mang-set-voi-tay-ao-khoac/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-ao-so-mi-dang-dai/kiem-tra-vat-ao-khi-ngoi/",
    section: "fittings",
    labels: ["Sitting down in a long ivory shirt", "Thử ngồi với sơ mi dáng dài màu ngà"],
    title: "Fitting a Long Ivory Shirt for Sitting | S.T Tailor",
    description: "Follow the long ivory hem through a turn at S.T Tailor, then try a chair to check the last button, the back pleat and the ease across your lap.",
    summary: [
      "At rest the ivory shirt falls almost to the ankle. A short step lifts the back edge clear of the calf. For a shirt this long, the position of the last button also matters when you sit down, especially if you like to cross your knees.",
      "Khi khách đứng yên, lai sơ mi màu ngà buông gần đến mắt cá chân. Chỉ một bước ngắn đã khiến vạt sau rời khỏi bắp chân. Với dáng áo dài như vậy, vị trí khuy cuối còn ảnh hưởng đến độ thoải mái khi ngồi, nhất là nếu bạn có thói quen bắt chéo chân."
    ],
    views: [
      ["vat-ao-khi-xoay-nguoi", "/media/2026/12/st-tailor-front-edges-of-the-long-ivory-shirt-at-rest.webp", "/media/2026/12/st-tailor-ivory-shirt-hem-during-a-short-step.webp"],
      ["cau-vai-va-ly-lung", "/media/2026/12/st-tailor-centre-pleat-at-the-ivory-shirt-yoke.webp", "/media/2026/12/st-tailor-ivory-shirt-back-pleat-as-the-wearer-turns.webp"]
    ],
    details: [
      ["Try two positions for the last button", "Thử hai vị trí khuy cuối",
        "Wear the trousers you plan to pair with the shirt. Sit down with both feet on the floor, then cross one knee over the other if that is comfortable for you. If the placket pulls across your lap, undo the lowest button. Show the tailor where you would like the two fronts to part and how much of the trousers you want to see.",
        "Hãy mặc chiếc quần bạn định phối cùng áo. Ngồi xuống, đặt hai bàn chân trên sàn rồi thử bắt chéo chân nếu thấy thoải mái. Nếu nẹp áo căng ngang đùi, bạn hãy mở chiếc khuy dưới cùng. Chỉ cho thợ vị trí bạn muốn hai vạt bắt đầu tách ra và khoảng quần bạn muốn để lộ."],
      ["Free the back hem", "Để vạt sau buông tự nhiên",
        "If the collar draws back as you lean forward, lift yourself slightly and release any cloth caught beneath you. Lean forward again. Tell the tailor whether the pull has gone. The answer helps us decide where to look next, along the lower side seams or higher up where the centre pleat opens below the yoke.",
        "Nếu cổ áo bị kéo về sau khi bạn cúi người, hãy nhổm lên một chút để gỡ phần vạt áo đang bị đè rồi cúi thử lần nữa. Bạn hãy cho thợ biết cổ áo còn bị kéo hay không. Từ đó, thợ sẽ xem nên kiểm tra phần dưới đường sườn hay đoạn cao hơn, nơi ly giữa lưng mở ra ngay dưới cầu vai."]
    ],
    related: ["/du-an/thu-ao-so-mi-dang-dai/", "/du-an/thu-ao-so-mi-dang-dai/chon-do-cao-duong-xe-suon/", "/san-pham/ao-so-mi-nu-dang-dai-mau-nga/chon-quan-cho-so-mi-dang-dai/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-khoac-xam-ca-ro-ve-chu-k/phoi-so-mi-tron-va-ke-soc/",
    section: "suits-and-jackets",
    labels: ["Plain or striped shirting with a grey check jacket", "Phối sơ mi trơn hay sọc với áo khoác ca rô xám"],
    title: "Choosing a Shirt for a Grey Check Jacket | S.T Tailor",
    description: "Compare a white shirt and a fine pink stripe with the small checks of a grey jacket. See how to judge the scale of the two patterns at a fitting.",
    summary: [
      "A small grey check almost disappears on the curve of this sleeve. Two shirts from the showroom offer different ways to wear that much pattern. One has an open white collar. The other has pink stripes finer than the edge of a button.",
      "Những ô ca rô xám nhỏ gần như chìm vào đường cong tay áo. Bạn có thể chọn một trong hai kiểu sơ mi tại nhà may để phối cùng. Một mẫu có cổ mở màu trắng, mẫu kia có sọc hồng mảnh hơn cả vành khuy."
    ],
    views: [
      ["ao-khoac-xam-ca-ro-ve-chu-k", "/media/2026/12/st-tailor-fine-grey-checks-on-the-curve-of-a-jacket-sleeve.webp", "/media/2026/12/st-tailor-grey-checked-jacket-sleeve-and-notch-lapel.webp"],
      ["co-mo-va-nep-so-mi-duoi-ao-xam", "/media/2026/12/st-tailor-open-white-collar-on-grey-jacket.webp"],
      ["nep-khuy-va-soc-doc", "/media/2026/12/st-tailor-pale-button-on-fine-pink-stripes.webp"]
    ],
    details: [
      ["Begin with the white collar", "Thử trước với cổ sơ mi trắng",
        "The open white collar in the second series lies over the lapels of a lighter grey jacket. To try this combination with the checked cloth, fold the swatch into a lapel beside your own shirt. Open the neck button and see how much white shows on either side. A plain shirt leaves the check as the clearest pattern near your face.",
        "Trong bộ ảnh thứ hai, cổ sơ mi trắng mở ra trên ve áo khoác xám nhạt hơn. Để thử cách phối này với vải ca rô, hãy gấp mẫu vải thành dáng ve áo cạnh cổ sơ mi của bạn. Mở khuy cổ rồi xem mỗi bên lộ ra bao nhiêu vải trắng. Với sơ mi trơn, ô ca rô sẽ là họa tiết nổi bật nhất gần khuôn mặt."],
      ["Compare the spacing on the chest", "So khoảng cách giữa các đường kẻ ở ngực",
        "On the pink shirt, several stripes fit across a single button. Place the shirting next to the jacket cloth with both grains upright. Step away from the mirror. If the two patterns begin to run together, try a wider stripe or a plain pink shirt. Add your usual tie only after you have chosen the pair you like.",
        "Trên sơ mi hồng, bề ngang một chiếc khuy đã bằng vài sọc vải. Hãy đặt mẫu vải sơ mi cạnh vải áo khoác, giữ cả hai theo đúng chiều khi may rồi lùi xa gương. Nếu các đường kẻ trông như hòa vào nhau, bạn có thể thử sọc thưa hơn hoặc sơ mi hồng trơn. Khi đã chọn được hai mẫu ưng ý, hãy thử thêm chiếc cà vạt thường dùng."]
    ],
    related: ["/san-pham/ao-khoac-xam-ca-ro-ve-chu-k/", "/san-pham/so-mi-hong-nhat-soc-min/", "/dich-vu/so-mi-may-do/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-so-mi-nu-dang-dai-mau-nga/chon-quan-cho-so-mi-dang-dai/",
    section: "womenswear",
    labels: ["Trousers under a long ivory shirt", "Chọn quần mặc cùng sơ mi dáng dài màu ngà"],
    title: "Trousers to Wear with a Long Ivory Shirt | S.T Tailor",
    description: "See how the hem of a long ivory shirt moves at a fitting. Try pale and dark trousers underneath to compare the outline of the pockets and the leg width.",
    summary: [
      "Light comes through the lower half of this ivory shirt. In profile, you can trace the line of the layer underneath. That makes the colour of your trousers as important as the width of the leg.",
      "Ánh sáng xuyên qua nửa dưới chiếc sơ mi màu ngà. Nhìn nghiêng, bạn có thể thấy đường viền của lớp đồ bên trong. Khi chọn quần mặc cùng, màu vải cũng quan trọng như độ rộng ống."
    ],
    views: [
      ["lai-ao-khi-buoc-ngang", "/media/2026/12/st-tailor-ivory-shirt-hem-in-profile.webp"],
      ["ao-so-mi-nu-dang-dai-mau-nga", "/media/2026/12/st-tailor-long-ivory-shirt-full-length-in-the-fitting-room.webp"],
      ["suit-nga-quan-ong-rong", "ivory-suit-wide-trousers-full-length"],
      ["phoi-ren-voi-quan-ong-rong", "/media/2026/12/st-tailor-ivory-lace-over-wide-leg-trousers-from-behind.webp"]
    ],
    details: [
      ["Daylight at the hip", "Xem phần hông dưới ánh sáng tự nhiên",
        "Try the shirt over a pale pair of trousers first. Stand near a window and turn slowly to one side. Check whether the waistband or the outline of a pocket shows through. Repeat with a dark pair. If you like the contrast but the pockets draw your eye, ask to see a sample of the trouser cloth with the pocket lining underneath.",
        "Hãy mặc thử sơ mi với quần sáng màu trước. Đứng gần cửa sổ rồi từ từ xoay nghiêng để xem cạp hay đường viền túi quần có hiện qua áo không. Thử lại với quần tối màu. Nếu thích hai màu tương phản nhưng thấy túi quá nổi, bạn có thể nhờ thợ đặt vải lót túi dưới mẫu vải quần để so."],
      ["Two ways to judge the width", "Hai cách xem độ rộng ống quần",
        "The ivory trouser suit shows a wide leg nearly the same colour as the jacket. In a separate fitting, a lace edge cuts diagonally across dark wide-leg trousers. Take both looks as starting points for your shirt. Walk a few steps in the shoes you plan to wear. If the shirt catches on the trousers, check where the two layers meet before changing the length.",
        "Bộ suit màu ngà có quần ống rộng gần như cùng màu với áo khoác. Trong một buổi thử khác, đường viền ren chạy chéo trên nền quần ống rộng tối màu. Bạn có thể tham khảo cả hai cách phối khi thử sơ mi. Hãy mang đôi giày dự định đi và bước vài bước. Nếu vạt áo mắc vào quần, hãy cùng thợ xem hai lớp vải vướng nhau ở đâu trước khi sửa chiều dài."]
    ],
    related: ["/san-pham/ao-so-mi-nu-dang-dai-mau-nga/", "/chon-vai-may-do/kiem-tra-do-xuyen-sang-cua-vai/", "/dich-vu/trang-phuc-nu/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-khoac-than-chi-phoi-so-mi-hong/ca-vat-navy-va-ca-vat-hoa-tiet/",
    section: "suits-and-jackets",
    labels: ["A navy or patterned tie with charcoal", "Phối áo xám than với cà vạt navy hoặc cà vạt họa tiết"],
    title: "Two Shirt and Tie Pairings for Charcoal | S.T Tailor",
    description: "Compare a geometric tie over a pink shirt with a navy tie over white. See the neckline of a charcoal jacket on a form and a charcoal suit worn by a client.",
    summary: [
      "On the showroom form, small patches of orange and blue fill the space between charcoal lapels. In a client portrait, a navy tie runs down a white shirt. The jacket and suit are close in colour, yet the shirts frame the ties quite differently.",
      "Trên ma-nơ-canh, những mảng cam và xanh nhỏ nằm giữa hai ve áo màu than chì. Trong ảnh khách mặc suit, cà vạt navy chạy dọc nền sơ mi trắng. Hai chiếc áo khoác gần màu nhau nhưng mỗi màu sơ mi lại làm nổi cà vạt theo một cách riêng."
    ],
    views: [
      ["ao-khoac-than-chi-so-mi-hong-ca-vat", "charcoal-jacket-pink-shirt-patterned-tie-angle", "charcoal-jacket-pink-shirt-patterned-tie-front"],
      ["suit-xam-than-ca-vat-navy", "/media/2026/12/st-tailor-charcoal-lapels-and-dark-tie-on-white-shirt.webp"]
    ],
    details: [
      ["For a large geometric pattern", "Khi cà vạt có họa tiết hình học lớn",
        "On the pink shirt, the coloured shapes reach right up to the knot. Try tying the same tie twice, starting a little higher the second time. A different part of the pattern will sit just under your chin. Fasten the jacket and check which colours remain above the button.",
        "Trên nền sơ mi hồng, các mảng màu nối nhau đến tận nút thắt. Bạn hãy thắt cùng một chiếc cà vạt hai lần, lần sau bắt đầu cao hơn một chút. Phần họa tiết ngay dưới cằm sẽ thay đổi. Cài khuy áo khoác rồi xem những màu nào còn hiện phía trên khuy."],
      ["For a dark tie on white", "Khi phối cà vạt sẫm màu với sơ mi trắng",
        "The client’s white collar leaves a clear gap between the navy tie and the charcoal lapels. When ordering a shirt to go with a suit you own, bring the jacket and tie. Look straight ahead and sit down as you would for a portrait. Check that both collar points stay under the lapels as you turn towards the camera.",
        "Cổ sơ mi trắng của khách tạo một khoảng sáng rõ giữa cà vạt navy và ve áo xám than. Khi đặt may sơ mi cho bộ suit đã có, hãy mang theo áo khoác và cà vạt. Ngồi thẳng, mắt nhìn về trước như khi chụp chân dung. Lúc xoay người về phía máy ảnh, bạn hãy xem hai đầu lá cổ còn nằm dưới ve áo không."]
    ],
    related: ["/du-an/phoi-ca-vat-hoa-tiet/", "/du-an/trang-phuc-may-do-len-anh/thu-suit-chup-anh-ho-so/", "/dich-vu/suit-may-do/"]
  }),
  illustratedStudy({
    route: "/du-an/buoi-thu-suit-lot-vang/phoi-so-mi-voi-lop-lot-vang/",
    section: "client-work",
    labels: ["A yellow shirt with a gold-lined suit", "Sơ mi vàng đi cùng suit lót vàng"],
    title: "Yellow Shirt and Gold Suit Lining at a Fitting | S.T Tailor",
    description: "See a client’s yellow shirt and pocket square beside a gold jacket lining. Compare the effect with a pale shirt under a navy jacket on a dress form.",
    summary: [
      "The first yellow you see is the shirt, followed by a small fold of cloth at the breast pocket. Only when the client opens the jacket wide does a third shade appear across the lining.",
      "Sắc vàng đầu tiên đến từ chiếc sơ mi, kế đến là một nếp khăn nhỏ ở túi ngực. Chỉ khi khách mở rộng hai vạt áo khoác, sắc vàng thứ ba mới hiện ra trên lớp lót."
    ],
    views: [
      ["hai-vat-ao-truoc-va-sau-khi-cai-khuy", "/media/2026/12/st-tailor-open-dark-jacket-under-a-gold-pocket-square.webp", "/media/2026/12/st-tailor-smile-in-a-buttoned-dark-suit-and-yellow-shirt.webp"],
      ["trang-phuc-khi-mac", "dark-jacket-opening-to-show-gold-lining"],
      ["lot-vang-tu-tren-phom", "navy-two-button-jacket-pale-shirt-on-form"]
    ],
    details: [
      ["What the fastening changes", "Khi cài khuy áo khoác",
        "With the waist button fastened, the shirt forms a narrow triangle between the lapels. The square sits to one side, separated from the shirt by dark cloth. In the open view the yellow runs down to the waistband. The small pattern on the shirt is easier to see beside the larger area of gold.",
        "Khi cài khuy eo, phần sơ mi lộ ra giữa hai ve áo thành một tam giác hẹp. Khăn túi ngực nằm lệch sang một bên, cách sơ mi một khoảng vải sẫm màu. Khi mở áo, sắc vàng trải dài đến cạp quần. Bên cạnh mảng lót vàng rộng, họa tiết nhỏ trên sơ mi hiện rõ hơn."],
      ["A quieter choice for the same wardrobe", "Một cách phối dịu hơn",
        "A second jacket on the showroom form pairs navy with a pale shirt. If you plan to wear a gold-lined jacket for both work and a celebration, try your everyday shirt first. Then add a yellow pocket square. You can see how much colour the square brings on its own before you decide whether to order a shirt in a similar shade.",
        "Chiếc áo khoác navy trên ma-nơ-canh được phối cùng sơ mi sáng màu. Nếu định mặc áo khoác lót vàng cả khi đi làm lẫn dự tiệc, hãy thử với sơ mi thường ngày trước, sau đó thêm khăn túi ngực màu vàng. Bạn sẽ thấy riêng chiếc khăn tạo điểm nhấn ra sao trước khi quyết định có may thêm sơ mi cùng tông hay không."]
    ],
    related: ["/du-an/buoi-thu-suit-lot-vang/", "/du-an/phoi-khan-tui-nguc/", "/cam-nang-may-do/chon-lot-ao-khoac/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-ao-khoac-tu-dung-den-ngoi/thu-ao-cho-buoi-phong-van/",
    section: "fittings",
    labels: ["A jacket fitting for a job interview", "Thử áo khoác cho buổi phỏng vấn"],
    title: "Fitting an Interview Jacket, Standing and Seated | S.T Tailor",
    description: "Practise taking a seat and reaching across a table in an interview jacket. See how a tailor checks the front of a plum blazer and how two jackets sit.",
    summary: [
      "At a fitting, a tailor brings the front of a plum blazer together at the waist. For an interview, it helps to try your jacket in a chair as well. These showroom photographs show two positions worth trying before you leave.",
      "Trong buổi thử, thợ may chỉnh hai vạt blazer màu mận ở eo. Nếu chuẩn bị đi phỏng vấn, bạn nên thử cả lúc ngồi. Hai tư thế trong ảnh tại nhà may sẽ giúp bạn kiểm tra áo trước khi nhận."
    ],
    views: [
      ["ao-khoac-tu-dung-den-ngoi", "plum-jacket-front-pin-adjustment", "plum-blazer-side-view-in-showroom-chair", "navy-blazer-seated-with-cloth-at-table"]
    ],
    photoCollectionHeading: ["Against the chair and leaning towards the table", "Tựa lưng vào ghế và nghiêng người về phía bàn"],
    details: [
      ["Settle into the chair", "Ngồi tựa lưng vào ghế",
        "First, fasten the jacket while standing. Notice where the button sits in relation to your waistband. Undo it and sit back in a chair with arms. Let the fronts fall to either side. If one catches under your hip or folds against the armrest, show the tailor exactly where the cloth turns up.",
        "Trước hết, hãy đứng cài khuy áo khoác để xem khuy nằm ở đâu so với cạp quần. Mở khuy rồi ngồi tựa lưng vào ghế có tay vịn. Để hai vạt áo buông tự nhiên sang hai bên. Nếu một vạt bị kẹt dưới hông hay gập vào tay vịn, hãy chỉ cho thợ chỗ vải bị đẩy lên."],
      ["Slide a folder across the table", "Đưa tập hồ sơ qua bàn",
        "In the navy blazer photograph, the wearer leans over a cloth book. Try that reach with a folder the size of your portfolio. Rest your forearms on the table, then sit upright. Ask the tailor to watch the back of the collar and the shirt cuffs. Tell us where you feel resistance, even if the jacket looks smooth again when you stand.",
        "Trong ảnh thử blazer navy, khách nghiêng người xem sổ mẫu vải. Bạn hãy thử đưa một tập hồ sơ cỡ thường mang theo qua bàn. Đặt hai cẳng tay lên bàn rồi ngồi thẳng lại. Nhờ thợ để ý phần cổ áo sau gáy và hai măng sét sơ mi. Nếu có chỗ nào vướng, hãy nói với thợ dù khi đứng lên áo đã phẳng trở lại."]
    ],
    related: ["/du-an/thu-vien-vai/vitale-barberis-canonico-perennial/chon-vai-suit-di-phong-van/", "/du-an/kiem-tra-phom-ao-khoac-khi-ngoi/", "/quy-trinh-thu-do/"]
  }),
  illustratedStudy({
    route: "/san-pham/suit-xanh-la-dam-ca-ro-min/",
    section: "suits-and-jackets",
    labels: ["A fine check in deep green", "Bộ suit xanh lá đậm kẻ ô nhỏ"],
    title: "Deep Green Suit with a Fine Check | S.T Tailor",
    description: "Look closely at the faint check on a deep green suit. See how the pattern follows the sleeve and compare the jacket at arm’s length and across a room.",
    summary: [
      "At first glance this suit looks almost plain. Come closer and a fine grid appears across the shoulder. A narrow pocket without a flap leaves the pattern in view at the hip.",
      "Thoạt nhìn, bộ suit xanh lá đậm này gần như trơn một màu. Lại gần, bạn sẽ thấy những đường kẻ mảnh đan thành ô nhỏ trên vai. Ở ngang hông, miệng túi viền nhỏ không nắp để lộ rõ mặt vải."
    ],
    views: [
      ["tu-the-tay-va-vat-ao", "/media/2026/12/st-tailor-fine-checks-at-the-shoulder-of-a-deep-green-jacket.webp", "/media/2026/12/st-tailor-green-suit-sleeve-at-rest.webp"],
      ["nhin-nghieng-khi-bo-tay-vao-tui", "/media/2026/12/st-tailor-green-jacket-profile-at-elbow.webp"]
    ],
    details: [
      ["Where the lines change direction", "Nơi đường kẻ đổi hướng",
        "Look just below the notch in the lapel. The fine lines run straight down the chest. On the other side of the armhole seam they curve around the upper arm. The light catches a few squares on the sleeve even when the rest of the jacket looks dark.",
        "Hãy nhìn ngay dưới góc chữ K trên ve áo. Những đường kẻ mảnh chạy thẳng xuống ngực. Phía bên kia đường ráp vòng nách, ô kẻ uốn theo bắp tay. Ánh sáng làm nổi vài ô trên tay áo dù phần thân vẫn sẫm màu."],
      ["How much pattern will show?", "Nhìn từ xa còn thấy rõ ô kẻ không?",
        "If you like the depth of this green, put a checked swatch beside a plain one over the shoulder of a jacket. Look in the mirror, then step back to the distance between two people across a meeting table. Choose the cloth whose colour you prefer from there, then come closer to compare the weaves.",
        "Nếu thích sắc xanh đậm này, bạn có thể đặt mẫu kẻ ô cạnh mẫu trơn trên vai áo khoác. Soi gương rồi lùi lại một khoảng bằng tầm nhìn giữa hai người ngồi đối diện qua bàn họp. Hãy chọn màu bạn thích ở khoảng cách ấy, sau đó lại gần để so vân dệt."]
    ],
    related: ["/du-an/thu-suit-xanh-la-dam/", "/du-an/chon-vai-cung-khach/", "/chon-vai-may-do/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-ao-so-mi-dang-dai/thu-co-ao-khi-bui-toc/",
    section: "fittings",
    labels: ["A wide collar with hair pinned up", "Thử cổ áo bản rộng khi búi tóc"],
    title: "Fitting a Wide Shirt Collar with Hair Up | S.T Tailor",
    description: "See an ivory shirt collar from the side and back. Bring your usual hair clip to a fitting and check the space above the collar as you look up and turn.",
    summary: [
      "A pale clip holds the client’s hair above the broad collar of her ivory shirt. From behind, you can see the curve of the collar across her shoulders. In profile, the space between the clip and the cloth is easier to judge.",
      "Khách dùng kẹp màu sáng búi tóc lên trên cổ áo sơ mi màu ngà. Từ phía sau, bạn thấy rõ đường cong của lá cổ trải ngang vai. Nhìn nghiêng sẽ dễ ước lượng khoảng cách giữa chiếc kẹp và mép cổ hơn."
    ],
    views: [
      ["thu-ao-so-mi-dang-dai", "/media/2026/12/st-tailor-ivory-shirt-collar-folded-down-at-the-mirror.webp"],
      ["ao-so-mi-nu-dang-dai-mau-nga", "/media/2026/12/st-tailor-ivory-shirt-collar-and-cuffs-in-profile.webp"],
      ["nang-va-tha-vai-ao", "/media/2026/12/st-tailor-ivory-shirt-shoulder-after-release.webp"]
    ],
    details: [
      ["Check the nape in profile", "Nhìn nghiêng phần gáy",
        "Wear the clip or comb you plan to use. Look straight ahead, then lift your chin as if looking up at a speaker. If a tooth of the clip touches the collar, hold that position for a moment. A second mirror helps you see which edge meets it first.",
        "Hãy dùng đúng chiếc kẹp hoặc lược cài tóc bạn định mang. Nhìn thẳng rồi ngẩng lên như khi nhìn người đang phát biểu trên bục. Nếu răng kẹp chạm cổ áo, hãy giữ yên một lát. Dùng thêm một chiếc gương để xem mép nào chạm trước."],
      ["Try the collar with your hair down", "Thả tóc để thử lại cổ áo",
        "If you usually take the clip out after work, do that at the fitting too. Lift your hair clear of the collar and let it fall over the back. If the points turn up when you turn your head, show the tailor where the fold begins before deciding how wide to cut the collar.",
        "Nếu thường tháo kẹp sau giờ làm, bạn cũng nên thử như vậy tại nhà may. Vén tóc ra khỏi cổ áo rồi thả xuống lưng. Nếu đầu lá cổ vểnh lên khi bạn quay đầu, hãy chỉ cho thợ chỗ vải bắt đầu gập trước khi quyết định độ rộng bản cổ."]
    ],
    related: ["/san-pham/ao-so-mi-nu-dang-dai-mau-nga/thu-khan-voi-co-ao-ban-rong/", "/quy-trinh-thu-do/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-do-tham-hoa-tiet/hoa-van-tu-vai-den-mang-set/",
    section: "shirts-and-trousers",
    labels: ["Swirls on a crimson shirt sleeve", "Họa tiết xoáy trên tay sơ mi đỏ thẫm"],
    title: "Crimson Shirt with Patterned Sleeves and Cuffs | S.T Tailor",
    description: "Follow the dark swirls on a crimson shirt from the shoulder seam to the broad cuff. Compare the pattern up close and on the wearer with light shorts.",
    summary: [
      "Dark rings and fine ripples run across a crimson shirt. One large oval sits just inside the shoulder seam. At the wrist, a smaller section of the pattern fills the broad cuff.",
      "Những vòng sẫm màu xen lẫn đường lượn mảnh trên nền sơ mi đỏ thẫm. Một hình bầu dục lớn nằm sát đường ráp vai về phía thân áo. Ở cổ tay, một phần nhỏ hơn của họa tiết nằm gọn trên bản măng sét."
    ],
    views: [
      ["co-ao-mang-set-va-hoa-tiet-do-tham", "/media/2026/12/st-tailor-crimson-shoulder-pattern.webp", "/media/2026/12/st-tailor-crimson-cuff-and-hem.webp"],
      ["so-mi-do-tham-va-xanh-co-vit-khi-mac", "/media/2026/12/st-tailor-crimson-shirt-on-body.webp"]
    ],
    details: [
      ["Choosing the part of the pattern to keep", "Chọn phần hoa văn muốn giữ",
        "At the shoulder, a line of tiny dots curves towards the seam and stops. The sleeve begins with another swirl. When we lay out a patterned shirt, we can move the paper pattern over the cloth and see where the seam will cut through a ring.",
        "Trên vai áo, một dải chấm nhỏ uốn cong rồi dừng ở đường may. Sang đầu tay áo lại là một nét xoáy khác. Khi đặt rập giấy lên vải, thợ có thể dịch rập để xem đường ráp sẽ cắt qua vòng họa tiết ở đâu."],
      ["A cuff against a light background", "Măng sét trên nền quần sáng màu",
        "On the stand, the cuff hangs beside the curved red hem. On the wearer, the light shorts bring out its outline. To compare two possible cuffs, fold a strip of cloth to the finished width and turn it around your wrist. Look at the outside with your arm down and again as you reach across a table.",
        "Trên ma-nơ-canh, măng sét buông cạnh đường lai cong cùng sắc đỏ. Khi khách mặc áo, nền quần lửng sáng màu làm nổi đường nét cửa tay. Để so hai cách đặt họa tiết, hãy gấp vải theo bề rộng măng sét rồi xoay quanh cổ tay. Nhìn mặt ngoài khi buông tay và khi đưa tay qua bàn."]
    ],
    related: ["/san-pham/so-mi-do-tham-hoa-tiet/", "/san-pham/so-mi-do-tham-hoa-tiet/nep-khuy-va-van-xoay/", "/du-an/chi-tiet-so-mi-may-do/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/thu-ao-cho-nguoi-phat-bieu/thu-tay-ao-voi-but-trinh-chieu/",
    section: "client-work",
    labels: ["Trying a speaker’s jacket with a slide remote", "Thử áo khoác với bút trình chiếu"],
    title: "A Conference Jacket Fitting with a Slide Remote | S.T Tailor",
    description: "Check the jacket sleeve when you point to a slide, turn towards the screen and put down the remote. Use two silver suit fitting photos as a guide.",
    summary: [
      "For a talk with slides, bring your presentation remote to the fitting. These two showroom photographs show what the tailor looks at on a silver-grey suit, from the folds inside a bent elbow to the cuff at rest.",
      "Nếu sẽ thuyết trình với màn chiếu, bạn hãy mang theo bút trình chiếu khi thử áo. Hai ảnh thử suit xám bạc tại nhà may cho thấy những chỗ thợ cần xem, từ nếp vải khi co khuỷu tay đến vị trí cửa tay khi buông lỏng."
    ],
    views: [
      ["nep-vai-o-khuyu-tay", "/media/2026/12/st-tailor-silver-grey-suit-sleeve-bent-above-a-pocket.webp"],
      ["cua-tay-ao-va-day-dong-ho", "/media/2026/12/st-tailor-silver-suit-sleeve-at-rest.webp"]
    ],
    details: [
      ["Turn towards the screen", "Xoay người về phía màn chiếu",
        "Hold the remote in your usual hand and choose a point high on the wall to one side. Turn towards it and gesture as you would during the talk. Tell the tailor where you first feel resistance. A tight cuff feels different from a pull across the upper back.",
        "Cầm bút bằng tay quen dùng và chọn một điểm cao trên tường ở bên cạnh. Xoay người về phía đó rồi đưa tay chỉ như lúc thuyết trình. Hãy cho thợ biết bạn thấy vướng đầu tiên ở đâu. Cảm giác bó ở cửa tay khác với cảm giác căng ngang lưng trên."],
      ["Put the remote down", "Đặt bút xuống bàn",
        "Rest the remote on a table and turn back towards the audience. Let your arm drop without straightening the jacket by hand. If the shirt cuff disappears into the sleeve, repeat the gesture more slowly so the tailor can see where the two layers catch.",
        "Đặt bút xuống bàn rồi quay lại phía người nghe. Buông tay tự nhiên, chưa vội kéo áo cho ngay ngắn. Nếu măng sét sơ mi lọt vào trong tay áo khoác, hãy lặp lại động tác chậm hơn để thợ xem hai lớp vải mắc vào nhau ở đâu."]
    ],
    related: ["/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/thu-ao-cho-nguoi-phat-bieu/", "/cham-soc-khach-hang/dat-may-theo-nhom/thu-ao-voi-micro-cai-ve/", "/du-an/trang-phuc-hoi-nghi/thu-hoa-tiet-truoc-ong-kinh/"]
  }),
  illustratedStudy({
    route: "/san-pham/suit-navy-hai-hang-khuy/so-mi-soc-hong-va-khan-vang/",
    section: "suits-and-jackets",
    labels: ["Pink stripes and a yellow square with a navy suit", "Suit navy phối sơ mi sọc hồng và khăn vàng"],
    title: "Navy Double-Breasted Suit with a Pink Shirt | S.T Tailor",
    description: "See how a pink striped shirt and a yellow pocket square sit between broad navy lapels. Compare the same colours with a patterned tie at a fitting.",
    summary: [
      "Seen at an angle, the two rows of buttons trace the overlap of the navy jacket. Only a narrow strip of pink shows below the collar. A small fold of yellow catches the eye on the other side of the lapel.",
      "Nhìn nghiêng, hai hàng khuy cho thấy phần thân trước chồng lên nhau của áo khoác navy. Dưới cổ áo chỉ lộ một khoảng sơ mi hồng hẹp. Bên kia ve áo, một nếp khăn vàng nhỏ tạo điểm nhấn."
    ],
    views: [
      ["hai-vat-ao-xam-va-xanh-navy", "/media/2026/12/st-tailor-side-view-of-navy-overlap-and-yellow-square.webp"],
      ["chinh-do-cao-cua-khan-vang", "/media/2026/12/st-tailor-raising-the-yellow-square-beside-a-patterned-tie.webp"]
    ],
    details: [
      ["Where the stripe disappears", "Chỗ sọc áo khuất dưới ve",
        "Fasten the jacket and look in a full-length mirror. Follow one pink stripe from the collar down to the edge of the lapel. Then turn slightly. On this jacket the broad lapel hides most of the pattern, leaving a sliver of pink near the top button.",
        "Cài khuy áo khoác rồi đứng trước gương toàn thân. Nhìn theo một sọc hồng từ cổ sơ mi xuống mép ve, sau đó xoay nhẹ người. Bản ve rộng của chiếc áo này che gần hết phần sọc, chỉ để lộ một vệt hồng gần khuy trên cùng."],
      ["Adding a tie for the evening", "Thêm cà vạt cho buổi tối",
        "The second photograph shows a patterned tie beside the yellow pocket square. If you plan to add a tie after work, bring it to the fitting. Start with just the edge of the square showing, then lift one corner until you can see the fold from across the room.",
        "Trong ảnh thứ hai, cà vạt họa tiết nằm cạnh chiếc khăn vàng. Nếu bạn định thắt cà vạt sau giờ làm, hãy mang theo khi thử áo. Lúc đầu chỉ để lộ mép khăn, sau đó nhấc dần một góc cho tới khi đứng bên kia phòng vẫn thấy rõ nếp gấp."]
    ],
    related: ["/san-pham/suit-navy-hai-hang-khuy/", "/san-pham/so-mi-hong-nhat-soc-min/", "/du-an/phoi-khan-tui-nguc/"]
  }),
  illustratedStudy({
    route: "/du-an/chon-vai-cung-khach/ghi-lai-ma-hai-mau-vai/",
    section: "client-work",
    labels: ["Keeping track of two cloth samples", "Ghi lại mã của hai mẫu vải"],
    title: "Comparing Two Suit Cloths at the Showroom | S.T Tailor",
    description: "Compare two suit fabrics at the showroom table. Keep the book name, colour code and intended garment together for your next visit to Ho Chi Minh City.",
    summary: [
      "Two books can each contain a page of almost identical navy blues. At the round table in our showroom, we open both books and place the cloths side by side. If you want time to decide, here is what to take away from the comparison.",
      "Hai cuốn sổ có thể cùng có một trang gồm nhiều sắc xanh navy gần giống nhau. Tại bàn tròn ở nhà may, chúng tôi mở cả hai cuốn và đặt hai mẫu cạnh nhau. Nếu muốn cân nhắc thêm, bạn có thể ghi lại vài chi tiết để lần tới tìm đúng mẫu."
    ],
    views: [
      ["chon-vai-tai-ban-tu-van", "/media/2026/12/st-tailor-cloth-library-beside-the-round-glass-table.webp", "/media/2026/12/st-tailor-turning-a-page-of-fabric-swatches.webp"]
    ],
    details: [
      ["One reference for each garment", "Ghi mã theo từng món",
        "Ask us to point out the book name and the reference beside each cutting. If one cloth is for the jacket and the other for a second pair of trousers, write that beside each code. Include the colour suffix, even when the first digits match.",
        "Bạn hãy nhờ thợ chỉ tên sổ và mã bên cạnh từng miếng vải. Nếu một mẫu để may áo khoác, mẫu kia để may thêm quần, hãy ghi tên món đồ cạnh từng mã. Nhớ ghi cả phần mã màu ở cuối, kể cả khi những số đầu giống nhau."],
      ["A note for your next visit", "Điều cần nhớ khi quay lại",
        "A note such as “the finer stripe beside my white shirt” can be more useful than a phone photograph under warm light. Bring the shirt back with the codes. We can find the cuttings, check availability and compare the actual colours again before you order.",
        "Một dòng như “mẫu sọc mảnh hơn khi đặt cạnh sơ mi trắng của mình” có thể hữu ích hơn ảnh chụp dưới đèn vàng. Khi quay lại, bạn mang theo áo và các mã đã ghi. Nhà may sẽ tìm mẫu, kiểm tra lượng vải còn và cùng bạn xem lại màu thật trước khi đặt may."]
    ],
    related: ["/du-an/chon-vai-cung-khach/", "/chon-vai-may-do/doc-thong-tin-mau-vai/", "/du-an/thu-vien-vai/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-mang-set-voi-tay-ao-khoac/tay-ao-khi-lay-do-trong-tui/",
    section: "fittings",
    labels: ["When a jacket cuff catches on a pocket", "Khi cửa tay áo vướng miệng túi"],
    title: "Jacket Sleeve and Pocket Clearance at a Fitting | S.T Tailor",
    description: "Try reaching into a jacket pocket with your shirt cuffs fastened. See how a tailor checks the sleeve buttons, pocket edge and lining as your hand comes out.",
    summary: [
      "Four dark buttons line the edge of the grey sleeve. A white shirt cuff curves just below it. A short movement with your own keys can tell us exactly where a button or cuff catches.",
      "Bốn chiếc khuy sẫm màu nằm dọc mép tay áo xám. Ngay bên dưới là một đường cong trắng của măng sét sơ mi. Chỉ cần thử lấy chùm chìa khóa vẫn dùng, bạn có thể chỉ cho thợ đúng chỗ khuy hoặc cửa tay áo bị vướng."
    ],
    views: [
      ["mau-chi-va-khuy-tay-ao", "/media/2026/12/st-tailor-white-shirt-cuff-below-four-dark-buttons-on-grey.webp"],
      ["mat-duoi-nap-tui", "/media/2026/12/st-tailor-navy-jacket-pocket-flap-reverse.webp"]
    ],
    details: [
      ["Pause where you feel the catch", "Dừng tay ngay chỗ vướng",
        "Button the shirt cuff as usual. Use an open pocket and leave any temporary stitching alone. Reach in slowly, then take your hand out. Pause if you feel resistance so the tailor can see which layer meets the pocket first.",
        "Cài khuy măng sét như thường ngày. Hãy thử với túi đã mở, giữ nguyên chỉ lược nếu miệng túi còn khâu kín. Từ từ đưa tay vào rồi rút ra. Nếu thấy vướng, dừng tay để thợ nhìn rõ lớp nào chạm miệng túi trước."],
      ["Check the pocket as well as the sleeve", "Xem cả túi áo lẫn cửa tay",
        "The navy flap in the close view shows the underside of a pocket. A corner can turn in as you reach past it. We check the flap, pocket lining and position of the sleeve buttons before deciding whether the sleeve itself needs work.",
        "Ảnh cận cảnh áo navy cho thấy mặt dưới nắp túi. Một góc nắp có thể gập vào trong khi tay lướt qua. Thợ sẽ xem nắp túi, lớp lót túi và vị trí khuy tay áo trước khi cân nhắc có cần sửa tay áo hay không."]
    ],
    related: ["/du-an/thu-mang-set-voi-tay-ao-khoac/", "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/nap-tui-ao-bi-venh/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-so-mi-nu-dang-dai-mau-nga/ly-lung-khi-deo-tui-cheo/",
    section: "womenswear",
    labels: ["A long ivory shirt with a crossbody bag", "Sơ mi dài màu ngà khi đeo túi chéo"],
    title: "A Long Ivory Shirt with a Crossbody Bag | S.T Tailor",
    description: "See how the back pleat falls on our long ivory shirt. Try your own bag at a fitting to check the strap, shoulder seam and hem as you walk.",
    summary: [
      "Two folds fall from the centre of the back on this ivory shirt. A narrow bag strap crosses them at an angle. If you usually carry a bag on one shoulder, bring it along so we can see where the strap catches the cloth.",
      "Từ giữa lưng chiếc sơ mi màu ngà, hai nếp vải buông xuống. Dây túi đeo chéo vắt ngang cả hai nếp. Nếu bạn thường đeo túi về một bên vai, hãy mang theo khi thử áo để thợ xem dây túi giữ vải ở chỗ nào."
    ],
    views: [
      ["cau-vai-va-ly-lung", "/media/2026/12/st-tailor-back-pleat-as-the-long-ivory-shirt-settles.webp"],
      ["so-mi-trang-co-dung", "/media/2026/12/st-tailor-white-shirt-hem-and-open-cuff-in-profile.webp"]
    ],
    details: [
      ["Start with the bag at your hip", "Đặt túi ở bên hông như thường ngày",
        "Put your usual things in the bag. Walk a few steps, then reach into it. Ask someone to look at the back before you smooth the shirt down. If one fold is caught, lift the strap a little and see whether the fabric falls back on its own.",
        "Cho vào túi những món bạn thường mang. Đi vài bước rồi mở túi lấy đồ. Trước khi vuốt lại áo, nhờ người đứng sau xem có nếp vải nào bị giữ lại không. Nhấc nhẹ dây túi để xem vải có tự buông xuống như cũ không."],
      ["Check the hem from the side", "Nhìn đường lai từ bên hông",
        "The side view of the white shirt shows the curve of a shorter hem. On the longer ivory shirt, check where the bag rests against that curve when you sit. Try one adjustment to the strap before deciding whether to alter the shirt length.",
        "Ảnh nhìn nghiêng của chiếc sơ mi trắng cho thấy đường cong của lai áo ngắn hơn. Với sơ mi dài màu ngà, hãy ngồi xuống xem đáy túi tì vào đâu trên đường lai. Thử chỉnh dây túi một nấc trước khi quyết định có cần sửa chiều dài áo không."]
    ],
    related: ["/san-pham/ao-so-mi-nu-dang-dai-mau-nga/", "/du-an/thu-ao-so-mi-dang-dai/chon-do-cao-duong-xe-suon/", "/dich-vu/trang-phuc-nu/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-khoac-navy-tui-trong-vien-hoa-van/tui-dung-danh-thiep/",
    section: "suits-and-jackets",
    labels: ["An inside pocket for business cards", "Túi trong để danh thiếp"],
    title: "A Business Card Pocket in a Navy Jacket | S.T Tailor",
    description: "Compare the gold piping on a navy jacket with a buttoned inside pocket. Check the reach and depth for a business card case at a fitting in Ho Chi Minh City.",
    summary: [
      "A fine gold line follows the opening of the striped pocket inside this navy jacket. When a client uses a card case, we start with the case itself. A slim metal case has a firm corner that can catch on the end of a pocket.",
      "Bên trong chiếc áo khoác navy, một đường viền vàng mảnh chạy theo miệng túi kẻ sọc. Nếu khách dùng hộp danh thiếp, chúng tôi thử ngay với chiếc hộp đó. Góc cứng của hộp kim loại mỏng có thể vướng vào đầu miệng túi."
    ],
    views: [
      ["duong-vien-va-van-xoay", "/media/2026/12/st-tailor-gold-piping-above-the-striped-inside-pocket-on-navy.webp"],
      ["ao-khoac-xam-bac-mat-trong-lot-hoa", "silver-grey-floral-jacket-inside-pocket-and-label"]
    ],
    details: [
      ["Leave room for your fingertips", "Chừa chỗ để cầm hộp",
        "With the jacket open, slip the case into the pocket using the hand you would offer a card with. Take it out again. If you have to lift the whole jacket front to reach it, ask the tailor to pin a shallower pocket bag and try again.",
        "Mở khuy áo, dùng tay bạn thường đưa danh thiếp để đặt hộp vào túi rồi lấy ra. Nếu phải nhấc cả vạt áo lên mới chạm được hộp, hãy nhờ thợ ghim thử cho lòng túi nông hơn rồi thử lại."],
      ["Decide which pocket to fasten", "Chọn túi cần cài khuy",
        "The silver-grey jacket has a button at the pocket opening. Try that fastening with one hand while holding a folder in the other. You may prefer an open pocket for cards during a reception and a separate buttoned pocket for the things you will put away for the evening.",
        "Chiếc áo xám bạc có khuy ngay miệng túi trong. Hãy thử mở khuy bằng một tay khi tay kia cầm bìa tài liệu. Trong buổi tiếp khách, có thể bạn sẽ thích để danh thiếp ở túi không cài khuy và cất những món ít dùng trong một túi riêng có khuy."]
    ],
    related: ["/san-pham/ao-khoac-navy-tui-trong-vien-hoa-van/", "/du-an/thu-tui-trong-ao-khoac/", "/cam-nang-may-do/chon-tui-ao-khoac/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-hoi-nghi/thu-ao-khi-cam-bia-tai-lieu/",
    section: "client-work",
    labels: ["Carrying a folder between conference sessions", "Cầm bìa tài liệu khi chuyển phòng họp"],
    title: "Fitting a Conference Jacket with a Folder | S.T Tailor",
    description: "Bring your conference folder to a jacket fitting. Check the sleeve at the elbow, the lapel and the back of the shoulder as you change hands.",
    summary: [
      "In the navy fitting, the client bends his arm while the tailor brings the jacket fronts together. Try that position with the folder you will carry between sessions. The thickness of a conference programme can change how far the elbow rests from the body.",
      "Trong buổi thử áo navy, khách co tay khi thợ khép hai vạt áo. Hãy thử tư thế đó với bìa tài liệu bạn sẽ cầm khi chuyển phòng họp. Một tập tài liệu dày có thể khiến khuỷu tay cách thân người xa hơn thường lệ."
    ],
    views: [
      ["cai-khuy-va-dua-tay-ve-truoc", "/media/2026/12/st-tailor-bent-sleeve-beside-the-navy-jacket-waist.webp"],
      ["tu-the-tay-va-vat-ao", "/media/2026/12/st-tailor-fine-checks-at-the-shoulder-of-a-deep-green-jacket.webp"],
      ["chinh-vai-ao-xam-bac", "silver-grey-three-piece-back-fitting"]
    ],
    details: [
      ["Change hands before the greeting", "Đổi tay trước khi bắt tay",
        "Hold the folder against your side, transfer it to the other hand and reach forward to greet someone. Tell the tailor if the sleeve catches at the elbow or if the collar presses against your neck. Repeat the movement once with the jacket open.",
        "Áp bìa tài liệu sát bên người, chuyển sang tay kia rồi đưa tay ra bắt tay. Hãy cho thợ biết nếu tay áo bị vướng ở khuỷu hoặc cổ áo tì vào gáy. Mở khuy áo và lặp lại động tác một lần nữa."],
      ["Give the jacket a moment to settle", "Đợi thân áo buông trở lại",
        "Set the folder on the table and lower your arms. On the dark green jacket, the small checks make the direction of the sleeve easy to follow. From behind, as in the silver-grey fitting, the tailor can see whether a fold stays across one shoulder after the other side has settled.",
        "Đặt bìa tài liệu xuống bàn rồi hạ tay. Trên chiếc áo xanh lá đậm, ô ca rô nhỏ giúp bạn nhìn rõ hướng buông của tay áo. Nhìn từ phía sau như trong buổi thử áo xám bạc, thợ có thể thấy một bên vai còn nếp kéo hay không khi bên kia đã phẳng."]
    ],
    related: ["/du-an/trang-phuc-hoi-nghi/", "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/", "/san-pham/ao-khoac-navy-tui-trong-vien-hoa-van/tui-dung-danh-thiep/"]
  }),
  illustratedStudy({
    route: "/du-an/khach-hang-quoc-te/mang-so-mi-mau-ve-viet-nam/",
    section: "client-work",
    labels: ["Bringing a favourite shirt to Vietnam", "Mang sơ mi mặc vừa về Việt Nam"],
    title: "Bringing a Favourite Shirt to Your Fitting | S.T Tailor",
    description: "Visiting Ho Chi Minh City with one shirt to use as a reference? Compare its collar, upper sleeve and cuff with a tailor before ordering another.",
    summary: [
      "A shirt can be comfortable at the neck yet pull across the upper arm when you drive. If there is room in your suitcase for one sample, pack the shirt you wear most often and tell us which part you would like to keep.",
      "Một chiếc sơ mi có thể vừa cổ nhưng lại căng ở bắp tay khi lái xe. Nếu trong vali chỉ còn chỗ cho một chiếc áo mẫu, hãy mang chiếc bạn mặc thường xuyên nhất và cho nhà may biết phần nào bạn muốn giữ nguyên."
    ],
    views: [
      ["co-ao-va-mang-set-so-mi-da-gap", "folded-pale-shirt-on-navy-surface"],
      ["duong-vong-nach-tren-so-mi-trang", "/media/2026/12/st-tailor-checking-a-white-shirt-at-the-upper-sleeve.webp"],
      ["co-ao-va-nep-ly", "/media/2026/12/st-tailor-long-white-shirt-cuff-below-dark-jacket-sleeves.webp"]
    ],
    details: [
      ["Bring it after its usual wash", "Mang áo đã giặt như thường lệ",
        "At the first appointment, button the collar as you normally wear it. Point out any button you have moved or a cuff you have had altered. This tells us which details of the shirt as it is today you want in the new one.",
        "Trong buổi hẹn đầu, hãy cài cổ áo như khi bạn mặc hằng ngày. Chỉ cho thợ khuy nào đã dời vị trí hoặc bên măng sét nào từng sửa. Nhờ vậy, thợ biết những chi tiết nào trên chiếc áo hiện tại cần giữ lại cho áo mới."],
      ["Save time for one comparison", "Dành thời gian thử đối chiếu",
        "Bring the sample back to the fitting. Try each shirt with the same jacket, reach forward, then rest your hands in your lap. Compare the space around the upper arm and how much cuff shows. Tell us when you need the original shirt back if you plan to wear it during the trip.",
        "Khi đến thử, hãy mang theo áo mẫu. Lần lượt mặc từng chiếc với cùng một áo khoác, đưa hai tay ra trước rồi đặt tay lên đùi. So độ rộng ở bắp tay và phần măng sét lộ ra. Nếu định mặc áo mẫu trong chuyến đi, hãy cho nhà may biết lúc nào bạn cần lấy lại áo."]
    ],
    related: ["/du-an/khach-hang-quoc-te/", "/cam-nang-may-do/mang-trang-phuc-mau-den-buoi-tu-van/", "/cam-nang-may-do/kiem-tra-phom-so-mi/", "/dich-vu/so-mi-may-do/"]
  }),
  illustratedStudy({
    route: "/san-pham/blazer-xanh-hai-hang-khuy/phoi-quan-lanh-mau-sang/",
    section: "suits-and-jackets",
    labels: ["Light linen trousers with a blue blazer", "Quần lanh sáng màu phối với blazer xanh"],
    title: "Light Linen Trousers with a Blue Blazer | S.T Tailor",
    description: "See our blue double-breasted blazer with grey trousers, then compare pale linen swatches for a summer pair. Check the shirt, pockets and waistband together.",
    summary: [
      "Our client wears this blue double-breasted blazer with grey trousers and black shoes. If you want a lighter pair for summer, keep the white shirt as a reference when you compare linen colours.",
      "Trong ảnh, khách mặc blazer xanh hai hàng khuy với quần xám và giày đen. Nếu muốn may thêm một chiếc quần sáng màu cho mùa hè, bạn hãy lấy chiếc sơ mi trắng làm mốc khi so màu vải lanh."
    ],
    views: [
      ["ao-khoac-tu-dung-den-ngoi", "blue-double-breasted-blazer-side-fitting"],
      ["blazer-xanh-hai-hang-khuy", "double-breasted-blue-blazer-grey-trousers"],
      ["so-sanh-lanh-va-cotton", "/media/2026/12/st-tailor-monte-carlo-cloth-book.webp"]
    ],
    details: [
      ["Compare white with natural linen", "So màu trắng với màu lanh tự nhiên",
        "The white shirt shows in a small triangle between the lapels. Fold one cuff over the large linen square in the Monte Carlo book. Now put it beside the white swatch at the top of the left column. With the blazer between them, decide whether you prefer two whites or a warmer shade below the waist.",
        "Sơ mi trắng lộ ra thành một khoảng tam giác nhỏ giữa hai ve áo. Hãy đặt măng sét lên mẫu lanh vuông lớn trong sổ Monte Carlo, rồi chuyển sang mẫu trắng ở đầu cột bên trái. Đặt blazer vào giữa sơ mi và mẫu vải để xem bạn thích phối hai sắc trắng hay chọn tông ấm hơn cho quần."],
      ["Try the trousers with the blazer open", "Mở khuy blazer khi thử quần",
        "An overlapping jacket front can hide much of the waistband. Open it, tuck the shirt in and check in daylight where the shirttail ends. If its edge shows through the linen, compare a denser weave and try a sample of the pocket lining underneath before choosing the cloth.",
        "Hai vạt áo chồng lên nhau có thể che gần hết cạp quần. Bạn hãy mở khuy, sơ vin rồi đứng dưới ánh sáng tự nhiên để xem có thấy mép đuôi áo qua lớp lanh không. Nếu thấy rõ, hãy thử mẫu dệt dày hơn và đặt một mảnh lót túi bên dưới trước khi chọn vải."]
    ],
    related: ["/san-pham/blazer-xanh-hai-hang-khuy/", "/chon-vai-may-do/kiem-tra-do-xuyen-sang-cua-vai/", "/dich-vu/quan-tay-may-do/"]
  }),
  illustratedStudy({
    route: "/san-pham/dam-mau-dao-theu-la/phoi-khan-choang-vai/",
    section: "womenswear",
    labels: ["A shawl with an embroidered dress", "Khăn choàng vai phối với đầm thêu"],
    title: "Choosing a Shawl for an Embroidered Dress | S.T Tailor",
    description: "Use the amber leaves on a peach dress to choose a shawl for an evening reception. Try the drape over both shoulders and check where the trim meets the stitches.",
    summary: [
      "A slender branch curves just below the neckline of this peach dress. Bring your shawl to the fitting if you plan to cover your shoulders for the ceremony and take it off for the reception.",
      "Một nhánh lá mảnh uốn theo đường cổ chiếc đầm màu đào. Nếu bạn định choàng khăn khi làm lễ rồi bỏ khăn để dự tiệc, hãy mang khăn theo khi thử đầm."
    ],
    views: [
      ["mau-chi-tren-tung-chiec-la", "/media/2026/12/st-tailor-sparse-leaf-sprig-below-peach-neckline.webp", "/media/2026/12/st-tailor-gold-and-russet-leaves-on-peach-dress.webp"],
      ["dam-mau-dao-theu-la", "peach-dress-embroidered-leaves"]
    ],
    details: [
      ["Pick a colour from a single leaf", "Chọn màu khăn từ một chiếc lá",
        "In the close view, ivory thread runs beside gold and russet. Hold a plain shawl against each of those colours in turn. A narrow fold is enough for the first comparison. Then open the shawl across both shoulders to see how much colour it brings to your face.",
        "Trong ảnh cận, màu chỉ ngà nằm cạnh vàng và nâu đỏ. Hãy ướm khăn trơn cạnh từng màu chỉ. Ban đầu, bạn chỉ cần gấp khăn thành một dải hẹp để so màu. Sau đó, mở khăn phủ cả hai vai để xem sắc khăn khi ở gần khuôn mặt."],
      ["Check the edge against the stitching", "Xem mép khăn tiếp xúc với đường thêu ra sao",
        "Let the two ends hang as you would wear them, then reach forward to greet a guest. If a fringe or clasp falls across the raised stitching, try moving that end over one shoulder. Before the embroidery begins, we can also mark where you want the first leaves to appear below the fold.",
        "Thả hai đầu khăn theo cách bạn định choàng rồi đưa tay ra trước như lúc chào khách. Nếu tua rua hoặc khuy cài chạm vào phần thêu nổi, bạn hãy thử vắt đầu khăn đó qua vai. Trước khi thêu, nhà may cũng có thể đánh dấu vị trí những chiếc lá đầu tiên mà bạn muốn để lộ dưới nếp khăn."]
    ],
    related: ["/san-pham/dam-mau-dao-theu-la/bo-cuc-hoa-tiet-theu/", "/cam-nang-may-do/chuan-bi-trang-phuc-cuoi/trang-phuc-cha-me-hai-ben/", "/bao-quan-giat-la/bao-quan-lop-lot-va-phu-lieu/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-trang-co-dung/chon-mau-chi-khuyet-mang-set/",
    section: "shirts-and-trousers",
    labels: ["Choosing thread for a white cuff", "Chọn màu chỉ thùa khuyết trên măng sét trắng"],
    title: "Choosing Buttonhole Thread for a White Shirt | S.T Tailor",
    description: "Use the blue check inside a white cuff to choose buttonhole thread. Compare it with matching white stitching on a band collar and test a sample with your jacket.",
    summary: [
      "Blue checks show inside a folded white cuff. On another shirt, white stitching follows the curve of a stand collar. If you like both, try using one shade of blue from the check to outline a buttonhole on an otherwise plain shirt.",
      "Bên trong măng sét trắng gấp lại là một lớp vải ca rô xanh. Ở chiếc sơ mi khác, chỉ trắng chạy theo đường cong của cổ đứng. Nếu thích cả hai, bạn có thể chọn một sắc xanh trong ô ca rô để thùa khuyết trên nền sơ mi trắng trơn."
    ],
    views: [
      ["co-ao-va-mang-set-so-mi-da-gap", "shirt-cuff-buttonhole-and-tonal-buttons"],
      ["khuy-co-va-duong-vai-so-mi-trang", "/media/2026/12/st-tailor-white-stand-collar-button-and-opening.webp"],
      ["phoi-so-mi-va-ao-le-phuc", "black-evening-sleeve-and-white-cuff"]
    ],
    details: [
      ["Look at a stitched sample", "Xem mẫu đã thùa khuyết",
        "A single strand of navy thread can look faint against white cotton. Close stitches make a much darker line. Ask to see the thread worked into a sample of your shirting and put a button on top. Check the colour that remains visible at either end.",
        "Một sợi chỉ navy đặt trên vải cotton trắng có thể trông khá nhạt. Khi thùa khuyết, các mũi chỉ sít nhau tạo thành đường viền đậm hơn hẳn. Hãy xem mẫu khuyết đã thùa trên vải sơ mi bạn chọn rồi đặt khuy lên trên để nhìn phần màu còn lộ ở hai đầu."],
      ["Decide when the colour should show", "Bạn muốn thấy đường chỉ lúc nào?",
        "With the jacket on, rest your hands at your sides and then fold your arms. A cuff detail may come into view only as the sleeve moves back. For a shirt you often wear on its own, compare that small accent at the wrist with a matching buttonhole at the neck.",
        "Khi mặc áo khoác, hãy buông tay rồi khoanh tay trước ngực. Có khi đường chỉ ở măng sét chỉ lộ ra lúc tay áo khoác kéo lên. Nếu thường mặc sơ mi riêng, bạn có thể thử thêm một khuyết cùng màu ở cổ áo rồi so với cách chỉ nhấn màu ở cổ tay."]
    ],
    related: ["/san-pham/so-mi-trang-co-dung/", "/san-pham/so-mi-trang-vien-ca-ro/", "/du-an/thu-mang-set-voi-tay-ao-khoac/"]
  }),
  illustratedStudy({
    route: "/du-an/khach-hang-quoc-te/phoi-mau-anh-gia-dinh-tu-xa/",
    section: "client-work",
    labels: ["Planning colours for a family portrait from abroad", "Chọn màu trang phục chụp ảnh gia đình từ xa"],
    title: "Family Portrait Outfits for a Visit to Vietnam | S.T Tailor",
    description: "Planning a family portrait when you return to Vietnam? Compare a rose jacket with grey checks and choose a cloth reference relatives can use before you arrive.",
    summary: [
      "If your family will meet in Ho Chi Minh City just before a portrait sitting, start with the outfit one person already owns. A grey checked sleeve beside a rose lapel shows how two colours look where they touch in a photograph.",
      "Nếu cả nhà chỉ gặp nhau tại TP. Hồ Chí Minh ngay trước buổi chụp ảnh, hãy bắt đầu từ bộ đồ một người đã có sẵn. Tay áo ca rô xám nằm cạnh ve áo hồng trong ảnh cho thấy hai màu trông thế nào khi mọi người đứng sát nhau."
    ],
    views: [
      ["ao-ca-ro-xam-giua-xanh-va-hong", "/media/2026/12/st-tailor-grey-checked-sleeve-against-rose-lapel.webp"],
      ["hai-nguoi-ban-hai-bo-suit", "/media/2026/12/st-tailor-two-friends-smile-for-a-seated-suit-portrait.webp"],
      ["mau-vai-meltham-mills", "/media/2026/12/st-tailor-meltham-mills-cream-cards-with-swatch-cuttings.webp"]
    ],
    details: [
      ["Agree on the lightest and darkest pieces", "Chọn trước hai bộ sáng nhất và sẫm nhất",
        "In the showroom portrait, one friend wears ivory and the other wears charcoal. They frame the photograph in light and dark. For a family group, ask who plans to wear a pale colour. If several people would like blue, try a brighter blue between two navy jackets before asking everyone to match.",
        "Trong bức ảnh ở nhà may, hai người bạn mặc suit màu ngà và xám than, tạo hai mảng sáng và tối ở hai bên khung hình. Với ảnh gia đình, hãy hỏi trước ai định mặc màu sáng. Nếu nhiều người cùng thích màu xanh, bạn hãy thử xếp một chiếc áo xanh sáng hơn giữa hai áo navy trước khi chọn cùng một màu cho cả nhà."],
      ["Bring one piece to the final comparison", "Mang theo một món để so màu lần cuối",
        "Ask a relative to photograph the garment in daylight beside a white shirt. A picture can help narrow the choice to two or three cards before your flight. Bring the garment or a cutting to the showroom to compare the actual colours. Let us know when each person arrives and when the photographer expects the group.",
        "Nhờ người thân đặt trang phục cạnh sơ mi trắng và chụp dưới ánh sáng ban ngày. Trước chuyến bay, bạn có thể dựa vào ảnh để chọn trước hai hoặc ba mẫu. Hãy mang trang phục hoặc một mảnh vải đến nhà may để so màu thực tế. Cho chúng tôi biết ngày từng người đến và giờ hẹn chụp ảnh của cả nhà."]
    ],
    related: ["/du-an/khach-hang-quoc-te/", "/du-an/khach-hang-quoc-te/chon-mau-vai-truoc-chuyen-di/", "/cham-soc-khach-hang/dat-may-theo-nhom/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-khoac-jacquard-hoa/chon-hoa-tiet-boc-khuy/",
    section: "suits-and-jackets",
    labels: ["A covered button in floral jacquard", "Khuy bọc vải jacquard hoa"],
    title: "Choosing a Floral Jacquard Jacket Button | S.T Tailor",
    description: "See how a covered button sits among magenta flowers on a violet evening jacket. Choose which part of the weave to show and set cloth aside for a spare.",
    summary: [
      "Follow the curved lapel down to the single fastening on this evening jacket. A small round button almost disappears into the magenta and violet flowers. The light on its raised edge gives it away.",
      "Nhìn dọc theo ve áo cong xuống chỗ cài khuy duy nhất trên chiếc áo khoác dự tiệc. Khuy tròn nhỏ gần như hòa vào những bông hoa hồng tím. Khi ánh sáng chạm vào mép khuy hơi nổi, bạn mới thấy rõ đường viền."
    ],
    views: [
      ["duong-ve-va-nap-tui-ao-jacquard", "/media/2026/09/st-tailor-floral-dinner-jacket-front.png", "/media/2026/09/st-tailor-floral-dinner-jacket-texture.jpg"]
    ],
    photoCollectionHeading: ["The button at the left edge of the pocket detail", "Khuy áo ở mép trái ảnh chụp cận túi"],
    details: [
      ["Choose the colour with the jacket closed", "Chọn màu khi hai vạt đã khép",
        "Where the fronts overlap, the button comes through onto a different part of the floral pattern. Hold the two fronts together at the fitting. If a violet flower falls next to the buttonhole, a violet centre will blend in. A small patch of bright pink will draw the eye to the waist.",
        "Khi hai vạt chồng lên nhau, khuy xuyên qua khuyết và nằm trên một phần hoa văn khác. Lúc thử, hãy khép hai vạt đúng vị trí cài. Nếu cạnh khuyết có bông hoa tím, mặt khuy màu tím sẽ tiệp với hoa. Một mảng hồng tươi nhỏ sẽ tạo điểm nhấn ở eo."],
      ["Allow for the rounded edge", "Tính cả phần vải ôm mép khuy",
        "A sliver of colour near the edge of a flat sample can disappear when the cloth wraps around the button. Ask to see a sample from the side as well as from the front. If you like a particular curl of a leaf, look for the next repeat in the cloth while there is still enough to cover a spare.",
        "Một vệt màu sát mép mẫu vải phẳng có thể khuất đi khi bọc vải quanh khuy. Hãy xem khuy mẫu cả từ phía trước lẫn bên hông. Nếu thích nét cong của một chiếc lá, bạn có thể nhờ thợ tìm chiếc lá tương tự ở đoạn hoa văn kế tiếp khi vẫn còn đủ vải để bọc thêm khuy dự phòng."]
    ],
    related: ["/san-pham/ao-khoac-jacquard-hoa/", "/san-pham/ao-khoac-mau-nga/khuy-dong-mau-va-khuy-boc-vai/", "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/thay-khuy-boc-vai/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-hong-nhat-soc-min/mang-set-trang-hay-ke-soc/",
    section: "shirts-and-trousers",
    labels: ["White or striped cuffs on a pink shirt?", "Sơ mi hồng nên phối măng sét trắng hay sọc?"],
    title: "White or Striped Cuffs on a Pink Shirt? | S.T Tailor",
    description: "Compare a striped pink cuff under navy cloth with a plain white cuff under a dinner jacket. Decide whether the cuff should echo the shirt or a contrast collar.",
    summary: [
      "With the navy sleeve lifted, you can count the pink stripes on the shirt cuff. Lower the sleeve until only a narrow edge shows and those stripes soften into a fine line of colour.",
      "Khi nâng tay áo khoác xanh navy lên, bạn có thể đếm từng sọc hồng trên măng sét sơ mi. Khi tay áo khoác hạ xuống và chỉ còn lộ một mép nhỏ, các sọc hồng hòa thành một đường màu nhạt."
    ],
    views: [
      ["so-mi-soc-hong-va-vien-sang", "/media/2026/12/st-tailor-navy-sleeve-over-striped-pink-cuff.webp"],
      ["duong-xe-va-hang-khuy-tay", "/media/2026/12/st-tailor-tuxedo-button-row-and-white-cuff.webp"]
    ],
    photoCollectionHeading: ["A plain white cuff below black cloth", "Măng sét trắng trơn dưới tay áo đen"],
    details: [
      ["Choose the collar and cuffs together", "Chọn vải cho cả cổ áo và măng sét",
        "For a shirt with pink stripes right up to the collar points, we can carry the stripe through to the cuffs. If you prefer a plain white collar, put a piece of that same white beside the navy sleeve. Across a table, the white at your wrist will pick up the colour near your face.",
        "Nếu sơ mi có sọc hồng chạy đến tận chóp lá cổ, nhà may có thể dùng cùng vải sọc cho măng sét. Nếu bạn thích cổ áo trắng trơn, hãy đặt một mảnh vải trắng cùng loại cạnh tay áo navy. Người ngồi đối diện sẽ thấy sắc trắng ở cổ tay ăn ý với màu cổ áo."],
      ["Compare equal widths", "Để lộ hai mép vải rộng bằng nhau",
        "The white cuff beneath the black dinner jacket gives a clear edge to the sleeve. To judge that effect with your own jacket, fold a white swatch over one wrist and the pink stripe over the other. Leave the same width visible on each side, then rest your forearms on the table.",
        "Măng sét trắng dưới áo lễ phục đen làm nổi đường viền cửa tay. Để xem hiệu ứng này trên áo khoác của bạn, hãy gấp mẫu trắng quanh một cổ tay và mẫu sọc hồng quanh tay kia. Để hai mép vải lộ ra bằng nhau rồi đặt hai cẳng tay lên bàn."]
    ],
    related: ["/san-pham/so-mi-hong-nhat-soc-min/", "/san-pham/so-mi-soc-nho-co-trang/", "/du-an/thu-mang-set-voi-tay-ao-khoac/", "/dich-vu/so-mi-may-do/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-so-mi-nu-dang-dai-mau-nga/thu-ao-voi-ao-khoac-ngan/",
    section: "womenswear",
    labels: ["A short jacket over a long ivory shirt", "Áo khoác ngắn mặc ngoài sơ mi dài màu ngà"],
    title: "A Short Jacket over a Long Ivory Shirt | S.T Tailor",
    description: "Fit a short jacket over a long ivory shirt. Follow the centre pleat below the back yoke and check where the jacket hem meets the loose folds as you walk.",
    summary: [
      "A single pleat opens below the back yoke of this long ivory shirt. If you wear a short jacket over it, the hem of the jacket will cross that pleat. Where the two meet can change the way the shirt falls almost to the ankle.",
      "Một đường ly mở ra dưới cầu vai sau của chiếc sơ mi dài màu ngà. Khi bạn khoác thêm áo ngắn bên ngoài, lai áo khoác sẽ vắt ngang đường ly. Vị trí hai lớp áo gặp nhau có thể làm thay đổi độ rủ của vạt sơ mi dài gần đến mắt cá chân."
    ],
    views: [
      ["do-rong-tay-ao-khi-cu-dong", "/media/2026/12/st-tailor-ivory-shirt-back-when-reaching-forward.webp"],
      ["vat-ao-khi-xoay-nguoi", "/media/2026/12/st-tailor-front-edges-of-the-long-ivory-shirt-at-rest.webp"]
    ],
    photoCollectionHeading: ["The long shirt fronts at rest", "Hai vạt sơ mi dài khi đứng yên"],
    details: [
      ["Watch the pleat below the jacket", "Quan sát đường ly dưới lai áo khoác",
        "Try on the shirt alone and reach forward as the client does in the photograph. Repeat the movement with your jacket fastened. If a ridge of ivory cloth gathers just above the jacket hem, open the jacket and see whether the fold drops. That gives the tailor a place to check the width across the back.",
        "Hãy mặc riêng sơ mi rồi đưa tay ra trước như vị khách trong ảnh. Lặp lại động tác sau khi mặc thêm áo khoác và cài khuy. Nếu vải màu ngà dồn thành nếp ngay trên lai áo khoác, hãy mở khuy xem nếp vải có buông xuống không. Thợ may sẽ biết cần kiểm tra độ rộng thân sau ở đâu."],
      ["Walk a few steps before choosing the length", "Bước vài bước trước khi chọn chiều dài",
        "Look down the two front edges of the shirt in a full-length mirror. Take a few steps, turn and stop. If one front keeps catching at the hip, try a slightly shorter jacket length with the hem pinned up. Compare the two lengths in your usual shoes.",
        "Hãy nhìn dọc hai mép vạt sơ mi trong gương toàn thân. Bước vài bước, xoay người rồi dừng lại. Nếu một vạt cứ mắc ở hông, hãy nhờ thợ ghim lai áo khoác lên một chút để thử dáng ngắn hơn. So hai chiều dài khi mang đôi giày bạn thường đi."]
    ],
    related: ["/san-pham/ao-so-mi-nu-dang-dai-mau-nga/", "/du-an/thu-ao-so-mi-dang-dai/", "/dich-vu/trang-phuc-nu/"]
  }),
  illustratedStudy({
    route: "/du-an/khach-hang-quoc-te/thu-suit-cho-le-dang-tra/",
    section: "client-work",
    labels: ["A suit for a wedding tea ceremony", "Thử suit cho lễ dâng trà ngày cưới"],
    title: "Fitting a Wedding Suit for a Tea Ceremony | S.T Tailor",
    description: "Returning to Vietnam for your wedding? Try offering a cup with both hands in your wedding suit. Test your shirt cuffs, jacket back and trouser fit together.",
    summary: [
      "If your family plans to serve tea during the wedding, tell us where the elders will sit and how you will offer the cup. The reach across a low table is quite different from the movement you make standing beside a chair.",
      "Nếu gia đình có nghi thức dâng trà trong ngày cưới, hãy cho nhà may biết ông bà, cha mẹ sẽ ngồi ở đâu và bạn sẽ dâng trà thế nào. Khi cúi trao tách trà qua bàn thấp, bạn cần đưa tay xa hơn so với lúc đứng cạnh ghế."
    ],
    views: [
      ["ao-khoac-tu-dung-den-ngoi", "navy-blazer-fitting-waist-and-lower-sleeve", "navy-blazer-fitting-forward-reach"]
    ],
    photoCollectionHeading: ["A forward reach in a navy blazer fitting", "Động tác đưa tay ra trước khi thử blazer xanh navy"],
    details: [
      ["Rehearse with an empty cup", "Thử với tách trà rỗng",
        "These showroom photographs show the sleeve at rest and with the forearm raised. At your own fitting, hold an empty cup and saucer in both hands. Offer them to someone seated opposite you. Notice whether the jacket draws tight across your back or a shirt cuff brushes the saucer as you lower it.",
        "Hai ảnh tại nhà may cho thấy tay áo lúc buông xuôi và khi nâng cẳng tay. Đến lượt bạn thử đồ, hãy dùng hai tay nâng tách trà rỗng cùng đĩa lót rồi trao cho người ngồi đối diện. Để ý xem lưng áo khoác có căng hoặc măng sét sơ mi có chạm đĩa khi bạn hạ tay không."],
      ["Try the trousers in the same position", "Thử quần trong tư thế dâng trà",
        "If you will kneel, practise getting down and standing up again in the trousers, with both hands free first. Tell us if the waistband presses or the cloth catches at the knee. For a short visit to Ho Chi Minh City, leave time to repeat the movement after any adjustments and before the family gathering.",
        "Nếu gia đình có tục quỳ dâng trà, trước tiên hãy để hai tay trống rồi thử quỳ xuống và đứng lên khi mặc quần tây. Báo cho thợ nếu cạp quần cấn hoặc vải vướng ở đầu gối. Nếu chỉ ở TP. Hồ Chí Minh vài ngày, hãy chừa thời gian thử lại sau khi chỉnh sửa và trước buổi lễ."]
    ],
    related: ["/du-an/khach-hang-quoc-te/ve-viet-nam-du-le-cuoi/", "/du-an/khach-hang-quoc-te/thu-suit-cho-dieu-nhay-dau-tien/", "/dich-vu/le-phuc-cuoi/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-ao-khoac-tu-dung-den-ngoi/ve-ao-mau-man-khi-tua-lung/",
    section: "fittings",
    labels: ["How a plum blazer sits in an armchair", "Ve blazer màu mận khi ngồi tựa lưng"],
    title: "How a Plum Blazer Sits in an Armchair | S.T Tailor",
    description: "Follow the lapels of a plum blazer from a standing portrait to a seated fitting. Check the collar against the shirt when leaning back and turning to speak.",
    summary: [
      "The open collar of a printed shirt sits between the plum lapels in the standing portrait. In the armchair the blazer is open, and a wider stretch of the print shows down to the pale trousers.",
      "Trong ảnh chụp đứng, cổ sơ mi họa tiết để mở giữa hai ve blazer màu mận. Khi khách ngồi ghế bành và mở khuy áo khoác, mảng hoa văn lộ ra rộng hơn, kéo dài xuống tận cạp quần sáng màu."
    ],
    views: [
      ["blazer-mau-man", "plum-blazer-profile", "plum-blazer-seated"]
    ],
    photoCollectionHeading: ["The open blazer and printed shirt by the window", "Blazer mở khuy và sơ mi họa tiết bên cửa sổ"],
    details: [
      ["Let the jacket settle against the chair", "Để lưng áo tựa vào ghế",
        "The client rests his forearms on the chair with his shoulders relaxed. Try this in a chair like the one you use for meetings. Sit forward first, then lean back. If the collar rises at the nape, lift your back clear of the chair for a moment to see whether the cloth was caught underneath you.",
        "Khách đặt hai cẳng tay lên thành ghế và thả lỏng vai. Bạn hãy thử trên chiếc ghế giống loại thường dùng khi họp. Ban đầu ngồi nhích ra trước, sau đó tựa lưng. Nếu cổ áo nhô lên ở gáy, hãy nhấc lưng khỏi tựa ghế một chút để xem có phải vải bị kẹt sau lưng không."],
      ["Turn to the person beside you", "Quay sang người ngồi bên cạnh",
        "Watch the two shirt points as you turn. If one slips beneath the lapel while the other stays on top, show us how you like to wear the collar. We can check the length of each point against the opening of the blazer before you order another shirt to go with it.",
        "Quan sát hai chóp lá cổ sơ mi khi bạn quay người. Nếu một bên lọt xuống dưới ve áo còn bên kia vẫn nằm trên, hãy cho nhà may xem cách bạn muốn để cổ áo. Trước khi may thêm sơ mi để phối với blazer, chúng tôi có thể đối chiếu chiều dài lá cổ với khoảng mở giữa hai ve."]
    ],
    related: ["/du-an/thu-ao-khoac-tu-dung-den-ngoi/", "/san-pham/blazer-mau-man/phoi-so-mi-hoa-tiet/", "/du-an/phoi-co-so-mi-voi-ve-ao/"]
  }),
  illustratedStudy({
    route: "/du-an/buoi-thu-suit-navy/phan-biet-nep-gap-tay-ao/",
    section: "fittings",
    labels: ["Sleeve folds over a T-shirt or dress shirt", "Nếp tay áo khi mặc áo thun hoặc sơ mi"],
    title: "Fitting Navy Suit Sleeves over Two Shirts | S.T Tailor",
    description: "Will you wear your navy suit over a T-shirt and a dress shirt? Use both layers at the fitting to tell a bunched shirt sleeve from a fold in the jacket.",
    summary: [
      "In this navy suit fitting, the client wears a dark crew neck. The side view shows folds at the upper arm as he draws his elbow back. A long shirt sleeve underneath can leave a different mark in the same place.",
      "Trong buổi thử suit xanh navy này, khách mặc áo thun cổ tròn tối màu. Ảnh chụp nghiêng cho thấy nếp gấp ở bắp tay khi khách đưa khuỷu tay ra sau. Nếu mặc sơ mi dài tay bên trong, tay sơ mi có thể tạo một nếp khác ngay tại vị trí ấy."
    ],
    views: [
      ["buoi-thu-suit-navy", "navy-suit-fitting-profile"],
      ["dua-khuyu-tay-ra-sau", "/media/2026/12/st-tailor-navy-suit-shoulder-after-the-arm-drops.webp"]
    ],
    photoCollectionHeading: ["The navy sleeve with the arm lowered", "Tay áo navy khi khách buông tay"],
    details: [
      ["Keep the shirt cuff in place", "Giữ măng sét đúng vị trí",
        "If you wear a dress shirt for work, button its cuffs and hold each one lightly as you put the jacket on. Release the cuffs and let your hands hang. If a ridge appears halfway up one sleeve, take that arm out, smooth the shirt to the elbow and try it again.",
        "Nếu bạn thường mặc sơ mi đi làm, hãy cài hai măng sét rồi giữ nhẹ từng bên khi xỏ tay vào áo khoác. Buông măng sét và thả lỏng hai tay. Nếu thấy gợn vải ở giữa một tay áo, hãy rút tay đó ra, vuốt phẳng tay sơ mi đến khuỷu rồi mặc lại."],
      ["Make the same comparison in a T-shirt", "Thử lại với áo thun",
        "Change into the T-shirt and repeat the movement with your elbow. A fold that disappears when you change shirts gives us a reason to check the room between the two sleeves. If it stays in the same place with your arm relaxed in both outfits, the tailor can check how the jacket sleeve is set into the shoulder.",
        "Đổi sang áo thun rồi lặp lại động tác đưa khuỷu tay ra sau. Nếu nếp gấp biến mất sau khi đổi áo, nhà may sẽ xem lại khoảng rộng giữa hai lớp tay áo. Nếu bạn đã buông tay mà nếp gấp vẫn ở cùng một chỗ với cả hai cách mặc, thợ có thể kiểm tra cách tra tay áo khoác vào vai."]
    ],
    related: ["/du-an/thu-mang-set-voi-tay-ao-khoac/", "/cam-nang-may-do/kiem-tra-phom-suit/", "/dich-vu/suit-may-do/"]
  }),
  illustratedStudy({
    route: "/san-pham/quan-tay-ca-ro-xam/chon-lai-lat-cho-vai-ca-ro/",
    section: "shirts-and-trousers",
    labels: ["Turn-ups on checked trousers", "Lai lật cho quần tây ca rô"],
    title: "Do Turn-Ups Suit Grey Checked Trousers? | S.T Tailor",
    description: "Compare a plain hem with a turn-up on grey checked trousers. See how the horizontal stripes fall across the fold and where to set the finished length.",
    summary: [
      "A turn-up brings two parts of a check together. On these grey trousers the lines look faint from a distance, yet two dark stripes close together at the top of a fold can look like a band around the ankle.",
      "Khi lật lai, hai phần của ô ca rô nằm sát nhau. Nhìn từ xa, các đường kẻ trên quần tây xám khá mờ. Nhưng nếu hai sọc sẫm nằm gần nhau ngay mép trên của nếp lật, chúng có thể tạo thành một dải ngang mắt cá chân."
    ],
    views: [
      ["treo-quan-bang-kep-hoac-thanh-ngang", "/media/2026/12/st-tailor-grey-checked-trousers-on-a-clip-hanger.webp"],
      ["duong-may-doc-ong-quan", "/media/2026/12/st-tailor-seam-on-charcoal-checked-trouser-leg.webp"]
    ],
    photoCollectionHeading: ["The check beside a charcoal trouser seam", "Ô ca rô cạnh đường may trên ống quần xám than"],
    details: [
      ["Try the fold on a swatch", "Gấp thử trên mẫu vải",
        "Before cutting, fold the cloth back on itself with the right side visible. Slide the top edge of the turn-up a little higher. Watch the gap between the last stripe on the fold and the first stripe above it. A small change in depth may be enough to keep the spacing even.",
        "Trước khi cắt, hãy nhờ thợ gấp thử phần lai sao cho mặt phải của vải quay ra ngoài. Nâng mép trên của nếp lật lên một chút rồi nhìn khoảng cách giữa sọc cuối trên nếp lật và sọc ngay phía trên. Đôi khi chỉ cần đổi nhẹ độ cao của nếp lật là các sọc đã cách đều nhau."],
      ["Compare both hems over the same shoes", "Thử hai kiểu lai với cùng một đôi giày",
        "At the fitting, ask for a plain hem on one leg and a temporary turn-up on the other. Keep the bottom edges at the same height so you can judge the pattern. If you choose turn-ups, check both folds from the front before the tailor trims the spare cloth.",
        "Khi thử quần, hãy nhờ thợ ghim lai thẳng ở một ống và lai lật ở ống còn lại. Để hai mép dưới ngang nhau cho dễ so họa tiết. Nếu chọn lai lật, hãy nhìn chính diện cả hai ống trước khi thợ cắt bớt phần vải dư."]
    ],
    related: ["/san-pham/quan-tay-ca-ro-xam/", "/san-pham/suit-nau-nhat-lai-lat/nep-lat-tren-giay-buoc-day/", "/dich-vu/quan-tay-may-do/"]
  }),
  illustratedStudy({
    route: "/san-pham/dam-quan-mau-vang-kem/thu-vong-nach-dam-khong-tay/",
    section: "womenswear",
    labels: ["The armhole of a sleeveless wrap dress", "Vòng nách đầm quấn không tay"],
    title: "Fitting the Armholes of a Sleeveless Dress | S.T Tailor",
    description: "Tie the champagne wrap dress at your usual waist, then test the front and back of each armhole. See how a small shoulder adjustment affects the neckline.",
    summary: [
      "The cloth tie on this champagne dress draws the front diagonally across the body. Start by tying it as you would for dinner. Pulling it tighter to close a gap at the armhole can shift both the collar and the waist.",
      "Đai vải kéo vạt trước của chiếc đầm màu vàng kem này chéo qua thân người. Khi thử, bạn hãy thắt đai như lúc đi tiệc. Nếu siết đai để mép vòng nách ôm hơn, cả cổ đầm lẫn đường eo có thể xê dịch."
    ],
    views: [
      ["dam-quan-mau-vang-kem", "/media/2026/12/st-tailor-champagne-wrap-dress.webp"],
      ["chi-tiet-theu-va-jacquard", "pale-sleeveless-top-embroidered-detail"]
    ],
    photoCollectionHeading: ["Embroidery near the armhole of a sleeveless top", "Họa tiết thêu gần vòng nách áo không tay"],
    details: [
      ["Where does the edge lift?", "Mép vải hở ở đâu?",
        "Rest your arms at your sides. Look for a gap near the front of the shoulder, then reach across the table for a glass. Ask the tailor to watch whether the back edge presses into your arm or the whole side of the dress rises. Point to the spot where you feel it first.",
        "Thả lỏng hai tay dọc thân người. Xem mép vải phía trước vai có hở không rồi vươn tay lấy ly trên bàn. Nhờ thợ quan sát xem mép sau vòng nách có cấn vào tay hay cả bên sườn đầm bị kéo lên. Hãy chỉ chỗ bạn cảm thấy vướng đầu tiên."],
      ["Check the collar after pinning", "Xem lại cổ đầm sau khi ghim vai",
        "If the tailor pins up the shoulder, check where the collar now turns and where the tie meets your waist. Sit down and reach again. On an embroidered design, mark the final curve before placing a motif as close to the edge as the one on the pale top below.",
        "Nếu thợ ghim thu vai, hãy xem lại điểm gập của cổ đầm và vị trí đai so với eo. Ngồi xuống rồi với tay lần nữa. Với mẫu có thêu, nên xác định đường cong vòng nách trước khi bố trí họa tiết sát mép như trên chiếc áo sáng màu bên dưới."]
    ],
    related: ["/san-pham/dam-quan-mau-vang-kem/vi-tri-that-dai-va-nep-vat/", "/cam-nang-may-do/thu-dam-va-chan-vay/", "/dich-vu/trang-phuc-nu/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-hoi-nghi/thu-ao-cho-phien-dich-vien-trong-cabin/",
    section: "fittings",
    labels: ["A jacket for a conference interpreter", "Áo khoác cho phiên dịch viên trong cabin"],
    title: "A Jacket Fitting for Conference Interpreters | S.T Tailor",
    description: "Try your jacket at a desk with a headset and notes. Check how the sleeves meet the console and whether the collar settles after you adjust an earpiece.",
    summary: [
      "In a conference booth, an interpreter may keep one hand on the console and raise the other to a headset. The watch and cuff in this photograph show where to look when the wrist bends towards the ear.",
      "Trong cabin hội nghị, phiên dịch viên thường đặt một tay trên bàn điều khiển và đưa tay kia lên chỉnh tai nghe. Vị trí đồng hồ và măng sét trong ảnh giúp bạn hình dung chỗ cần kiểm tra khi gập cổ tay về phía tai."
    ],
    views: [
      ["tay-ao-khi-xem-dong-ho", "/media/2026/12/st-tailor-navy-cuff-and-watch-below-striped-tie.webp"],
      ["khuy-tay-ao-va-sac-vai", "/media/2026/12/st-tailor-button-rows-on-ivory-and-blue-sleeves.webp"]
    ],
    photoCollectionHeading: ["The position of the lowest sleeve button", "Vị trí khuy gần cửa tay nhất"],
    details: [
      ["Listen for a tap on the desk", "Nghe tiếng khuy chạm mặt bàn",
        "Sit at a table with your notes in front of you. Rest your forearms as you would during a session and slide one hand over to turn a page. If a sleeve button taps the surface near the microphone, show the tailor which one. Try a flatter button before settling on the cuff detail.",
        "Ngồi vào bàn và đặt tài liệu trước mặt. Tựa cẳng tay như khi đang dịch rồi đưa một tay sang lật trang. Nếu khuy tay áo gõ xuống mặt bàn gần micro, hãy chỉ cho thợ chiếc khuy đó. Bạn có thể thử loại khuy dẹt hơn trước khi chọn kiểu cửa tay."],
      ["Adjust the headset with one hand", "Chỉnh tai nghe bằng một tay",
        "Keep a finger on a line of text while you lift one earpiece. Let your elbow drop and see whether the shirt cuff catches on your watch. Repeat with the other hand. If the jacket collar stays raised on one side, the tailor can follow the pull from that shoulder across your back.",
        "Giữ ngón tay ở dòng đang đọc trong khi nhấc một bên tai nghe. Hạ khuỷu tay và xem măng sét sơ mi có mắc vào đồng hồ không. Thử lại với tay kia. Nếu một bên cổ áo khoác vẫn nhô lên, thợ có thể lần theo nếp căng từ vai bên đó sang lưng."]
    ],
    related: ["/du-an/trang-phuc-hoi-nghi/", "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/thu-ao-voi-may-thu-phien-dich/", "/cham-soc-khach-hang/thu-do-khi-ngoi/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-san-khau/thu-ao-khi-choi-cello/",
    section: "fittings",
    labels: ["A stage jacket for a cellist", "Áo khoác biểu diễn cho nghệ sĩ cello"],
    title: "Fitting a Stage Jacket for a Cellist | S.T Tailor",
    description: "Fit a concert jacket seated with the cello. Check the hem on the chair, the jacket fronts beside the instrument and the right sleeve through a full bow stroke.",
    summary: [
      "The side view shows how a plum blazer falls over the seat of a chair. For a cellist, that same view from the side helps the tailor see whether the jacket hem is trapped under the player or free to move with the bow arm.",
      "Góc nghiêng cho thấy lai chiếc blazer màu mận buông trên mặt ghế. Khi thử áo cho người chơi cello, nhìn từ bên hông giúp thợ thấy phần lai sau có bị đè dưới người hay vẫn chuyển động theo cánh tay kéo vĩ."
    ],
    views: [
      ["ao-khoac-tu-dung-den-ngoi", "plum-blazer-side-view-in-showroom-chair"],
      ["duong-xe-va-hang-khuy-tay", "/media/2026/12/st-tailor-tuxedo-button-row-and-white-cuff.webp"]
    ],
    photoCollectionHeading: ["The side vent and covered buttons of a dinner jacket", "Đường xẻ bên và khuy bọc vải trên áo lễ phục"],
    details: [
      ["Set the chair and endpin first", "Chỉnh ghế và chân chống đàn trước",
        "Measure the seat height of your concert chair and bring your cello if convenient. Set the endpin to your usual length. Before playing, check whether either jacket front folds between your knee and the instrument. Have the tailor mark the point of contact with the cello set aside.",
        "Hãy cho thợ biết chiều cao mặt ghế bạn dùng khi diễn và mang theo đàn nếu thuận tiện. Chỉnh chân chống đàn theo độ dài quen thuộc. Trước khi chơi, xem vạt áo có bị kẹp giữa đầu gối và thân đàn không. Đặt đàn sang bên để thợ đánh dấu chỗ vướng."],
      ["Follow one long bow stroke", "Thử một đường vĩ dài",
        "Move from the heel of the bow to the tip on an outer string, then try the other outer string. Notice when the jacket starts to pull at the right shoulder. Keep your left hand in playing position while the tailor checks the back. Stand for a bow at the end to see how the vents fall.",
        "Kéo từ gốc đến ngọn vĩ trên một dây ngoài cùng rồi thử dây ngoài cùng phía bên kia. Để ý lúc vai áo bên phải bắt đầu căng. Giữ tay trái ở tư thế chơi đàn để thợ xem thân sau. Cuối cùng, hãy đứng lên cúi chào và xem hai đường xẻ có khép lại tự nhiên không."]
    ],
    related: ["/du-an/trang-phuc-san-khau/", "/du-an/trang-phuc-san-khau/thu-ao-khi-choi-violin/", "/bao-quan-giat-la/bao-quan-trang-phuc-san-khau/"]
  }),
  illustratedStudy({
    route: "/san-pham/jumpsuit-mau-nga-tui-dap/chon-kich-thuoc-tui-nguc/",
    section: "womenswear",
    labels: ["Chest pockets on an ivory jumpsuit", "Túi ngực trên jumpsuit màu ngà"],
    title: "Choosing Patch Pockets for an Ivory Jumpsuit | S.T Tailor",
    description: "Compare the straight edges of two ivory chest pockets with a rounded pocket on a sand jacket. Try the size and shape on your jumpsuit before stitching.",
    summary: [
      "Two pockets sit between the shirt collar and the gathered waist of this ivory jumpsuit. The sleeves are tied across them for display. Look just below the knot to see the straight lower edges on either side of the buttons.",
      "Hai túi ngực nằm giữa cổ sơ mi và đường eo nhún của bộ jumpsuit màu ngà. Trên ma-nơ-canh, hai tay áo được buộc ngang ngực. Ngay dưới nút buộc, bạn có thể thấy hai đáy túi thẳng nằm hai bên hàng khuy."
    ],
    views: [
      ["jumpsuit-mau-nga-tui-dap", "/media/2026/12/st-tailor-white-garment-on-stand.webp"],
      ["ao-khoac-mau-cat-tui-dap", "/media/2026/11/st-tailor-sand-jacket-rounded-patch-pocket.webp"]
    ],
    photoCollectionHeading: ["A rounded pocket on the sand jacket", "Đáy túi bo tròn trên áo khoác màu cát"],
    details: [
      ["Try two sizes before sewing", "Thử hai cỡ túi trước khi may",
        "Ask the tailor to pin a paper pocket on one side and a slightly narrower one on the other. With your arms down, compare the space between each pocket and the button band. Sit down to see whether the gathers at the waist push up a corner. Try the preferred size on both sides before deciding.",
        "Bạn có thể nhờ thợ ghim một mẫu túi giấy ở một bên và một mẫu hẹp hơn ở bên kia. Buông tay để so khoảng cách từ mép mỗi túi đến nẹp khuy. Khi ngồi xuống, xem phần nhún ở eo có đẩy góc túi lên không. Sau đó, thử cỡ túi ưng ý ở cả hai bên."],
      ["Check the folded edge in daylight", "Xem mép gấp dưới ánh sáng ban ngày",
        "The rounded corner on the sand jacket gives you a second shape to try. On pale cloth, the extra layer inside a turned corner can show through. Ask to see a corner folded in your chosen fabric and hold it against the front of the jumpsuit by a window.",
        "Bạn có thể thử thêm kiểu góc bo tròn như trên áo khoác màu cát. Với vải sáng màu, phần vải gấp vào trong ở góc túi đôi khi hiện rõ ra mặt ngoài. Hãy nhờ thợ gấp thử một góc bằng chính loại vải đã chọn rồi áp lên thân trước của jumpsuit cạnh cửa sổ."]
    ],
    related: ["/san-pham/jumpsuit-mau-nga-tui-dap/duong-eo-cua-jumpsuit-va-suit-nu/", "/chon-vai-may-do/kiem-tra-do-xuyen-sang-cua-vai/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-ghi-le-xam-bac/mat-khoa-that-lung-duoi-ghi-le/",
    section: "suits-and-jackets",
    labels: ["A belt under a silver-grey waistcoat", "Thắt lưng dưới áo ghi-lê xám bạc"],
    title: "Can You Wear a Belt Under a Waistcoat? | S.T Tailor",
    description: "See where a buckle sits beneath the pointed fronts of a silver-grey waistcoat. Compare a slim belt, side adjusters and braces with your suit trousers.",
    summary: [
      "A slim buckle can sit neatly beneath a waistcoat. On this silver-grey design, the points separate just below the lower button. The space between them is where a tall buckle can show as you sit down.",
      "Mặt khóa mỏng có thể nằm gọn dưới áo ghi-lê. Trên mẫu xám bạc này, hai đầu vạt tách ra ngay dưới khuy cuối. Khi bạn ngồi xuống, mặt khóa bản lớn có thể lộ ra ở khoảng hở đó."
    ],
    views: [
      ["cau-tao-ao-ghi-le-xam-bac", "silver-grey-waistcoat-lower-buttons"],
      ["tui-sau-va-cap-quan", "/media/2026/12/st-tailor-silver-grey-trouser-waistband-and-back-pocket.webp"]
    ],
    photoCollectionHeading: ["Belt loops on the silver-grey trousers", "Đỉa thắt lưng trên quần tây xám bạc"],
    details: [
      ["Bring the belt you wear most", "Mang chiếc thắt lưng bạn thường dùng",
        "Settle the trousers at your usual waist height. Fasten the belt and let the waistcoat fall over it. Look from the side as well as the front. If the buckle tips the cloth outwards, try a flatter buckle at the same belt setting before asking the tailor to change the waistcoat.",
        "Đặt cạp quần ở độ cao bạn vẫn mặc. Cài thắt lưng rồi để hai vạt ghi-lê buông tự nhiên bên ngoài. Nhìn cả chính diện lẫn góc nghiêng. Nếu mặt khóa làm vạt áo nhô ra, hãy thử mặt khóa phẳng hơn với cùng độ ôm trước khi nhờ thợ sửa áo."],
      ["If you prefer a clear waistline", "Khi muốn phần eo phẳng hơn",
        "The trousers below have loops for a belt. For a new pair, ask to see side adjusters if you like to tighten the waist a little during the day. If you prefer braces, wear them at the fitting so the tailor can set the trouser height before marking the waistcoat points.",
        "Mẫu quần trong ảnh dưới có đỉa để luồn thắt lưng. Khi may quần mới, bạn có thể xem mẫu có đai chỉnh hai bên hông nếu thường muốn siết nhẹ cạp quần trong ngày. Nếu thích dây đeo vai, hãy đeo khi thử để thợ xác định độ cao của cạp quần trước khi đánh dấu hai đầu vạt ghi-lê."]
    ],
    related: ["/san-pham/ao-ghi-le-xam-bac/", "/du-an/ben-trong-cap-quan-tay/thu-quan-voi-day-deo-vai/", "/cam-nang-may-do/thu-ao-ghi-le/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-hoi-nghi/thu-ao-cho-nguoi-dieu-phoi-toa-dam/",
    section: "fittings",
    labels: ["A jacket for a panel moderator", "Áo khoác cho người điều phối tọa đàm"],
    title: "Fitting a Jacket for a Panel Moderator | S.T Tailor",
    description: "Try a conference jacket at a table. Check how the collar and sleeves move when you turn to a panellist, pass a microphone and return to your notes.",
    summary: [
      "A moderator often turns to a guest while keeping one hand on the running order. At the showroom, a low table and an open cloth book give you a way to try that movement in your conference jacket.",
      "Khi quay sang mời khách phát biểu, người điều phối thường vẫn đặt một tay lên tờ chương trình. Tại nhà may, bạn có thể thử động tác ấy với chiếc bàn thấp và cuốn mẫu vải mở sẵn."
    ],
    views: [
      ["ao-khoac-tu-dung-den-ngoi", "navy-blazer-seated-with-cloth-at-table", "navy-blazer-fitting-forward-reach"]
    ],
    photoCollectionHeading: ["The navy blazer with one arm extended", "Blazer navy khi đưa một tay về phía trước"],
    details: [
      ["Turn to each end of the table", "Quay về hai đầu bàn",
        "Sit as you would during the discussion. Keep a finger on a line of notes and turn to the farthest seat on your left, then on your right. Ask the tailor to watch the back of your collar. If it stays away from your shirt after you face forward again, repeat the turn slowly so the tailor can see where the jacket catches.",
        "Ngồi như khi điều phối chương trình. Đặt ngón tay lên một dòng ghi chú rồi quay sang ghế xa nhất bên trái, sau đó đến bên phải. Nhờ thợ quan sát cổ áo phía sau gáy. Nếu cổ áo khoác vẫn tách khỏi cổ sơ mi khi đã nhìn thẳng lại, hãy xoay chậm một lần nữa để thợ tìm chỗ vướng."],
      ["Pass the microphone", "Chuyền micro",
        "Try handing a microphone to the next seat, then turn a page. If a cuff catches the paper, compare its position with your forearm resting on the table. For a panel in armchairs, repeat the handover across the armrest. That extra reach can change how the sleeve feels at the elbow.",
        "Thử chuyền micro cho người ngồi cạnh rồi lật một trang giấy. Nếu măng sét vướng vào giấy, hãy đặt cẳng tay lên bàn để so lại vị trí măng sét. Nếu buổi tọa đàm dùng ghế có tay vịn, hãy thử chuyền qua tay vịn. Chỉ cần vươn xa thêm một chút, bạn đã có thể cảm thấy độ căng khác ở khuỷu tay."]
    ],
    related: ["/du-an/trang-phuc-hoi-nghi/", "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/thu-ao-cho-nguoi-phat-bieu/", "/cham-soc-khach-hang/thu-do-khi-ngoi/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-san-khau/thu-ao-khi-choi-guitar/",
    section: "fittings",
    labels: ["Fitting a jacket for a guitarist", "Thử áo khoác khi chơi guitar"],
    title: "A Stage Jacket for a Guitarist | S.T Tailor",
    description: "Bring your guitar strap to a stage fitting. Check the shoulder seam, sleeve buttons and shirt cuff with your instrument in playing position.",
    summary: [
      "On this navy sleeve, four buttons stand slightly proud of the cloth. When your forearm rests on the guitar, the edge of a button can touch the soundboard. Bring your strap and the shirt you wear on stage to check where the cuff falls.",
      "Bốn khuy trên tay áo navy này nhô nhẹ khỏi mặt vải. Khi bạn tựa cẳng tay lên đàn guitar, viền khuy có thể chạm vào mặt đàn. Hãy mang dây đeo đàn và chiếc sơ mi thường mặc khi biểu diễn đến buổi thử để xem cửa tay áo nằm ở đâu."
    ],
    views: [
      ["khuy-tay-va-khuyet-ve-nhon", "/media/2026/12/st-tailor-navy-jacket-sleeve-buttons.webp"],
      ["duong-tra-tay-va-lot-vong-nach", "/media/2026/12/st-tailor-navy-double-breasted-shoulder-and-collar.webp"]
    ],
    photoCollectionHeading: ["Where the sleeve meets the shoulder", "Đường tra tay ở đầu vai áo"],
    details: [
      ["Set the strap at playing height", "Chỉnh dây đeo ở độ cao quen thuộc",
        "If you can bring the guitar, put it on over the jacket. Move your fretting hand from the first fret towards the body of the instrument. Ask the tailor to watch the shoulder under the strap as you move back. Point out any spot where the sleeve twists or the collar presses against your neck.",
        "Nếu tiện mang đàn đến, hãy đeo đàn bên ngoài áo khoác. Di chuyển bàn tay bấm dây từ ngăn đầu tiên về phía thùng đàn. Khi đưa tay trở lại, nhờ thợ quan sát phần vai áo dưới dây đeo. Chỉ cho thợ chỗ tay áo bị xoắn hoặc cổ áo tì vào gáy, nếu có."],
      ["Check the strumming arm before sewing the buttons", "Thử tay gảy đàn trước khi đính khuy",
        "Keep the buttons clear of the finish while you show the tailor where your forearm meets the guitar. On an unfinished sleeve, mark that area with chalk. You can then compare a shorter row of buttons with a plain cuff. If you also play seated, check the mark again with the guitar on your knee.",
        "Giữ khuy áo cách mặt đàn khi chỉ cho thợ vị trí cẳng tay tựa lên đàn. Với tay áo đang may, thợ có thể dùng phấn đánh dấu vùng này. Bạn có thể so sánh hàng khuy ngắn hơn với cửa tay để trơn. Nếu còn biểu diễn khi ngồi, hãy đặt đàn lên đùi và kiểm tra lại dấu phấn."]
    ],
    related: ["/du-an/trang-phuc-san-khau/", "/du-an/trang-phuc-san-khau/thu-ao-khi-choi-violin/", "/bao-quan-giat-la/bao-quan-trang-phuc-san-khau/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-mau-nga-co-nhon/thanh-nep-roi-cho-la-co/",
    section: "shirts-and-trousers",
    labels: ["Removable stays for a point collar", "Thanh nẹp rời cho lá cổ sơ mi"],
    title: "Does a Point Collar Need Collar Stays? | S.T Tailor",
    description: "Compare the curve of an ivory shirt collar with two collar samples. Try a removable stay under each point and check the result with your jacket on.",
    summary: [
      "One tip of this ivory collar curves gently towards the shoulder. If you like that curve with an open neck but prefer a straighter point with a tie, ask about removable collar stays when you order the shirt.",
      "Đầu lá cổ của chiếc sơ mi màu ngà này cong nhẹ về phía vai. Nếu thích dáng cong khi mở cổ nhưng muốn lá cổ thẳng hơn lúc thắt cà vạt, bạn có thể hỏi về thanh nẹp rời khi đặt may."
    ],
    views: [
      ["mo-co-so-mi-khi-khong-that-ca-vat", "/media/2026/12/st-tailor-ivory-collar-point-over-shoulder-seam.webp"],
      ["co-nhon-co-mo-rong-va-co-dung", "/media/2026/12/st-tailor-point-and-spread-collar-samples.webp"]
    ],
    photoCollectionHeading: ["A long point and a wider spread", "Cổ nhọn dáng dài và cổ mở rộng"],
    details: [
      ["Look under the collar", "Xem mặt dưới lá cổ",
        "A stay is a slim strip that slides into a narrow pocket under the collar point. Turn over a sample at the showroom to see whether it has this pocket. With a stay in place, look at the upper surface in daylight. If you can see the outline through the pale cloth, try a thinner strip.",
        "Thanh nẹp là một miếng mỏng luồn vào túi nhỏ ở mặt dưới đầu lá cổ. Hãy lật mẫu cổ áo lên xem có túi này không. Sau khi luồn nẹp, nhìn mặt trên dưới ánh sáng ban ngày. Nếu thấy hằn dáng nẹp qua lớp vải sáng màu, bạn có thể thử loại mỏng hơn."],
      ["Try the shirt both ways", "Thử áo khi có và không có nẹp",
        "With the tie knotted, turn your head and check where the two points meet the lapels. Then take off the tie, remove both stays and open the top button. If you choose removable stays, ask the tailor to show you how to slip them out before washing or pressing the shirt.",
        "Thắt cà vạt, quay đầu sang hai bên rồi xem hai đầu lá cổ nằm ở đâu so với ve áo khoác. Sau đó tháo cà vạt, rút cả hai thanh nẹp và mở khuy trên cùng. Nếu chọn nẹp rời, hãy nhờ thợ hướng dẫn cách rút nẹp trước khi giặt hoặc ủi sơ mi."]
    ],
    related: ["/san-pham/so-mi-mau-nga-co-nhon/", "/cam-nang-may-do/chon-co-ao-so-mi/", "/cham-soc-khach-hang/mang-suit-khi-di-xa/gap-so-mi-le-phuc/", "/dich-vu/so-mi-may-do/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-hoi-nghi/thu-hoa-tiet-truoc-ong-kinh/",
    section: "fittings",
    labels: ["A camera test for conference clothing", "Thử họa tiết trang phục hội nghị trước ống kính"],
    title: "Choosing a Shirt and Tie for a Video Conference | S.T Tailor",
    description: "Test a fine striped shirt and a patterned tie on the screen your audience will see. Learn how to spot moiré and which pieces to compare at a fitting.",
    summary: [
      "The fine stripes behind this geometric tie are easy to miss from across a room. On a conference screen they can turn into rippling bands. You can check for this effect, called moiré, during a short rehearsal.",
      "Đứng ở cuối phòng, bạn có thể khó nhận ra những sọc mảnh trên nền áo sau chiếc cà vạt họa tiết hình học. Thế nhưng trên màn hình hội nghị, chúng có thể hiện thành vệt gợn sóng. Một buổi thử hình ngắn sẽ giúp bạn nhận ra hiện tượng moiré này."
    ],
    views: [
      ["ca-vat-va-khan-vang", "/media/2026/12/st-tailor-geometric-tie-on-a-fine-striped-shirt.webp"],
      ["so-mi-hoa-va-ca-vat-soc", "/media/2026/12/st-tailor-navy-striped-tie-and-white-pocket-square.webp"]
    ],
    photoCollectionHeading: ["Wider stripes against a pale shirt", "Sọc chéo bản rộng hơn trên nền sơ mi sáng màu"],
    details: [
      ["Check the picture at the other end", "Xem hình ở đầu cầu bên kia",
        "Use the camera and framing planned for the session. Ask a colleague on the call to watch the shirt as you lean towards the microphone, then sit back. Their full-screen view can show bands that you miss in the small preview on your laptop.",
        "Dùng máy quay và khung hình dự kiến cho phiên họp. Nhờ đồng nghiệp ở đầu cầu bên kia nhìn phần sơ mi khi bạn nghiêng người về phía micro rồi ngồi thẳng lại. Khi xem toàn màn hình, họ có thể thấy những vệt sóng mà bạn khó nhận ra trong ô xem trước trên máy tính."],
      ["Change one piece at a time", "Thay từng món để so sánh",
        "Keep the tie and try a plain shirt. If you still see a ripple at the knot, compare a solid tie with a broad diagonal stripe like the one below. For a delegation, bring the chosen tie to the first fitting so each speaker can check it with their own shirt and jacket.",
        "Giữ cà vạt và thay sơ mi trơn. Nếu vẫn thấy vệt sóng ở nút thắt, hãy so cà vạt trơn với loại sọc chéo bản rộng như trong ảnh dưới. Nếu đặt may cho đoàn, bạn nên mang mẫu cà vạt đã chọn đến buổi thử đầu tiên để từng diễn giả phối thử với sơ mi và áo khoác của mình."]
    ],
    related: ["/du-an/trang-phuc-hoi-nghi/", "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/thu-ao-cho-nguoi-phat-bieu/", "/cham-soc-khach-hang/dat-may-theo-nhom/thu-ao-voi-micro-cai-ve/", "/chon-vai-may-do/chon-vai-may-so-mi/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-khoac-xanh-tren-ma-no-canh/ba-hay-bon-khuy-tay-ao/",
    section: "suits-and-jackets",
    labels: ["Three or four jacket cuff buttons?", "Chọn ba hay bốn khuy ở cửa tay áo khoác?"],
    title: "Three or Four Buttons on a Suit Sleeve? | S.T Tailor",
    description: "Compare four dark buttons on a navy jacket cuff with three on a pale sleeve. See how button size and spacing affect the length of the row before cutting.",
    summary: [
      "Four dark buttons sit close together on the raised navy sleeve. On the pale jacket below, three make a shorter, more conspicuous row. At a fitting, try both layouts with the same buttons to see how much of the difference comes from the spacing.",
      "Bốn khuy sẫm màu nằm sát nhau trên tay áo navy đang được nâng lên. Trên tay áo sáng màu bên dưới, hàng ba khuy ngắn hơn nhưng nổi bật hơn. Khi thử áo, bạn có thể dùng cùng một bộ khuy để so hai cách xếp và xem khoảng cách giữa các khuy ảnh hưởng thế nào."
    ],
    views: [
      ["tu-dau-vai-den-cua-tay", "/media/2026/12/st-tailor-four-dark-cuff-buttons-on-raised-sleeve.webp"],
      ["tui-trong-va-khuy-tay", "light-jacket-three-button-sleeve"]
    ],
    photoCollectionHeading: ["Three dark buttons on a pale cuff", "Ba khuy sẫm trên nền tay áo sáng màu"],
    details: [
      ["Keep the first button in place", "Giữ nguyên vị trí khuy sát mép tay",
        "Lay the sleeve flat. Set the first button near the finished edge and arrange two more towards the elbow. Add a fourth without moving the first three. Look at the space left above the last button, where the sleeve opening ends. A smaller button can leave more cloth in view.",
        "Trải phẳng tay áo. Đặt khuy đầu gần mép cửa tay đã gấp, rồi xếp thêm hai khuy về phía khuỷu tay. Thêm khuy thứ tư mà vẫn giữ nguyên ba khuy đầu. Nhìn khoảng vải còn lại từ khuy cuối đến đầu đường xẻ tay. Khuy nhỏ hơn sẽ để lộ nhiều vải hơn."],
      ["Set the sleeve length before cutting buttonholes", "Chốt chiều dài tay áo trước khi rạch khuyết",
        "A row of buttons alone cannot tell you whether a cuff opens. Ask to see the underside of a sample. If you want working buttonholes, try the jacket with your shirt cuffs fastened and check each wrist before the tailor cuts the openings. A later change in length can bring the first hole very close to the edge.",
        "Chỉ nhìn hàng khuy thì khó biết cửa tay có mở được hay không. Hãy xem mặt trong tay áo mẫu. Nếu muốn dùng khuyết có thể mở, bạn nên cài măng sét sơ mi, khoác áo và kiểm tra từng bên cổ tay trước khi thợ rạch khuyết. Nếu sau này rút ngắn tay áo, khuyết đầu tiên có thể nằm quá sát mép."]
    ],
    related: ["/san-pham/ao-khoac-xanh-tren-ma-no-canh/", "/san-pham/ao-khoac-xanh-tren-ma-no-canh/khuy-tay-va-khuyet-ve-nhon/", "/cam-nang-may-do/chon-khuy-ao-khoac/", "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/chinh-do-dai-tay-ao-khoac/"]
  }),
  illustratedStudy({
    route: "/du-an/phom-ao-khoac/goc-tra-tay-ao-theo-tu-the-dung/",
    section: "fittings",
    labels: ["Sleeve pitch at a jacket fitting", "Góc tra tay áo theo tư thế đứng"],
    title: "Why Does a Suit Sleeve Twist at Rest? | S.T Tailor",
    description: "See a silver-grey suit in profile. Learn how a tailor checks sleeve pitch, the angle of the sleeve in the armhole, before changing its width or length.",
    summary: [
      "After adjusting his hat, our client lets his arm fall back to his side. Look at the slight forward angle of his forearm. The angle at which a tailor sets the sleeve into the armhole is called sleeve pitch.",
      "Sau khi chỉnh vành mũ, vị khách buông tay xuống bên người. Nhìn nghiêng, bạn có thể thấy cẳng tay anh hơi hướng về trước. Khi ráp tay áo vào vòng nách, thợ may sẽ tính góc tra tay theo tư thế tự nhiên này."
    ],
    views: [
      ["tay-ao-khi-doi-mu", "/media/2026/12/st-tailor-silver-suit-with-hat-after-arm-lowers.webp"],
      ["chinh-vai-ao-xam-bac", "silver-grey-jacket-shoulder-fitting"]
    ],
    photoCollectionHeading: ["Checking the shoulder on the silver-grey jacket", "Kiểm tra vai áo khoác xám bạc"],
    details: [
      ["Let your hands find their usual position", "Để tay buông tự nhiên",
        "Walk a few steps, stop and look ahead. Resist the urge to pull your shoulders back for the mirror. If a diagonal fold winds around the upper arm, move the elbow slightly forward, then back. Show the tailor where the fold eases and where it returns.",
        "Đi vài bước rồi dừng lại, mắt nhìn thẳng. Bạn cứ đứng như thường ngày, tránh ưỡn ngực hay kéo vai về sau khi soi gương. Nếu có nếp nhăn chéo vòng quanh bắp tay, hãy đưa khuỷu tay nhẹ về trước rồi về sau. Chỉ cho thợ biết lúc nào nếp nhăn giãn ra và lúc nào xuất hiện lại."],
      ["Check the shoulder first", "Kiểm tra vai áo trước",
        "The tailor checks where the shoulder ends and how much room you have at the upper arm. If both feel right, a sleeve held by temporary stitches can be turned slightly in the armhole and tried again. Compare the two sides separately before marking the cuffs.",
        "Thợ may xem điểm cuối vai áo và độ rộng ở bắp tay. Nếu cả hai đã vừa, thợ có thể tháo chỉ lược, xoay nhẹ đầu tay trong vòng nách rồi lược lại để bạn thử. Hãy kiểm tra riêng từng bên trước khi đánh dấu chiều dài tay áo."]
    ],
    related: ["/du-an/phom-ao-khoac/", "/du-an/buoi-thu-suit-xam-nhat/dat-vai-ao-truoc-khi-tra-tay/", "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/kiem-tra-vai-va-vong-nach/", "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/ghi-chu-chinh-tay-trai-va-tay-phai/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-xanh-co-vit-phoi-sac-man/nep-khuy-tron-hay-hoa-tiet/",
    section: "shirts-and-trousers",
    labels: ["A plain or patterned shirt placket?", "Chọn nẹp sơ mi trơn hay có họa tiết?"],
    title: "Choosing a Placket for a Patterned Shirt | S.T Tailor",
    description: "Compare a plain petrol-blue shirt placket beside a floral pattern with a crimson shirt covered in swirls. Try two folds in the cloth before cutting.",
    summary: [
      "A narrow band of blue runs beside the plum flowers on this shirt. On the crimson shirt, the swirls reach the button line. You can preview both effects with a strip of the cloth you are considering.",
      "Trên chiếc sơ mi xanh cổ vịt, một dải xanh trơn chạy dọc bên những bông hoa màu mận. Ở chiếc sơ mi đỏ thẫm, vân xoáy chạy đến tận hàng khuy. Bạn có thể ướm thử cả hai cách bằng một dải vải định may."
    ],
    views: [
      ["co-ao-lai-va-hoa-tiet-xanh-co-vit", "/media/2026/12/st-tailor-petrol-plum-pattern-detail.webp"],
      ["than-ao-duoi-nep-so-mi", "/media/2026/12/st-tailor-crimson-shirt-cuff-at-patterned-hem.webp"]
    ],
    photoCollectionHeading: ["Crimson swirls at the last button", "Vân xoáy đỏ thẫm quanh khuy cuối"],
    details: [
      ["Fold the cloth to the width of the placket", "Gấp vải theo bản nẹp định may",
        "Lay a strip of plain fabric over the sample, then replace it with a folded piece of the patterned cloth. Set two buttons on top. If a large flower disappears under a button, slide the patterned strip along the front until the smaller part of the motif sits beneath it.",
        "Đặt một dải vải trơn lên mẫu rồi thay bằng mảnh vải hoa đã gấp theo bản nẹp. Ướm hai khuy lên trên. Nếu khuy che khuất một bông hoa lớn, hãy dịch dải vải dọc thân áo đến khi phần họa tiết nhỏ hơn nằm dưới khuy."],
      ["Look at the bottom of the shirt", "Xem phần cuối nẹp áo",
        "The lower edges of the crimson shirt part just below the last button. If you wear your shirt untucked, ask to see where a plain band would end along that curve. If you usually tuck it in, place a belt across the sample to judge the shorter length that will show.",
        "Hai vạt sơ mi đỏ thẫm tách ra ngay dưới khuy cuối. Nếu thường mặc buông ngoài quần, bạn hãy xem nẹp trơn sẽ kết thúc ở đâu trên đường lai cong. Nếu hay sơ vin, hãy đặt thắt lưng ngang mẫu vải để xem phần nẹp còn lộ ra phía trên."]
    ],
    related: ["/san-pham/so-mi-xanh-co-vit-phoi-sac-man/", "/du-an/so-mi-do-tham-va-xanh-co-vit-khi-mac/vi-tri-mang-hoa-tiet-tren-than-ao/", "/cam-nang-may-do/chon-lai-ao-so-mi/", "/chon-vai-may-do/chon-vai-may-so-mi/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-khoac-xam-dang-dai/mac-ngoai-so-mi-lung-xep-ly/",
    section: "womenswear",
    labels: ["A long jacket over a pleated shirt back", "Áo khoác dáng dài mặc ngoài sơ mi có ly lưng"],
    title: "Fitting a Long Jacket Over a Pleated Shirt | S.T Tailor",
    description: "See the waist seam on a grey jacket and the centre pleat on an ivory shirt. Check how the layers move together across the back and at the waist.",
    summary: [
      "A narrow band shapes the waist of this long grey jacket. The ivory shirt below opens into a pleat between the shoulders. If you plan to wear the two styles together, bring your shirt to the jacket fitting.",
      "Một dải vải hẹp tạo dáng eo cho chiếc áo khoác xám dài. Sơ mi màu ngà bên dưới có ly mở từ giữa cầu vai sau. Nếu muốn phối hai kiểu áo này, bạn hãy mang theo sơ mi khi thử áo khoác."
    ],
    views: [
      ["tu-duong-vai-den-duong-eo", "/media/2026/12/st-tailor-grey-jacket-joined-seams.webp"],
      ["cau-vai-va-ly-lung", "/media/2026/12/st-tailor-centre-pleat-at-the-ivory-shirt-yoke.webp"]
    ],
    photoCollectionHeading: ["The pleat below the ivory shirt yoke", "Ly lưng dưới cầu vai sơ mi màu ngà"],
    details: [
      ["Reach forward in the shirt alone", "Thử đưa tay về trước khi chỉ mặc sơ mi",
        "Sit at a table and reach for the far edge with both hands. Ask the tailor to watch how far the pleat opens and whether it closes again when you sit back. Repeat with the jacket fastened. Notice whether you feel the pull between your shoulders or lower down at the waist.",
        "Ngồi vào bàn và đưa hai tay về phía mép bàn đối diện. Nhờ thợ xem ly lưng mở rộng đến đâu và có khép lại khi bạn ngồi thẳng lên không. Khoác áo ngoài, cài áo và thử lại. Để ý xem bạn thấy căng ở giữa hai vai hay thấp hơn, ngang eo."],
      ["Follow the fold to the waist seam", "Lần theo nếp vải đến đường ráp eo",
        "Run a hand over the jacket at the small of your back. If you feel a ridge, open the jacket and smooth the shirt down from the yoke. Fasten the jacket again, then sit and stand. Show the tailor where the shirt gathers before deciding how closely to shape the jacket waist.",
        "Đưa tay vuốt nhẹ phần áo khoác ở hõm lưng. Nếu thấy vải gồ lên, hãy mở áo khoác rồi vuốt sơ mi từ cầu vai xuống. Cài áo lại, ngồi xuống rồi đứng lên. Chỉ cho thợ chỗ sơ mi bị dồn vải trước khi quyết định độ ôm eo của áo khoác."]
    ],
    related: ["/san-pham/ao-khoac-xam-dang-dai/", "/san-pham/ao-so-mi-nu-dang-dai-mau-nga/", "/cham-soc-khach-hang/thu-do-khi-ngoi/", "/dich-vu/trang-phuc-nu/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-khoac-mau-cat-tui-dap/vi-tri-mieng-tui-theo-tam-tay/",
    section: "suits-and-jackets",
    labels: ["Patch pockets within easy reach", "Đặt túi đắp vừa tầm tay"],
    title: "Setting the Height of Jacket Patch Pockets | S.T Tailor",
    description: "See the patch pockets on a sand jacket from two angles. Try a pocket held with temporary stitches to choose its height and depth at your fitting.",
    summary: [
      "On this sand jacket the pocket opens just below the dark waist button. At a fitting, we can use the point where your fingertips first touch the cloth to decide where the top edge should sit.",
      "Miệng túi trên chiếc áo khoác màu cát nằm thấp hơn khuy eo sẫm màu một chút. Khi thử áo, bạn hãy đưa tay lấy đồ như thường lệ. Điểm đầu ngón tay chạm vào vải là mốc để thợ may đặt thử miệng túi."
    ],
    views: [
      ["ao-khoac-mau-cat-tui-dap", "sand-patch-pocket-jacket-07", "sand-patch-pocket-jacket-04"]
    ],
    photoCollectionHeading: ["The pocket beside the white cuff", "Túi áo bên cạnh măng sét trắng"],
    details: [
      ["Reach for a card without looking down", "Lấy thẻ mà không cần nhìn xuống",
        "Ask the tailor to baste one pocket in place with a few temporary stitches. Slip a card case inside and take it out with your usual hand. If your elbow has to swing back to clear the opening, try moving the pocket a little towards the front before changing its height.",
        "Nhờ thợ may lược một bên túi bằng vài mũi chỉ tạm. Đặt ví đựng thẻ vào rồi dùng tay thuận lấy ra. Nếu phải đưa khuỷu tay ra sau mới luồn được tay vào túi, hãy thử dịch túi về phía giữa thân áo một chút trước khi điều chỉnh độ cao."],
      ["Leave room for the curve", "Chừa khoảng cho đáy túi bo tròn",
        "In the side view, a narrow strip of cloth separates the rounded pocket base from the jacket hem. Lowering the whole pocket reduces that space. Once the opening feels right, sit down with the card case inside. A shallower pocket may suit you if the bottom folds against your thigh.",
        "Nhìn nghiêng sẽ thấy một dải vải hẹp giữa đáy túi bo tròn và gấu áo. Nếu hạ cả túi xuống, khoảng này sẽ hẹp lại. Khi miệng túi đã vừa tầm tay, hãy để ví thẻ trong túi rồi ngồi xuống. Nếu đáy túi tì vào đùi và gập lại, bạn có thể thử giảm độ sâu của túi."]
    ],
    related: ["/san-pham/ao-khoac-mau-cat-tui-dap/tui-dap-bo-tron/", "/san-pham/blazer-mau-man/tui-dap-khi-dung-va-ngoi/", "/cam-nang-may-do/chon-tui-ao-khoac/", "/dich-vu/ao-khoac-may-do/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-vien-vai/canh-soc-o-mieng-tui-ao/",
    section: "craft-and-style",
    labels: ["Matching pinstripes across a jacket pocket", "Canh sọc nhỏ qua miệng túi áo khoác"],
    title: "Matching Suit Pinstripes at a Jetted Pocket | S.T Tailor",
    description: "Use a grey pinstripe from the Vitale Barberis Canonico Perennial book to plan how the stripes will meet the narrow edges of a suit jacket pocket.",
    summary: [
      "Follow a fine white stripe down this grey sample in the Vitale Barberis Canonico Perennial book. For a jacket with a jetted hip pocket, the cutter has to decide how the stripe will meet the two edges of the pocket.",
      "Hãy nhìn dọc theo một sọc trắng mảnh trên mẫu vải xám trong sổ Perennial của Vitale Barberis Canonico. Khi may áo khoác có túi hông hai viền, thợ cắt sẽ tính cách canh sọc trên cả hai mép túi."
    ],
    views: [
      ["so-mau-vai-khi-gap-va-trai-phang", "/media/2026/12/st-tailor-burgundy-cloth-book-open-to-a-grey-pinstripe.webp"],
      ["tui-hong-co-nap-va-tui-hai-vien", "/media/2026/12/st-tailor-ribbed-welts-of-an-open-jacket-pocket.webp"]
    ],
    photoCollectionHeading: ["Two narrow edges on a separate dark jacket", "Hai đường viền trên một chiếc áo khoác sẫm màu khác"],
    details: [
      ["Count the edges at the opening", "Quan sát từng mép vải ở miệng túi",
        "The dark pocket below opens between two narrow strips called jets. Imagine the grey stripe running from the jacket front across the upper strip, then the lower one, and back onto the front. At the cloth table, place two folded strips of striped fabric together to see how a small sideways shift breaks the line.",
        "Miệng túi áo sẫm màu bên dưới mở ra giữa hai dải vải hẹp gọi là viền túi. Hình dung đường sọc đi từ thân áo qua viền trên, qua viền dưới rồi trở lại thân áo. Khi chọn vải, thử đặt hai dải vải sọc đã gấp mép sát nhau. Chỉ cần dịch nhẹ một dải sang bên là đường sọc sẽ lệch."],
      ["Choose where the stripes should meet", "Chọn điểm canh sọc",
        "A dart shapes the waist by taking in a wedge of cloth. Where it meets a pocket, the spacing of the stripes can change. Ask the cutter to show you that point on the pattern. Together you can choose which stripe to follow across the pocket when the jacket is buttoned.",
        "Đường chiết thu bớt một phần vải hình nêm để tạo dáng eo. Ở chỗ đường chiết gặp miệng túi, khoảng cách giữa các sọc có thể thay đổi. Hãy nhờ thợ cắt chỉ vị trí ấy trên rập, rồi cùng chọn đường sọc cần canh cho liền mạch qua túi khi cài khuy áo."]
    ],
    related: ["/du-an/thu-vien-vai/", "/du-an/thu-vien-vai/vitale-barberis-canonico-perennial/", "/du-an/thu-vien-vai/khoang-cach-giua-cac-soc-tren-ve-ao/", "/chon-vai-may-do/vai-len-y/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-khoac-xam-dang-dai/chon-vi-tri-cai-tram/",
    section: "womenswear",
    labels: ["Placing a brooch on a long grey jacket", "Chọn vị trí cài trâm trên áo khoác xám dáng dài"],
    title: "How to Place a Brooch on a Notch Lapel | S.T Tailor",
    description: "Try the outline of a favourite brooch on a grey notch lapel. Check the fold, the weight of the clasp and where it sits when you open the jacket.",
    summary: [
      "The broad lapel on this long grey jacket narrows towards the waist. To find a place for a brooch, start with a paper outline of the piece and follow the fold down from the notch.",
      "Ve bản rộng của chiếc áo khoác xám dáng dài thu nhỏ dần về phía eo. Để chọn chỗ cài trâm, bạn có thể cắt một miếng giấy theo hình chiếc trâm rồi ướm dọc nếp gấp từ góc ve trở xuống."
    ],
    views: [
      ["ao-khoac-xam-dang-dai", "longline-grey-jacket-notch-lapels"],
      ["goc-ve-tren-ao-xam-va-navy", "/media/2026/12/st-tailor-notched-grey-coat-lapel-beside-blue-lining.webp"]
    ],
    photoCollectionHeading: ["The fold just below the notch", "Nếp gấp ngay dưới góc ve"],
    details: [
      ["Try the outline with the jacket open", "Ướm mẫu giấy khi mở khuy áo",
        "Put the jacket on and have someone hold the outline just below the notch. Look in a full-length mirror. Close the jacket, then open it again. A long stem can disappear into the fold as the lapel turns. Rotate the paper until you can see the whole shape both ways.",
        "Mặc áo rồi nhờ một người giữ mẫu giấy ngay dưới góc ve. Đứng trước gương toàn thân, cài khuy áo rồi mở ra. Nếu trâm có cuống dài, phần cuống có thể khuất trong nếp gấp khi ve áo lật ra. Hãy xoay mẫu giấy đến khi thấy trọn dáng trâm ở cả hai tư thế."],
      ["Bring the brooch to the cloth table", "Mang theo chiếc trâm khi chọn vải",
        "The paper gives you the scale. The real piece tells you how much weight the lapel will carry. Bring the clasp as well. The tailor can try it on a spare piece of the same cloth with backing and check for sagging or a visible pin mark before you pierce the finished lapel.",
        "Mẫu giấy giúp bạn xem tỷ lệ. Chiếc trâm thật cùng phần khóa cài cho biết ve áo sẽ chịu sức nặng bao nhiêu. Trước khi cài lên ve áo đã may xong, hãy nhờ thợ thử trâm trên mảnh vải dư cùng loại có lớp dựng để xem vải có bị trĩu hoặc lưu dấu kim không."]
    ],
    related: ["/san-pham/ao-khoac-xam-dang-dai/", "/cam-nang-may-do/chon-ve-ao-khoac/", "/san-pham/tuxedo-den-ve-sam/hoa-cai-tren-ve-satin/", "/dich-vu/trang-phuc-nu/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-san-khau/thu-ao-khi-hat-hop-xuong/",
    section: "fittings",
    labels: ["Fitting a jacket for a choir performance", "Thử áo khoác khi hát hợp xướng"],
    title: "A Choir Jacket Fitting With a Music Folder | S.T Tailor",
    description: "Bring your music folder to a choir jacket fitting. Rehearse a sung phrase and a page turn to check the shirt collar, jacket front and sleeves.",
    summary: [
      "One guest wears a striped tie. The other wears a white shirt with the collar open. If your choir wears a tie for concerts, bring it to the fitting along with the folder you hold through each piece.",
      "Một vị khách thắt cà vạt sọc, người kia mặc sơ mi trắng mở cổ. Nếu trang phục biểu diễn của dàn hợp xướng có cà vạt, bạn hãy mang theo khi thử áo, cùng với bìa kẹp bản nhạc vẫn cầm khi hát."
    ],
    views: [
      ["suit-navy-mot-hang-khuy", "navy-single-breasted-suit-front"],
      ["ao-khoac-tu-dung-den-ngoi", "navy-blazer-fitting-waist-and-lower-sleeve"]
    ],
    photoCollectionHeading: ["A navy blazer over an open collar", "Blazer navy mặc ngoài sơ mi mở cổ"],
    details: [
      ["Sing a familiar phrase", "Hát thử một câu quen thuộc",
        "Start in the shirt and tie. Look down at the score, then up at the conductor’s usual height. Sing a line you know well. Put on the jacket and repeat it with the front fastened. Tell the tailor if you feel pressure at the collar or across the ribs as you take the next breath.",
        "Trước tiên, mặc sơ mi và thắt cà vạt. Nhìn xuống bản nhạc rồi ngước lên ngang tầm nhạc trưởng. Hát một câu quen thuộc. Khoác áo ngoài, cài khuy và hát lại câu đó. Khi lấy hơi cho câu tiếp theo, nếu thấy cổ áo siết hoặc thân áo bó ngang sườn, hãy chỉ cho thợ may."],
      ["Turn a page with one hand", "Lật trang bằng một tay",
        "Hold the open folder at rehearsal height. Shift its weight to one hand and reach across to turn the page. A cuff can catch the lower corner of a stiff cover. Try the movement with the folder full so the tailor can see where your elbows settle during a long passage.",
        "Mở bìa kẹp và giữ ở độ cao như khi tập hát. Dồn sức đỡ sang một tay rồi đưa tay kia sang lật trang. Măng sét có thể mắc vào góc dưới của bìa cứng. Hãy kẹp đủ các bản nhạc để thợ may quan sát vị trí khuỷu tay khi bạn hát một đoạn dài."]
    ],
    related: ["/du-an/trang-phuc-san-khau/", "/du-an/trang-phuc-san-khau/thu-ao-cho-nhac-truong/", "/cam-nang-may-do/kiem-tra-phom-so-mi/", "/cam-nang-may-do/sap-lich-thu-do-theo-nhom/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-trang-co-mo-rong/khoang-cach-khuy-ngang-nguc/",
    section: "shirts-and-trousers",
    labels: ["When a shirt gaps between buttons", "Khi nẹp sơ mi bị hở giữa hai khuy"],
    title: "Shirt Button Spacing Across the Chest | S.T Tailor",
    description: "If a shirt gaps at the chest, check the fit and the button spacing separately. Compare a white placket and a pink stripe before marking the buttonholes.",
    summary: [
      "A shirt can lie flat at the collar and waist yet open between two buttons at the chest. Bring that shirt to your fitting. It helps the tailor see exactly where the two edges part.",
      "Có chiếc sơ mi phẳng phiu ở cổ và eo nhưng lại hở giữa hai khuy ngang ngực. Hãy mang chiếc áo đó đến buổi thử để thợ may thấy chính xác đoạn hai mép nẹp tách ra."
    ],
    views: [
      ["co-so-mi-trang-nhin-nghieng", "/media/2026/12/st-tailor-white-shirt-placket-and-sleeve-fall.webp"],
      ["nep-khuy-va-soc-doc", "/media/2026/12/st-tailor-pale-button-on-fine-pink-stripes.webp"]
    ],
    photoCollectionHeading: ["A pale button on a pink striped placket", "Khuy sáng màu trên nẹp sơ mi sọc hồng"],
    details: [
      ["Watch the cloth beside each button", "Nhìn phần vải hai bên khuy",
        "On the white shirt, the light catches small folds beside the placket. At your fitting, sit as you would at a desk. If the fabric pulls sideways from several buttons even with your arms relaxed, ask the tailor to check the room across the chest before adding a fastening.",
        "Trên sơ mi trắng, ánh sáng làm hiện rõ những nếp nhỏ cạnh nẹp khuy. Khi thử áo, hãy ngồi như lúc làm việc ở bàn. Nếu vải vẫn căng ngang ở nhiều khuy khi đã thả lỏng tay, hãy nhờ thợ kiểm tra độ rộng ngang ngực trước khi đính thêm khuy."],
      ["Mark the point where the edges part", "Đánh dấu chỗ hai mép nẹp tách ra",
        "If the rest of the front lies smooth, ask the tailor to hold the two layers together at the gap. Reach for something on the desk, then lean back. On a new shirt, a button can be centred at that point and the neighbouring buttons spaced around it before the buttonholes are cut.",
        "Nếu phần còn lại của thân trước vẫn phẳng, hãy nhờ thợ giữ hai lớp nẹp sát nhau ngay chỗ hở. Thử với lấy một món đồ trên bàn rồi tựa lưng vào ghế. Khi may áo mới, thợ có thể đặt một khuy ở đúng điểm đó và chia lại khoảng cách các khuy bên cạnh trước khi làm khuyết."]
    ],
    related: ["/san-pham/so-mi-trang-co-mo-rong/", "/cam-nang-may-do/kiem-tra-phom-so-mi/", "/cam-nang-may-do/mang-trang-phuc-mau-den-buoi-tu-van/", "/dich-vu/so-mi-may-do/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-lai-quan-voi-giay/nep-bao-ve-lai-quan/",
    section: "craft-and-style",
    labels: ["A heel guard for tailored trousers", "Nẹp chống mòn ở lai sau quần tây"],
    title: "Protecting Trouser Hems at the Heel | S.T Tailor",
    description: "Look for wear where the back of your trousers meets the shoe. See when to adjust the length and when to ask about heel tape inside the hem.",
    summary: [
      "Our guest looks down to check the fall of his ivory trousers over black loafers. The part he cannot see is the back edge of each hem, where a shoe can rub the same small patch of cloth with every step.",
      "Vị khách cúi nhìn độ rủ của quần màu ngà trên đôi loafer đen. Từ góc đó, anh khó thấy mép lai phía sau, nơi gót giày có thể cọ vào cùng một điểm trên vải theo từng bước chân."
    ],
    views: [
      ["lai-quan-va-giay-luoi", "/media/2026/12/st-tailor-ivory-trousers-and-black-loafers-standing.webp"],
      ["mu-giay-va-lai-quan", "/media/2026/12/st-tailor-brown-loafers-strap-and-heel.webp"]
    ],
    photoCollectionHeading: ["The heel of a brown loafer", "Phần gót của đôi loafer nâu"],
    details: [
      ["Find the point of contact", "Xác định chỗ lai quần chạm giày",
        "Wear the trousers at your usual waist height and walk past a mirror. Ask someone to watch from behind. If the hem slips under your heel, have the length checked first. If it clears the floor but rubs the back of the shoe, bring an older pair of trousers to show the wear.",
        "Đặt cạp quần ở vị trí thường mặc rồi đi ngang qua gương. Nhờ một người nhìn từ phía sau. Nếu lai lọt xuống dưới gót giày, hãy kiểm tra chiều dài quần trước. Nếu lai cách mặt đất nhưng vẫn cọ vào sau giày, hãy mang theo chiếc quần cũ để thợ xem vết mòn."],
      ["Try the tape inside the fold", "Thử nẹp ở mặt trong lai quần",
        "A heel guard is a narrow tape sewn inside the back of the hem. It takes the friction from the shoe and can be replaced when worn. For pale or lightweight trousers, ask to see the tape under a folded sample. Check in daylight for a dark band or a ridge on the outside.",
        "Nẹp chống mòn là dải vải hẹp may vào mặt trong lai sau, chịu ma sát với giày và có thể thay khi mòn. Với quần màu sáng hoặc vải mỏng, hãy nhờ thợ đặt nẹp vào mẫu vải gấp đôi. Xem dưới ánh sáng ban ngày để biết mặt ngoài có lộ vệt sẫm hay gờ nổi không."]
    ],
    related: ["/du-an/thu-lai-quan-voi-giay/", "/cam-nang-may-do/chon-do-dai-lai-quan-tay/", "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/sua-lai-quan-bi-bung/", "/dich-vu/quan-tay-may-do/"]
  }),
  illustratedStudy({
    route: "/san-pham/chi-tiet-satin-xanh-co-vit-va-den/chon-chieu-vai-khi-cat-bo-satin/",
    section: "womenswear",
    labels: ["Cutting a matching satin set", "Chọn chiều vải khi cắt bộ satin"],
    title: "Checking Satin Direction Before Cutting a Set | S.T Tailor",
    description: "Compare a teal satin sleeve with the trousers beside it. Turn two samples of your chosen satin in the light before cutting a matching top and trousers.",
    summary: [
      "In the side view of this teal set, the cuff and trouser leg almost touch. A band of light runs down the sleeve. Before cutting a matching set, we can check how much of that change in shade comes from the direction of the cloth.",
      "Nhìn nghiêng bộ satin xanh cổ vịt, bạn sẽ thấy cửa tay gần chạm ống quần và một vệt sáng chạy dọc tay áo. Trước khi cắt bộ áo quần đồng màu, hãy cùng thợ xem chiều đặt vải ảnh hưởng thế nào đến sắc độ."
    ],
    views: [
      ["satin-xanh-co-vit-va-den", "teal-satin-sleeve-and-side-hem", "teal-satin-button-front-and-folds"]
    ],
    photoCollectionHeading: ["Light across the front of the teal top", "Ánh sáng trên thân trước áo xanh cổ vịt"],
    details: [
      ["Turn one sample through half a circle", "Xoay một mẫu vải nửa vòng",
        "Place two pieces of the same satin side by side, both face up and pointing the same way along the roll. Turn one end for end without flipping it over. If it now looks darker, mark the top of each piece. Ask the cutter how much cloth the set needs with all the main panels facing one way.",
        "Đặt hai mảnh satin cùng loại cạnh nhau, cùng ngửa mặt phải và cùng chiều dọc theo cây vải. Xoay một mảnh nửa vòng, vẫn giữ mặt phải hướng lên. Nếu mảnh vừa xoay trông sẫm hơn, hãy đánh dấu đầu trên của từng mảnh. Nhờ thợ tính lượng vải cần dùng khi các thân áo và ống quần đều đặt cùng chiều."],
      ["Check the shade where the pieces meet", "So màu tại chỗ áo và quần gặp nhau",
        "Drape one sample over your forearm and let the other hang straight beside it. The highlight can move as you bend your elbow, even with the grain running the same way. If you choose Vietnamese mulberry silk satin, keep the sample code with the cutting notes so the showroom can check the fibre and origin records for that cloth.",
        "Vắt một mảnh qua cẳng tay và để mảnh kia rủ thẳng bên cạnh. Khi bạn gập khuỷu tay, vệt sáng có thể dịch chuyển dù hai mảnh vải vẫn cùng chiều sợi. Nếu chọn satin lụa tơ tằm Việt Nam, hãy lưu mã mẫu cùng ghi chú cắt may để nhà may đối chiếu hồ sơ thành phần sợi và xuất xứ của đúng mẫu vải đó."]
    ],
    related: ["/chon-vai-may-do/lua-viet-nam/", "/chon-vai-may-do/lua-satin-to-tam/", "/san-pham/bo-lua-satin-hoa-tim/bo-tri-hoa-tiet-khi-cat/", "/dich-vu/trang-phuc-nu/"]
  }),
  illustratedStudy({
    route: "/san-pham/suit-mau-nga-so-mi-xanh-nhat/chon-vai-lot-tui-quan/",
    section: "shirts-and-trousers",
    labels: ["Pocket lining for ivory trousers", "Chọn vải lót túi cho quần màu ngà"],
    title: "Choosing Pocket Lining for Ivory Trousers | S.T Tailor",
    description: "Compare ivory suit trousers with a slanted pocket on grey checks. Learn how to test for a visible pocket outline before cutting pale cloth.",
    summary: [
      "Our guest wears a pale blue shirt loose over ivory trousers. If you plan to tuck yours in, take a moment at the cloth table to see how much of the pocket will show through the fabric at the hip.",
      "Vị khách trong ảnh mặc sơ mi xanh nhạt buông ngoài quần màu ngà. Nếu bạn thường sơ vin, khi chọn vải hãy thử xem đường viền túi ở hông có hiện qua lớp vải quần hay không."
    ],
    views: [
      ["suit-mau-nga-so-mi-xanh-nhat", "/media/2026/12/st-tailor-ivory-suit-with-open-pale-blue-shirt.webp"],
      ["dia-quan-va-mieng-tui-xeo", "/media/2026/12/st-tailor-belt-loop-and-slant-pocket-on-grey-checks.webp"]
    ],
    photoCollectionHeading: ["Where a side pocket begins", "Vị trí miệng túi bên"],
    details: [
      ["Try two shades under the cloth", "Thử hai màu lót dưới lớp vải quần",
        "Fold a corner of the pocket lining back on itself to suggest the thickness of a seam. Lay one layer of ivory cloth over it. Compare white and a softer neutral near a window, then turn away from the light. Look for a change of colour where the lining ends.",
        "Gập một góc vải lót túi để có độ dày gần bằng đường may rồi phủ một lớp vải màu ngà lên trên. Đứng gần cửa sổ, lần lượt thử lót trắng và lót màu trung tính dịu hơn, sau đó xoay lưng về phía sáng. Để ý xem sắc vải có đổi ngay chỗ hết lớp lót không."],
      ["Look below the opening", "Quan sát phần dưới miệng túi",
        "On the grey trousers below, the slanting line marks the pocket opening. The pocket itself reaches farther down the leg. At your fitting, tuck in your shirt, leave the pockets empty and sit down. If you see a ridge across the thigh, show the tailor where the edge falls before choosing the pocket depth.",
        "Trên chiếc quần ca rô xám bên dưới, đường xiên là miệng túi. Phần túi bên trong còn kéo dài xuống đùi. Khi thử quần, hãy sơ vin, để túi trống rồi ngồi xuống. Nếu thấy một đường gờ ngang đùi, hãy chỉ cho thợ vị trí mép túi trước khi chọn độ sâu."]
    ],
    related: ["/chon-vai-may-do/kiem-tra-do-xuyen-sang-cua-vai/", "/san-pham/quan-tay-ca-ro-xam/mieng-tui-ben/", "/dich-vu/quan-tay-may-do/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-san-khau/thu-ao-cho-nhac-truong/",
    section: "fittings",
    labels: ["Fitting a conductor’s jacket", "Thử áo khoác cho nhạc trưởng"],
    title: "Fitting a Conductor’s Concert Jacket | S.T Tailor",
    description: "Plan a concert jacket fitting at S.T Tailor. Rehearse a cue with both arms and check the collar, back and vents from the audience’s point of view.",
    summary: [
      "A conductor spends much of the concert facing the orchestra. These two showroom fittings show why it helps to have someone behind you as you lift your arms, give a cue and return to rest.",
      "Trong phần lớn buổi hòa nhạc, nhạc trưởng đứng quay về phía dàn nhạc. Hai ảnh thử áo tại nhà may cho thấy vì sao nên nhờ một người đứng sau lưng quan sát lúc bạn nâng tay, ra hiệu rồi hạ tay xuống."
    ],
    views: [
      ["kiem-tra-co-va-lai-ao-tu-sau", "/media/2026/12/st-tailor-navy-jacket-hem-as-arms-lift.webp"],
      ["chinh-vai-ao-xam-bac", "silver-grey-three-piece-back-fitting"]
    ],
    photoCollectionHeading: ["The back of a silver-grey jacket", "Thân sau áo khoác xám bạc"],
    details: [
      ["Choose a passage with a wide cue", "Chọn đoạn nhạc có động tác mở rộng tay",
        "Wear your concert shirt. Conduct a few quiet bars, then cue a section to one side while your other hand keeps time. Tell the tailor which movement first brings tension across the shoulder blades. Repeat it slowly so the tailor can follow the sleeve from behind.",
        "Mặc sơ mi bạn sẽ dùng trong buổi diễn. Chỉ huy một đoạn nhạc nhẹ rồi ra hiệu cho một bè ở bên cạnh, tay kia vẫn giữ nhịp. Hãy nói rõ động tác nào bắt đầu làm căng vùng giữa hai bả vai. Lặp lại chậm để thợ quan sát tay áo từ phía sau."],
      ["After the final beat", "Sau nhịp cuối",
        "The tailor in the first photograph holds the navy hem as the client reaches forward. For a second look, leave the hem free. Hold the last beat, lower both arms and wait. Ask a colleague to watch whether the collar settles against the shirt and the vents close again on their own.",
        "Trong tấm ảnh đầu, thợ giữ lai áo navy khi khách đưa tay ra trước. Ở lần thử tiếp theo, hãy để lai áo buông tự nhiên. Giữ nhịp cuối, hạ cả hai tay rồi dừng một lát. Nhờ đồng nghiệp xem cổ áo khoác có trở về sát cổ sơ mi và các đường xẻ có tự khép lại không."]
    ],
    related: ["/du-an/trang-phuc-san-khau/", "/cam-nang-may-do/chon-duong-xe-ao-khoac/", "/bao-quan-giat-la/bao-quan-trang-phuc-san-khau/", "/dich-vu/ao-khoac-may-do/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-trang-vien-ca-ro/vai-ky-niem-trong-co-ao/",
    section: "shirts-and-trousers",
    labels: ["A keepsake inside a shirt collar", "Mảnh vải kỷ niệm bên trong cổ sơ mi"],
    title: "Keepsake Fabric Inside a White Shirt Collar | S.T Tailor",
    description: "See how a blue check sits inside a white collar. Bring a fabric keepsake to S.T Tailor to discuss pattern placement and care before cutting.",
    summary: [
      "Unfold this white shirt and a fine blue check appears inside the collar. The placement is an idea for a wedding shirt if you have a small piece of fabric from a garment that matters to your family.",
      "Khi mở chiếc sơ mi trắng, bạn sẽ thấy những ô ca rô xanh nhỏ bên trong cổ áo. Nếu còn giữ một mảnh vải từ chiếc áo gắn với kỷ niệm gia đình, bạn có thể tham khảo cách phối này khi may sơ mi cưới."
    ],
    views: [
      ["co-ao-va-mang-set-so-mi-da-gap", "folded-shirt-and-checked-collar-overhead"],
      ["soc-hong-va-ca-ro-xanh", "/media/2026/12/st-tailor-blue-check-inside-open-white-shirt-collar.webp"]
    ],
    photoCollectionHeading: ["A glimpse beside a dark lapel", "Một thoáng ca rô bên ve áo sẫm màu"],
    details: [
      ["Find the part you want to keep", "Chọn phần họa tiết bạn muốn giữ",
        "Bring the piece intact. Ask the tailor to lay a paper pattern for the inner collar band over it. Look at which lines will still show once the edges are folded in. A single flower or a short run of stripes may fit better inside one cuff.",
        "Hãy mang nguyên mảnh vải đến nhà may. Nhờ thợ đặt rập giấy của mặt trong chân cổ lên vải để xem những đường kẻ nào còn lộ sau khi gấp mép. Nếu muốn giữ trọn một bông hoa hoặc một đoạn sọc ngắn, bạn có thể thử đặt rập măng sét lên đó."],
      ["Consider the first wash", "Tính đến lần giặt đầu tiên",
        "A coloured insert will be washed with the white shirt. Bring any care label you still have and discuss whether the fabrics can be cleaned together. If the old cloth is fragile or you want to keep it whole, use it to choose a new check in the same colours.",
        "Phần vải màu sẽ được giặt cùng thân sơ mi trắng. Nếu còn nhãn hướng dẫn giặt, hãy mang theo để thợ cùng bạn xem hai loại vải có thể giặt chung không. Nếu vải cũ đã yếu hoặc bạn muốn giữ nguyên chiếc áo, có thể dựa vào màu vải cũ để chọn mẫu ca rô mới."]
    ],
    related: ["/san-pham/so-mi-trang-vien-ca-ro/", "/san-pham/so-mi-trang-vien-ca-ro/nep-co-tay/", "/chon-vai-may-do/mang-vai-rieng-den-nha-may/", "/dich-vu/so-mi-may-do/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-tui-trong-ao-khoac/thu-tui-voi-hop-nhan-cuoi/",
    section: "fittings",
    labels: ["An inside pocket for the wedding ring box", "Thử túi trong áo khoác với hộp nhẫn cưới"],
    title: "A Jacket Pocket for the Wedding Ring Box | S.T Tailor",
    description: "Bring an empty ring box to your wedding suit fitting. Compare two jacket pockets and practise taking the box out as you would during the ceremony.",
    summary: [
      "A slim black pocket crosses the red crane lining of this jacket. A ring box can slip through that opening and still leave a square outline on the outside. Bring the empty box to the fitting if you will carry the rings.",
      "Miệng túi đen mảnh nằm ngang lớp lót đỏ dệt hình chim hạc. Hộp nhẫn có thể lọt qua miệng túi nhưng vẫn in rõ góc vuông lên thân áo. Nếu bạn là người giữ nhẫn trong lễ cưới, hãy mang hộp rỗng đến buổi thử."
    ],
    views: [
      ["hoa-tiet-hac-tren-hai-vat-ao", "/media/2026/12/st-tailor-inside-pocket-across-crimson-crane-lining.webp"],
      ["tui-trong-va-khuy-tay", "patterned-blue-lining-pocket-and-fastening"]
    ],
    photoCollectionHeading: ["A button beneath a second pocket opening", "Khuy cài dưới miệng túi của một mẫu áo khác"],
    details: [
      ["Try the box with the jacket closed", "Đặt hộp vào túi rồi cài áo",
        "Slip the box into the sample pocket with its broadest face flat against your chest. Fasten the jacket and turn sideways at the mirror. If a corner lifts the lapel, try a slimmer ring case before asking the tailor to make a deeper pocket.",
        "Đặt hộp vào túi áo mẫu sao cho mặt rộng nhất áp vào ngực. Cài áo rồi đứng nghiêng trước gương. Nếu góc hộp đẩy ve áo nhô lên, hãy thử hộp mỏng hơn trước khi nhờ thợ may túi sâu hơn."],
      ["Rehearse the handover", "Thử động tác trao hộp nhẫn",
        "Stand on the side you will take at the ceremony. Open the jacket, undo the pocket fastening if there is one and take out the box. If your cuff catches as you reach across, try the other pocket. The hand you use to pass the box can decide which side feels easier.",
        "Đứng đúng bên như trong buổi lễ. Mở vạt áo, tháo khuy túi nếu có rồi lấy hộp ra. Nếu măng sét vướng khi bạn với chéo tay, hãy thử túi bên kia. Tùy tay dùng để trao hộp nhẫn, bạn sẽ thấy bên nào thuận hơn."]
    ],
    related: ["/du-an/thu-tui-trong-ao-khoac/", "/du-an/thu-suit-xanh-la-dam/thu-tay-ao-khi-trao-nhan/", "/du-an/hai-nguoi-ban-hai-bo-suit/phoi-suit-cho-chu-re-va-phu-re/", "/dich-vu/le-phuc-cuoi/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-khoac-xam-dang-dai/mac-cung-dam-quan/",
    section: "womenswear",
    labels: ["A long grey jacket over a wrap dress", "Phối áo khoác xám dáng dài với đầm quấn"],
    title: "Fitting a Long Jacket Over a Wrap Dress | S.T Tailor",
    description: "Use two S.T Tailor garments to plan a layered outfit. Check where a wrap dress ties beneath a shaped jacket and how the two sets of lapels sit together.",
    summary: [
      "A curved seam shapes the waist of the long grey jacket. On the champagne dress, a soft knot draws the fabric to one side. If you want to wear the two shapes together, start by tying the dress as you usually would.",
      "Đường ráp cong tạo eo cho áo khoác xám dáng dài. Trên chiếc đầm vàng kem, nút thắt mềm gom vải lệch sang một bên. Khi thử phối hai kiểu trang phục này, hãy thắt đai đầm như bạn vẫn thường làm."
    ],
    views: [
      ["dam-mau-dao-va-ao-khoac-xam", "/media/2026/12/st-tailor-longline-grey-jacket-armhole-and-waist.webp"],
      ["dam-quan-mau-vang-kem", "/media/2026/12/st-tailor-champagne-wrap-dress.webp"]
    ],
    photoCollectionHeading: ["The knot and collar on the champagne dress", "Nút thắt và cổ đầm vàng kem"],
    details: [
      ["Make room for the knot", "Chừa chỗ cho nút thắt",
        "Put on the jacket and feel where its waist button sits in relation to the knot. If the two meet, try a flatter knot a little farther to the side. Keep the same overlap across the skirt and sit down. Ask the tailor to check the jacket front from the side.",
        "Khoác áo lên để xem khuy eo nằm ở đâu so với nút thắt. Nếu hai chi tiết chồng lên nhau, hãy thử thắt nút dẹt hơn và dịch sang bên một chút. Giữ nguyên độ chồng của hai vạt đầm rồi ngồi xuống. Nhờ thợ nhìn nghiêng để kiểm tra thân trước áo khoác."],
      ["Settle both collars", "Chỉnh hai lớp cổ áo",
        "The dress has a small notch on either side of the neckline. Try the collar beneath the jacket lapels, then let the points rest on top. Turn your head and take off the jacket. For an evening when you will leave it at the door, check how the dress collar falls on its own.",
        "Cổ đầm có hai góc ve nhỏ. Thử đặt cổ đầm dưới ve áo khoác rồi lật hai đầu lá cổ ra ngoài. Xoay đầu sang hai bên và cởi áo khoác. Nếu bạn định gửi áo ở lối vào sảnh tiệc, hãy xem cổ đầm có tự trở về đúng nếp khi cởi áo không."]
    ],
    related: ["/san-pham/ao-khoac-xam-dang-dai/", "/san-pham/dam-quan-mau-vang-kem/vi-tri-that-dai-va-nep-vat/", "/cam-nang-may-do/thu-dam-va-chan-vay/", "/dich-vu/trang-phuc-nu/"]
  }),
  illustratedStudy({
    route: "/du-an/buoi-tu-van-may-do/chon-vai-cho-phu-dau/",
    section: "client-work",
    labels: ["Choosing cloth for bridesmaids’ dresses", "Chọn vải may đầm phù dâu"],
    title: "Bridesmaid Dress Fabrics in Ho Chi Minh City | S.T Tailor",
    description: "Compare fabrics for bridesmaids’ dresses at S.T Tailor in Ho Chi Minh City. See how a colour changes in a fold and plan fittings for different silhouettes.",
    summary: [
      "Between burgundy and apricot, the fuchsia on our cloth rack draws the eye. To choose a palette for a group of bridesmaids, take the colours off the shelf and hold them side by side at shoulder height.",
      "Trên kệ vải, sắc hồng cánh sen nổi bật giữa màu đỏ rượu vang và màu mơ. Khi chọn bảng màu cho nhóm phù dâu, hãy lấy các mẫu vải xuống và đặt cạnh nhau ở ngang vai."
    ],
    views: [
      ["so-mau-lanh-va-am-tren-cuon", "/media/2026/12/st-tailor-fuchsia-and-apricot-beneath-a-burgundy-roll.webp"],
      ["tui-duong-may-va-lai-ao", "peach-cloth-held-to-show-drape"]
    ],
    photoCollectionHeading: ["Light across a fold of peach cloth", "Ánh sáng trên nếp vải màu đào"],
    details: [
      ["Compare a flat panel with a gathered one", "So vạt phẳng với vạt nhún",
        "A smooth skirt gives a colour a broad, even surface. A gathered waist breaks it into bands of light and shade. Ask to see a length of the same cloth held both ways. Have the bridesmaids stand in the order you expect for the photographs, then look at the colours from across the room.",
        "Chân váy suông tạo một mảng màu rộng và đều. Phần nhún ở eo chia màu vải thành từng dải sáng tối. Nhờ thợ trải thẳng rồi nhún thử cùng một đoạn vải. Các phù dâu có thể đứng theo thứ tự dự kiến khi chụp ảnh để cô dâu xem màu từ phía bên kia phòng."],
      ["Keep one reference for later fittings", "Giữ một mẫu để đối chiếu ở các buổi thử sau",
        "If some bridesmaids arrive later, ask the showroom to note the cloth code and keep a cutting with the order. Agree which detail will tie the dresses together, perhaps the colour of the sash. Each person can then try her own neckline and skirt length with the shoes she will wear.",
        "Nếu có phù dâu đến sau, hãy nhờ nhà may ghi mã vải và giữ một mảnh mẫu cùng đơn may. Cả nhóm có thể chọn một chi tiết chung, chẳng hạn màu đai eo. Khi đến thử, từng người sẽ chọn dáng cổ và chiều dài đầm với đôi giày mình dự định mang."]
    ],
    related: ["/du-an/buoi-tu-van-may-do/", "/cam-nang-may-do/sap-lich-thu-do-theo-nhom/", "/cham-soc-khach-hang/dat-may-theo-nhom/dong-bo-mau-vai-qua-cac-dot/", "/dich-vu/le-phuc-cuoi/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-khoac-xam-ca-ro-ve-chu-k/phoi-quan-ca-ro-hay-quan-tron/",
    section: "suits-and-jackets",
    labels: ["Plain or checked trousers with a grey check jacket", "Phối quần trơn hay quần ca rô với áo khoác ca rô xám"],
    title: "Trousers to Wear With a Grey Check Jacket | S.T Tailor",
    description: "Compare fine checks on a grey jacket and charcoal trousers. Try a plain trouser swatch and a second check at the jacket hem before choosing separates.",
    summary: [
      "Fine lines run over the shoulder of this grey jacket. On a separate pair of charcoal trousers, the checks become clearer as the cloth turns at the leg seam. How much of each pattern can you see from a few steps away?",
      "Những đường kẻ mảnh chạy qua vai áo khoác xám. Ở một mẫu quần xám than khác, ô ca rô hiện rõ hơn tại chỗ vải đổi hướng dọc đường ráp ống. Khi lùi vài bước, bạn còn thấy rõ họa tiết nào?"
    ],
    views: [
      ["co-ao-va-duong-giua-lung", "/media/2026/12/st-tailor-grey-checks-at-back-armhole.webp"],
      ["duong-may-doc-ong-quan", "/media/2026/12/st-tailor-seam-on-charcoal-checked-trouser-leg.webp"]
    ],
    photoCollectionHeading: ["Checks along the trouser seam", "Ô ca rô dọc đường ráp ống quần"],
    details: [
      ["Start with the shade of the jacket", "Chọn sắc độ theo màu áo khoác",
        "Bring the jacket and hang a length of plain charcoal cloth below the hem. Look at the two greys in daylight. If the jacket edge disappears against the trousers, move one shade darker or try a blue-grey and see where the outline becomes clear.",
        "Hãy mang áo khoác đến và treo một đoạn vải trơn màu xám than bên dưới lai áo. So hai sắc xám dưới ánh sáng ban ngày. Nếu khó phân biệt đường lai với nền quần, hãy thử màu đậm hơn một tông hoặc chuyển sang xám xanh để xem đường nét áo có rõ hơn không."],
      ["Change the scale of the check", "Thử thay đổi kích thước ô ca rô",
        "Keep the same plain shirt on while you switch to checked trousers. Compare the distance between two lines on the jacket and two on the trousers. If both grids look almost alike at the hip, try a finer trouser check that blends into one shade at a distance.",
        "Giữ nguyên chiếc sơ mi trơn khi đổi sang quần ca rô. So khoảng cách giữa hai đường kẻ trên áo với khoảng cách tương ứng trên quần. Nếu hai họa tiết gần giống nhau ở ngang hông, hãy thử mẫu quần có ô nhỏ hơn để khi nhìn từ xa, các đường kẻ hòa vào màu nền."]
    ],
    related: ["/san-pham/ao-khoac-xam-ca-ro-ve-chu-k/", "/san-pham/quan-tay-ca-ro-xam/", "/chon-vai-may-do/so-sanh-vai-duoi-anh-sang/", "/cam-nang-may-do/xay-dung-tu-do-cong-so/"]
  }),
  illustratedStudy({
    route: "/du-an/kiem-tra-phom-ao-khoac-khi-ngoi/thu-ao-o-tu-the-lai-xe/",
    section: "fittings",
    labels: ["A blazer fitting in the driving position", "Thử blazer ở tư thế lái xe"],
    title: "Checking Blazer Fit in the Driving Position | S.T Tailor",
    description: "Try a seated reach at a blazer fitting. Check your shoulders, hem and pocket position with your arms resting and your hands at steering wheel height.",
    summary: [
      "The plum blazer falls over the side of a wooden chair. The wearer’s forearm rests on the armrest. If you often drive in a jacket, try the same seated position, then bring both hands forward together.",
      "Vạt blazer màu mận buông xuống bên ghế gỗ, cẳng tay người mặc tựa trên tay vịn. Nếu thường lái xe khi mặc áo khoác, bạn có thể thử ngồi như vậy rồi đưa cả hai tay ra phía trước."
    ],
    views: [
      ["tui-dap-khi-dung-va-ngoi", "/media/2026/12/st-tailor-plum-blazer-on-chair-arm.webp"],
      ["ao-khoac-tu-dung-den-ngoi", "navy-blazer-fitting-forward-reach"]
    ],
    photoCollectionHeading: ["A forward reach in a navy blazer", "Động tác đưa tay ra trước khi mặc blazer navy"],
    details: [
      ["Recreate your usual reach", "Đưa tay đến tầm vô lăng quen thuộc",
        "Choose a chair with a back and sit as far into it as you do in the car. With the jacket open, hold your hands at steering wheel height. If you feel a pull across the shoulders, keep your elbows in place while the tailor checks whether the hem is caught beneath you.",
        "Chọn ghế có tựa lưng và ngồi sâu vào ghế như khi lái xe. Mở khuy áo, đưa hai tay lên ngang tầm vô lăng. Nếu thấy căng ngang vai, hãy giữ nguyên vị trí khuỷu tay để thợ kiểm tra xem bạn có ngồi đè lên lai áo không."],
      ["Check the lower pocket", "Kiểm tra túi dưới",
        "The rounded patch pocket on the plum blazer sits close to the bend of the hip. Try a seated reach with your usual cardholder inside, then put it aside and repeat. If only the loaded pocket presses into the crease, ask to try a higher position before the pocket is sewn down.",
        "Túi đắp bo tròn trên blazer màu mận nằm gần nếp gấp ở hông khi ngồi. Hãy bỏ ví đựng thẻ vào túi rồi đưa tay ra trước. Lấy ví ra và thử lại. Nếu chỉ thấy cấn khi có ví, bạn có thể nhờ thợ ghim thử túi cao hơn một chút trước khi may cố định."]
    ],
    related: ["/du-an/kiem-tra-phom-ao-khoac-khi-ngoi/", "/cam-nang-may-do/chon-tui-ao-khoac/", "/cham-soc-khach-hang/thu-do-khi-ngoi/", "/dich-vu/ao-khoac-may-do/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-xanh-xam-nep-mo/chon-ly-lung-so-mi/",
    section: "shirts-and-trousers",
    labels: ["A shirt back with or without a centre pleat", "Chọn sơ mi có ly giữa lưng hay lưng trơn"],
    title: "Shirt Backs With and Without a Centre Pleat | S.T Tailor",
    description: "Compare the soft folds of a sage shirt with a centre pleat on a long ivory shirt. See how to check room across the back at a fitting.",
    summary: [
      "A few soft folds fall from the curved yoke of the sage shirt. On the long ivory shirt, two crisp edges meet just below the collar. The difference is easiest to see when the wearer turns.",
      "Vài nếp vải mềm rủ xuống từ cầu vai cong của sơ mi xanh xám. Trên chiếc sơ mi dáng dài màu ngà, hai mép ly gặp nhau ngay dưới cổ áo. Sự khác biệt hiện rõ khi người mặc xoay mình."
    ],
    views: [
      ["do-ru-tu-cau-vai-sau", "/media/2026/12/st-tailor-sage-yoke-over-soft-back-folds.webp"],
      ["cau-vai-va-ly-lung", "/media/2026/12/st-tailor-centre-pleat-at-the-ivory-shirt-yoke.webp", "/media/2026/12/st-tailor-ivory-shirt-back-pleat-as-the-wearer-turns.webp"]
    ],
    photoCollectionHeading: ["The ivory pleat at rest and in a turn", "Ly lưng áo màu ngà khi đứng yên và lúc xoay người"],
    details: [
      ["The cut below the yoke", "Cách cắt thân sau dưới cầu vai",
        "On the sage shirt the cloth falls straight from the seam. On the ivory shirt the tailor has folded extra width into one centre pleat. Ask to see a pleat pinned in your chosen cloth. A heavier fabric may stand away from your back.",
        "Ở sơ mi xanh xám, vải rủ thẳng từ đường ráp cầu vai. Với chiếc áo màu ngà, thợ may xếp phần vải dư thành một ly ở giữa lưng. Hãy nhờ thợ ghim thử ly trên chính loại vải đã chọn. Vải dày có thể làm nếp ly nhô ra khỏi lưng."],
      ["Try the shirt at a desk", "Thử áo khi ngồi làm việc",
        "Sit down and reach forward as if typing. If the cloth pulls between your shoulder blades, show the tailor where you feel it. Ask whether a little more width across the back would give you the movement you need without a pleat. If you usually tuck it in, check where the extra fabric gathers above the waistband.",
        "Ngồi xuống và đưa hai tay ra trước như khi gõ bàn phím. Nếu thấy căng giữa hai bả vai, hãy chỉ cho thợ đúng chỗ đó. Nếu thích lưng trơn, hãy hỏi thợ xem nới thêm một chút ở ngang lưng có đủ để bạn cử động thoải mái không. Nếu thường sơ vin, hãy xem phần vải dư dồn vào đâu phía trên cạp quần."]
    ],
    related: ["/san-pham/so-mi-xanh-xam-nep-mo/", "/cam-nang-may-do/kiem-tra-phom-so-mi/", "/chon-vai-may-do/chon-vai-may-so-mi/", "/dich-vu/so-mi-may-do/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-hoi-nghi/thu-ao-cho-phien-dich-vien-ngon-ngu-ky-hieu/",
    section: "fittings",
    labels: ["A jacket for a sign language interpreter", "Thử áo khoác cho phiên dịch viên ngôn ngữ ký hiệu"],
    title: "Jacket Fit for Sign Language Interpreters | S.T Tailor",
    description: "Prepare for a conference jacket fitting by signing a short passage. Check sleeve movement, cuff length and the contrast between hands and clothing.",
    summary: [
      "For a sign language interpreter, a useful jacket fitting starts with a short passage signed at a natural pace. These showroom photographs show the folds at the elbow in navy and silver-grey sleeves.",
      "Khi thử áo khoác dự hội nghị, phiên dịch viên ngôn ngữ ký hiệu có thể bắt đầu bằng cách dịch một đoạn ngắn với tốc độ quen thuộc. Hai ảnh tại nhà may cho thấy nếp vải ở khuỷu tay trên áo màu navy và xám bạc."
    ],
    views: [
      ["tay-ao-khi-co-khuyu", "/media/2026/12/st-tailor-navy-jacket-sleeve-with-elbow-bent.webp"],
      ["nep-vai-o-khuyu-tay", "/media/2026/12/st-tailor-silver-grey-suit-sleeve-bent-above-a-pocket.webp"]
    ],
    photoCollectionHeading: ["A second view in silver grey", "Góc nhìn khác trên tay áo xám bạc"],
    details: [
      ["Follow the cuff through a whole phrase", "Quan sát cổ tay áo khi dịch trọn câu",
        "Wear the shirt or top you will use at the conference. Sign a familiar passage while the tailor watches from the side. If the cuff brushes your palm or you feel the jacket pull across your back, repeat that phrase slowly. Let the tailor see both wrists before deciding on sleeve length.",
        "Mặc chiếc sơ mi hoặc áo trong bạn sẽ dùng tại hội nghị. Hãy dịch một đoạn quen thuộc bằng ngôn ngữ ký hiệu để thợ quan sát từ bên cạnh. Nếu cổ tay áo chạm lòng bàn tay hoặc thân sau bị kéo căng, hãy dịch chậm lại đúng câu đó. Để thợ quan sát cả hai cổ tay trước khi chốt chiều dài tay áo."],
      ["Check the view from the audience", "Nhìn từ phía khán giả",
        "Have the tailor hold a plain cloth sample against your chest while you sign. Repeat with a second colour. Ask a colleague which makes your hands easier to follow. For a broadcast, ask the production team to check the full outfit in the frame they will use, including any badge or lanyard.",
        "Khi bạn làm ký hiệu, hãy nhờ thợ giữ một mẫu vải trơn trước ngực. Thử lại với một màu khác rồi hỏi đồng nghiệp xem màu nào giúp họ theo dõi cử động tay dễ hơn. Nếu chương trình có ghi hình, hãy nhờ nhóm quay phim kiểm tra cả bộ trang phục trong khung hình dự kiến, kể cả thẻ tên và dây đeo."]
    ],
    related: ["/du-an/trang-phuc-hoi-nghi/", "/cham-soc-khach-hang/thu-do-khi-ngoi/thu-ao-voi-the-hoi-nghi/", "/du-an/thu-mang-set-voi-tay-ao-khoac/", "/dich-vu/suit-may-do/"]
  }),
  illustratedStudy({
    route: "/san-pham/dam-mau-dao-theu-la/tui-an-trong-duong-suon/",
    section: "womenswear",
    labels: ["Planning a hidden pocket in an embroidered dress", "Chọn chỗ may túi ẩn ở sườn đầm thêu"],
    title: "A Concealed Side Pocket for an Embroidered Dress | S.T Tailor",
    description: "Use the embroidered peach dress to plan a hidden side pocket. Choose the opening by hand position and test how the skirt hangs with a phone inside.",
    summary: [
      "On this peach dress, the embroidered branch falls to one side of the skirt. If you would like a hidden pocket in a similar dress, bring your phone or cardholder to the first fitting.",
      "Trên chiếc đầm màu đào, nhành lá thêu buông lệch về một bên chân váy. Nếu muốn may túi ẩn cho một chiếc đầm tương tự, hãy mang điện thoại hoặc ví đựng thẻ đến buổi thử đầu tiên."
    ],
    views: [
      ["dam-mau-dao-va-ao-khoac-xam", "/media/2026/12/st-tailor-peach-dress-leaf-trail-towards-hem.webp"],
      ["dam-mau-dao-theu-la", "peach-dress-embroidered-leaves", "peach-dress-skirt-embroidery"]
    ],
    photoCollectionHeading: ["The space beside the embroidered leaves", "Khoảng vải trơn bên nhành lá thêu"],
    details: [
      ["Mark the opening at a natural height", "Chọn độ cao miệng túi vừa tầm tay",
        "Relax your arms, then bend one elbow as if to slip a hand into a pocket. The tailor can mark the opening there and check the distance to the nearest leaf. If the design calls for a side zip, decide which side you use more often before placing either opening.",
        "Thả lỏng hai tay rồi gập một bên khuỷu tay như khi cho tay vào túi. Thợ có thể đánh dấu miệng túi tại đó và xem còn cách chiếc lá gần nhất bao xa. Nếu đầm có khóa kéo bên sườn, hãy chọn bên thuận tay lấy đồ trước khi định vị cả túi lẫn khóa."],
      ["Compare a card and a phone", "Thử lần lượt với thẻ và điện thoại",
        "Ask whether the tailor can baste a sample pocket into the seam. Try a card first, then your phone in its case. Walk a few steps and watch the hem. If the weight draws the leaves to one side or lowers the hem, a shallow card pocket may suit the dress better.",
        "Hãy hỏi thợ có thể may lược một chiếc túi vào đường sườn để thử không. Đặt thẻ vào trước, sau đó thử với điện thoại còn nguyên ốp. Đi vài bước và nhìn lai đầm. Nếu sức nặng kéo nhành lá lệch sang một bên hoặc làm lai trễ xuống, một chiếc túi nông vừa đủ đựng thẻ có thể hợp với đầm hơn."]
    ],
    related: ["/san-pham/dam-mau-dao-theu-la/", "/cam-nang-may-do/thu-dam-va-chan-vay/", "/chon-vai-may-do/kiem-tra-do-xuyen-sang-cua-vai/", "/dich-vu/trang-phuc-nu/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-vien-vai/vitale-barberis-canonico-perennial/chon-vai-suit-di-phong-van/",
    section: "craft-and-style",
    labels: ["Choosing suit cloth for a job interview", "Chọn vải may suit đi phỏng vấn"],
    title: "Choosing Suit Cloth for a Job Interview | S.T Tailor",
    description: "Compare grey pinstripes and dark swatches in the Vitale Barberis Canonico Perennial book with a shirt and tie you could wear to a job interview.",
    summary: [
      "Bring your interview shirt when you choose a suit at S.T Tailor in Ho Chi Minh City. In the Perennial book from Vitale Barberis Canonico, a grey pinstripe sits beneath a stack of darker swatches. Try both against your collar.",
      "Khi đến S.T Tailor tại TP. Hồ Chí Minh chọn vải may suit, hãy mang theo chiếc sơ mi bạn định mặc đi phỏng vấn. Trong sổ Perennial của Vitale Barberis Canonico, dưới xấp mẫu vải sẫm màu là một mẫu xám sọc mảnh. Thử đặt từng mẫu cạnh cổ sơ mi."
    ],
    views: [
      ["chon-vai-tu-so-mau-perennial", "/media/2026/12/st-tailor-layered-blue-and-grey-vbc-swatches.webp"],
      ["ao-khoac-than-chi-so-mi-hong-ca-vat", "charcoal-jacket-pink-shirt-patterned-tie-angle"]
    ],
    photoCollectionHeading: ["A charcoal jacket with a pale pink shirt", "Áo khoác xám than phối sơ mi hồng nhạt"],
    details: [
      ["How the stripes look across a desk", "Sọc vải nhìn từ bên kia bàn phỏng vấn",
        "Lay the swatch over one side of your shirt collar to show roughly the width of a lapel. Ask the tailor to hold the two together across the table. The fine stripes may all but disappear at that distance. If you want them to show, compare a second stripe with more space between the lines.",
        "Đặt mẫu vải cạnh một bên cổ sơ mi, để lộ một dải rộng bằng ve áo. Nhờ thợ cầm cả áo lẫn mẫu vải ở phía bên kia bàn. Từ khoảng cách ấy, những sọc mảnh có thể gần như chìm hẳn vào nền vải. Nếu thích sọc rõ hơn, hãy thử một mẫu có khoảng cách giữa các đường kẻ rộng hơn."],
      ["Try the tie you already own", "Phối thử với cà vạt có sẵn",
        "In a separate showroom example, a geometric tie stands out against a pale pink shirt and a charcoal jacket. If your tie has a strong pattern, lay it over the shirt and slide the grey stripe alongside. Exchange the stripe for a dark plain swatch and see which combination you would wear again to work.",
        "Ở một mẫu phối khác tại nhà may, cà vạt họa tiết hình học nổi bật trên nền sơ mi hồng nhạt và áo khoác xám than. Nếu cà vạt của bạn có họa tiết đậm, hãy đặt lên sơ mi rồi đưa mẫu xám sọc vào bên cạnh. Thay bằng mẫu trơn sẫm màu và xem cách phối nào bạn muốn mặc đi làm sau này."]
    ],
    related: ["/du-an/thu-vien-vai/vitale-barberis-canonico-perennial/", "/chon-vai-may-do/vai-len-y/", "/du-an/thu-vien-vai/vitale-barberis-canonico-perennial/thu-vai-soc-khi-hop-truc-tuyen/", "/cam-nang-may-do/buoi-tu-van-dau-tien/"]
  }),
  illustratedStudy({
    route: "/san-pham/suit-ba-manh-xam-bac/mac-lai-suit-cuoi-khi-di-lam/",
    section: "suits-and-jackets",
    labels: ["Wearing a wedding suit to work", "Phối lại suit cưới để đi làm"],
    title: "How to Wear a Silver-Grey Wedding Suit to Work | S.T Tailor",
    description: "Plan a second use for a wedding suit. Compare a silver-grey three-piece with a navy blazer and grey trousers, then check the waist and hem with work shoes.",
    summary: [
      "If you are choosing a three-piece wedding suit, bring your work blazer to the fitting. The fine ridges on this silver-grey cloth catch the light. A few steps back from the mirror will tell you how those trousers look against navy.",
      "Nếu định may suit cưới ba mảnh, bạn hãy mang chiếc blazer thường mặc đi làm đến buổi thử. Những đường gân nhỏ trên nền vải xám bạc này bắt sáng. Lùi vài bước trước gương để xem quần xám lên màu thế nào khi phối với áo navy."
    ],
    views: [
      ["hai-kieu-det-tren-ao-xam", "/media/2026/12/st-tailor-silver-jacket-chest-pocket.webp"],
      ["ao-khoac-tu-dung-den-ngoi", "blue-double-breasted-blazer-side-fitting", "navy-blazer-fitting-hand-in-trouser-pocket"]
    ],
    photoCollectionHeading: ["Grey trousers with two blue blazers", "Quần xám phối với hai chiếc blazer xanh"],
    details: [
      ["Take off the waistcoat", "Thử bỏ áo ghi-lê",
        "The pointed fronts of a waistcoat cover the trouser fastening. For work, tuck in your usual shirt and look at the waistband on its own. If you wear a belt, decide before cutting whether to include loops. Try the buckle under the waistcoat as well, so the wedding outfit still lies flat.",
        "Hai vạt nhọn của ghi-lê che phần cài cạp quần. Để thử cách mặc đi làm, hãy sơ vin chiếc sơ mi quen thuộc và xem riêng phần cạp. Nếu thường đeo thắt lưng, bạn nên quyết định có may đỉa quần hay không trước khi cắt vải. Thử cả mặt khóa dưới ghi-lê để xem hai vạt có còn nằm phẳng không."],
      ["Walk in both pairs of shoes", "Đi thử với cả hai đôi giày",
        "The two showroom fittings below show blue blazers with grey trousers. Try the same pairing with your work shoes. If you change from wedding lace-ups to lower loafers, turn sideways and compare the fold over the instep. Ask the tailor to pin one leg at a second length before finishing the hems.",
        "Ở hai buổi thử trong ảnh dưới đây, khách phối blazer xanh với quần xám. Hãy thử cách phối này cùng đôi giày đi làm của bạn. Khi đổi từ giày buộc dây ngày cưới sang giày lười thấp hơn, hãy đứng nghiêng để so nếp gấp trên mu giày. Trước khi lên lai, bạn có thể nhờ thợ ghim một bên ống ở độ dài khác để dễ so sánh."]
    ],
    related: ["/san-pham/suit-ba-manh-xam-bac/", "/san-pham/quan-tay-xam-bac/", "/cam-nang-may-do/chon-do-dai-lai-quan-tay/", "/dich-vu/le-phuc-cuoi/"]
  }),
  illustratedStudy({
    route: "/du-an/hai-nguoi-ban-hai-bo-suit/thu-ao-cho-nhiep-anh-gia/",
    section: "client-work",
    labels: ["Fitting a jacket for a wedding photographer", "Thử áo khoác cho nhiếp ảnh gia chụp cưới"],
    title: "A Suit Jacket for a Wedding Photographer | S.T Tailor",
    description: "Bring a camera and strap to your jacket fitting. Check the shoulder as you turn the camera upright and the pocket opening when you reach for a spare card.",
    summary: [
      "At S.T Tailor, a client in charcoal went down on one knee to photograph his friend on a phone. With a camera at eye level, a wedding photographer also needs room to lift one elbow and turn the camera upright.",
      "Tại S.T Tailor, một vị khách mặc suit xám than quỳ một gối để chụp ảnh bạn bằng điện thoại. Khi đưa máy ảnh lên ngang mắt, người chụp ảnh cưới còn cần đủ khoảng rộng ở vai áo để nâng khuỷu tay và xoay máy theo chiều dọc."
    ],
    views: [
      ["kiem-tra-do-ru-cua-tay-ao", "/media/2026/12/st-tailor-rounded-navy-shoulder-seam-in-close-view.webp"],
      ["suit-xam-than-ca-vat-navy", "/media/2026/12/st-tailor-charcoal-suit-and-tie-behind-the-camera.webp"]
    ],
    photoCollectionHeading: ["A low angle in the showroom", "Góc máy thấp tại nhà may"],
    details: [
      ["Turn from landscape to portrait", "Xoay máy từ khung ngang sang khung dọc",
        "Bring the camera and strap you use on the wedding day. Put the strap in its usual position, focus on a point in the room and turn the camera upright. Ask the tailor to watch the seam at the top of the raised sleeve. If the jacket pulls, try again without the strap to see whether the strain eases.",
        "Mang theo máy ảnh và dây đeo bạn thường dùng suốt buổi chụp cưới. Đeo dây như mọi khi, lấy nét vào một điểm trong phòng rồi xoay máy theo chiều dọc. Nhờ thợ quan sát đường tra tay ở bên vai vừa nâng lên. Nếu thấy áo bị kéo căng, hãy tháo dây rồi thử lại xem có dễ cử động hơn không."],
      ["Reach for a spare memory card", "Thử lấy thẻ nhớ dự phòng",
        "Keep the camera in one hand and take a small card case from your pocket with the other. If the strap crosses the opening, try the opposite side. Check that you can close the pocket again with one hand before deciding where the tailor should put it.",
        "Một tay giữ máy, tay kia lấy hộp đựng thẻ nhớ ra khỏi túi áo. Nếu dây đeo chắn ngang miệng túi, hãy thử bên còn lại. Trước khi chọn chỗ may túi, hãy xem bạn có thể đóng túi lại bằng một tay không."]
    ],
    related: ["/du-an/hai-nguoi-ban-hai-bo-suit/", "/du-an/hai-nguoi-ban-hai-bo-suit/do-rong-ong-quan-khi-gap-goi/", "/du-an/thu-tui-trong-ao-khoac/", "/cam-nang-may-do/kiem-tra-phom-suit/"]
  }),
  illustratedStudy({
    route: "/san-pham/dam-mau-dao-theu-la/thu-ao-khoac-ngoai-dam-tay-ngan/",
    section: "womenswear",
    labels: ["A jacket over a short-sleeved dress", "Thử áo khoác ngoài đầm tay ngắn"],
    title: "Fitting a Jacket Over an Embroidered Dress | S.T Tailor",
    description: "See where a jacket can catch the short sleeve of a peach dress. Check the sleeve hem, embroidered leaves and waist seam with both garments on.",
    summary: [
      "On the peach dress, a curved seam runs down from the short sleeve. When you put on a jacket, feel for the little fold at the end of that sleeve. If the edge rolls up, it can leave a ridge across the upper arm.",
      "Trên chiếc đầm màu đào, đường ráp cong chạy từ dưới tay áo xuống eo. Khi khoác thêm áo, bạn hãy sờ dọc lai tay đầm. Nếu lai cuộn lên, bên ngoài tay áo khoác có thể nổi một đường gợn ngang bắp tay."
    ],
    views: [
      ["duong-rap-eo-va-than-tren", "/media/2026/12/st-tailor-peach-dress-underarm-shaping.webp"],
      ["duong-may-o-lai-tay-ngan", "/media/2026/12/st-tailor-peach-dress-leaf-embroidery-beside-short-sleeve.webp", "/media/2026/12/st-tailor-fine-stitching-across-peach-dress-sleeve-hem.webp"]
    ],
    photoCollectionHeading: ["The embroidered branch and the folded sleeve edge", "Nhành lá thêu và nếp gấp ở lai tay đầm"],
    details: [
      ["Try one sleeve first", "Thử một bên tay áo trước",
        "Slip one arm into the jacket and reach across to the opposite shoulder. Compare the two dress sleeves as you lower your arm. If one has ridden up, ask the tailor to check where its hem meets the jacket lining.",
        "Xỏ một tay vào áo khoác, đưa bàn tay chạm vai bên kia rồi hạ xuống. So sánh hai bên tay đầm. Nếu bên vừa khoác áo bị kéo lên, hãy nhờ thợ xem chỗ lai tay đầm chạm lớp lót áo khoác."],
      ["Follow the branch towards the lapel", "Nhìn theo nhành lá về phía ve áo",
        "With both sleeves on, leave the jacket open. Look at which leaves show beside the lapel. Fasten the jacket and sit down. If the waist seam rises or an embroidered leaf catches as you stand, show the tailor the exact spot before smoothing the dress.",
        "Mặc hẳn áo khoác vào và để mở hai vạt. Xem những chiếc lá nào còn lộ bên ve áo. Cài khuy rồi ngồi xuống. Nếu khi đứng lên, đường ráp eo bị kéo cao hoặc một chiếc lá thêu bị vướng, hãy chỉ cho thợ đúng chỗ đó trước khi vuốt lại đầm."]
    ],
    related: ["/san-pham/dam-mau-dao-theu-la/", "/cam-nang-may-do/thu-dam-va-chan-vay/", "/dich-vu/trang-phuc-nu/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-san-khau/thu-ao-khi-choi-violin/",
    section: "fittings",
    labels: ["A concert jacket for a violinist", "Thử áo khoác cho nghệ sĩ violin"],
    title: "A Concert Jacket Fitting for a Violinist | S.T Tailor",
    description: "Bring your violin and shoulder rest to a concert jacket fitting. Check the collar under the instrument and the sleeve as you draw the bow.",
    summary: [
      "As a violinist draws the bow, the other hand moves along the fingerboard. Two showroom fittings show where to look, first at the open armhole and then at the bend of a finished sleeve.",
      "Khi chơi violin, một tay bấm dây, tay kia kéo vĩ. Ảnh từ hai buổi thử đồ tại nhà may cho thấy những chỗ cần quan sát, từ vòng nách khi chưa tra tay áo đến nếp gấp ở khuỷu tay khi áo đã may xong."
    ],
    views: [
      ["than-ao-khi-dua-tay-ngang-nguc", "/media/2026/12/st-tailor-pale-grey-armhole-with-arm-across-chest.webp"],
      ["tay-ao-khi-co-khuyu", "/media/2026/12/st-tailor-navy-jacket-sleeve-with-elbow-bent.webp", "/media/2026/12/st-tailor-navy-jacket-sleeve-at-rest-in-profile.webp"]
    ],
    photoCollectionHeading: ["The sleeve with the elbow bent and at rest", "Tay áo khi gập và thả lỏng khuỷu tay"],
    details: [
      ["Set the violin on your shoulder", "Đặt đàn lên vai",
        "Wear your concert shirt and bring the shoulder rest you usually play with. Settle the violin into position. Ask the tailor to watch the back collar as you move your left hand along the fingerboard. Point out any seam you feel under the rest.",
        "Hãy mặc sơ mi biểu diễn và mang theo gối đàn bạn thường dùng. Đặt đàn vào tư thế quen thuộc. Nhờ thợ quan sát cổ sau của áo khoác khi bạn di chuyển tay trái dọc cần đàn. Nếu cảm thấy đường may cộm dưới gối đàn, hãy chỉ cho thợ vị trí đó."],
      ["Play a long bow stroke", "Kéo một đường vĩ dài",
        "Once the sleeves are in, play a slow stroke from the frog to the tip, then change strings. Notice when the shirt cuff starts to pull or the jacket shifts across your back. Repeat the passage seated if you play in an orchestra.",
        "Khi áo đã tra tay, hãy kéo vĩ chậm từ gốc đến ngọn rồi chuyển dây. Để ý xem lúc nào măng sét bắt đầu căng hoặc thân sau áo khoác bị kéo lệch. Nếu chơi trong dàn nhạc, hãy ngồi xuống và thử lại đoạn nhạc ấy."]
    ],
    related: ["/du-an/trang-phuc-san-khau/", "/du-an/trang-phuc-san-khau/thu-ao-khi-choi-piano/", "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/ghi-chu-chinh-tay-trai-va-tay-phai/", "/bao-quan-giat-la/bao-quan-trang-phuc-san-khau/"]
  }),
  illustratedStudy({
    route: "/san-pham/tuxedo-den-ve-sam/chon-nep-satin-cho-quan-le-phuc/",
    section: "suits-and-jackets",
    labels: ["A satin stripe for evening trousers", "Chọn nẹp satin cho quần lễ phục"],
    title: "Matching a Tuxedo Trouser Stripe to Satin Lapels | S.T Tailor",
    description: "Compare black satin on a shawl lapel and a narrow pocket welt. Use both to choose the width and sheen of a stripe on your evening trousers.",
    summary: [
      "A wide satin lapel takes on a soft grey sheen as the dinner jacket turns. The same light picks out a fine line at a black breast pocket. These two widths can help you choose a satin stripe for the outside seam of your trousers.",
      "Khi xoay áo tuxedo, bản ve sam rộng ánh lên sắc xám dịu. Cũng dưới ánh đèn, viền satin ở túi ngực đen chỉ hiện thành một nét mảnh. Bạn có thể dựa vào hai độ rộng này để chọn nẹp satin dọc đường sườn quần lễ phục."
    ],
    views: [
      ["tuxedo-den-duong-ve-va-tui", "black-shawl-lapel-tuxedo-side-silhouette"],
      ["khan-tui-nguc-va-lop-lot-den", "/media/2026/12/st-tailor-tonal-pocket-square-and-satin-welt-on-dinner-jacket.webp"]
    ],
    photoCollectionHeading: ["Satin at the breast pocket", "Viền satin ở túi ngực"],
    details: [
      ["Fold the sample to its finished width", "Gấp mẫu theo bản nẹp khi may xong",
        "Place the folded satin on the trouser cloth. Hold it upright beside the jacket and turn slightly towards a lamp. Check the black of the trim where it falls into shadow as well as the bright edge that catches the light.",
        "Đặt mẫu satin đã gấp lên vải quần. Dựng mẫu theo chiều dọc bên áo khoác rồi xoay nhẹ về phía đèn. Hãy so cả sắc đen ở phần nẹp khuất sáng lẫn đường sáng chạy dọc mép nẹp."],
      ["Check the line at the side pocket", "Xem đường nẹp cạnh túi quần",
        "Ask the tailor to lay a length of trim down one leg at the fitting. With the jacket open, slip a hand into the side pocket and take it out again. Look in the side mirror to see where the stripe passes the opening and how it falls towards the shoe.",
        "Khi thử quần, hãy nhờ thợ ướm một dải nẹp dọc một bên ống. Mở khuy áo khoác, đút tay vào túi bên rồi rút ra. Nhìn nghiêng trong gương để xem đường nẹp đi qua miệng túi thế nào và buông xuống giày ra sao."]
    ],
    related: ["/san-pham/tuxedo-den-ve-sam/", "/cam-nang-may-do/trang-phuc-black-tie/", "/dich-vu/quan-tay-may-do/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-tui-trong-ao-khoac/vi-tri-tui-dung-but/",
    section: "fittings",
    labels: ["A pen pocket inside a jacket", "Vị trí túi đựng bút trong áo khoác"],
    title: "Where to Place a Pen Pocket in a Suit Jacket | S.T Tailor",
    description: "Use your own pen to choose the side, depth and opening of an inside jacket pocket. Check the clip and try reaching for the pen at a desk.",
    summary: [
      "The gold trim on this blue jacket shows exactly where the inside pocket opens. For a pen, the distance from that edge to the bottom of the pocket matters as much as the width of the opening.",
      "Trên chiếc áo khoác xanh, đường viền ánh vàng cho thấy rõ vị trí miệng túi trong. Với túi đựng bút, khoảng cách từ mép viền đến đáy túi cũng quan trọng như độ rộng miệng túi."
    ],
    views: [
      ["tui-trong-va-khuy-tay", "blue-lining-welt-and-inside-tag"],
      ["vien-sang-tren-hai-mau-ao", "/media/2026/12/st-tailor-ivory-welts-in-silver-grey-jacket.webp"]
    ],
    photoCollectionHeading: ["Two narrow welts on a silver-grey jacket", "Hai đường viền mảnh trên áo khoác xám bạc"],
    details: [
      ["Find the pocket with your writing hand", "Dùng tay cầm bút để tìm miệng túi",
        "Sit at a table with a folder in one hand. Reach inside the opposite front of the jacket with your writing hand. Mark where your fingers naturally land. Try the same movement standing, especially if you often sign documents at a counter.",
        "Ngồi vào bàn, một tay giữ tập hồ sơ. Dùng tay thường cầm bút với vào mặt trong vạt áo bên kia. Nhờ thợ đánh dấu chỗ đầu ngón tay chạm vào tự nhiên nhất. Nếu bạn hay ký giấy tờ tại quầy, hãy đứng lên thử lại."],
      ["Allow for the cap and clip", "Chừa chỗ cho nắp và kẹp bút",
        "Bring the pen capped or retracted. Try sliding the clip over a folded sample of the pocket trim. If it grips too tightly, ask about a thinner edge. Check the depth with the pen in place so the tip rests clear of the bottom seam when clipped.",
        "Hãy đậy nắp hoặc thu ngòi bút trước khi thử. Cài bút lên mẫu vải viền túi đã gấp. Nếu kẹp bút quá chặt, bạn có thể hỏi về cách làm mép viền mỏng hơn. Khi cài bút, hãy kiểm tra để đầu bút không tì lên đường may đáy túi."]
    ],
    related: ["/du-an/thu-tui-trong-ao-khoac/", "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/thu-ao-cho-le-ky-ket/", "/cham-soc-khach-hang/thay-doi-chi-tiet-don-may/doi-lop-lot-va-tui-trong/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-vien-vai/vitale-barberis-canonico-perennial/chon-ca-ro-cho-ghi-le/",
    section: "craft-and-style",
    labels: ["A fine check for a waistcoat", "Chọn ca rô nhỏ cho áo ghi-lê"],
    title: "Choosing a Checked Waistcoat for a Plain Suit | S.T Tailor",
    description: "Try a fine grey check from the Vitale Barberis Canonico Perennial book between plain lapels. See which part of a waistcoat shows when you button the jacket.",
    summary: [
      "The stitched V of a silver-grey waistcoat leaves a narrow space between the shirt and jacket. To see how a check might look there, try framing a swatch with the lapels of your own suit.",
      "Viền chữ V trên áo ghi-lê xám bạc nằm trong khoảng hẹp giữa sơ mi và áo khoác. Muốn biết họa tiết ca rô sẽ hiện ra thế nào ở vị trí này, hãy thử đặt mẫu vải giữa hai ve của chính bộ suit bạn đang mặc."
    ],
    views: [
      ["mep-ve-ao-va-co-chu-v-ghi-le", "/media/2026/12/st-tailor-waistcoat-v-stitching-and-ivory-fan-lining.webp"],
      ["vitale-barberis-canonico-perennial", "/media/2026/12/st-tailor-lifting-grey-checks-over-charcoal.webp"]
    ],
    photoCollectionHeading: ["A fine grey check in the Perennial book", "Mẫu ca rô xám nhỏ trong sổ Perennial"],
    details: [
      ["Start with the jacket fastened", "Cài khuy áo khoác trước",
        "In the Vitale Barberis Canonico book, the lifted corner shows a fine grey check against charcoal. Fold a similar sample along the slope of the waistcoat neckline. Slip it under one lapel and step back to see whether you can still distinguish the squares.",
        "Trong sổ mẫu Vitale Barberis Canonico, góc vải vừa lật lên để lộ ô ca rô xám nhỏ trên nền vải than chì bên dưới. Gấp một mẫu tương tự theo độ nghiêng của cổ ghi-lê. Luồn mẫu dưới một bên ve áo rồi lùi lại để xem còn phân biệt được từng ô không."],
      ["Open the jacket for a second look", "Mở hai vạt áo để xem lại",
        "A larger area of check comes into view when you sit down and open your jacket. Unfold the swatch beside your tie and shirt. If you like the check at the neckline but find the full pattern busy, try a check with less contrast between its lines and ground.",
        "Lúc bạn ngồi xuống và mở khuy áo khoác, phần ca rô lộ ra sẽ rộng hơn. Trải mẫu cạnh cà vạt và sơ mi. Nếu bạn thích vài ô nhỏ ở cổ nhưng thấy cả mảng hơi rối mắt, hãy thử mẫu có đường kẻ gần màu nền hơn."]
    ],
    related: ["/du-an/thu-vien-vai/vitale-barberis-canonico-perennial/", "/chon-vai-may-do/vai-len-y/", "/cam-nang-may-do/thu-ao-ghi-le/", "/du-an/thu-suit-xanh-la-dam/ao-ghi-le-khi-mo-va-cai-khuy/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/chon-mau-chi-va-vien-tui/",
    section: "client-work",
    labels: ["A shared colour in a delegation’s jackets", "Một màu chung trên áo khoác của đoàn"],
    title: "Matching Jacket Details for a Conference Delegation | S.T Tailor",
    description: "Compare red buttonhole thread on ivory cloth with a red pocket edge inside a black jacket. Plan a shared detail for a delegation with different suit colours.",
    summary: [
      "On an ivory jacket, a few red stitches mark the end of a buttonhole. On a black jacket, red appears inside the front, along a small pocket. These two pieces offer separate ways to carry a delegation’s colour.",
      "Trên áo khoác màu ngà, vài mũi chỉ đỏ nằm ở đầu khuyết. Trên áo khoác đen, sắc đỏ lại viền quanh một chiếc túi nhỏ bên trong vạt. Hai mẫu áo gợi ý hai cách đưa màu chung của đoàn vào trang phục."
    ],
    views: [
      ["khuyet-do-va-co-chu-v", "/media/2026/12/st-tailor-red-buttonhole-stitching-beside-ivory-flap-pocket.webp"],
      ["hai-kieu-vien-tui-trong", "/media/2026/12/st-tailor-red-pocket-welts-on-black-jacket-facing.webp"]
    ],
    photoCollectionHeading: ["Colour inside the jacket front", "Sắc đỏ bên trong vạt áo"],
    details: [
      ["Decide when the colour should show", "Chọn lúc để lộ màu chung",
        "Ask the organiser which details may appear in the official portrait. If the group wants a discreet reminder of the occasion, an inside pocket edge stays out of sight when the jacket is buttoned. A short line of contrasting thread can be seen at close quarters.",
        "Hãy hỏi ban tổ chức những chi tiết nào có thể xuất hiện trong ảnh chính thức. Nếu đoàn muốn giữ một dấu ấn riêng của dịp này, viền túi trong sẽ nằm khuất khi cài áo. Một đoạn chỉ khác màu ở đầu khuyết có thể nhìn thấy khi đứng gần."],
      ["Check one sample on each cloth", "Thử trên từng màu vải áo",
        "Lay the same thread across the palest and darkest jacket cloths in the order. Ask to see a few stitches on offcuts before choosing. Keep a sample beside the cloth reference for each group so a later fitting can use the same combination.",
        "Đặt cùng một sợi chỉ lên hai mẫu vải áo sáng nhất và sẫm nhất của đơn. Hãy xem vài mũi thùa thử trên vải dư trước khi chọn. Lưu mẫu chỉ cùng mã vải của từng nhóm để lần thử sau có thể đối chiếu đúng cách phối."]
    ],
    related: ["/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/", "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/phoi-phu-kien-cua-doan/", "/cham-soc-khach-hang/dat-may-theo-nhom/kiem-tra-mau-dau-tien/", "/cham-soc-khach-hang/dat-may-theo-nhom/dong-bo-mau-vai-qua-cac-dot/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-trang-co-mo-rong/khuy-cai-o-dau-la-co/",
    section: "shirts-and-trousers",
    labels: ["Shirt collars with and without buttoned points", "Cổ sơ mi có và không có khuy ở đầu lá cổ"],
    title: "Button-Down or Open Shirt Collar with a Jacket? | S.T Tailor",
    description: "Compare an open white collar under a black lapel with a lilac button-down worn with a tie. Try both open and fastened under your own jacket.",
    summary: [
      "On the white shirt, the edge of the black lapel covers the collar point. On the lilac shirt, a small button holds the point in view next to a pale blue tie. Which would you prefer on the days you leave the tie at home?",
      "Ở sơ mi trắng, ve áo đen che đầu lá cổ. Trên sơ mi tím nhạt, một chiếc khuy nhỏ giữ đầu lá cổ ngay bên cà vạt xanh. Những hôm không đeo cà vạt, bạn thích kiểu nào hơn?"
    ],
    views: [
      ["ve-sam-va-ve-chu-k", "/media/2026/12/st-tailor-black-lapel-checked-inner-shirt-collar.webp"],
      ["cham-bi-xanh-va-hoa-tiet-hinh-hoc", "/media/2026/12/st-tailor-pale-blue-dotted-tie-and-lilac-button-down-collar.webp"]
    ],
    photoCollectionHeading: ["A button just below the tie knot", "Chiếc khuy bên dưới nút thắt cà vạt"],
    details: [
      ["Open the top button", "Mở khuy trên cùng",
        "Wear the jacket you reach for most often. Undo the shirt at the neck, turn your head, then look straight ahead. If one point slips over the lapel, ask to try a slightly longer collar point before changing the width of the opening.",
        "Hãy mặc chiếc áo khoác bạn hay dùng nhất. Mở khuy chân cổ sơ mi, quay đầu sang một bên rồi nhìn thẳng. Nếu đầu lá cổ trượt ra ngoài ve áo, hãy thử lá cổ dài hơn một chút trước khi đổi độ mở của cổ."],
      ["Look at the curve beside the knot", "Xem độ cong của lá cổ bên nút thắt",
        "With a button-down, fasten both points and tie your usual knot. Look from the side at the arc of cloth above each little button. Ask the tailor to pin one point a little higher or lower so you can compare the two curves in the mirror.",
        "Với kiểu cổ có khuy ở hai đầu lá cổ, hãy cài cả hai khuy rồi thắt cà vạt như thường ngày. Nhìn nghiêng để thấy độ cong của lá cổ phía trên mỗi khuy. Nhờ thợ ghim thử một bên cao hoặc thấp hơn một chút để bạn so hai bên trong gương."]
    ],
    related: ["/san-pham/so-mi-trang-co-mo-rong/", "/cam-nang-may-do/chon-co-ao-so-mi/", "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/co-so-mi-bi-son/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-hoi-nghi/chon-ca-vat-du-phong/",
    section: "client-work",
    labels: ["A spare tie for a conference", "Chọn cà vạt dự phòng khi dự hội nghị"],
    title: "Choosing a Spare Tie for a Conference | S.T Tailor",
    description: "Try one spare tie with two conference shirts. Compare the knot at each collar, the pattern under a jacket and the colours in a group photograph.",
    summary: [
      "For a two-day conference, lay both shirts side by side and try the same tie against each one. On our showroom rail, a bold geometric print hangs between a plain blue tie and a pink one with fine stripes.",
      "Khi chuẩn bị cho hội nghị hai ngày, hãy đặt hai sơ mi cạnh nhau rồi lần lượt ướm cùng một chiếc cà vạt lên mỗi áo. Trên giá tại nhà may, chiếc cà vạt họa tiết hình học nổi bật nằm giữa một chiếc xanh trơn và một chiếc hồng sọc mảnh."
    ],
    views: [
      ["tu-ke-vai-den-gia-treo", "/media/2026/12/st-tailor-navy-geometric-and-pink-striped-ties.webp"],
      ["ca-vat-va-khan-vang", "/media/2026/12/st-tailor-geometric-tie-on-a-fine-striped-shirt.webp"]
    ],
    photoCollectionHeading: ["A geometric tie over fine stripes", "Cà vạt hình học trên nền sơ mi sọc mảnh"],
    details: [
      ["Start with the narrower collar", "Thử với cổ áo mở hẹp hơn trước",
        "Tie the knot you normally wear. If the collar tips lift away from the shirt, try a lighter tie or a smaller knot. Then change shirts. Check that the knot still covers the top button when the collar opens wider.",
        "Thắt cà vạt theo kiểu bạn thường dùng. Nếu hai đầu lá cổ vểnh lên, hãy thử cà vạt mỏng hơn hoặc thắt nút nhỏ hơn. Sau đó đổi sơ mi. Với chiếc áo có cổ mở rộng hơn, hãy xem nút thắt có còn che được khuy trên cùng không."],
      ["Compare the colours at a distance", "So màu từ xa",
        "Button the jacket and step back from the mirror. On the striped shirt in the photograph, the small checks of colour are more visible than the shirt stripes. If your delegation has chosen a shared tie for the official portrait, pack that one separately and keep the spare for other sessions.",
        "Cài khuy áo khoác rồi lùi xa gương. Trong ảnh, các ô màu nhỏ trên cà vạt nổi bật hơn sọc mảnh của sơ mi. Nếu đoàn đã chọn một mẫu cà vạt chung để chụp ảnh chính thức, hãy để riêng chiếc đó và dành chiếc dự phòng cho các phiên họp khác."]
    ],
    related: ["/du-an/trang-phuc-hoi-nghi/", "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/chon-so-mi-va-quan-du-phong/", "/cam-nang-may-do/phu-kien-cho-suit/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-nu-mau-nga-ru-cheo/chon-cap-quan-duoi-lai-ren/",
    section: "womenswear",
    labels: ["A smooth waistband under a lace hem", "Chọn cạp quần phẳng dưới lai áo viền ren"],
    title: "Trouser Waistbands Under a Draped Ivory Top | S.T Tailor",
    description: "See where an ivory lace hem crosses dark trousers. Compare a plain waistband and a belt loop at the hip before choosing trousers for a draped top.",
    summary: [
      "The ivory top sweeps from the right hip to the left thigh. At the higher hip, look for the outline of a belt loop or a raised fastening under the cloth.",
      "Lai áo màu ngà buông chéo từ hông phải xuống đùi trái. Ở bên lai cao hơn, hãy xem đỉa quần hoặc khuy cạp có in hằn qua lớp vải không."
    ],
    views: [
      ["phoi-ren-voi-quan-ong-rong", "/media/2026/12/st-tailor-ivory-lace-over-wide-leg-trousers-from-behind.webp"],
      ["treo-quan-bang-kep-hoac-thanh-ngang", "/media/2026/12/st-tailor-grey-trouser-waistband-over-a-display-bar.webp"]
    ],
    photoCollectionHeading: ["The extra layer at a belt loop", "Lớp vải nhô lên ở đỉa quần"],
    details: [
      ["Check the fabric above the lace", "Quan sát lớp vải phía trên viền ren",
        "Turn sideways to a window. Where a shadow interrupts a soft fold, lift the top just enough to see what lies beneath. The grey trousers in the close-up show how the end of a belt loop adds a second layer at the waistband.",
        "Đứng nghiêng bên cửa sổ. Nếu có bóng gợn giữa nếp rủ, hãy nhấc nhẹ vạt áo để xem chi tiết nào nằm bên dưới. Ảnh cận chiếc quần xám cho thấy phần đầu đỉa tạo thêm một lớp vải ngay mép cạp."],
      ["Try the trousers without a belt", "Thử quần khi không đeo thắt lưng",
        "Sit down and stand up again without smoothing the top. If the waistband stays in place and the lace falls freely, a plain band may be enough. If you need a belt, bring it to the fitting so the tailor can position the loops clear of the most delicate part of the hem.",
        "Ngồi xuống rồi đứng dậy, để vạt áo tự buông. Nếu cạp vẫn vừa vặn và ren không vướng, bạn có thể chọn cạp trơn. Nếu cần đeo thắt lưng, hãy mang theo khi thử để thợ đặt đỉa cách phần ren mảnh nhất ở lai áo."]
    ],
    related: ["/san-pham/ao-nu-mau-nga-ru-cheo/", "/du-an/thu-quan-ong-rong-nu/", "/du-an/so-mi-xanh-o-liu-khi-mac/thu-dia-quan-voi-that-lung/"]
  }),
  illustratedStudy({
    route: "/du-an/kiem-tra-phom-ao-khoac-khi-ngoi/thu-ao-khi-nang-ly/",
    section: "fittings",
    labels: ["A jacket fitting for a wedding toast", "Thử áo khoác khi nâng ly trong tiệc cưới"],
    title: "A Suit Fitting for a Wedding Toast | S.T Tailor",
    description: "Practise rising from a chair, turning to the couple and raising a glass at a suit fitting. Check the jacket vents, collar and cuffs as you move.",
    summary: [
      "Before you raise a glass, you usually stand up and turn towards the couple. Two fitting photographs show those movements separately, from leaning forward in an ivory jacket to turning in a dark one.",
      "Trước khi nâng ly chúc mừng đôi uyên ương, bạn thường phải đứng dậy và xoay người về phía cô dâu chú rể. Hai bức ảnh thử đồ ghi lại từng động tác, từ cúi người trong áo màu ngà đến xoay người trong áo sẫm màu."
    ],
    views: [
      ["than-ao-khi-ngoi-cui-nguoi", "/media/2026/12/st-tailor-ivory-jacket-as-seated-client-leans-forward.webp"],
      ["than-sau-khi-xoay-nguoi", "/media/2026/12/st-tailor-dark-suit-at-a-turn-with-arms-apart.webp"]
    ],
    photoCollectionHeading: ["The side vent during a turn", "Đường xẻ bên khi xoay người"],
    details: [
      ["Rise from a dining chair", "Đứng dậy từ ghế bàn tiệc",
        "Sit with the jacket open. Lean forward, stand up and leave the hem alone for a moment. If a vent catches on the chair or folds under at the hip, repeat the movement with the tailor looking from the side.",
        "Ngồi xuống và mở khuy áo khoác. Hơi cúi về trước rồi đứng dậy, khoan kéo lại gấu áo. Nếu đường xẻ vướng vào ghế hoặc gập vào trong ở hông, hãy làm lại động tác để thợ quan sát từ bên cạnh."],
      ["Turn towards the couple", "Xoay người về phía cô dâu chú rể",
        "Hold an empty glass at chest height. Turn and raise it as you would at the table. If you will also hold a microphone, try the gesture with both elbows bent. Check whether the back collar lifts and how far the shirt cuff slides out on each side.",
        "Cầm một chiếc ly rỗng ngang ngực. Xoay người và nâng ly như khi dự tiệc. Nếu tay kia còn cầm micro, hãy thử co cả hai khuỷu tay. Nhờ thợ xem cổ sau của áo khoác có bị nhấc lên không và măng sét mỗi bên lộ ra bao nhiêu."]
    ],
    related: ["/du-an/kiem-tra-phom-ao-khoac-khi-ngoi/", "/cam-nang-may-do/chuan-bi-trang-phuc-cuoi/trang-phuc-cha-me-hai-ben/", "/du-an/thu-mang-set-voi-tay-ao-khoac/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-may-do-len-anh/thu-suit-chup-anh-ho-so/",
    section: "client-work",
    labels: ["A suit for a professional headshot", "Thử suit để chụp ảnh hồ sơ"],
    title: "Choosing a Suit and Shirt for a Headshot | S.T Tailor",
    description: "Compare a dark shirt and a bright yellow one under dark lapels. Try a head-and-shoulders crop at your suit fitting before a business portrait.",
    summary: [
      "In one showroom portrait, the dark shirt almost disappears into the suit. In another, a triangle of yellow draws the eye up to the collar. A close crop makes the difference especially clear.",
      "Trong một bức ảnh tại nhà may, màu sơ mi gần như hòa vào màu suit. Ở bức kia, khoảng vải vàng hình tam giác giữa hai ve áo thu hút ánh nhìn lên cổ áo. Khi chỉ lấy khung hình từ vai trở lên, bạn sẽ thấy rõ sự khác biệt."
    ],
    views: [
      ["chi-tiet-phong-thu-do", "fitting-dark-suit-portrait", "fitting-dark-suit-gold-pocket-square"]
    ],
    photoCollectionHeading: ["A yellow shirt and a matching pocket square", "Sơ mi vàng và khăn túi ngực cùng màu"],
    details: [
      ["Try the crop your company uses", "Thử đúng khung ảnh của công ty",
        "Bring an example from your team’s profile page. At the fitting, ask a friend to take two pictures from the same spot while you change shirts. Crop both to match the example. In a small round portrait, the shirt may be the only colour left in the frame.",
        "Hãy chọn một ảnh mẫu trên trang giới thiệu nhân sự của công ty. Khi thử đồ, bạn thay hai chiếc sơ mi và nhờ người đi cùng đứng nguyên một chỗ chụp mỗi áo một tấm. Cắt cả hai ảnh theo mẫu. Trong khung tròn nhỏ, có khi chỉ còn màu sơ mi làm điểm nhấn."],
      ["Turn towards the camera", "Quay mặt về phía máy ảnh",
        "Keep one shoulder slightly forward and turn your head towards the lens. Check the nearer collar point. If it slips under the lapel on one side, show the tailor the photograph before you straighten the collar.",
        "Đưa nhẹ một bên vai ra trước rồi quay mặt về phía ống kính. Nhìn đầu lá cổ gần máy ảnh hơn. Nếu chỉ một bên lá cổ lọt xuống dưới ve áo, hãy đưa ảnh cho thợ may xem trước khi chỉnh lại cổ."]
    ],
    related: ["/du-an/trang-phuc-may-do-len-anh/", "/du-an/trang-phuc-may-do-len-anh/so-mi-trang-va-ao-khoac-navy/", "/cam-nang-may-do/chon-co-ao-so-mi/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-xanh-co-vit-hoa-tiet/chon-tay-dai-hay-tay-ngan/",
    section: "shirts-and-trousers",
    labels: ["Long or short sleeves on a tailored shirt", "Chọn tay dài hay tay ngắn cho sơ mi may đo"],
    title: "Long or Short Sleeves for a Bespoke Shirt | S.T Tailor",
    description: "Compare the sleeve of a teal patterned shirt with a short navy sleeve. See where to mark the hem and how to check the opening with your arm bent.",
    summary: [
      "The fine pattern on the teal shirt continues past the elbow. On the navy shirt, the sleeve ends just above the bend of the arm. If you like the fit of a long-sleeved shirt, bring it along when ordering a short-sleeved one.",
      "Họa tiết nhỏ trên sơ mi xanh cổ vịt chạy dọc tay áo qua khuỷu tay. Ở chiếc sơ mi xanh navy, lai tay áo nằm ngay trên khuỷu. Nếu có một chiếc sơ mi tay dài mặc vừa ý, hãy mang theo khi đặt may áo tay ngắn."
    ],
    views: [
      ["so-mi-xanh-co-vit-hoa-tiet", "/media/2026/12/st-tailor-teal-patterned-shirt-profile.webp"],
      ["so-mi-navy-tay-ngan", "navy-short-sleeve-shirt-arm-bent", "navy-short-sleeve-shirt-showroom-portrait"]
    ],
    details: [
      ["Mark the length with your arm relaxed", "Lấy dấu chiều dài khi thả lỏng tay",
        "Let the shoulder seam settle before you choose where the short sleeve should end. Ask the tailor to mark that point on the sample. A folded cuff adds several layers of cloth, so it can make the sleeve look wider than a sewn hem would.",
        "Để đường ráp vai nằm đúng vị trí rồi nhờ thợ đánh dấu độ dài tay ngắn trên áo mẫu. Nếu xắn măng sét lên để ướm thử, phần vải gấp nhiều lớp có thể khiến cửa tay trông rộng hơn so với khi đã may lai."],
      ["Check the opening with your elbow bent", "Gập khuỷu tay để thử độ rộng cửa tay",
        "Look at the navy sleeve as the wearer raises his thumb. Try the same gesture, then rest your forearms on a table. If the hem grips your upper arm, ask to try a little more width at the opening before changing the length.",
        "Hãy nhìn tay áo xanh navy khi khách giơ ngón cái. Bạn thử làm theo rồi đặt hai cẳng tay lên bàn. Nếu lai tay bó vào bắp tay, hãy nhờ thợ nới thử cửa tay một chút trước khi đổi chiều dài."]
    ],
    related: ["/dich-vu/so-mi-may-do/", "/cam-nang-may-do/kiem-tra-phom-so-mi/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-tui-trong-ao-khoac/tui-dung-bao-ho-chieu/",
    section: "fittings",
    labels: ["An inside pocket for a passport holder", "Thử túi trong áo khoác với bao hộ chiếu"],
    title: "Fitting a Jacket Pocket for a Passport Holder | S.T Tailor",
    description: "Bring an empty passport holder to a jacket fitting. Check the pocket opening, depth and fastening, then try reaching for the holder while seated.",
    summary: [
      "The pale lining shows the width of a pocket opening. On the blue lining, two buttons sit close to the trim. When you order a travel jacket, bring the holder you use at the airport. An empty case is enough.",
      "Trên nền lót sáng, bạn dễ thấy chiều rộng miệng túi. Trên nền lót xanh, hai chiếc khuy nằm sát đường viền túi. Khi đặt may áo khoác để đi xa, bạn chỉ cần mang theo bao đựng. Hộ chiếu có thể để ở nhà."
    ],
    views: [
      ["nep-dap-va-vien-tui-trong", "pale-jacket-figured-lining-pocket-welt"],
      ["tui-trong-va-khuy-tay", "patterned-blue-lining-pocket-and-fastening"]
    ],
    photoCollectionHeading: ["Two buttons beside the pocket trim", "Hai khuy cạnh đường viền túi"],
    details: [
      ["Allow for the corners and spine", "Chừa chỗ cho góc và gáy bao",
        "Slip the closed case through the opening with the spine on the side you usually hold. If a corner catches, show the tailor where it stops. A deeper pocket alone will not help a case that catches at the mouth.",
        "Gập bao lại, cầm phía gáy như thường ngày rồi luồn vào túi. Nếu góc bao bị vướng, hãy chỉ cho thợ may chỗ mắc. Chỉ tăng chiều sâu lòng túi sẽ không giải quyết được chỗ vướng ở miệng túi."],
      ["Try the fastening from a chair", "Ngồi thử rồi cài khuy túi",
        "Sit down with the jacket open. Try closing the pocket over the case, then take the case out with one hand. If you have to lift your shoulder to reach the top edge, ask the tailor to pin the pocket a little lower and try again.",
        "Mở khuy áo khoác rồi ngồi xuống. Thử cài khuy túi khi có bao bên trong, sau đó mở khuy và lấy bao ra bằng một tay. Nếu phải nhấc vai mới với tới mép trên của bao, hãy nhờ thợ ghim thử túi thấp hơn một chút."]
    ],
    related: ["/du-an/thu-tui-trong-ao-khoac/", "/cam-nang-may-do/chon-tui-ao-khoac/", "/cham-soc-khach-hang/mang-suit-khi-di-xa/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-ghi-le-den-hoa-tiet-nho/chon-vai-lung-ghi-le/",
    section: "suits-and-jackets",
    labels: ["Choosing the back cloth for a waistcoat", "Chọn vải may lưng áo ghi lê"],
    title: "Black or Patterned Cloth for a Waistcoat Back | S.T Tailor",
    description: "Compare the backs of two waistcoats in black and patterned red. Check where the centre seam crosses a motif and how the layers move under a jacket.",
    summary: [
      "Fine lines run across the black waistcoat, almost vanishing at a distance. In the waterfront portrait, the red pattern is visible even behind a bright bouquet. Both backs come into view the moment the jacket comes off.",
      "Những vệt ngang mảnh trên lưng áo ghi lê đen gần như biến mất khi nhìn từ xa. Trong ảnh chụp bên bến thuyền, hoa văn đỏ vẫn nổi bật sau bó hoa nhiều màu. Khi cởi áo khoác, phần lưng ghi lê mới hiện rõ."
    ],
    views: [
      ["ao-ghi-le-den-hoa-tiet-nho", "/media/2026/12/st-tailor-black-patterned-waistcoat-back.webp"],
      ["ghi-le-do-bo-hoa-ben-bo-nuoc", "marina-red-waistcoat-bouquet-rear"]
    ],
    photoCollectionHeading: ["Red against white shirt sleeves", "Lưng áo đỏ giữa hai tay sơ mi trắng"],
    details: [
      ["Use the centre seam as a guide", "Lấy đường giữa lưng làm mốc",
        "The black back has a seam running down from the neck. For a larger motif, ask the tailor to fold the sample along the proposed seam. Compare a fold through the motif with one between repeats before deciding where to cut.",
        "Một đường ráp chạy từ cổ xuống giữa lưng áo đen. Nếu chọn hoa văn lớn, hãy nhờ thợ gấp vải mẫu theo đường ráp dự kiến. So một nếp gấp đi qua giữa họa tiết với một nếp nằm giữa hai họa tiết rồi mới chọn vị trí cắt."],
      ["Put the jacket back on", "Khoác áo ngoài trở lại",
        "At the fitting, put your jacket on over the waistcoat and reach forward with both hands. Let your arms drop. If the waistcoat rides up, feel where the two layers catch and ask the tailor to check that area with you.",
        "Khi thử đồ, hãy khoác áo ngoài lên ghi lê rồi đưa cả hai tay ra trước. Thả tay xuống. Nếu ghi lê bị kéo lên, bạn thử sờ xem hai lớp vải vướng ở đâu rồi nhờ thợ kiểm tra ngay chỗ đó."]
    ],
    related: ["/san-pham/ao-ghi-le-do-hoa-tiet/", "/cam-nang-may-do/thu-ao-ghi-le/"]
  }),
  illustratedStudy({
    route: "/du-an/khach-hang-quoc-te/thu-suit-duoi-ao-tot-nghiep/",
    section: "client-work",
    labels: ["A suit under a graduation gown", "Thử suit bên trong áo tốt nghiệp"],
    title: "Fitting a Suit Under a Graduation Gown | S.T Tailor",
    description: "Ordering a graduation suit in Ho Chi Minh City? Check the shirt collar under your gown and try the dark two-piece suit on its own for family portraits.",
    summary: [
      "The white collar and cuffs stand out against this dark two-piece suit. A graduation gown may cover most of the jacket, leaving just the shirt, tie and trouser hems in view. Plan for the family photographs after you take off the gown, too.",
      "Cổ áo và măng sét trắng nổi bật trên nền bộ suit hai mảnh tối màu. Khi khoác áo tốt nghiệp, có thể bạn chỉ còn thấy một phần sơ mi, cà vạt và lai quần. Hãy tính cả lúc chụp ảnh gia đình sau khi cởi áo tốt nghiệp."
    ],
    views: [
      ["suit-hai-manh-toi-mau", "dark-two-piece-suit-three-quarter", "dark-two-piece-suit-front-brown-shoes", "dark-two-piece-suit-profile"]
    ],
    photoCollectionHeading: ["The collar and cuffs with the jacket fastened", "Cổ áo và măng sét khi cài khuy áo khoác"],
    details: [
      ["What the gown leaves in view", "Phần trang phục lộ ra dưới áo tốt nghiệp",
        "If your gown is waiting for you back home, bring a photograph of the front to your fitting in Ho Chi Minh City. Check the university’s dress code before choosing an open collar like the one shown here. If you need a tie, fasten the collar and compare the knot with the opening in the photograph.",
        "Nếu về nước mới nhận áo tốt nghiệp, bạn hãy mang theo ảnh chụp chính diện mẫu áo của trường khi đến thử đồ tại TP.HCM. Xem quy định trang phục trước khi chọn cách mở khuy cổ như trong ảnh. Nếu trường yêu cầu đeo cà vạt, hãy cài khuy cổ rồi thắt thử để xem nút thắt nằm ở đâu so với khoảng hở trước ngực áo tốt nghiệp."],
      ["Try a portrait with the diploma", "Thử tư thế chụp ảnh cùng bằng tốt nghiệp",
        "With the gown off, hold a folder at the height you would hold your diploma. Leave the jacket fastened for one photograph, then open it for another. Compare the lapels and the shirt cuffs in both. If a sleeve catches on your watch, show the tailor while you still have the folder in hand.",
        "Cởi áo tốt nghiệp rồi cầm một bìa hồ sơ ngang tầm bạn định nâng bằng khi chụp ảnh. Chụp một tấm khi cài khuy áo khoác và một tấm khi mở khuy. So dáng ve áo và phần măng sét lộ ra trong hai ảnh. Nếu tay áo vướng đồng hồ, hãy giữ nguyên tư thế cầm bìa để thợ may xem."]
    ],
    related: ["/du-an/khach-hang-quoc-te/", "/cam-nang-may-do/thu-do-khi-du-lich/", "/cham-soc-khach-hang/mang-suit-khi-di-xa/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/thu-ao-khi-trao-ky-niem-chuong/",
    section: "client-work",
    labels: ["Presenting an award at a conference", "Thử áo khi trao kỷ niệm chương tại hội nghị"],
    title: "A Jacket Fitting for a Conference Award | S.T Tailor",
    description: "For a conference award presentation, rehearse the handover with a folder. Check the back of the jacket as you reach and the cuffs as you turn for a photo.",
    summary: [
      "The client in the navy jacket bends both elbows and the side vent stays closed. To present an award, you reach farther forward. Try the gesture with a folder about the size of the plaque so the tailor can watch the back of the jacket.",
      "Trong buổi thử áo khoác xanh navy, khách gập cả hai khuỷu tay và đường xẻ bên vẫn khép. Khi trao kỷ niệm chương, người trao cần đưa tay ra xa hơn. Một bìa hồ sơ rộng bằng kỷ niệm chương sẽ giúp thợ may quan sát thân áo khi bạn vươn tay."
    ],
    views: [
      ["hai-tay-dat-truoc-eo", "/media/2026/12/st-tailor-navy-jacket-vent-at-rest.webp", "/media/2026/12/st-tailor-navy-jacket-arms-at-front.webp"],
      ["chinh-vai-ao-xam-bac", "silver-grey-three-piece-back-fitting", "silver-grey-jacket-sleeve-finish"]
    ],
    details: [
      ["Rehearse the handover in pairs", "Thử động tác trao và nhận cùng một người khác",
        "Stand as far apart as you expect to be on stage. Hold the folder by its lower corners and offer it to the other person. If you feel a pull across your back, step closer and try again. Keep your feet where the organiser needs them for the photograph and show the tailor where the cloth feels tight.",
        "Hai người đứng cách nhau một khoảng như dự kiến trên sân khấu. Cầm hai góc dưới của bìa hồ sơ rồi đưa về phía người nhận. Nếu thấy căng ngang lưng, hãy bước lại gần hơn và thử lần nữa. Sau đó đứng đúng vị trí ban tổ chức dành cho phần chụp ảnh và chỉ cho thợ may chỗ áo còn căng."],
      ["Turn towards the camera together", "Cùng xoay về phía máy ảnh",
        "Each person now holds one side of the folder. Turn together, keeping the face of the award towards the camera. One arm may reach farther than the other, exposing more shirt cuff. Lower both hands before comparing sleeve lengths. If the cuffs are level again, you can adjust the pose for the photograph.",
        "Mỗi người giữ một bên bìa rồi cùng xoay để mặt trước của bìa hướng về máy ảnh. Một tay có thể vươn xa hơn tay kia nên măng sét bên đó lộ nhiều hơn. Hãy buông cả hai tay rồi mới so chiều dài tay áo. Nếu hai măng sét lại ngang nhau, bạn có thể điều chỉnh tư thế khi chụp."]
    ],
    related: ["/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/", "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/anh-tap-the-chinh-thuc/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-le-phuc-xep-ly/khuy-roi-tren-nep-so-mi/",
    section: "shirts-and-trousers",
    labels: ["Shirt studs on a pleated front", "Khuy rời trên nẹp sơ mi lễ phục xếp ly"],
    title: "Shirt Studs or Sewn Buttons on a Pleated Shirt | S.T Tailor",
    description: "Compare sewn buttons and removable studs for a pleated dress shirt. Bring your set to S.T Tailor to check the spacing with your bow tie and dinner jacket.",
    summary: [
      "Narrow white pleats frame a plain strip down the centre of this dress shirt. White buttons almost disappear against it. If you prefer a row of dark studs, bring the set before the tailor marks the buttonholes.",
      "Hai mảng xếp ly trắng ôm lấy dải nẹp trơn giữa thân sơ mi lễ phục. Khuy trắng gần như chìm vào nền vải. Nếu thích một hàng khuy rời màu sẫm, bạn hãy mang cả bộ khuy đến trước khi thợ may lấy dấu khuyết."
    ],
    views: [
      ["mang-set-trang-va-ao-khoac-den", "/media/2026/12/st-tailor-white-dress-shirt-collar-and-pleats.webp"],
      ["co-ao-va-nep-ly", "/media/2026/12/st-tailor-white-pleated-dress-shirt-on-brass-rail.webp", "/media/2026/12/st-tailor-lower-edge-of-pleated-shirt-bib.webp"]
    ],
    details: [
      ["Try one stud through the layers", "Thử một chiếc khuy qua các lớp nẹp",
        "A sewn button stays on one side of the shirt. A removable stud needs aligned openings on both sides. Ask the tailor to try one on a folded sample of the shirting. The back should sit flat when fastened, with enough room for the placket to lie smooth between the pleats.",
        "Khuy đính cố định nằm trên một bên nẹp. Với khuy rời, hai bên nẹp cần có khuyết trùng nhau. Bạn có thể nhờ thợ cài thử một chiếc trên mẫu vải sơ mi đã gấp đủ lớp. Khi cài, mặt sau của khuy cần nằm phẳng và phần nẹp giữa hai mảng xếp ly vẫn phải êm."],
      ["Count the studs you will see", "Đếm số khuy sẽ lộ ra",
        "Tie the bow, put on the dinner jacket and fasten it. Mark the first visible position below the bow and the last one above the jacket fastening. Open the jacket as you would at dinner. If an extra button now shows above the waistband, decide whether you want a matching stud there too.",
        "Thắt nơ, mặc áo tuxedo rồi cài khuy áo. Đánh dấu vị trí khuy đầu tiên nhìn thấy dưới nơ và khuy cuối cùng phía trên điểm cài áo khoác. Mở áo như khi ngồi vào bàn tiệc. Nếu lộ thêm một khuy trên cạp quần, bạn có thể cân nhắc dùng thêm khuy rời cùng bộ ở vị trí ấy."]
    ],
    related: ["/san-pham/so-mi-le-phuc-xep-ly/", "/du-an/chi-tiet-so-mi-may-do/thu-mang-set-voi-khuy-roi/", "/cham-soc-khach-hang/mang-suit-khi-di-xa/gap-so-mi-le-phuc/"]
  }),
  illustratedStudy({
    route: "/san-pham/suit-nu-trang/khoa-keo-ben-suon-quan-mau-nga/",
    section: "womenswear",
    labels: ["A side zip for ivory trousers", "Chọn khóa kéo bên sườn cho quần màu ngà"],
    title: "Choosing a Side Zip for Ivory Suit Trousers | S.T Tailor",
    description: "See how a coral top draws the eye to the waist of an ivory suit. Compare a side zip and a front fly with the pockets you want in your tailored trousers.",
    summary: [
      "In this outdoor portrait, a coral top meets the ivory waistband between the open jacket fronts. For a similar pair of trousers, a side zip can leave the front uninterrupted. Before choosing a side, think about which pocket you reach for first.",
      "Trong ảnh chụp ngoài trời, áo hồng san hô chạm cạp quần màu ngà giữa hai vạt áo khoác đang mở. Khi may một chiếc quần tương tự, bạn có thể đặt khóa kéo bên sườn để giữ thân trước liền mạch. Trước tiên, hãy xem bạn thường dùng túi quần bên nào."
    ],
    views: [
      ["tui-xach-va-chieu-dai-tay-ao", "/media/2026/12/st-tailor-dark-handbag-beside-ivory-trousers-and-white-shoes.webp", "/media/2026/12/st-tailor-ivory-jacket-and-coral-top-in-daylight.webp"],
      ["suit-nga-quan-ong-rong", "ivory-suit-wide-trousers-full-length"]
    ],
    details: [
      ["Choose a side with your bag in hand", "Cầm túi xách để chọn bên đặt khóa",
        "Carry your bag as usual and reach for a key with your free hand. If you want a pocket in that side seam, ask to try the zip on the opposite side. Hold the waistband closed and mimic pulling up the zip. Check that you can reach the tab easily, even with the jacket on.",
        "Cầm túi xách như thường ngày rồi dùng tay còn lại thử lấy chìa khóa trong túi quần. Nếu muốn may túi ngay đường sườn bên đó, hãy đề nghị thử đặt khóa kéo ở sườn đối diện. Giữ hai đầu cạp sát nhau và làm thử động tác kéo khóa. Xem bạn có dễ với tới đầu khóa khi mặc áo khoác hay không."],
      ["If you use both pockets", "Khi cần dùng cả hai túi",
        "A covered front fly leaves both side seams available for pockets. Ask to see a sample against the ivory cloth and look at it from the side. With your top tucked in, sit down and check where the layers meet at the waist. A flat hook under the waistband is one option if a button presses against you.",
        "Khóa kéo phía trước có nẹp che sẽ dành cả hai đường sườn cho túi quần. Hãy ướm một mẫu nẹp lên vải màu ngà rồi nhìn nghiêng để xem độ dày. Sơ vin áo, ngồi xuống và kiểm tra chỗ các lớp vải chồng lên nhau ở eo. Nếu khuy cấn vào bụng, bạn có thể thử móc cài dẹt giấu bên trong cạp."]
    ],
    related: ["/san-pham/suit-nu-trang/", "/dich-vu/quan-tay-may-do/quan-tay-nu/", "/chon-vai-may-do/kiem-tra-do-xuyen-sang-cua-vai/"]
  }),
  illustratedStudy({
    route: "/du-an/phoi-blazer-xanh-navy/thu-ao-voi-tui-deo-vai/",
    section: "client-work",
    labels: ["A navy blazer with a shoulder bag", "Thử blazer xanh navy với túi đeo vai"],
    title: "Fitting a Navy Blazer with a Shoulder Bag | S.T Tailor",
    description: "Use a client’s side view in a navy blazer as a starting point. Try your work bag over the jacket and check the collar, shoulder and pocket flap.",
    summary: [
      "Seen in profile, the client’s navy blazer falls from the shoulder past his bent elbow. If you carry a laptop to work, look at that same line in the mirror before you put your bag on.",
      "Ở góc nghiêng, thân blazer xanh navy của khách rủ từ vai xuống quá khuỷu tay đang gập. Nếu thường mang máy tính đi làm, bạn hãy nhìn đường rủ ấy trong gương trước khi đeo túi lên vai."
    ],
    views: [
      ["phoi-blazer-xanh-navy", "navy-blazer-client-profile", "navy-blazer-client-standing", "navy-blazer-client-at-table"]
    ],
    photoCollectionHeading: ["Standing straight and leaning forward", "Dáng áo khi khách đứng thẳng và nghiêng người về trước"],
    details: [
      ["Bring the bag you use for work", "Mang chiếc túi bạn thường dùng đi làm",
        "Pack it as you would on a working day. Slip the strap over your usual shoulder and reach for the handles with the opposite hand. Watch the edge of the collar against the white shirt. Tell the tailor if it presses on one side of your neck.",
        "Cho vào túi những món bạn vẫn mang đi làm. Đeo túi bên vai quen thuộc rồi dùng tay bên kia với lấy quai xách. Nhìn mép cổ blazer sát sơ mi trắng. Nếu cổ áo tì vào một bên gáy, hãy chỉ cho thợ may chỗ bị cấn."],
      ["Check where the bag lands", "Xem đáy túi chạm vào đâu",
        "Walk a few steps, then lift the bag away from your hip. If it catches the pocket flap each time, shorten or lengthen the strap and try again. Take the bag off before checking whether the jacket still pulls at the shoulder.",
        "Đi vài bước rồi nhấc túi ra khỏi hông. Nếu lần nào túi cũng vướng vào nắp túi áo, hãy thử chỉnh dây đeo ngắn hoặc dài hơn rồi đi lại. Bỏ túi xuống và kiểm tra xem vai áo còn căng không."]
    ],
    related: ["/cam-nang-may-do/chon-tui-ao-khoac/", "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/kiem-tra-vai-va-vong-nach/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-ao-so-mi-dang-dai/chon-do-cao-duong-xe-suon/",
    section: "fittings",
    labels: ["Side slits for a long ivory shirt", "Chọn độ cao đường xẻ sườn cho sơ mi dáng dài"],
    title: "Choosing Side Slits for a Long Ivory Shirt | S.T Tailor",
    description: "See the hem of an ivory shirt move during a fitting. Compare two possible side slit heights over your trousers as you walk, turn and sit.",
    summary: [
      "One short step lifts the back of the ivory shirt away from the calf. For a shirt of this length, a side slit can give a longer stride more room. Its height also changes how much of the trousers you see from the side.",
      "Chỉ một bước ngắn cũng đủ làm vạt sau của chiếc sơ mi màu ngà nhấc khỏi bắp chân. Với áo dài đến đây, xẻ sườn giúp bạn dễ sải bước hơn. Độ cao đường xẻ cũng quyết định phần quần lộ ra khi nhìn nghiêng."
    ],
    views: [
      ["vat-ao-khi-xoay-nguoi", "/media/2026/12/st-tailor-ivory-shirt-hem-during-a-short-step.webp", "/media/2026/12/st-tailor-front-edges-of-the-long-ivory-shirt-at-rest.webp", "/media/2026/12/st-tailor-ivory-shirt-hem-swinging-to-one-side.webp"]
    ],
    photoCollectionHeading: ["The same hem at rest and in a turn", "Cùng một vạt áo khi đứng yên và khi xoay người"],
    details: [
      ["Walk in the trousers you plan to wear", "Đi thử với chiếc quần định mặc cùng",
        "At a fitting before the side seams are finished, ask the tailor to baste them to the lower of two proposed openings. Walk at your usual pace and turn back. If the front catches on your knee, try the higher opening and repeat the same steps.",
        "Khi đường sườn áo còn chưa may cố định, bạn có thể nhờ thợ lược thử đến vị trí xẻ thấp hơn trong hai mức đang cân nhắc. Đi vài bước như thường ngày rồi quay lại. Nếu vạt trước vướng đầu gối, hãy thử mức xẻ cao hơn và đi lại cùng quãng đường."],
      ["Check the opening when seated", "Quan sát đường xẻ khi ngồi",
        "Sit with the shirt buttoned as you intend to wear it. Let the panels fall on either side of your thigh. Check where the top of the slit meets the trouser pocket and whether your hand can reach it without lifting the whole panel.",
        "Cài khuy như lúc bạn định mặc rồi ngồi xuống. Để hai vạt áo buông tự nhiên hai bên đùi. Xem đầu đường xẻ nằm ở đâu so với miệng túi quần và bạn có thể cho tay vào túi mà không phải vén cả vạt áo lên hay không."]
    ],
    related: ["/du-an/thu-ao-so-mi-dang-dai/", "/san-pham/ao-so-mi-nu-dang-dai-mau-nga/", "/cam-nang-may-do/chon-lai-ao-so-mi/"]
  }),
  illustratedStudy({
    route: "/du-an/buoi-tu-van-may-do/hai-ao-khoac-cho-le-cuoi-va-tiec-toi/",
    section: "craft-and-style",
    labels: ["Two wedding jackets with one pair of trousers", "Hai áo khoác cưới phối cùng một chiếc quần"],
    title: "Ivory and Black Jackets for a Wedding in Vietnam | S.T Tailor",
    description: "Planning a jacket change between your ceremony and dinner? Try ivory and black with the same trousers and shirt at S.T Tailor in Ho Chi Minh City.",
    summary: [
      "An ivory jacket and a black one stand side by side at S.T Tailor. For a wedding with little time between the ceremony and dinner, bring one pair of trousers to the consultation and see how each jacket looks with it.",
      "Một áo khoác màu ngà và một áo đen đặt cạnh nhau tại S.T Tailor. Nếu thời gian giữa lễ cưới và tiệc tối khá ngắn, bạn có thể mang một chiếc quần đến buổi tư vấn để thử phối lần lượt với hai màu áo."
    ],
    views: [
      ["trung-bay-trong-nha-may", "showroom-ivory-and-black-jackets-on-forms"],
      ["ao-khoac-mau-nga", "ivory-notched-jacket-three-quarter"],
      ["tuxedo-den-ve-sam-va-co-tay", "black-shawl-tuxedo-front-on-form"]
    ],
    details: [
      ["Choose the evening combination first", "Chọn bộ dự tiệc tối trước",
        "If you plan to wear a black tuxedo for dinner, start with its matching trousers. Stand near a window and hold the ivory cloth against the waistband. Compare the ivory with your white shirt as well. The warm light on the showroom display can make the two shades look closer than they do outdoors.",
        "Nếu định mặc tuxedo đen dự tiệc tối, bạn hãy bắt đầu với chiếc quần cùng bộ. Đứng gần cửa sổ, ướm vải màu ngà sát cạp quần rồi so với sơ mi trắng. Dưới ánh đèn vàng trong nhà may, hai sắc trắng có thể trông gần nhau hơn khi ra ngoài trời."],
      ["Practise the change at the final fitting", "Thử đổi áo trong buổi thử cuối",
        "Keep the same shirt, trousers and shoes on. Change jackets and check how much cuff shows on each wrist. If the ceremony jacket carries a flower, decide whether it stays on that jacket. Set aside a hanger and a garment bag for whoever will look after it during dinner.",
        "Giữ nguyên sơ mi, quần và giày. Đổi áo khoác rồi xem phần măng sét lộ ra ở mỗi cổ tay. Nếu áo mặc khi làm lễ có cài hoa, hãy tính trước xem có cần chuyển hoa sang áo dự tiệc không. Chuẩn bị sẵn móc và túi đựng áo cho người giữ giúp trong bữa tiệc."]
    ],
    related: ["/cam-nang-may-do/chuan-bi-trang-phuc-cuoi/mot-bo-suit-hai-cach-phoi/", "/san-pham/tuxedo-den-ve-sam/hoa-cai-tren-ve-satin/", "/dich-vu/le-phuc-cuoi/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-xanh-co-vit-phoi-sac-man/chon-tui-nguc-cho-so-mi-hoa-tiet/",
    section: "shirts-and-trousers",
    labels: ["A chest pocket on a patterned shirt", "Chọn túi ngực cho sơ mi họa tiết"],
    title: "Placing a Chest Pocket on a Floral Shirt | S.T Tailor",
    description: "Use the plum flowers on a petrol-blue shirt to compare a plain pocket, a pocket cut to match the pattern and a shirt front without a pocket.",
    summary: [
      "A column of plum flowers runs down one side of this petrol-blue shirt. For a similar commission, the position of a chest pocket can determine where the tailor cuts the front from the cloth.",
      "Một dải hoa màu mận chạy dọc một bên thân sơ mi xanh cổ vịt. Nếu bạn muốn may một chiếc tương tự có thêm túi ngực, thợ may cần tính vị trí túi ngay từ lúc đặt rập thân trước lên vải."
    ],
    views: [
      ["so-mi-xanh-co-vit-phoi-sac-man", "/media/2026/12/st-tailor-petrol-plum-shirt-three-quarter.webp"],
      ["co-ao-lai-va-hoa-tiet-xanh-co-vit", "/media/2026/12/st-tailor-petrol-plum-pattern-detail.webp"]
    ],
    details: [
      ["Mark the size first", "Ướm kích thước túi",
        "Bring the glasses or pen you want to carry. A paper pocket held against a shirt you already wear gives a good idea of the depth you need. Sit down with your arm at your side to see whether you can reach the opening comfortably.",
        "Bạn hãy mang theo chiếc kính hoặc cây bút thường cài vào túi. Ướm một mẫu túi bằng giấy lên sơ mi đang mặc để xem túi cần sâu bao nhiêu. Ngồi xuống, buông tay dọc thân rồi thử lấy kính hoặc bút xem miệng túi có vừa tầm không."],
      ["Follow one flower across the edge", "So cánh hoa ở mép túi",
        "On the cutting table, look for a second stretch of cloth with the same flowers in the same order. If there is enough, the tailor can line up a flower across the pocket edge. With a single decorative panel, compare a plain blue pocket on the other side with the uninterrupted front shown here.",
        "Trên bàn cắt, hãy tìm đoạn vải có dải hoa lặp lại theo đúng thứ tự. Nếu đủ vải, thợ may có thể canh cho cánh hoa trên túi khớp với cánh hoa ở thân áo. Nếu chỉ có một dải hoa, bạn có thể ướm túi xanh trơn ở bên đối diện rồi so với thân áo liền mạch như trong ảnh."]
    ],
    related: ["/dich-vu/so-mi-may-do/so-mi-tay-ngan/", "/cam-nang-may-do/kiem-tra-phom-so-mi/"]
  }),
  illustratedStudy({
    route: "/san-pham/dam-mau-dao-theu-la/thu-that-lung-tren-duong-rap-eo/",
    section: "womenswear",
    labels: ["A belt with an embroidered peach dress", "Thử thắt lưng với đầm màu đào thêu lá"],
    title: "Choosing a Belt for an Embroidered Dress | S.T Tailor",
    description: "On a peach dress with embroidered leaves, compare two belt widths at the waist seam and check the position of the buckle when seated.",
    summary: [
      "A fine line of pale stitching crosses a vertical seam at the waist of this peach dress. In the wider view, embroidered leaves lie above and below it. The space between the leaves gives you an idea of how wide a belt can be.",
      "Ở eo đầm màu đào, một đường chỉ nhạt màu cắt ngang đường ráp dọc thân. Nhìn rộng ra, bạn sẽ thấy những chiếc lá thêu ở cả phía trên và phía dưới đường eo. Có thể dựa vào khoảng trống giữa các lá để ướm bề rộng thắt lưng."
    ],
    views: [
      ["duong-rap-eo-va-than-tren", "/media/2026/12/st-tailor-peach-dress-dart-and-waist-seam.webp", "/media/2026/12/st-tailor-peach-dress-waist-and-embroidered-bodice.webp"]
    ],
    photoCollectionHeading: ["The leaves on either side of the waist", "Những chiếc lá hai bên đường eo"],
    details: [
      ["Try two widths of ribbon", "Thử hai dải ruy băng rộng hẹp khác nhau",
        "Lay a narrow ribbon along the seam, then try a wider one in the same colour. Look at the tips of the leaves as you turn sideways. A ribbon that clears the embroidery at the centre may cover part of a leaf nearer the hip.",
        "Ướm một dải ruy băng hẹp theo đường eo rồi đổi sang dải rộng hơn cùng màu. Xoay nghiêng để nhìn đầu lá. Dải ruy băng nằm lọt giữa các lá ở chính giữa thân trước vẫn có thể che một phần lá gần hông."],
      ["Sit down with the buckle fastened", "Ngồi thử khi đã cài khóa",
        "If you have a belt in mind, bring it to the fitting. Check whether the buckle presses against the seam when you sit and whether the belt rises as you stand. Let it settle before asking the tailor to mark the positions of any belt loops.",
        "Nếu đã chọn được thắt lưng, bạn hãy mang theo khi thử đầm. Lúc ngồi, để ý xem khóa có cấn vào đường ráp không. Khi đứng lên, xem thắt lưng có trượt lên cao không. Chờ thắt lưng nằm ổn định rồi mới nhờ thợ đánh dấu vị trí các quai giữ thắt lưng nếu bạn muốn may thêm."]
    ],
    related: ["/san-pham/dam-mau-dao-theu-la/", "/san-pham/dam-mau-dao-theu-la/mau-chi-tren-tung-chiec-la/", "/cam-nang-may-do/thu-dam-va-chan-vay/"]
  }),
  illustratedStudy({
    route: "/san-pham/tuxedo-den-ve-sam/hoa-cai-tren-ve-satin/",
    section: "suits-and-jackets",
    labels: ["A wedding flower on a satin shawl lapel", "Hoa cưới cài trên ve sam bằng satin"],
    title: "A Wedding Boutonnière on a Black Tuxedo | S.T Tailor",
    description: "Compare a tuxedo’s curved satin lapel with a navy peak lapel. Plan the size, angle and fastening of a wedding flower with your tailor and florist.",
    summary: [
      "The black satin sweeps in one curve from the collar to the button. A flower sits against that curve quite differently from one tucked beneath the point of a peaked lapel.",
      "Ve sam bằng satin đen uốn một đường liền từ cổ áo đến khuy cài. Trên đường cong ấy, vị trí của một bông hoa sẽ khác với khi cài ngay dưới đỉnh ve nhọn."
    ],
    views: [
      ["tuxedo-den-ve-sam-va-co-tay", "black-shawl-tuxedo-three-quarter"],
      ["khuy-tay-va-khuyet-ve-nhon", "/media/2026/12/st-tailor-navy-peak-lapel-buttonhole-and-weave.webp"]
    ],
    details: [
      ["Size the flower against the lapel", "Ướm hoa theo bề rộng ve áo",
        "Ask your florist for the width of the open bloom. Hold a paper circle of that size against the left lapel with the tuxedo buttoned. Try it a little higher and lower until you can see the satin curve and the edge of the white shirt beside the flower.",
        "Hãy hỏi người kết hoa về đường kính của bông khi nở. Cắt một hình tròn bằng giấy vừa cỡ ấy rồi ướm lên ve trái khi đã cài khuy áo. Dịch lên hoặc xuống một chút để cạnh bông hoa vẫn còn lộ đường cong của ve satin và mép sơ mi trắng."],
      ["Allow for the wrapped stem", "Tính cả phần cuống đã quấn",
        "The navy example shows a stitched buttonhole. On your own jacket, ask the tailor to check the lapel before deciding how the stem will sit. Let the florist know how much room there is behind the lapel and whether the stem needs a shorter wrap. Try the flower on the jacket before the wedding.",
        "Trên mẫu áo xanh navy có một khuyết viền chỉ. Với áo của mình, bạn hãy nhờ thợ xem kỹ ve áo rồi mới chọn cách giữ cuống hoa. Báo cho người kết hoa biết khoảng trống phía sau ve và có cần quấn gọn phần cuống hơn không. Thử cài hoa lên áo trước ngày cưới."]
    ],
    related: ["/san-pham/tuxedo-den-ve-sam/", "/san-pham/suit-nau-nhat-lai-lat/ghim-cai-ve-ao/", "/dich-vu/le-phuc-cuoi/"]
  }),
  illustratedStudy({
    route: "/du-an/hai-nguoi-ban-hai-bo-suit/chup-chung-suit-sang-va-toi-mau/",
    section: "client-work",
    labels: ["Photographing ivory and charcoal suits together", "Chụp chung với suit màu ngà và xám than"],
    title: "Ivory and Charcoal Suits in One Portrait | S.T Tailor",
    description: "Two friends at S.T Tailor wear ivory and charcoal suits. See how to keep the pale lapels, dark sleeves and small details visible in a shared portrait.",
    summary: [
      "One friend sits in a charcoal suit while the other stands in ivory. Against the pale seat, the dark jacket has a clean outline. Higher up, the shoulder of the ivory jacket almost blends into the wall.",
      "Một người bạn mặc suit xám than ngồi trên ghế, người kia đứng bên cạnh trong bộ suit màu ngà. Dáng áo xám than nổi rõ trên nền ghế sáng. Ở phía trên, đường vai áo màu ngà gần như hòa vào màu tường."
    ],
    views: [
      ["suit-xam-than-ca-vat-navy", "/media/2026/12/st-tailor-charcoal-suit-seated-beside-ivory-suit.webp", "/media/2026/12/st-tailor-charcoal-lapels-and-dark-tie-on-white-shirt.webp"],
      ["suit-mau-nga-so-mi-xanh-nhat", "/media/2026/12/st-tailor-ivory-suit-with-open-pale-blue-shirt.webp"]
    ],
    details: [
      ["Swap places in front of the camera", "Đổi chỗ cho nhau trước ống kính",
        "For a portrait together, try standing where both faces receive the same window light. Take one picture, then swap places without changing the light. Look for a clear edge around both jackets, especially above the arms.",
        "Khi chụp chung, hai bạn hãy đứng ở nơi ánh sáng từ cửa sổ chiếu đều lên cả hai gương mặt. Chụp một tấm rồi đổi chỗ cho nhau, giữ nguyên nguồn sáng. Bạn hãy nhìn đường viền của cả hai áo, nhất là phần đầu tay ngay dưới vai."],
      ["Two details to keep in the frame", "Hai chi tiết đáng nhìn lại trong ảnh",
        "In the separate portraits, a pale blue collar rests against ivory and two pins catch the light on charcoal. Enlarge your shared photograph to the same scale. If the blue disappears or the dark lapel merges with the chest, try turning a little towards the window.",
        "Ở từng ảnh riêng, cổ sơ mi xanh nhạt nằm sát ve áo màu ngà, còn hai chiếc ghim bắt sáng trên nền xám than. Hãy phóng ảnh chụp chung lên cùng cỡ để so. Nếu không còn rõ màu xanh hoặc ve áo sẫm lẫn vào thân trước, bạn thử xoay người một chút về phía cửa sổ."]
    ],
    related: ["/du-an/hai-nguoi-ban-hai-bo-suit/", "/du-an/hai-nguoi-ban-hai-bo-suit/chup-anh-cho-ban/", "/du-an/trang-phuc-may-do-len-anh/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-suit-xanh-la-dam/hinh-in-duoi-co-chu-v/",
    section: "fittings",
    labels: ["A printed T-shirt under a green waistcoat", "Áo thun in hình dưới ghi-lê xanh lá đậm"],
    title: "A Printed T-Shirt Under a Green Waistcoat | S.T Tailor",
    description: "A flash of red shows above a deep green waistcoat at a suit fitting. See how the V frames a T-shirt print and compare positions before choosing the cut.",
    summary: [
      "A small area of red shows just above the first waistcoat button. In this fitting, the white T-shirt makes the cut of the green waistcoat easy to read, right down to the point of the V.",
      "Một mảng đỏ nhỏ lộ ngay trên chiếc khuy đầu tiên của ghi-lê. Trong buổi thử này, nền áo thun trắng làm nổi rõ đường cắt của ghi-lê xanh lá đậm đến tận đáy cổ chữ V."
    ],
    views: [
      ["ghi-le-xanh-khi-mo-va-cai-khuy", "/media/2026/12/st-tailor-deep-green-jacket-buttoned-over-waistcoat.webp", "/media/2026/12/st-tailor-green-waistcoat-between-open-lapels.webp"],
      ["nhin-nghieng-khi-bo-tay-vao-tui", "/media/2026/12/st-tailor-green-jacket-open-at-hip.webp"]
    ],
    details: [
      ["Where does the print begin?", "Hình in bắt đầu từ đâu?",
        "If you want a particular drawing or word to show, bring that T-shirt. Let the fabric settle on your shoulders and check which part of the print sits above the waistcoat. Even two shirts with the same neckline can carry a design at quite different heights.",
        "Nếu muốn để lộ một hình vẽ hay một dòng chữ cụ thể, bạn hãy mang đúng chiếc áo thun đó. Để áo nằm tự nhiên trên vai rồi nhìn xem phần nào của hình in nhô lên khỏi ghi-lê. Hai chiếc áo cùng kiểu cổ vẫn có thể có hình in ở hai độ cao rất khác nhau."],
      ["Try a plain T-shirt as well", "Thử thêm áo thun trơn",
        "Change into a plain T-shirt of the same colour, then fasten the jacket and waistcoat again. If the V looks right with a plain shirt, try a higher print on the next T-shirt. If you want a deeper opening, ask to see where the top button would sit before cutting.",
        "Thử thay áo thun trơn cùng màu rồi cài lại khuy ghi-lê và áo khoác để so. Nếu đã ưng độ sâu của cổ chữ V khi mặc áo trơn, bạn thử chọn áo thun có hình in cao hơn một chút. Nếu muốn khoét sâu hơn, hãy nhờ thợ ướm vị trí khuy trên cùng trước khi cắt."]
    ],
    related: ["/du-an/thu-suit-xanh-la-dam/", "/du-an/thu-suit-xanh-la-dam/thu-voi-ao-co-tron/", "/cam-nang-may-do/thu-ao-ghi-le/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-vien-vai/chon-soc-cho-quan-xep-ly/",
    section: "craft-and-style",
    labels: ["Pinstripes on pleated trousers", "Chọn vải sọc mảnh cho quần xếp ly"],
    title: "Choosing Pinstripes for Pleated Suit Trousers | S.T Tailor",
    description: "Compare a grey pinstripe from the Vitale Barberis Canonico Perennial book with a fine check. See how a trouser pleat changes the spacing of the stripes.",
    summary: [
      "The fine white lines in this grey swatch run at regular intervals. Fold a small pleat into the cloth and two stripes may sit close together at the waistband, then part as the fold opens.",
      "Các đường sọc trắng mảnh cách đều nhau trên mẫu vải xám. Khi gấp thử một ly quần, hai đường sọc có thể nằm sát nhau ở cạp rồi tách dần khi nếp ly mở ra."
    ],
    views: [
      ["khoang-cach-giua-cac-soc-tren-ve-ao", "/media/2026/12/st-tailor-hand-against-spacing-of-grey-pinstripe.webp"],
      ["vitale-barberis-canonico-perennial", "/media/2026/12/st-tailor-vitale-barberis-canonico-perennial-book.webp", "/media/2026/12/st-tailor-lifting-grey-checks-over-charcoal.webp"]
    ],
    details: [
      ["Follow one stripe through the fold", "Dõi theo một đường sọc qua nếp ly",
        "The Vitale Barberis Canonico Perennial book at S.T Tailor lets you compare a narrow stripe and a small check. If a larger cutting is available, ask the tailor to hold a pleat at the proposed depth. Look down the front crease and see which stripe meets it as the cloth opens over the thigh.",
        "Trong cuốn mẫu Perennial của Vitale Barberis Canonico tại S.T Tailor, bạn có thể so vải sọc mảnh với vải ô nhỏ. Nếu có mảnh mẫu lớn hơn, hãy nhờ thợ giữ nếp ly ở độ sâu dự kiến. Nhìn dọc đường ly ép trước ống quần để xem đường sọc nào gặp nếp ép khi vải mở ra trên đùi."],
      ["Compare with a flat front", "So với quần không xếp ly",
        "Release the fold and hold the same cloth against the front of your trousers. Step back from the mirror to see how much of the stripe you notice. If you order two pairs with a suit, tell the tailor which pair should have pleats and how many on each side.",
        "Thả nếp gấp rồi ướm chính mảnh vải đó lên thân trước quần đang mặc. Lùi xa gương vài bước để xem các đường sọc còn rõ đến đâu. Nếu đặt hai quần cho cùng một bộ suit, hãy nói rõ chiếc nào cần xếp ly và mỗi bên có bao nhiêu ly."]
    ],
    related: ["/du-an/thu-vien-vai/", "/cam-nang-may-do/chon-cap-va-ly-quan-tay/", "/cam-nang-may-do/dat-may-them-quan-cho-suit/", "/chon-vai-may-do/vai-len-y/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-le-phuc-do-ruou-co-dung/thu-tay-ao-khi-dang-tra/",
    section: "suits-and-jackets",
    labels: ["A ceremonial jacket for serving tea", "Thử tay áo lễ phục khi dâng trà"],
    title: "Burgundy Jacket Sleeves for a Wedding Tea Ceremony | S.T Tailor",
    description: "See the gold cuffs of a burgundy ceremonial jacket and try the gesture of offering tea with both hands before choosing your wedding sleeve length.",
    summary: [
      "A band of gold at each wrist echoes the dragon panels down the front of this burgundy jacket. At a wedding tea ceremony, your parents see the pattern up close as you lift the cup in both hands.",
      "Hai dải vàng ở cửa tay cùng tông với họa tiết rồng trên nẹp trước của áo lễ phục đỏ rượu vang. Trong lễ gia tiên, cha mẹ sẽ nhìn rõ nhất họa tiết ở tay áo khi bạn nâng chén trà bằng hai tay."
    ],
    views: [
      ["than-sau-va-cua-tay", "/media/2026/12/st-tailor-burgundy-sleeve-by-patterned-front.webp"],
      ["hoa-tiet-rong-tren-nep-truoc", "/media/2026/12/st-tailor-red-dragon-and-clouds-on-gold-ceremonial-jacket-panel.webp"]
    ],
    details: [
      ["Offer an empty cup at the fitting", "Ướm thử với chén chưa rót trà",
        "Use a cup and saucer about the size of those your family will use. Bring both hands forward and pause as someone accepts the cup. If the lower edge of a cuff brushes the saucer, show the tailor where it touches before deciding how much to shorten the sleeve.",
        "Bạn hãy thử với bộ chén và đĩa lót cỡ gần bằng bộ gia đình sẽ dùng. Đưa hai tay ra trước và giữ yên một lát để người đối diện nhận chén. Nếu mép tay áo chạm đĩa, hãy chỉ cho thợ may chỗ vướng trước khi quyết định rút ngắn tay áo bao nhiêu."],
      ["Keep the border intact", "Giữ trọn đường viền họa tiết",
        "On this jacket, a row of waves runs close to the cuff edge. For a new commission, ask to see the border folded to the proposed depth before cutting. Lower your hands again to see where the gold meets the burgundy beside the longer front panels.",
        "Trên mẫu áo này, một hàng sóng chạy sát mép cửa tay. Khi đặt may, bạn có thể nhờ thợ gấp thử dải họa tiết theo bề rộng dự kiến trước khi cắt. Buông hai tay dọc thân để so vị trí tiếp giáp giữa màu vàng và màu đỏ rượu vang với hai dải dài ở thân trước."]
    ],
    related: ["/san-pham/ao-le-phuc-do-ruou-co-dung/", "/dich-vu/le-phuc-cuoi/", "/cam-nang-may-do/chuan-bi-trang-phuc-cuoi/trang-phuc-cha-me-hai-ben/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-so-mi-nu-dang-dai-mau-nga/chon-do-rong-hai-ben-mang-set/",
    section: "womenswear",
    labels: ["Fitting each cuff of a long ivory shirt", "Chọn độ rộng cho từng bên măng sét áo sơ mi dáng dài"],
    title: "A Wider Shirt Cuff on the Watch Side | S.T Tailor",
    description: "Compare the open cuff and two small buttons on a long ivory shirt. Try different cuff widths at each wrist with your watch in its usual position.",
    summary: [
      "Two small buttons sit near the edge of this broad ivory cuff. On the wrist where you wear a watch, a little extra room at the fastening can let the cuff glide over the case.",
      "Hai chiếc khuy nhỏ nằm gần mép măng sét bản rộng trên sơ mi màu ngà. Bên tay thường đeo đồng hồ, bạn có thể chừa rộng hơn một chút ở chỗ cài khuy để măng sét trượt qua mặt đồng hồ."
    ],
    views: [
      ["mang-set-ban-rong", "/media/2026/12/st-tailor-two-buttons-at-the-ivory-shirt-cuff.webp", "/media/2026/12/st-tailor-open-ivory-cuff-beside-a-wristwatch.webp"],
      ["do-rong-tay-ao-khi-cu-dong", "/media/2026/12/st-tailor-ivory-shirt-back-when-reaching-forward.webp"]
    ],
    details: [
      ["Check the width with the cuff closed", "Thử độ rộng khi đã cài khuy",
        "In the mirror photograph, the corners fall open on either side of the watch. Fasten the cuff at your fitting and let your hand hang. If the cloth stops at the watch case, try a looser fastening before adding length to the sleeve.",
        "Trong ảnh chụp trước gương, hai góc măng sét mở sang hai bên đồng hồ. Khi thử áo, hãy cài khuy rồi thả lỏng tay. Nếu mép vải mắc ở mặt đồng hồ, hãy thử nới vòng măng sét trước khi tăng chiều dài tay áo."],
      ["What happens without the watch?", "Khi tháo đồng hồ thì sao?",
        "Take the watch off and reach for a door handle. Notice how far the wide cuff slips over the hand. If you often go without a watch, ask to try a second button position on that wrist and compare how the corners overlap.",
        "Tháo đồng hồ rồi thử đưa tay mở cửa. Xem măng sét bản rộng trượt xuống mu bàn tay đến đâu. Nếu thường không đeo đồng hồ, bạn có thể nhờ thợ thử thêm một vị trí cài khuy bên tay ấy rồi so phần vải chồng lên nhau ở hai góc."]
    ],
    related: ["/san-pham/ao-so-mi-nu-dang-dai-mau-nga/", "/cam-nang-may-do/chon-mang-set-so-mi/", "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/ghi-chu-chinh-tay-trai-va-tay-phai/"]
  }),
  illustratedStudy({
    route: "/san-pham/suit-ba-manh-xam-bac/theu-ngay-cuoi-ben-trong-ao/",
    section: "suits-and-jackets",
    labels: ["A wedding date inside a three-piece suit", "Chọn chỗ thêu ngày cưới bên trong bộ suit ba mảnh"],
    title: "Where to Embroider a Wedding Date Inside a Suit | S.T Tailor",
    description: "Look inside a silver-grey jacket and waistcoat to choose a place for a wedding date. Compare thread on the ivory lining and the plain grey facing.",
    summary: [
      "The silver-grey facing and ivory lining of this suit offer two different backgrounds for a wedding date. Before choosing a thread, consider when you would like to see the embroidery.",
      "Nẹp trong màu xám bạc và lớp lót màu ngà của bộ suit gợi ý hai vị trí thêu ngày cưới. Trước khi chọn màu chỉ, bạn hãy hình dung mình muốn nhìn thấy hàng chữ số ấy vào lúc nào."
    ],
    views: [
      ["hoa-van-re-quat-tren-bo-xam-bac", "/media/2026/12/st-tailor-ivory-fans-against-silver-grey-waistcoat-facing.webp", "/media/2026/12/st-tailor-small-ivory-welt-in-fan-patterned-jacket-lining.webp"]
    ],
    details: [
      ["Which piece will you keep on?", "Bạn sẽ mặc món nào suốt buổi tiệc?",
        "A date inside the jacket can appear in a photograph as you open the front. If you plan to leave the jacket on a chair for most of the evening, consider a spot inside the waistcoat. Lay a paper strip the size of the date along the sloping grey edge to check the space.",
        "Ngày cưới thêu bên trong áo khoác có thể hiện rõ trong ảnh khi bạn mở vạt. Nếu định cởi áo khoác trong phần lớn buổi tiệc, bạn có thể chọn mặt trong ghi-lê. Hãy đặt dải giấy vừa bằng hàng số dự kiến dọc theo mép nẹp xám chạy chéo để ướm thử."],
      ["Try the thread against a single fan", "Ướm chỉ trên một họa tiết rẻ quạt",
        "The ivory fans catch the light in different directions. Set a few strands across the pattern and tilt the cloth. Ask the tailor to check the reverse for visible stitches and the pocket for clearance. Spell out the month if your families read numeric dates in different orders.",
        "Các họa tiết rẻ quạt màu ngà bắt sáng theo nhiều hướng. Hãy đặt vài sợi chỉ lên họa tiết rồi nghiêng tấm vải. Nhờ thợ xem mũi thêu có lộ ra mặt ngoài hay vướng túi không. Nếu hai gia đình quen ghi ngày tháng theo thứ tự khác nhau, bạn có thể viết tên tháng bằng chữ."]
    ],
    related: ["/san-pham/suit-ba-manh-xam-bac/", "/cham-soc-khach-hang/thay-doi-chi-tiet-don-may/kiem-tra-chu-theu/", "/cam-nang-may-do/chon-lot-ao-khoac/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-trang-co-dung/chon-khuy-de-cai/",
    section: "shirts-and-trousers",
    labels: ["Shirt buttons that are easier to fasten", "Chọn khuy sơ mi dễ cài"],
    title: "Choosing Easy-to-Fasten Shirt Buttons | S.T Tailor",
    description: "See the pale buttons on a white stand-collar shirt. Compare the rim and thickness of two buttons, then try the collar and cuffs at your fitting.",
    summary: [
      "On this white shirt, a raised rim catches the light around each button. Run a fingertip round the edge of a shirt button you like. That small ridge can make it easier to grip.",
      "Trên chiếc sơ mi trắng này, ánh sáng hắt lên vành khuy hơi nhô cao. Hãy thử lướt đầu ngón tay quanh chiếc khuy bạn thấy dễ cài. Có thể chính phần gờ nhỏ ấy giúp bạn cầm khuy chắc hơn."
    ],
    views: [
      ["so-mi-trang-co-nep-khuy-va-lai", "white-stand-collar-shirt-placket-buttons", "white-stand-collar-shirt-curved-hem-cuff"],
      ["khuy-co-va-duong-vai-so-mi-trang", "/media/2026/12/st-tailor-white-stand-collar-button-and-opening.webp"]
    ],
    details: [
      ["Compare two buttons of the same width", "So hai chiếc khuy cùng đường kính",
        "Bring a favourite shirt to the consultation. Compare its button with one of the same diameter but a thicker edge. Ask to try each with a matching buttonhole in folded shirting. A button that feels comfortable between two fingers still has to turn easily through the opening.",
        "Bạn có thể mang theo chiếc sơ mi thường mặc để so khuy áo với một mẫu cùng đường kính nhưng có vành dày hơn. Hãy nhờ thợ may cho thử từng mẫu với khuyết vừa cỡ trên vải sơ mi gấp đôi. Khi đã cầm chắc khuy, bạn thử nghiêng khuy xem có luồn qua khuyết dễ dàng không."],
      ["Try the collar and each cuff", "Thử khuy cổ áo và hai bên cổ tay",
        "The top button sits on a short, rounded tab under the chin. Try it by touch, then do up each cuff with one hand. If only one cuff gives you trouble, show the tailor how you hold it before choosing the buttons for both sleeves.",
        "Khuy trên cùng nằm ở đầu cổ áo bo tròn, ngay dưới cằm. Hãy thử cài khuy này mà không nhìn gương, rồi dùng một tay cài từng bên cổ tay áo. Nếu chỉ thấy khó cài ở một bên, hãy cho thợ may xem cách bạn giữ vải trước khi chọn khuy cho cả hai tay áo."]
    ],
    related: ["/san-pham/so-mi-trang-co-dung/", "/cam-nang-may-do/chon-mang-set-so-mi/", "/cham-soc-khach-hang/chuan-bi-khi-can-ho-tro-di-lai/thu-do-khi-tam-voi-han-che/"]
  }),
  illustratedStudy({
    route: "/san-pham/dam-mau-dao-theu-la/chon-vi-tri-khoa-keo/",
    section: "womenswear",
    labels: ["A back or side zip for an embroidered dress", "Chọn khóa kéo sau lưng hay bên sườn cho đầm thêu"],
    title: "Back or Side Zip for an Embroidered Dress | S.T Tailor",
    description: "See the back zip and curved side seam of a peach dress. Try both positions at a fitting to find a fastening you can reach without disturbing the embroidery.",
    summary: [
      "The zip on this peach dress closes at the centre of the back neckline. The embroidered leaves curve around the front. If you prefer to reach to the side, we can look at where the seam runs below the sleeve.",
      "Khóa kéo trên chiếc đầm màu đào kết thúc ở giữa cổ sau. Những nhánh lá thêu ôm theo vòng cổ trước. Nếu bạn thấy đưa tay sang bên dễ hơn, hãy cùng thợ may xem đường ráp bên sườn ngay dưới tay áo."
    ],
    views: [
      ["co-tron-va-khoa-keo-sau", "/media/2026/12/st-tailor-peach-dress-zip-at-back-neckline.webp", "/media/2026/12/st-tailor-peach-dress-embroidered-round-neck.webp"],
      ["duong-rap-eo-va-than-tren", "/media/2026/12/st-tailor-peach-dress-underarm-shaping.webp"]
    ],
    details: [
      ["Where your hands meet", "Điểm hai tay có thể chạm tới",
        "If you usually dress on your own, try closing a back zip at the fitting. Notice where you let go with one hand and reach down with the other. If the pull is hard to find at that point, try a longer tab before deciding to move the zip.",
        "Nếu thường tự mặc đầm, bạn hãy thử kéo khóa sau lưng ngay trong buổi thử. Để ý đoạn bạn buông một tay rồi vòng tay kia qua vai để kéo tiếp. Nếu khó nắm được đầu khóa ở đoạn này, hãy thử loại có tay kéo dài hơn trước khi quyết định chuyển vị trí khóa."],
      ["Can the neckline pass over your head?", "Vòng cổ có đủ rộng để mặc chui đầu không?",
        "A side zip opens the waist but leaves the neckline closed. Before choosing it, try a sample of the finished neck opening over your head. Then ask the tailor to mark the top of the zip on each side so you can compare the reach and check where the nearest embroidered leaf will fall.",
        "Khóa bên sườn giúp mở rộng phần eo, còn vòng cổ vẫn khép kín. Trước khi chọn, hãy thử chui đầu qua mẫu vòng cổ có kích thước như khi may xong. Sau đó, nhờ thợ may đánh dấu vị trí đầu khóa ở cả hai bên sườn để thử tầm với và xem chiếc lá thêu gần nhất sẽ nằm ở đâu."]
    ],
    related: ["/san-pham/dam-mau-dao-theu-la/", "/cam-nang-may-do/thu-dam-va-chan-vay/", "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/kiem-tra-khoa-keo-bi-ket/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-suit-xanh-la-dam/thu-tay-ao-khi-trao-nhan/",
    section: "fittings",
    labels: ["A groom’s jacket sleeves during the ring exchange", "Tay áo chú rể khi trao nhẫn"],
    title: "Fitting a Groom’s Suit for the Ring Exchange | S.T Tailor",
    description: "See where the sleeves of a deep green jacket fall when a client clasps his hands. Try the ring exchange with your wedding shirt and watch at a fitting.",
    summary: [
      "At this fitting the client clasps his hands just below the lower button of a deep green jacket. In a close wedding photograph, the same pose brings both cuffs into the frame.",
      "Trong buổi thử bộ suit xanh lá đậm, vị khách đặt hai tay lên nhau ngay dưới khuy áo khoác cuối cùng. Nếu chú rể đặt tay như vậy, cả hai cổ tay áo sẽ cùng lọt vào khung hình khi chụp cận cảnh."
    ],
    views: [
      ["tu-the-tay-va-vat-ao", "/media/2026/12/st-tailor-green-suit-with-hands-clasped.webp", "/media/2026/12/st-tailor-green-suit-sleeve-at-rest.webp"],
      ["nhin-nghieng-khi-bo-tay-vao-tui", "/media/2026/12/st-tailor-green-jacket-profile-at-elbow.webp"]
    ],
    details: [
      ["The hand that takes the ring", "Bàn tay cầm nhẫn",
        "Wear your wedding shirt and any watch or cufflinks you plan to wear. Hold your partner’s hand and practise slipping on a ring. Notice whether one shirt cuff slides over your knuckles or catches on the watch as you turn your wrist.",
        "Hãy mặc sơ mi cưới và đeo đồng hồ hoặc khuy măng sét nếu bạn định dùng trong ngày cưới. Nắm tay bạn đời rồi thử động tác đeo nhẫn. Khi xoay cổ tay, hãy xem măng sét có trượt xuống che các khớp ngón tay hay mắc vào đồng hồ không."],
      ["Before shortening the jacket sleeve", "Trước khi rút ngắn tay áo khoác",
        "Take one close photograph with your hands together and a second with your arms relaxed. If one cuff disappears only when you lift your hand, try adjusting the shirt cuff around the wrist first. Bring both photographs to the mirror so the tailor can compare the two positions with you.",
        "Hãy chụp cận cảnh một tấm khi hai tay đặt lên nhau và một tấm khi thả lỏng tay. Nếu măng sét một bên chỉ khuất đi lúc nâng tay, hãy thử chỉnh độ ôm của cổ tay sơ mi trước. Đứng trước gương xem lại cả hai ảnh cùng thợ may để so độ dài tay áo ở từng tư thế."]
    ],
    related: ["/du-an/thu-suit-xanh-la-dam/", "/dich-vu/le-phuc-cuoi/", "/cam-nang-may-do/chuan-bi-trang-phuc-cuoi/mot-bo-suit-hai-cach-phoi/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-san-khau/thu-ao-khi-choi-piano/",
    section: "fittings",
    labels: ["Fitting a jacket for a pianist", "Thử áo khoác khi chơi piano"],
    title: "Fitting a Concert Jacket for a Pianist | S.T Tailor",
    description: "Use a seated blazer fitting to plan a concert jacket. Check the cuffs as your hands cross the keyboard and the jacket hem when you sit at the piano.",
    summary: [
      "The chair arms support the sleeves of this plum blazer. At the piano your arms move freely above the keys. For a concert fitting, bring the shirt you play in and tell us how high you set the bench.",
      "Trong ảnh, tay áo blazer màu mận tựa trên hai thành ghế. Khi chơi piano, hai tay bạn di chuyển trên phím đàn. Lúc thử áo biểu diễn, hãy mang theo chiếc sơ mi thường mặc khi chơi đàn và cho nhà may biết bạn thường chỉnh ghế cao bao nhiêu."
    ],
    views: [
      ["blazer-mau-man", "plum-blazer-seated", "plum-blazer-cuff"],
      ["tui-dap-khi-dung-va-ngoi", "/media/2026/12/st-tailor-plum-blazer-on-chair-arm.webp"]
    ],
    details: [
      ["Across the keyboard", "Khi hai tay di chuyển trên bàn phím",
        "Sit on a chair without arms and hold your hands at keyboard height. Trace a passage you know that takes both hands towards the bass, then the treble. If the cloth pulls across one shoulder, repeat just those bars so the tailor can follow the sleeve as your elbow comes forward.",
        "Hãy ngồi trên ghế không có tay vịn và đặt hai tay ngang tầm phím đàn. Thử mô phỏng một đoạn nhạc quen thuộc khi cả hai tay cùng chuyển sang âm vực trầm rồi sang âm vực cao. Nếu thấy căng một bên vai, hãy lặp lại vài ô nhịp đó để thợ may quan sát tay áo khi khuỷu tay đưa về trước."],
      ["From the bench to a bow", "Từ lúc ngồi đàn đến khi cúi chào",
        "Check that the shirt cuff clears the base of your thumb when you lift your wrist. Then stand and bow as you would after the piece. If you had to sit on the jacket tails or free one side by hand, show the tailor where the hem caught on the seat.",
        "Khi nâng cổ tay, hãy xem mép măng sét có chạm vào gốc ngón cái không. Sau đó đứng lên cúi chào như khi vừa chơi xong bản nhạc. Nếu bạn ngồi đè lên vạt sau hoặc phải dùng tay gỡ một bên vạt, hãy chỉ cho thợ may chỗ lai áo mắc vào ghế."]
    ],
    related: ["/du-an/trang-phuc-san-khau/", "/du-an/kiem-tra-phom-ao-khoac-khi-ngoi/", "/cham-soc-khach-hang/thu-do-khi-ngoi/"]
  }),
  illustratedStudy({
    route: "/du-an/hai-nguoi-ban-hai-bo-suit/phoi-suit-cho-chu-re-va-phu-re/",
    section: "client-work",
    labels: ["Suit colours for a groom and his groomsmen", "Phối màu suit cho chú rể và phù rể"],
    title: "Choosing Suits for a Groom and Groomsmen | S.T Tailor",
    description: "See ivory and charcoal suits together at an S.T Tailor fitting. Use the contrast to plan shirts, ties and a shared colour for a wedding party.",
    summary: [
      "Two friends came for a fitting. One wore an ivory suit over pale blue. The other chose charcoal with a white shirt and navy tie. Their photographs offer a starting point for a groom choosing suits with his groomsmen.",
      "Hai người bạn đến thử đồ tại nhà may. Một người mặc suit màu ngà với sơ mi xanh nhạt. Người kia phối suit xám than với sơ mi trắng và cà vạt navy. Chú rể và các phù rể có thể tham khảo cách phối của hai vị khách khi chọn lễ phục."
    ],
    views: [
      ["chup-anh-cho-ban", "/media/2026/12/st-tailor-ivory-and-charcoal-suits-a-turn-between-portraits.webp"],
      ["suit-xam-than-ca-vat-navy", "/media/2026/12/st-tailor-charcoal-suit-seated-beside-ivory-suit.webp", "/media/2026/12/st-tailor-charcoal-lapels-and-dark-tie-on-white-shirt.webp"]
    ],
    details: [
      ["Choose what the group will share", "Chọn một điểm chung cho cả nhóm",
        "The light jacket stands out even when its wearer is in the background. For a similar effect, try ivory on the groom and charcoal on the groomsmen. Hold a piece of white shirting against both cloths. If you like it with each, the shirts can be the detail everyone shares.",
        "Áo khoác màu ngà vẫn nổi bật ngay cả khi người mặc đứng phía sau. Để tạo hiệu ứng tương tự, chú rể có thể thử màu ngà, còn các phù rể thử màu xám than. Hãy ướm một mẫu vải sơ mi trắng lên cả hai nền vải. Nếu thấy hợp với cả hai, bạn có thể chọn sơ mi trắng làm điểm chung cho cả nhóm."],
      ["When everyone sits down", "Khi cả nhóm ngồi vào bàn",
        "At the wedding table, most of the trousers and jacket fronts will be out of sight. Take a seated photograph from across a table at the fitting. If everyone plans to take off their jackets, try a second photograph in shirtsleeves and see if you still want the same ties.",
        "Khi ngồi vào bàn tiệc, phần lớn vạt áo khoác và quần sẽ khuất sau bàn. Lúc thử đồ, hãy ngồi cạnh nhau và nhờ người chụp từ phía đối diện. Nếu cả nhóm định cởi áo khoác khi vào tiệc, hãy chụp thêm một tấm khi chỉ mặc sơ mi rồi xem có muốn giữ cách phối cà vạt ban đầu không."]
    ],
    related: ["/du-an/hai-nguoi-ban-hai-bo-suit/", "/dich-vu/le-phuc-cuoi/", "/cam-nang-may-do/chuan-bi-trang-phuc-cuoi/", "/cham-soc-khach-hang/dat-may-theo-nhom/dong-bo-mau-vai-qua-cac-dot/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-ghi-le-mau-da-tui-vien/thu-tui-voi-dong-ho-qua-quyt/",
    section: "suits-and-jackets",
    labels: ["A waistcoat pocket for a pocket watch", "Thử túi ghi-lê với đồng hồ quả quýt"],
    title: "Fitting a Waistcoat for a Pocket Watch | S.T Tailor",
    description: "Look inside a pale waistcoat pocket at S.T Tailor. See how to check the opening, depth and position of the chain with your own pocket watch.",
    summary: [
      "A narrow strip of cloth edges the pocket on this stone waistcoat. The second photograph shows the space behind it. If you wear a pocket watch, bring it with the chain so we can check how both sit before we cut the pocket.",
      "Một dải vải hẹp viền miệng túi chiếc ghi-lê màu be xám. Ảnh tiếp theo cho thấy lòng túi. Nếu bạn dùng đồng hồ quả quýt, hãy mang theo cả dây để thợ may ướm vị trí trước khi rạch miệng túi."
    ],
    views: [
      ["ao-ghi-le-mau-da-tui-vien", "/media/2026/12/st-tailor-stone-waistcoat-pocket-in-hand.webp", "/media/2026/12/st-tailor-stone-waistcoat-pocket-interior.webp"]
    ],
    details: [
      ["Allow for the winding crown", "Chừa chỗ cho núm lên dây",
        "Lay the watch on the waistcoat with the winding crown uppermost. Decide how much of the watch you want to reach with your fingertips. A paper outline that includes the crown and the ring above it lets the tailor try different pocket depths while you keep the watch with you.",
        "Đặt đồng hồ lên áo, hướng núm lên dây cót lên trên. Ướm xem bạn cần để lộ phần nào để dễ cầm đồng hồ bằng đầu ngón tay. Thợ may có thể dùng mẫu giấy vẽ theo dáng đồng hồ, kể cả núm và khoen phía trên, để thử vài độ sâu của túi. Bạn vẫn giữ đồng hồ bên mình."],
      ["Follow the chain across the front", "Ướm dây đồng hồ trên thân trước",
        "Button the waistcoat and hold the end of the chain beside the buttonhole you would like to use. Sit down, then lift the watch as if to read the time. If the chain draws the front sideways, try the next buttonhole before settling on the pocket position.",
        "Cài khuy ghi-lê rồi giữ đầu dây cạnh khuyết áo bạn định dùng. Ngồi xuống và nhấc đồng hồ lên như khi xem giờ. Nếu dây kéo lệch vạt áo, hãy thử khuyết kế bên trước khi chọn vị trí túi."]
    ],
    related: ["/cam-nang-may-do/thu-ao-ghi-le/", "/cam-nang-may-do/phu-kien-cho-suit/", "/san-pham/suit-ba-manh-xam-bac/"]
  }),
  illustratedStudy({
    route: "/du-an/ben-trong-cap-quan-tay/thu-quan-voi-day-deo-vai/",
    section: "fittings",
    labels: ["Fitting trousers with button-on braces", "Thử quần tây với dây đeo vai cài khuy"],
    title: "Fitting Trousers for Braces or Suspenders | S.T Tailor",
    description: "Bring your button-on braces or suspenders to a trouser fitting. See where to check the waistband and when to mark the hem with your shoes on.",
    summary: [
      "In this fitting, a client smooths his white shirt above the back pockets. If you plan to wear braces, also called suspenders, this is the point to check where the waistband rests before marking the trouser length.",
      "Trong ảnh thử đồ, khách vuốt lại sơ mi trắng ngay phía trên hai túi sau. Nếu bạn dùng dây đeo vai giữ quần, hãy thử dây ngay lúc này để xác định vị trí cạp trước khi lấy dấu lai quần."
    ],
    views: [
      ["so-mi-so-vin-khi-di-lai", "/media/2026/12/st-tailor-adjusting-a-white-shirt-at-the-back-waistband.webp"],
      ["quan-tay-toi-mau", "dark-trousers-waistband-open"],
      ["lai-quan-va-giay-luoi", "/media/2026/12/st-tailor-ivory-trousers-and-black-loafers-standing.webp"]
    ],
    details: [
      ["Bring the ends that fasten to the trousers", "Mang theo cả phần quai cài vào cạp quần",
        "The open waistband shows the facing where a tailor can check for room to sew buttons. If the ends detach from your braces, bring them too. Spread each pair of loops against the facing to see where the buttons would sit in relation to the fly and pockets.",
        "Ở ảnh mở cạp quần, bạn có thể thấy phần đáp cạp để thợ kiểm tra chỗ đính khuy. Nếu quai cài tháo rời được, bạn nhớ mang theo. Hãy đặt từng cặp quai lên đáp cạp để xem vị trí khuy so với cửa quần và miệng túi."],
      ["Set the straps before the hem", "Chỉnh dây trước khi lấy dấu lai",
        "With the braces attached, sit and stand once. If the back waistband rides up, ask the tailor to check the strap length with you. Now put on your shoes. Even a small lift at the waist can take a fold out of the cloth above the shoe.",
        "Sau khi cài dây, hãy ngồi xuống rồi đứng lên. Nếu cạp sau bị kéo cao, bạn có thể nhờ thợ kiểm tra chiều dài dây. Tiếp đó hãy mang giày. Chỉ cần nâng cạp một chút, nếp gấp của ống quần trên mu giày có thể đã mất đi."]
    ],
    related: ["/du-an/ben-trong-cap-quan-tay/", "/cam-nang-may-do/chon-cap-va-ly-quan-tay/", "/cam-nang-may-do/chon-do-dai-lai-quan-tay/", "/dich-vu/quan-tay-may-do/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-khoac-mau-cat-tui-dap/quan-ngan-va-quan-dai/quan-short-xep-ly-va-cap-nhun/",
    section: "shirts-and-trousers",
    labels: ["Pleated shorts and silk shorts with a gathered waist", "Quần short xếp ly và quần short lụa cạp nhún"],
    title: "Pleated Shorts and Gathered Silk Satin Shorts | S.T Tailor",
    description: "Compare the waistband, pleats and turn-ups on sand shorts with the gathered waist and floral hem of a mulberry silk satin pair at S.T Tailor.",
    summary: [
      "The sand shorts have a button at the waist and a broad turn-up at each hem. On the purple silk satin pair, the cloth gathers around a drawstring and opens out to reveal the floral print.",
      "Quần short màu cát có khuy ở cạp và gấu lật bản rộng ở hai ống. Trên chiếc quần short lụa satin màu tím, vải nhún quanh dây rút ở cạp rồi xòe dần, để lộ họa tiết hoa."
    ],
    views: [
      ["ao-khoac-cat-quan-ngan-va-quan-dai", "/media/2026/12/st-tailor-sand-jacket-cuffed-shorts.webp"],
      ["trang-phuc-lua-satin-hoa-tiet", "mulberry-satin-silk-purple-shirt-and-shorts"],
      ["so-mi-xanh-nhat-tay-ngan", "light-blue-short-sleeve-shirt-right-profile"]
    ],
    details: [
      ["Pleats beneath a jacket", "Ly quần bên dưới áo khoác",
        "On the sand pair, the first fold starts just below a belt loop. Try the shorts with your shirt tucked in. Sit down and watch the pleat open over the thigh. When you stand, see whether it settles back into place without a tug at the waistband.",
        "Trên quần màu cát, nếp ly đầu tiên bắt đầu ngay dưới đỉa quần. Hãy thử sơ vin rồi ngồi xuống để xem nếp ly mở ra trên đùi. Khi đứng lên, hãy để ý xem ly có tự khép lại hay bạn phải kéo chỉnh cạp quần."],
      ["Where the flowers fall", "Vị trí hoa trên ống quần",
        "Each leg of the silk shorts shows a different part of the print. Before choosing the length, fold the sample up to the proposed hem. Then lay the shirt across the waistband at the height you wear it. The space between the two hems is where the flowers will show.",
        "Hai ống quần lụa để lộ hai phần khác nhau của hoa văn. Trước khi chọn chiều dài, hãy gấp vải mẫu đến vị trí lai dự kiến. Sau đó đặt sơ mi lên cạp quần sao cho lai áo ngang tầm bạn thường mặc. Phần hoa nằm giữa lai áo và lai quần sẽ hiện ra khi bạn mặc cả bộ."]
    ],
    related: ["/san-pham/trang-phuc-lua-satin-hoa-tiet/bo-so-mi-quan-short-hoa-tim/", "/san-pham/so-mi-xanh-nhat-tay-ngan/phoi-quan-short-va-quan-dai/", "/chon-vai-may-do/lua-satin-to-tam/"]
  }),
  illustratedStudy({
    route: "/du-an/phoi-khan-tui-nguc/khan-den-va-khan-trang-tren-ao-toi-mau/",
    section: "craft-and-style",
    labels: ["Black and white pocket squares on dark jackets", "Khăn túi ngực đen và trắng trên áo khoác tối màu"],
    title: "Black or White Pocket Square with a Dark Jacket | S.T Tailor",
    description: "Compare a black pocket square on a dinner jacket with a white fold on a navy suit. Try each under evening light with your shirt and tie.",
    summary: [
      "On the black dinner jacket, light catches the raised edges of the pocket square. On the navy suit, a single white fold stands out from across the room. Each draws the eye to a different detail.",
      "Trên áo lễ phục đen, ánh sáng bắt vào các nếp khăn nhô lên ở túi ngực. Với bộ suit navy, chỉ một nếp khăn trắng cũng đủ nổi bật khi nhìn từ xa. Mỗi cách gấp làm rõ một chi tiết khác nhau."
    ],
    views: [
      ["mang-set-trang-va-ao-khoac-den", "/media/2026/12/st-tailor-black-evening-jacket-pocket-square-on-rail.webp"],
      ["so-mi-hoa-va-ca-vat-soc", "/media/2026/12/st-tailor-navy-striped-tie-and-white-pocket-square.webp"],
      ["khan-tui-nguc-va-lop-lot-den", "/media/2026/12/st-tailor-tonal-pocket-square-and-satin-welt-on-dinner-jacket.webp"]
    ],
    details: [
      ["A dark fold under evening light", "Nếp khăn đen dưới ánh đèn buổi tối",
        "The satin edge of the pocket makes a pale line below the black folds. At a fitting, turn a little towards the light, then away. If the folds disappear against the lapel, separate the tips slightly so the light can fall between them.",
        "Viền satin ở miệng túi tạo một vệt sáng dưới các nếp khăn đen. Khi thử áo, hãy xoay nhẹ về phía đèn rồi xoay ngược lại. Nếu các nếp khăn chìm vào màu ve áo, hãy tách hai góc khăn ra một chút để ánh sáng lọt vào giữa."],
      ["A white edge beside a striped tie", "Mép khăn trắng cạnh cà vạt sọc",
        "In the portrait, the white fold follows the slope of the breast pocket and picks up the pale stripes in the tie. Try folding the square to the width of your own pocket, then tuck it in until only a slim edge shows. Check it in a photograph taken from the front.",
        "Trong ảnh chân dung, nếp khăn trắng nghiêng theo miệng túi ngực và cùng tông với các đường sọc sáng trên cà vạt. Hãy gấp khăn vừa với bề ngang miệng túi rồi đặt vào sao cho chỉ lộ một đường trắng mảnh. Bạn có thể chụp chính diện để xem lại cách phối."]
    ],
    related: ["/du-an/phoi-khan-tui-nguc/", "/cam-nang-may-do/trang-phuc-black-tie/", "/cam-nang-may-do/phu-kien-cho-suit/", "/san-pham/tuxedo-den-ve-sam/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-so-mi-nu-dang-dai-mau-nga/thu-khan-voi-co-ao-ban-rong/",
    section: "womenswear",
    labels: ["A scarf under a wide shirt collar", "Thử khăn quàng với cổ sơ mi bản rộng"],
    title: "Wearing a Scarf with a Wide Shirt Collar | S.T Tailor",
    description: "See the back and side of a long ivory shirt at a fitting. Use the collar fold and shoulder seam to position a scarf and check the knot when seated.",
    summary: [
      "In the mirror, a client spreads the collar of her long ivory shirt across the back of her neck. Folded down, the edge sits just above the shoulder yoke. Start with that view when trying a scarf under a broad collar.",
      "Trước gương, khách dùng hai tay trải cổ chiếc sơ mi dài màu ngà ra sau gáy. Khi bẻ xuống, mép cổ nằm ngay trên đường ráp cầu vai. Bạn có thể soi từ góc này khi thử quàng khăn dưới cổ áo bản rộng."
    ],
    views: [
      ["thu-ao-so-mi-dang-dai", "/media/2026/12/st-tailor-spreading-the-ivory-collar-at-the-mirror.webp", "/media/2026/12/st-tailor-ivory-shirt-collar-folded-down-at-the-mirror.webp"],
      ["ao-so-mi-nu-dang-dai-mau-nga", "/media/2026/12/st-tailor-ivory-shirt-collar-and-cuffs-in-profile.webp"]
    ],
    details: [
      ["A narrow fold at the nape", "Gấp khăn thành dải hẹp sau gáy",
        "Lift the collar and lay the middle of your scarf along the fold. Turn the collar down and compare its edge with the seam across the shoulders. If the back of the collar rolls up, try spreading the layers of the scarf flatter at the nape.",
        "Dựng cổ áo lên và đặt phần giữa khăn dọc theo đường bẻ cổ. Bẻ cổ xuống rồi so vị trí mép cổ với đường may ngang vai. Nếu cổ áo sau gáy bị cuộn lên, hãy thử dàn các lớp khăn cho phẳng hơn."],
      ["Where the knot sits", "Vị trí nút thắt",
        "Tie a loose knot between the collar points. Sit down and look towards your lap. If the knot touches your chin, move it a little lower. Check in the mirror whether one point has slipped under the scarf as you moved.",
        "Thắt hờ một nút giữa hai đầu lá cổ. Ngồi xuống và cúi nhìn về phía đầu gối. Nếu nút thắt chạm cằm, hãy hạ nút xuống một chút. Soi gương để xem khi bạn cử động có đầu lá cổ nào bị luồn vào dưới khăn không."]
    ],
    related: ["/cam-nang-may-do/chon-co-ao-so-mi/", "/dich-vu/trang-phuc-nu/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/thu-ao-cho-nguoi-phat-bieu/tui-trong-dung-the-ghi-chu/",
    section: "fittings",
    labels: ["An inside pocket for a speaker’s cue cards", "Túi trong áo khoác để đựng thẻ ghi chú khi phát biểu"],
    title: "A Jacket Pocket for Conference Cue Cards | S.T Tailor",
    description: "Bring a set of blank cue cards to your jacket fitting. Check the pocket opening, how far the cards sit inside and whether you can take them out with one hand.",
    summary: [
      "Against the gold lining of this navy jacket, the dark edges of the inside pockets are easy to see. If you speak from cards, bring a blank set the size and thickness of the one you use on stage.",
      "Trên nền lót vàng của chiếc áo khoác xanh navy, hai mép túi trong màu sẫm hiện rõ. Nếu thường phát biểu theo thẻ ghi chú, bạn hãy mang đến buổi thử một xấp thẻ trắng cùng khổ và độ dày với xấp thẻ sẽ dùng."
    ],
    views: [
      ["ao-khoac-navy-lot-vang", "navy-jacket-gold-lining-inner-pockets", "navy-jacket-open-gold-lining"],
      ["ao-khoac-xam-bac-mat-trong-lot-hoa", "silver-grey-floral-jacket-inside-pocket-and-label"]
    ],
    details: [
      ["Which hand holds the microphone?", "Bạn cầm micro tay nào?",
        "Hold a microphone or a rolled programme in that hand. Use the other to slip the cards into the jacket. Try both sides before we mark the pocket position. If you have to lift your shoulder to reach the opening, ask us to try it a little lower.",
        "Hãy cầm micro hoặc tờ chương trình cuộn lại bằng tay đó. Dùng tay còn lại cất thẻ vào túi trong. Thử cả hai bên trước khi thợ may lấy dấu miệng túi. Nếu phải nhấc vai mới đưa được tay vào túi, bạn có thể nhờ thợ hạ vị trí xuống một chút."],
      ["Take out the whole set", "Lấy cả xấp thẻ ra",
        "A single card can slide past a fastening that catches a thicker stack. The grey jacket shows a button at the pocket opening. Try taking the full set out while seated, then stand and put it back. Leave enough of the top edge within reach to lift the cards without bending a corner.",
        "Một tấm thẻ mỏng có thể lọt qua khuy cài nhưng cả xấp lại dễ vướng. Ở chiếc áo khoác xám, bạn có thể thấy khuy ngay miệng túi. Hãy ngồi lấy cả xấp ra rồi đứng lên cất lại. Chọn độ sâu vừa đủ để bạn nắm được mép trên mà không làm gập góc thẻ."]
    ],
    related: ["/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/thu-ao-cho-nguoi-phat-bieu/", "/cam-nang-may-do/chon-tui-ao-khoac/", "/cham-soc-khach-hang/thay-doi-chi-tiet-don-may/doi-lop-lot-va-tui-trong/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-xanh-xam-nep-mo/xan-tay-ao-den-cang-tay/",
    section: "shirts-and-trousers",
    labels: ["Rolling a shirt sleeve to the forearm", "Xắn tay sơ mi đến cẳng tay"],
    title: "Shirt Cuffs and Sleeve Rolls at a Fitting | S.T Tailor",
    description: "Compare cuffs on sage and crimson shirts. See where the sleeve opening ends, try a loose roll at the forearm and check the fit with your elbow bent.",
    summary: [
      "A pointed strip of cloth finishes the sleeve opening above this sage-green cuff. The crimson shirt has a broad band at the wrist. Turn each cuff back once and the depth of that band sets the height of the first fold.",
      "Trên chiếc sơ mi xanh xám, nẹp xẻ tay có đầu nhọn nằm ngay phía trên măng sét. Măng sét của sơ mi đỏ thẫm có bản rộng. Khi bạn lật măng sét lên một lần, bề rộng ấy quyết định độ cao của nếp xắn đầu tiên."
    ],
    views: [
      ["so-mi-xanh-xam-nep-mo", "/media/2026/12/st-tailor-sage-shirt-cuff-and-curved-hem.webp"],
      ["xe-tay-va-duong-suon", "/media/2026/12/st-tailor-sage-shirt-pointed-sleeve-placket.webp"],
      ["co-ao-mang-set-va-hoa-tiet-do-tham", "/media/2026/12/st-tailor-crimson-cuff-and-hem.webp"]
    ],
    details: [
      ["Find the end of the opening", "Tìm điểm cuối đường xẻ",
        "Undo the cuff and any small button above it. Turn the cuff back and run a finger along the opening to the short line of stitches at the top. If that point pulls when you fold again, stop there and show the tailor where the cloth feels tight.",
        "Mở khuy măng sét và khuy nhỏ phía trên nếu có. Lật măng sét lên rồi lần theo đường xẻ đến đoạn chỉ ngang ngắn ở đầu nẹp. Nếu chỗ này bị kéo căng khi bạn xắn thêm một nếp, hãy dừng lại và chỉ cho thợ may xem."],
      ["Try the height you wear at work", "Thử xắn đến vị trí quen thuộc khi làm việc",
        "Rest your forearms on a desk, then reach for something on the far side. A roll that feels comfortable with your arms down can press against the forearm as you bend it. Tell us where you like the fold to sit so we can check sleeve width at that point.",
        "Đặt hai cẳng tay lên bàn rồi với lấy một món đồ ở phía bên kia. Nếp xắn có thể vừa khi bạn buông tay nhưng lại bó vào cẳng tay khi gập khuỷu. Hãy cho nhà may biết bạn thường xắn đến đâu để thợ kiểm tra độ rộng tay áo ngay tại đó."]
    ],
    related: ["/cam-nang-may-do/chon-mang-set-so-mi/", "/cam-nang-may-do/kiem-tra-phom-so-mi/", "/dich-vu/so-mi-may-do/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-khong-tay-sang-mau-hoa-tiet-nho/thu-co-dung-voi-ao-khoac/",
    section: "womenswear",
    labels: ["A sleeveless top under a jacket", "Thử áo không tay cổ đứng bên trong áo khoác"],
    title: "An Ivory Sleeveless Top Under a Tailored Jacket | S.T Tailor",
    description: "See the low stand collar and raised motifs on an ivory top. At a fitting, check how the collar sits between the lapels and how the armhole lies under a jacket.",
    summary: [
      "A row of small raised motifs catches the light on this ivory top. Under an open jacket, only a narrow panel of the pattern may show. Its width changes with the cut of the lapels.",
      "Một hàng họa tiết nổi li ti bắt sáng trên nền áo màu ngà. Khi khoác thêm áo và để mở vạt, bạn có thể chỉ thấy một dải hoa văn hẹp. Dải này rộng hay hẹp còn tùy vào cách cắt ve áo khoác."
    ],
    views: [
      ["co-dung-va-hoa-tiet-mau-nga", "/media/2026/12/st-tailor-ivory-sleeveless-tonal-motifs.webp", "/media/2026/12/st-tailor-ivory-sleeveless-stand-collar-in-window.webp"],
      ["dam-mau-dao-va-ao-khoac-xam", "/media/2026/12/st-tailor-longline-grey-jacket-armhole-and-waist.webp"]
    ],
    details: [
      ["Check the two collars at the nape", "Xem hai lớp cổ áo sau gáy",
        "Try the top on its own and turn your head to each side. Put on the jacket and repeat the movement. Ask for a second mirror so you can see whether the low ivory band still lies flat or folds under the jacket collar.",
        "Hãy mặc riêng áo màu ngà rồi quay đầu sang hai bên. Khoác thêm áo ngoài và làm lại động tác đó. Nhờ thợ may đặt thêm một chiếc gương để bạn nhìn rõ phần cổ đứng thấp sau gáy còn nằm phẳng hay bị gập dưới cổ áo khoác."],
      ["Take the jacket off again", "Thử cởi áo khoác",
        "The close view of the grey jacket shows the seam below the armhole. At the fitting, reach forward with both layers on, then slip off the jacket. If the edge of the sleeveless top has turned out or lifted, show us where it caught before smoothing it down.",
        "Ảnh cận chiếc áo khoác xám cho thấy đường may phía dưới vòng nách. Khi mặc cả hai lớp, bạn hãy đưa tay ra trước rồi cởi áo khoác. Nếu mép nách áo trong bị lật ra hoặc kéo lên, hãy chỉ cho thợ may chỗ bị vướng trước khi vuốt phẳng lại."]
    ],
    related: ["/san-pham/ao-khong-tay-sang-mau-hoa-tiet-nho/", "/san-pham/ao-khoac-xam-dang-dai/", "/dich-vu/trang-phuc-nu/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-ghi-le-den-hoa-tiet-nho/phoi-voi-so-mi-xep-ly/",
    section: "suits-and-jackets",
    labels: ["A patterned waistcoat with a pleated shirt", "Phối ghi-lê họa tiết với sơ mi xếp ly"],
    title: "Pairing a Black Waistcoat with a Pleated Shirt | S.T Tailor",
    description: "Compare the curved lapels of a black waistcoat with the fine pleats on a white dress shirt. See how to frame the pleats when fitting both pieces together.",
    summary: [
      "The black waistcoat has a tiny repeating pattern right up to its curved lapels. On the white dress shirt, the pleats run in straight lines. Try the two together and see how many pleats remain in view on either side of the buttons.",
      "Họa tiết nhỏ trên ghi-lê đen chạy đến tận mép ve cong. Trên sơ mi lễ phục trắng, các nếp ly lại chạy thẳng. Khi thử hai món cùng nhau, bạn hãy xem hai bên hàng khuy còn lộ ra bao nhiêu nếp ly."
    ],
    views: [
      ["ao-ghi-le-den-hoa-tiet-nho", "/media/2026/12/st-tailor-black-patterned-waistcoat-opening.webp", "/media/2026/12/st-tailor-black-patterned-waistcoat-lapel-and-welt.webp"],
      ["mang-set-trang-va-ao-khoac-den", "/media/2026/12/st-tailor-white-dress-shirt-collar-and-pleats.webp"]
    ],
    details: [
      ["Start with the shirt front", "Chỉnh thân trước sơ mi",
        "Tuck the shirt in and straighten the row of buttons. Fasten the waistcoat and follow the outermost visible pleat on each side down towards the waist. If one side disappears sooner, check whether the shirt has twisted before changing the waistcoat.",
        "Sơ vin và chỉnh cho hàng khuy nằm thẳng. Cài ghi-lê rồi nhìn dọc nếp ly ngoài cùng còn thấy ở mỗi bên, từ trên xuống eo. Nếu một bên khuất sớm hơn, hãy xem sơ mi có bị xoay lệch không trước khi chỉnh ghi-lê."],
      ["Look along the curve while seated", "Quan sát đường cong của ve khi ngồi",
        "Sit as you would at dinner and reach for a glass. Where a lapel crosses the pleats, the edge can lift over the ridges. Let the tailor see the spot from the side. A small change in the opening may leave the pleats lying flatter.",
        "Hãy ngồi như khi dự tiệc và đưa tay lấy ly nước. Ở chỗ ve ghi-lê chạm các nếp ly, mép ve có thể nhô lên theo gờ vải. Bạn có thể nhờ thợ may nhìn từ bên cạnh và chỉnh nhẹ độ mở của ve để xem các nếp ly có nằm phẳng hơn không."]
    ],
    related: ["/san-pham/so-mi-le-phuc-xep-ly/", "/cam-nang-may-do/thu-ao-ghi-le/", "/san-pham/so-mi-le-phuc-xep-ly/mang-xep-ly-va-phu-kien-eo/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-vien-vai/thu-hoa-tiet-lot-quanh-tui-trong/",
    section: "craft-and-style",
    labels: ["Placing a lining motif around an inside pocket", "Canh họa tiết vải lót quanh túi trong"],
    title: "Choosing a Patterned Jacket Lining Around a Pocket | S.T Tailor",
    description: "See a bird motif above a black pocket welt and compare it with smaller repeats. Use a paper template to preview a patterned jacket lining before cutting.",
    summary: [
      "A bird spreads its wings between the S.T Tailor label and the dark pocket edge on this crimson lining. A few centimetres higher or lower and the same bird might disappear behind the label or the pocket.",
      "Trên nền lót đỏ thẫm, một cánh chim dang rộng giữa nhãn S.T Tailor và mép túi màu đen. Chỉ cần dịch họa tiết lên hoặc xuống vài xăng-ti-mét, nhãn áo hoặc miệng túi có thể che mất cánh chim."
    ],
    views: [
      ["nhan-vai-vitale-barberis-canonico", "/media/2026/12/st-tailor-red-bird-lining-with-lower-pocket.webp"],
      ["vien-tui-tren-hai-nen-lot", "/media/2026/12/st-tailor-crane-lining-and-red-welt-beside-canonico-label.webp"],
      ["so-hoa-tiet-tren-cuon-vai", "/media/2026/12/st-tailor-fabric-rolls-repeating-medallions.webp"]
    ],
    details: [
      ["Mark the pocket on paper", "Ướm miệng túi bằng giấy",
        "The opposite side of the jacket has a red pocket edge near the Vitale Barberis Canonico label. To try a new lining, lay a strip of paper the width of the pocket across the cloth. A second piece of paper can stand in for the label. Slide the cloth beneath both until you find a detail you want to keep in view.",
        "Ở vạt áo bên kia, miệng túi màu đỏ nằm gần nhãn Vitale Barberis Canonico. Khi chọn vải lót, hãy đặt một dải giấy dài bằng miệng túi lên vải. Dùng thêm một mảnh giấy bằng nhãn áo rồi dịch vải bên dưới đến khi thấy rõ chi tiết bạn muốn giữ lại."],
      ["Check the next repeat", "Tìm họa tiết lặp lại kế tiếp",
        "On the rolls with small medallions, another complete motif lies close by. With a large bird, it may be much farther away. If you want a particular motif on both fronts, ask the tailor to check the cloth needed for the pair before ordering the lining.",
        "Trên các cuộn vải có hoa văn tròn nhỏ, chỉ cách một đoạn ngắn là có thêm một hình trọn vẹn. Với họa tiết chim lớn, khoảng cách ấy có thể dài hơn nhiều. Nếu muốn cả hai vạt đều có một hình cụ thể, hãy nhờ thợ tính lượng vải cho hai bên trước khi đặt vải lót."]
    ],
    related: ["/du-an/thu-vien-vai/", "/cam-nang-may-do/chon-lot-ao-khoac/", "/cham-soc-khach-hang/thay-doi-chi-tiet-don-may/doi-lop-lot-va-tui-trong/"]
  }),
  illustratedStudy({
    route: "/san-pham/dam-mau-dao-theu-la/thu-day-chuyen-voi-co-dam/",
    section: "womenswear",
    labels: ["A necklace with a round or asymmetric neckline", "Phối dây chuyền với cổ tròn hoặc cổ lệch vai"],
    title: "Fitting a Neckline to a Favourite Necklace | S.T Tailor",
    description: "Compare an ivory top with a peach embroidered dress. See where to try a pendant, how to judge chain length and where the clasp meets a back zip.",
    summary: [
      "On the ivory top, the cloth sweeps up to one shoulder. On the peach dress, a cluster of embroidered leaves reaches the collarbone. Bring your necklace to the fitting so we can mark the neckline around it.",
      "Ở mẫu áo màu ngà, nếp vải chạy chéo lên một bên vai. Trên đầm màu đào, nhánh lá thêu vươn tới gần xương quai xanh. Bạn hãy mang theo dây chuyền để thợ may lấy dấu đường cổ khi bạn đeo thử."
    ],
    views: [
      ["duong-co-lech-vai", "/media/2026/12/st-tailor-ivory-draped-neckline-and-one-covered-shoulder.webp", "/media/2026/12/st-tailor-off-shoulder-ivory-top-as-the-client-steps.webp"],
      ["co-tron-va-khoa-keo-sau", "/media/2026/12/st-tailor-peach-dress-embroidered-round-neck.webp", "/media/2026/12/st-tailor-peach-dress-zip-at-back-neckline.webp"]
    ],
    details: [
      ["Where the pendant comes to rest", "Vị trí mặt dây chuyền",
        "With a diagonal neckline, a pendant can slip behind the higher fold as you turn. Try a shorter length, then look over each shoulder. If you like the chain at its usual length, ask to see the neckline pinned a little lower on the high side.",
        "Với cổ áo lệch vai, mặt dây có thể khuất sau nếp vải bên vai cao khi bạn xoay người. Hãy thử cài dây ngắn hơn rồi ngoái nhìn qua từng vai. Nếu muốn giữ độ dài thường đeo, bạn có thể nhờ thợ ghim thử mép cổ bên cao xuống một chút."],
      ["Check the clasp at the nape", "Xem khóa dây chuyền ở sau gáy",
        "On the peach dress, the zip ends at the centre of the back neckline. Fasten the dress first, then put on the necklace. If the loose end of an adjustable chain catches on the zip pull, try another link and check the pendant against the embroidery again.",
        "Khóa kéo của đầm màu đào kết thúc ở giữa cổ sau. Hãy kéo khóa đầm rồi đeo dây chuyền. Nếu đoạn dây thừa vướng vào đầu khóa kéo, hãy thử cài sang mắt khác rồi xem lại vị trí mặt dây so với nhánh lá thêu."]
    ],
    related: ["/san-pham/dam-mau-dao-theu-la/", "/cam-nang-may-do/thu-dam-va-chan-vay/", "/dich-vu/trang-phuc-nu/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-ao-khoac-tu-dung-den-ngoi/thu-ao-voi-hop-kinh/",
    section: "fittings",
    labels: ["A jacket pocket for reading glasses", "Túi trong áo khoác để đựng kính đọc sách"],
    title: "Fitting a Jacket Pocket for a Glasses Case | S.T Tailor",
    description: "Bring your glasses case to a jacket fitting. Check the width and depth of the inside pocket, then try reaching for the case while seated at a table.",
    summary: [
      "If you switch between reading notes and looking across a conference table, try taking your glasses out with one hand. In these navy jackets, a strip of patterned cloth marks the opening of the inside pocket.",
      "Trong cuộc họp, có lúc bạn cần đeo kính để đọc tài liệu rồi lại tháo kính khi trao đổi với người ngồi đối diện. Hãy thử lấy kính bằng một tay. Trên các mẫu áo khoác navy này, dải vải hoa văn giúp bạn nhận ra miệng túi trong."
    ],
    views: [
      ["thu-mieng-tui-trong", "/media/2026/12/st-tailor-checking-the-striped-inside-pocket.webp", "/media/2026/12/st-tailor-patterned-welt-below-inner-lapel.webp"],
      ["tui-trong-va-khuy-tay", "blue-lining-welt-and-inside-tag", "blue-lined-jacket-open-white-shirt"],
      ["ao-khoac-tu-dung-den-ngoi", "navy-blazer-seated-with-cloth-at-table"]
    ],
    details: [
      ["Can the case clear the opening?", "Hộp kính có lọt qua miệng túi không?",
        "Slide the closed case into the pocket, hinge and all. If the corners catch at the striped edge, show the tailor where. A wider opening can help here. If the case slips in easily but sticks out at the top, check the depth of the pocket bag instead.",
        "Hãy đóng hộp kính rồi cho cả phần bản lề vào túi. Nếu góc hộp mắc ở đường viền sọc, hãy chỉ cho thợ xem chỗ vướng để cân nhắc nới miệng túi. Nếu hộp lọt qua dễ dàng nhưng vẫn nhô lên, hãy kiểm tra độ sâu của lòng túi."],
      ["Which hand holds your notes?", "Bạn cầm tài liệu bằng tay nào?",
        "Sit at a table with your notes in one hand. Reach across with the other and take out the case. If you have to lift your elbow into the next chair, try the opposite pocket or ask the tailor to pin a sample opening a little farther forward.",
        "Bạn hãy ngồi vào bàn, một tay cầm tài liệu, tay kia đưa chéo qua ngực để lấy hộp kính. Nếu phải dang khuỷu tay sang chỗ người ngồi cạnh, hãy thử túi bên kia hoặc nhờ thợ ghim thử miệng túi gần mép vạt hơn."]
    ],
    related: ["/du-an/trang-phuc-hoi-nghi/", "/cam-nang-may-do/chon-tui-ao-khoac/", "/cham-soc-khach-hang/thay-doi-chi-tiet-don-may/doi-lop-lot-va-tui-trong/"]
  }),
  illustratedStudy({
    route: "/du-an/phoi-ca-vat-hoa-tiet/ca-vat-ky-niem-trong-le-cuoi/",
    section: "craft-and-style",
    labels: ["Wearing a family tie at your wedding", "Đeo cà vạt kỷ niệm của gia đình trong ngày cưới"],
    title: "A Wedding Shirt for a Family Tie | S.T Tailor",
    description: "Choose a shirt collar around the tie you plan to wear at your wedding. Compare two knots and check where a favourite motif will sit in a close portrait.",
    summary: [
      "A tie passed down through the family can be the first piece you choose for a wedding suit. Bring it along before you settle on the shirt collar. In the showroom, we start by tying the knot against a shirt.",
      "Chiếc cà vạt người thân trao lại có thể là món đầu tiên bạn chọn cho bộ suit cưới. Hãy mang theo trước khi quyết định kiểu cổ sơ mi. Tại nhà may, chúng tôi bắt đầu bằng cách thắt thử cà vạt trên áo."
    ],
    views: [
      ["phoi-ca-vat-hoa-tiet", "geometric-tie-setting-the-knot", "geometric-tie-side-of-lapel"],
      ["cham-bi-xanh-va-hoa-tiet-hinh-hoc", "/media/2026/12/st-tailor-pale-blue-dotted-tie-and-lilac-button-down-collar.webp", "/media/2026/12/st-tailor-geometric-tie-points-between-navy-jacket-fronts.webp"],
      ["mat-sau-ca-vat-hinh-hoc", "/media/2026/12/st-tailor-geometric-tie-reverse-on-navy-jacket.webp"]
    ],
    details: [
      ["Keep one knot for both collars", "Giữ cùng một kiểu thắt khi thử hai cổ áo",
        "Notice how the lilac collar points frame the dotted tie. Try your own tie with two collar samples, keeping the knot the same size. If the knot pushes both points up, try a wider spread. If you prefer a close collar, compare a smaller knot before choosing.",
        "Hai đầu lá cổ áo tím nhạt ôm lấy cà vạt chấm bi. Hãy thử cà vạt của bạn với hai mẫu cổ áo và giữ nguyên kích thước nút thắt. Nếu nút thắt đẩy hai đầu lá cổ lên, hãy thử cổ mở rộng hơn. Nếu thích cổ hẹp, bạn có thể thử lại với nút thắt nhỏ hơn."],
      ["A portrait from the chest up", "Khi chụp chân dung từ ngực trở lên",
        "Only a few rows of the geometric pattern show between these navy lapels. If a particular stripe or emblem matters to you, look at it in a close photograph. Try a second knot to shift the pattern, then open the jacket to check where both ends fall.",
        "Giữa hai ve áo navy chỉ lộ vài hàng họa tiết hình học. Nếu muốn thấy rõ một đường sọc hay biểu tượng có ý nghĩa với gia đình, hãy chụp thử ảnh cận. Đổi kiểu thắt để dịch vị trí họa tiết rồi mở vạt áo khoác xem hai đầu cà vạt dài đến đâu."]
    ],
    related: ["/cam-nang-may-do/chon-co-ao-so-mi/", "/cam-nang-may-do/chuan-bi-trang-phuc-cuoi/", "/du-an/khach-hang-quoc-te/ve-viet-nam-du-le-cuoi/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-so-mi-nu-dang-dai-mau-nga/mac-so-mi-dang-dai-nhu-ao-khoac/",
    section: "womenswear",
    labels: ["A long ivory shirt worn as a light layer", "Khoác sơ mi dáng dài màu ngà bên ngoài"],
    title: "A Long Ivory Shirt as a Light Overshirt | S.T Tailor",
    description: "See how the back pleat and long front edges of an ivory shirt move. Try it open over a sleeveless top or a dress and check how the two hems fall together.",
    summary: [
      "The back of this ivory shirt falls to mid-calf from a pleat between the shoulders. If you plan to wear it open over a dress, bring the dress to your fitting. The two layers need room to move past each other.",
      "Từ nếp ly giữa hai vai, thân sau sơ mi màu ngà buông dài đến bắp chân. Nếu muốn khoác sơ mi bên ngoài đầm và để mở vạt, hãy mang đầm đến thử để xem hai lớp vải có trượt nhẹ qua nhau khi bạn bước đi không."
    ],
    views: [
      ["ao-so-mi-nu-dang-dai-mau-nga", "/media/2026/12/st-tailor-long-ivory-shirt-full-length-in-the-fitting-room.webp"],
      ["cau-vai-va-ly-lung", "/media/2026/12/st-tailor-centre-pleat-at-the-ivory-shirt-yoke.webp", "/media/2026/12/st-tailor-ivory-shirt-back-pleat-as-the-wearer-turns.webp"],
      ["vat-ao-khi-xoay-nguoi", "/media/2026/12/st-tailor-front-edges-of-the-long-ivory-shirt-at-rest.webp", "/media/2026/12/st-tailor-ivory-shirt-hem-during-a-short-step.webp"]
    ],
    details: [
      ["Look behind the shoulders", "Quan sát phần lưng dưới vai",
        "The two edges of the pleat meet just below the seam across the back. Over a sleeveless top, look at how the fold hangs. Change into the dress and check again. A bow or a raised zip at the back can hold the pleat open even when your arms are at rest.",
        "Hai mép ly gặp nhau ngay dưới đường may ngang lưng. Hãy xem nếp ly buông thế nào khi bạn khoác sơ mi ngoài áo không tay, rồi thay đầm và nhìn lại. Nơ hoặc khóa kéo nổi ở lưng đầm có thể làm ly xòe ra ngay cả khi bạn buông tay."],
      ["Compare the hems as you walk", "So hai đường lai khi bước đi",
        "From the side, watch the edge of the dress as the shirt swings away from your legs. If the two hems catch, pin the shirt a little shorter and walk again. A small gap between the hems can leave a border of the dress in view all the way round.",
        "Đứng nghiêng trước gương để nhìn lai đầm khi vạt áo đung đưa theo bước chân. Nếu hai lai vướng nhau, hãy nhờ thợ ghim lai sơ mi ngắn lại một chút rồi bước thử. Khi lai áo cao hơn lai đầm một chút, một dải vải đầm sẽ lộ ra bên dưới vạt áo."]
    ],
    related: ["/cham-soc-khach-hang/tu-van-may-do-tu-xa/chon-trang-phuc-mau/", "/chon-vai-may-do/kiem-tra-do-xuyen-sang-cua-vai/", "/cam-nang-may-do/thu-dam-va-chan-vay/"]
  }),
  illustratedStudy({
    route: "/du-an/khach-hang-quoc-te/thu-suit-cho-dieu-nhay-dau-tien/",
    section: "client-work",
    labels: ["A wedding suit for the first dance", "Thử suit cưới cho điệu nhảy đầu tiên"],
    title: "Fitting a Wedding Suit for the First Dance | S.T Tailor",
    description: "Planning your first dance in a suit? See how to check the jacket at two fittings in Ho Chi Minh City, from an open armhole to the finished sleeve.",
    summary: [
      "If you are coming to Vietnam for your wedding, rehearse a few steps of your first dance at the fitting. Raising one arm for a turn can reveal a tight spot you never feel when standing for a portrait.",
      "Nếu về Việt Nam làm lễ cưới, bạn có thể tập vài bước của điệu nhảy đầu tiên ngay tại buổi thử đồ. Giơ một tay lên để xoay người sẽ giúp bạn nhận ra chỗ áo bị căng mà lúc đứng chụp ảnh bạn khó cảm thấy."
    ],
    views: [
      ["ao-khoac-tu-dung-den-ngoi", "navy-blazer-fitting-shoulder-in-profile", "navy-blazer-fitting-forward-reach"],
      ["than-ao-khi-dua-tay-ngang-nguc", "/media/2026/12/st-tailor-pinned-front-of-pale-grey-fitting-jacket.webp", "/media/2026/12/st-tailor-pale-grey-armhole-with-arm-across-chest.webp"],
      ["tay-ao-khi-co-khuyu", "/media/2026/12/st-tailor-navy-jacket-sleeve-at-rest-in-profile.webp", "/media/2026/12/st-tailor-navy-jacket-sleeve-with-elbow-bent.webp"]
    ],
    details: [
      ["Show the tailor your starting position", "Cho thợ may xem tư thế bắt đầu",
        "In the pale grey fitting, the peach shirt sleeve marks the edge of the unfinished armhole. At this stage, show the tailor how high you hold your partner’s hand and how far your other arm reaches around their back. Notice if the collar presses against one side of your neck.",
        "Ở buổi thử áo xám nhạt, tay áo màu đào bên trong giúp bạn thấy rõ mép vòng nách trước khi tra tay. Lúc này, hãy cho thợ xem bạn nâng tay người bạn đời lên cao đến đâu và vòng tay kia qua lưng người ấy thế nào. Để ý xem cổ áo có tì vào một bên cổ không."],
      ["Repeat the turn with the sleeves in", "Thử lại động tác xoay sau khi tra tay áo",
        "The navy blazer shows how the sleeve folds as the elbow bends. Once your own sleeves are in, try the turn slowly in your wedding shoes. Lower your arms and pause. If the front stays higher on one side, let the tailor see it before you straighten the jacket.",
        "Trên chiếc blazer navy, tay áo xếp nếp khi khách gập khuỷu tay. Khi áo của bạn đã tra tay, hãy mang giày cưới rồi xoay chậm một vòng. Hạ hai tay và dừng lại. Nếu một bên vạt trước vẫn bị kéo lên, hãy để thợ xem trước khi bạn chỉnh áo."]
    ],
    related: ["/du-an/khach-hang-quoc-te/ve-viet-nam-du-le-cuoi/", "/cam-nang-may-do/chuan-bi-trang-phuc-cuoi/mot-bo-suit-hai-cach-phoi/", "/dich-vu/le-phuc-cuoi/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-do-tham-hoa-tiet/thay-ao-sau-khi-lam-toc/",
    section: "shirts-and-trousers",
    labels: ["Changing shirts after hair and make-up", "Thay sơ mi sau khi làm tóc và trang điểm"],
    title: "A Button-Front Shirt for Getting Ready | S.T Tailor",
    description: "Getting ready for a wedding or performance? Compare a crimson button-front shirt with a sage pullover and see where an ivory collar sits below a hair clip.",
    summary: [
      "If your hair appointment comes before you change for the evening, choose a shirt you can slip off your shoulders. The small red buttons on this shirt run all the way down the front.",
      "Nếu làm tóc trước khi thay đồ đi tiệc, bạn hãy chọn sơ mi có thể cởi từng bên vai. Ở mẫu áo đỏ thẫm này, hàng khuy nhỏ chạy dọc thân trước."
    ],
    views: [
      ["so-mi-do-tham-hoa-tiet", "/media/2026/12/st-tailor-crimson-shirt-three-quarter.webp"],
      ["than-ao-duoi-nep-so-mi", "/media/2026/12/st-tailor-crimson-shirt-cuff-at-patterned-hem.webp", "/media/2026/12/st-tailor-sage-shirt-front-below-short-placket.webp"],
      ["nang-va-tha-vai-ao", "/media/2026/12/st-tailor-ivory-shirt-lifted-at-both-shoulders.webp", "/media/2026/12/st-tailor-ivory-shirt-shoulder-after-release.webp"]
    ],
    details: [
      ["Before a wedding or a performance", "Trước lễ cưới hoặc buổi diễn",
        "Undo the cuffs and all the front buttons of the crimson shirt. You can slip it off one shoulder at a time without passing the collar over your face. If the sage pullover is part of the final outfit, put it on before styling your hair.",
        "Với sơ mi đỏ thẫm, hãy mở hết khuy măng sét và hàng khuy trước. Như vậy, bạn có thể cởi áo từng bên vai mà không cần kéo cổ áo qua mặt. Nếu chọn sơ mi xanh xám chui đầu để dự tiệc hoặc biểu diễn, hãy mặc áo trước khi làm tóc."],
      ["Leave room below the hair clip", "Khoảng trống dưới kẹp tóc",
        "In the fitting room, a client wears her hair up above a wide ivory collar. Watch the edge of the collar as she lifts the shoulders of the shirt and lets them fall. Bring your clip to the fitting. Turn your head and look down to see if it catches the collar.",
        "Trong phòng thử, khách kẹp tóc cao phía trên cổ sơ mi màu ngà bản rộng. Hãy nhìn mép cổ áo sau gáy khi khách nhấc rồi thả hai vai áo. Bạn có thể mang kẹp tóc đến buổi thử, quay đầu rồi cúi xuống xem kẹp có vướng cổ áo không."]
    ],
    related: ["/san-pham/so-mi-xanh-xam-nep-mo/nep-mo-ngan/", "/cam-nang-may-do/chuan-bi-trang-phuc-cuoi/", "/bao-quan-giat-la/bao-quan-trang-phuc-san-khau/"]
  }),
  illustratedStudy({
    route: "/du-an/phoi-giay-voi-suit/chon-tat-khi-thu-quan-tay/",
    section: "client-work",
    labels: ["Socks with loafers and lace-ups", "Chọn tất cho giày lười và giày buộc dây"],
    title: "Choosing Socks for a Trouser Fitting | S.T Tailor",
    description: "Compare two seated portraits in pale trousers. See how much ankle shows above loafers and where the top of a dark sock falls when one leg crosses the other.",
    summary: [
      "In the ivory suit, the client leans forward with one foot drawn back towards the bench. We see a bare ankle above the loafer. In a second portrait, a strip of dark sock shows between cream trousers and brown lace-ups.",
      "Khách mặc suit màu ngà nghiêng người về trước, co một chân sát ghế. Phía trên giày lười là một khoảng cổ chân để trần. Trong bức ảnh khác, một đoạn tất sẫm màu lộ ra giữa ống quần màu kem và giày nâu buộc dây."
    ],
    views: [
      ["lai-quan-va-giay-luoi", "/media/2026/12/st-tailor-seated-ivory-jacket-and-trousers-in-profile.webp"],
      ["blazer-mau-man", "plum-blazer-seated-crossed-legs"],
      ["mu-giay-va-lai-quan", "/media/2026/12/st-tailor-brown-loafers-strap-and-heel.webp", "/media/2026/12/st-tailor-black-lace-ups-seen-from-above.webp"]
    ],
    details: [
      ["A no-show sock inside a loafer", "Tất ẩn trong giày lười",
        "In the showroom photographs, the brown loafer dips at the sides. The black shoe laces across the instep. For a bare ankle, try a no-show sock with your own loafers. Take a few steps and check whether its edge peeps out near the heel or along the sides.",
        "Trong ảnh chụp tại nhà may, miệng giày lười màu nâu cong xuống ở hai bên, còn dây giày đen vắt ngang mu bàn chân. Nếu muốn để lộ cổ chân, hãy thử tất ẩn với đôi giày lười của bạn. Đi vài bước rồi xem mép tất có lộ ở gót hoặc hai bên giày không."],
      ["When you cross your legs", "Khi ngồi bắt chéo chân",
        "In the green chair, the top of the sock comes into view below the raised trouser leg. If you prefer to keep the calf covered, try a longer sock while seated in the same position. You can compare the two lengths before changing the trouser hem.",
        "Khi khách ngồi bắt chéo chân trên ghế xanh, ống quần nâng lên để lộ mép trên của tất. Nếu muốn che kín bắp chân, bạn hãy ngồi cùng tư thế rồi thử đôi tất cao cổ hơn. So sánh hai độ dài của tất trước khi quyết định sửa lai quần."]
    ],
    related: ["/du-an/phoi-giay-voi-suit/", "/du-an/thu-ao-khoac-tu-dung-den-ngoi/gau-quan-khi-ngoi/", "/cam-nang-may-do/chon-do-dai-lai-quan-tay/"]
  }),
  illustratedStudy({
    route: "/san-pham/dam-mau-dao-theu-la/chon-ben-theu-khi-cam-tui-xach/",
    section: "womenswear",
    labels: ["Which side of a dress should carry the embroidery?", "Nên thêu họa tiết bên nào của đầm?"],
    title: "Choosing Where to Embroider a Peach Dress | S.T Tailor",
    description: "See the embroidered leaves on a peach dress and the swing of a handbag beside an ivory suit. Use the length of your bag strap to plan a motif on the skirt.",
    summary: [
      "On the peach dress, a spray of golden leaves runs down one side of the skirt. To choose a side for your own dress, bring the bag you expect to carry.",
      "Trên đầm màu đào, một cành lá vàng trải dọc một bên chân váy. Khi chọn bên thêu cho chiếc đầm của mình, bạn hãy mang theo chiếc túi định dùng."
    ],
    views: [
      ["dam-mau-dao-theu-la", "peach-dress-skirt-embroidery", "peach-dress-embroidered-leaves"],
      ["tui-xach-va-chieu-dai-tay-ao", "/media/2026/12/st-tailor-dark-handbag-beside-ivory-trousers-and-white-shoes.webp"]
    ],
    details: [
      ["Where the bag swings", "Túi đung đưa ngang đâu?",
        "In the outdoor portrait, a client carries a dark bag by its long handles. As she walks, it swings beside her knee. A clutch held against the hip would cover a different part of the same outfit.",
        "Trong ảnh chụp ngoài trời, vị khách mặc suit màu ngà xách một chiếc túi sẫm màu có quai dài. Mỗi bước đi, túi đung đưa ngang đầu gối. Cũng với bộ đồ ấy, một chiếc ví cầm tay đặt sát hông sẽ che một khoảng khác."],
      ["Try the branch on both sides", "Ướm cành lá ở cả hai bên",
        "Before we embroider the skirt, ask us to hold a paper outline of the branch against each side. Carry your bag in your usual hand and take a few steps. If you like the leaves on the same side as the bag, try moving the cluster a little towards the centre.",
        "Trước khi thêu, bạn có thể nhờ thợ ướm mẫu cành lá bằng giấy lần lượt lên hai bên chân váy. Hãy xách túi như thường ngày rồi đi vài bước. Nếu thích thêu cùng bên xách túi, bạn thử dịch chùm lá vào gần giữa thân váy một chút."]
    ],
    related: ["/san-pham/dam-mau-dao-theu-la/bo-cuc-hoa-tiet-theu/", "/cam-nang-may-do/thu-dam-va-chan-vay/", "/dich-vu/trang-phuc-nu/"]
  }),
  illustratedStudy({
    route: "/du-an/so-mi-xanh-o-liu-khi-mac/thu-dia-quan-voi-that-lung/",
    section: "client-work",
    labels: ["Fitting trousers to a favourite belt", "May đỉa quần vừa với thắt lưng thường dùng"],
    title: "Fitting Belt Loops on Tailored Trousers | S.T Tailor",
    description: "Compare the loops on charcoal trousers with a dark belt worn over ivory. Bring your belt to a fitting to check its width, the buckle and where the tip rests.",
    summary: [
      "A client wears a slim dark belt with an olive shirt and ivory trousers. On the charcoal pair, look at the three belt loops across the back. Would the tip of your belt slip through them easily?",
      "Khách phối thắt lưng sẫm màu bản nhỏ với sơ mi ô liu và quần màu ngà. Nhìn ba đỉa ở cạp sau của chiếc quần xám than, bạn thử hình dung đầu thắt lưng mình thường dùng có dễ luồn qua không."
    ],
    views: [
      ["tui-sau-va-cap-quan", "/media/2026/12/st-tailor-charcoal-trousers-rear-pocket-and-belt-loops.webp"],
      ["so-mi-xanh-o-liu-khi-mac", "olive-shirt-ivory-trousers-front", "olive-shirt-yoke-and-back-drape"]
    ],
    details: [
      ["Allow for the thickness of the tip", "Tính cả độ dày của đầu dây",
        "Bring the belt itself, especially if it has a metal tip or a raised stitched edge. We can wrap a strip of the trouser cloth around it and let you try sliding the tip through before deciding how much room to leave.",
        "Bạn hãy mang theo thắt lưng, nhất là loại có đầu dây bọc kim loại hoặc viền may nổi. Thợ có thể vòng một dải vải quần quanh dây để bạn thử luồn đầu dây qua rồi cùng chọn độ rộng của đỉa."],
      ["The first loop beside the buckle", "Đỉa đầu tiên bên cạnh khóa",
        "Tuck in your shirt and fasten the belt at the hole you normally use. Centre the buckle over the fly. If the free end barely reaches the first loop, show the tailor where you would like that loop to sit.",
        "Sơ vin rồi cài thắt lưng ở lỗ bạn thường dùng. Chỉnh mặt khóa ngay giữa cửa quần. Nếu đầu dây chỉ vừa chạm tới đỉa đầu tiên, hãy chỉ cho thợ vị trí bạn muốn đặt đỉa để giữ gọn phần dây thừa."]
    ],
    related: ["/san-pham/quan-tay-toi-mau/dai-chinh-cap/", "/cam-nang-may-do/chon-cap-va-ly-quan-tay/", "/dich-vu/quan-tay-may-do/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-vien-vai/vitale-barberis-canonico-perennial/thu-vai-soc-khi-hop-truc-tuyen/",
    section: "craft-and-style",
    labels: ["Pinstripes on a video call", "Sọc nhỏ trên màn hình họp trực tuyến"],
    title: "Choosing Suit and Shirt Stripes for Video Calls | S.T Tailor",
    description: "Compare navy pinstripes in the Vitale Barberis Canonico Perennial book with fine pink shirting. Try both patterns on camera before ordering a work suit.",
    summary: [
      "The pale lines on the navy sample are easy to count. On the pink shirt, several stripes fit across the width of a single button. If you often meet clients by video, see how both patterns look on your screen.",
      "Từng đường sọc sáng trên mẫu vải navy hiện lên rất rõ. Trên sơ mi hồng, chỉ trong bề ngang một chiếc khuy đã có vài đường sọc. Nếu thường gặp khách hàng qua video, bạn hãy xem thử cả hai kiểu sọc này trên màn hình."
    ],
    views: [
      ["vitale-barberis-canonico-perennial", "/media/2026/12/st-tailor-navy-and-grey-cloth-lifted-in-book.webp", "/media/2026/12/st-tailor-vitale-barberis-canonico-perennial-book.webp"],
      ["nep-khuy-va-soc-doc", "/media/2026/12/st-tailor-pale-button-on-fine-pink-stripes.webp"],
      ["ca-vat-hinh-hoc-tren-nen-soc-hong", "/media/2026/12/st-tailor-pink-shirt-sleeve-on-dress-form.webp"]
    ],
    details: [
      ["Start with the shirt you wear to meetings", "Bắt đầu với chiếc sơ mi bạn thường mặc khi họp",
        "In the wider photograph, the shirt looks almost plain beside the geometric tie. At a consultation, wear your own striped shirt and hold the navy sample from the Vitale Barberis Canonico Perennial book beside your collar. Fold one edge back to suggest a lapel.",
        "Trong ảnh chụp từ xa hơn, nền sơ mi trông gần như trơn bên cạnh cà vạt họa tiết hình học. Khi đến chọn vải, bạn hãy mặc sơ mi sọc của mình rồi đặt mẫu navy trong sổ Perennial của Vitale Barberis Canonico cạnh cổ áo. Gập chéo một mép vải để ướm thử dáng ve."],
      ["Check the view in a small window", "Xem thử trong khung hình nhỏ",
        "Open the camera preview on the device you use for calls. Try a small meeting window, then a full screen. If the lines seem to ripple as you move, keep the shirt in place and replace the pinstripe with a plain navy sample. Compare the two at your usual distance from the camera.",
        "Mở chế độ xem trước trên thiết bị bạn dùng để họp. Thử thu nhỏ cửa sổ rồi mở toàn màn hình. Nếu các đường sọc trông như gợn sóng khi bạn cử động, hãy giữ nguyên sơ mi và thay mẫu sọc bằng một mẫu navy trơn. So sánh hai cách phối ở khoảng cách bạn thường ngồi trước máy."]
    ],
    related: ["/du-an/thu-vien-vai/khoang-cach-giua-cac-soc-tren-ve-ao/", "/chon-vai-may-do/vai-len-y/", "/cam-nang-may-do/xay-dung-tu-do-cong-so/"]
  }),
  illustratedStudy({
    route: "/du-an/suit-ba-manh-xam-bac/thu-ao-khoac-voi-va-khong-co-ghi-le/",
    section: "client-work",
    labels: ["A silver-grey jacket with and without a waistcoat", "Thử áo khoác xám bạc khi có và không có ghi lê"],
    title: "Fitting a Jacket With and Without a Waistcoat | S.T Tailor",
    description: "Follow a silver-grey suit from a fitting over a peach polo to the full three-piece. See how to check the waist and lapels if you wear the jacket both ways.",
    summary: [
      "At the first fitting, the pale jacket closes over a peach polo. In the finished suit, a silver-grey waistcoat fills the space between the lapels, leaving just a little blue shirt in view.",
      "Ở lần thử đầu, khách cài áo khoác sáng màu bên ngoài áo polo màu đào. Khi mặc trọn bộ suit, chiếc ghi lê xám bạc nằm giữa hai ve áo, chỉ để lộ một phần nhỏ sơ mi xanh nhạt."
    ],
    views: [
      ["ghi-le-xam-bac-khi-mac", "silver-grey-waistcoat-front-fit-check"],
      ["lan-thu-ghi-le-dau", "silver-grey-waistcoat-peach-shirt-fitting"],
      ["suit-ba-manh-xam-bac", "silver-grey-three-piece-front"]
    ],
    details: [
      ["How the waistcoat buttons sit beneath the jacket", "Vị trí khuy ghi lê dưới vạt áo khoác",
        "Look just above the jacket button in the finished suit. You can still see a waistcoat button close to the lapel. At your fitting, fasten the waistcoat first. Close the jacket and run a hand down the front to feel where the buttons lie underneath.",
        "Trong ảnh chụp bộ suit hoàn thiện, ngay phía trên khuy áo khoác có một khuy ghi lê sát mép ve. Khi thử, bạn hãy cài ghi lê trước rồi cài áo khoác. Vuốt nhẹ dọc vạt áo để cảm nhận vị trí các khuy ở lớp bên trong."],
      ["On days without the waistcoat", "Khi mặc suit hai mảnh",
        "If you often leave the waistcoat at home, try the finished jacket again over the same shirt and trousers. Tell us which way you wear it most. We can pin the waist for that combination and check the other before altering the seams.",
        "Nếu thường mặc suit hai mảnh, bạn hãy cởi ghi lê rồi thử lại áo khoác với chính chiếc sơ mi và quần vừa mặc. Hãy cho thợ biết bạn thường mặc theo cách nào để ghim thử phần eo, sau đó thử lại cách còn lại trước khi sửa đường may."]
    ],
    related: ["/du-an/suit-ba-manh-xam-bac/", "/san-pham/suit-ba-manh-xam-bac/mep-ve-ao-va-co-chu-v-ghi-le/", "/cam-nang-may-do/chon-suit-hai-manh-ba-manh/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-so-mi-nu-dang-dai-mau-nga/do-chong-hai-vat-o-eo/",
    section: "womenswear",
    labels: ["Bringing the fronts of a long ivory shirt together", "Độ chồng của hai vạt sơ mi dài màu ngà"],
    title: "Front Overlap on a Long Ivory Shirt for Women | S.T Tailor",
    description: "See how the fronts of a calf-length ivory shirt fall from the waist. Compare two ways to pin the opening over the clothes you plan to wear underneath.",
    summary: [
      "The client holds the two fronts together at her waist. A deep fold forms just above her hand. Below it, the ivory cloth falls past her knees.",
      "Khách giữ hai vạt áo sát nhau ở eo. Ngay trên bàn tay là một nếp gấp sâu. Bên dưới, lớp vải màu ngà buông dài qua gối."
    ],
    views: [
      ["ao-so-mi-nu-dang-dai-mau-nga", "/media/2026/12/st-tailor-long-ivory-shirt-held-at-the-waist.webp", "/media/2026/12/st-tailor-long-ivory-shirt-full-length-in-the-fitting-room.webp"],
      ["vat-ao-khi-xoay-nguoi", "/media/2026/12/st-tailor-front-edges-of-the-long-ivory-shirt-at-rest.webp", "/media/2026/12/st-tailor-ivory-shirt-hem-during-a-short-step.webp"]
    ],
    details: [
      ["A darker strip of ivory", "Dải màu ngà đậm hơn",
        "Where one front covers the other, less light passes through. Try the shirt over your usual trousers. Ask us to pin the fronts with a narrow overlap, then a wider one. Look in the mirror to see how much of the waistband shows through each time.",
        "Chỗ hai vạt chồng lên nhau ít xuyên sáng hơn. Bạn hãy mặc thử áo với chiếc quần thường dùng, nhờ thợ ghim hai vạt chồng lên nhau một khoảng hẹp rồi tăng dần. Mỗi lần ghim, nhìn vào gương để xem cạp quần hiện rõ đến đâu qua lớp vải."],
      ["How low should the opening start?", "Nên để vạt áo mở từ đâu?",
        "Decide where you want the fronts to part as you walk. We can mark that point on the shirt and hold the edges together above it. Take a long step, then sit down. A slightly higher opening can give your knees more room while keeping the waist covered.",
        "Hãy chọn chỗ bạn muốn hai vạt bắt đầu tách ra khi bước đi. Thợ may có thể đánh dấu vị trí đó và giữ hai mép áo sát nhau ở phía trên. Bạn thử bước dài rồi ngồi xuống. Nâng điểm mở lên một chút có thể giúp đầu gối cử động thoải mái hơn mà vẫn che kín phần eo."]
    ],
    related: ["/du-an/thu-ao-so-mi-dang-dai/", "/chon-vai-may-do/kiem-tra-do-xuyen-sang-cua-vai/", "/dich-vu/trang-phuc-nu/"]
  }),
  illustratedStudy({
    route: "/du-an/phoi-blazer-xanh-navy/chon-mau-quan-khi-chup-anh-ngoi/",
    section: "client-work",
    labels: ["Grey or cream trousers for a seated portrait", "Quần xám hay màu kem khi chụp ảnh ngồi"],
    title: "Blazers and Trousers for a Seated Portrait | S.T Tailor",
    description: "Compare two client portraits at S.T Tailor. Grey trousers sit below a navy blazer in one, while cream trousers pick up the pale shirt beneath a plum blazer.",
    summary: [
      "Two clients sit in the same green chair, each with one leg crossed. In the navy outfit, the white shirt catches the light. In the plum outfit, the brightest part of the portrait is the raised knee.",
      "Hai vị khách cùng ngồi bắt chéo chân trên chiếc ghế xanh. Với bộ blazer navy, sơ mi trắng là phần bắt sáng. Trong ảnh khách mặc blazer màu mận, chỗ sáng nhất lại là đầu gối nhô lên phía trước."
    ],
    views: [
      ["phoi-blazer-xanh-navy", "/media/2026/09/st-tailor-gallery-duk-9807.jpg", "navy-blazer-client-standing"],
      ["blazer-mau-man", "plum-blazer-seated-crossed-legs", "plum-blazer-client-portrait"]
    ],
    details: [
      ["A band of grey below navy", "Khoảng xám bên dưới áo navy",
        "Standing up, the client shows the full length of the grey trousers down to his brown shoes. Seated, the grey comes up between the open jacket fronts. The white collar and shirt still stand out clearly against both colours.",
        "Khi khách đứng, có thể nhìn trọn ống quần xám từ dưới lai áo đến đôi giày nâu. Lúc khách ngồi, một phần quần xám hiện lên giữa hai vạt áo khoác đang mở. Cổ và thân sơ mi trắng vẫn nổi rõ trên cả hai màu."],
      ["How much of the trousers will be in the picture?", "Khung ảnh sẽ lấy đến đâu?",
        "The pale ground of the patterned shirt echoes the cream trousers. If you are choosing between two pairs for a portrait, try each with the same blazer. Ask someone to frame a full seated view, then a closer one from the waist up. You may prefer a different shirt once the trousers leave the frame.",
        "Nền sáng của sơ mi họa tiết ăn ý với màu kem của quần. Nếu đang phân vân giữa hai chiếc quần để chụp ảnh, bạn hãy thử lần lượt với cùng một áo khoác. Nhờ người đi cùng chụp một ảnh ngồi toàn thân và một ảnh từ eo trở lên. Khi quần nằm ngoài khung hình, có thể bạn sẽ thích phối với một chiếc sơ mi khác."]
    ],
    related: ["/du-an/thu-ao-khoac-tu-dung-den-ngoi/gau-quan-khi-ngoi/", "/du-an/trang-phuc-may-do-len-anh/", "/dich-vu/quan-tay-may-do/"]
  }),
  illustratedStudy({
    route: "/san-pham/trang-phuc-lua-satin-hoa-tiet/chon-khuy-cho-so-mi-hoa-tiet-lon/",
    section: "shirts-and-trousers",
    labels: ["Dark buttons on a serpent-print silk shirt", "Khuy sẫm màu trên sơ mi lụa họa tiết rắn"],
    title: "Choosing Buttons for a Printed Silk Shirt | S.T Tailor",
    description: "See dark buttons against a gold serpent on mulberry silk satin. Compare a crimson shirt and learn how to try a button against two colours in one print.",
    summary: [
      "A gold curve crosses the opening of the silk shirt. One dark button sits just below it among large, shadowy flowers. On the crimson shirt, a small red button almost disappears into the swirls.",
      "Một đường cong màu vàng chạy ngang nẹp sơ mi lụa. Ngay bên dưới là chiếc khuy sẫm giữa những bông hoa lớn ẩn trên nền vải. Trên sơ mi đỏ thẫm, chiếc khuy đỏ nhỏ gần như chìm vào những đường vân xoáy."
    ],
    views: [
      ["satin-xanh-co-vit-va-den", "dark-satin-gold-coiled-serpent-motif"],
      ["trang-phuc-lua-satin-hoa-tiet", "mulberry-satin-silk-serpent-shirt-and-shorts"],
      ["nep-khuy-va-van-xoay", "/media/2026/12/st-tailor-crimson-shirt-placket-and-motifs.webp"]
    ],
    details: [
      ["Move one button across the cloth", "Đặt cùng một chiếc khuy lên hai mảng màu",
        "Place a dark button on the gold marking, then move it onto a flower. The edge becomes harder to pick out against the flower. Before cutting a shirt with a large print, ask to see which part of the motif will fall beside the first button you usually fasten.",
        "Đặt một chiếc khuy sẫm lên nét vàng rồi chuyển sang bông hoa. Trên nền hoa, viền khuy khó nhận ra hơn. Trước khi cắt sơ mi họa tiết lớn, hãy nhờ thợ chỉ phần hoa văn sẽ nằm cạnh chiếc khuy trên cùng mà bạn thường cài."],
      ["A row of buttons in the light", "Hàng khuy dưới ánh sáng",
        "Even a close colour match can catch the eye when the button reflects light. Hold the satin upright and compare a polished button with a matt one. Step back far enough to see the whole shirt and decide how distinct you want that row to be.",
        "Ngay cả khi khuy tiệp màu vải, ánh sáng phản chiếu vẫn có thể làm khuy nổi bật. Dựng tấm lụa satin lên để so khuy bóng với khuy mờ. Lùi vài bước để nhìn trọn thân áo rồi chọn mức độ nổi bật của hàng khuy."]
    ],
    related: ["/san-pham/trang-phuc-lua-satin-hoa-tiet/bo-so-mi-quan-short-hoa-tiet-ran/", "/chon-vai-may-do/lua-satin-to-tam/", "/dich-vu/so-mi-may-do/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-vien-vai/vitale-barberis-canonico-perennial/chon-vai-quan-cho-blazer-xanh/",
    section: "craft-and-style",
    labels: ["Choosing grey trouser cloth for a blue blazer", "Chọn vải quần xám để phối với blazer xanh"],
    title: "Grey Trousers for a Blue Blazer | S.T Tailor",
    description: "A client wears a blue blazer with light grey trousers. Use the Vitale Barberis Canonico Perennial book to compare checks and pinstripes for a similar pairing.",
    summary: [
      "Light grey trousers make the curved edge of this blue blazer easy to see. To try a variation on the client’s outfit, open the Perennial book from Vitale Barberis Canonico at the grey checks and pinstripes.",
      "Trên nền quần xám nhạt, đường cong ở lai blazer xanh hiện lên rất rõ. Nếu thích cách phối của vị khách này, bạn có thể xem thêm các mẫu vải xám ca rô và sọc nhỏ trong tập Perennial của Vitale Barberis Canonico."
    ],
    views: [
      ["vitale-barberis-canonico-perennial", "/media/2026/12/st-tailor-lifting-grey-checks-over-charcoal.webp", "/media/2026/12/st-tailor-vitale-barberis-canonico-perennial-book.webp", "/media/2026/12/st-tailor-grey-pinstriped-swatch-in-book.webp"],
      ["blazer-xanh-hai-hang-khuy", "double-breasted-blue-blazer-grey-trousers", "double-breasted-blue-blazer-profile"]
    ],
    details: [
      ["Hold the swatch below the jacket", "Đặt mẫu vải ngay dưới lai áo",
        "Bring your blazer and button it over the shirt you normally wear. Hold each grey sample against the top of your thigh, tucking its upper edge just under the jacket. A darker grey softens the contrast at the hip. Compare it with a lighter shade in a full-length mirror.",
        "Hãy mang theo blazer và cài khuy áo bên ngoài chiếc sơ mi thường mặc. Đặt lần lượt từng mẫu vải xám lên đùi, luồn mép trên của mẫu vào ngay dưới lai áo. Màu xám đậm làm dịu độ tương phản ở hông. Bạn có thể so với một tông xám nhạt hơn trước gương toàn thân."],
      ["A stripe beside the crease", "Đường sọc cạnh ly quần",
        "Run a finger down one pale stripe, then fold the sample along that line. The fold gives a glimpse of how the stripe might sit beside a pressed trouser crease. If the stripe draws your eye away from the jacket, try the fine check at the same distance.",
        "Đưa ngón tay dọc theo một đường sọc sáng rồi gấp mẫu vải theo đường đó. Nếp gấp giúp bạn hình dung đường sọc sẽ nằm thế nào bên cạnh ly quần được ủi thẳng. Nếu đường sọc nổi bật hơn cả áo khoác, hãy thử mẫu ca rô nhỏ ở cùng khoảng cách."]
    ],
    related: ["/san-pham/blazer-xanh-hai-hang-khuy/phoi-voi-quan-xam/", "/chon-vai-may-do/vai-len-y/", "/dich-vu/quan-tay-may-do/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-khoac-xam-lot-hoa/hoa-van-tu-lung-den-vong-nach/",
    section: "suits-and-jackets",
    labels: ["Floral lining across the back of a silver-grey jacket", "Lớp lót hoa sau lưng áo khoác xám bạc"],
    title: "Floral Jacket Lining at the Back and Armhole | S.T Tailor",
    description: "See the back of a silver-grey jacket turned inside out. Follow the floral lining around the armhole and compare the scale of the pattern at the inside pocket.",
    summary: [
      "The largest stretch of floral lining is usually out of sight. Turn the jacket inside out and the pattern runs across both shoulders, disappearing into a narrow fold at the back of the armhole.",
      "Mảng lót hoa rộng nhất thường khuất sau lưng người mặc. Khi lộn trái áo, bạn sẽ thấy hoa văn trải ngang hai vai rồi khuất vào một nếp gấp nhỏ ở phía sau vòng nách."
    ],
    views: [
      ["ao-khoac-xam-bac-mat-trong-lot-hoa", "silver-grey-floral-jacket-lining-back-and-sleeve", "silver-grey-floral-jacket-inside-pocket-and-label", "silver-grey-floral-jacket-front-yellow-square"]
    ],
    photoCollectionHeading: ["The pocket and the finished front", "Túi trong và thân trước của áo hoàn thiện"],
    details: [
      ["How much of a flower fits beside the pocket?", "Bên cạnh túi còn thấy được bao nhiêu hoa văn?",
        "At the pocket, the plain grey facing curves into the print. The label and pocket take up more space below it. When choosing a lining, lay the outer cloth over part of the sample and leave a strip the width of your palm. This is the glimpse you may see when you reach into the jacket.",
        "Ở vị trí túi, đường cong của đáp áo xám trơn lấn vào nền hoa. Bên dưới còn có nhãn và miệng túi. Khi chọn lót, hãy phủ vải ngoài lên một phần mẫu hoa, chỉ chừa một khoảng rộng bằng lòng bàn tay. Đó là phần hoa văn bạn có thể thoáng thấy mỗi khi lấy đồ trong túi."],
      ["Check the lining as you put the jacket on", "Thử lớp lót khi xỏ tay vào áo",
        "Slip one arm into the jacket, then reach back for the second sleeve. Notice where your shirt sleeve meets the lining. If the shirt bunches at the back of the armhole, keep your arm there for a moment so we can see which layer has caught.",
        "Xỏ một tay vào áo rồi đưa tay kia ra sau tìm cửa tay còn lại. Hãy để ý chỗ tay sơ mi chạm lớp lót. Nếu sơ mi dồn lại phía sau vòng nách, bạn hãy giữ nguyên tư thế một lát để thợ kiểm tra xem lớp vải nào bị vướng."]
    ],
    related: ["/san-pham/ao-khoac-xam-lot-hoa/", "/cam-nang-may-do/chon-lot-ao-khoac/lot-toan-phan-va-ban-phan/", "/bao-quan-giat-la/bao-quan-lop-lot-va-phu-lieu/"]
  }),
  illustratedStudy({
    route: "/du-an/ao-ghi-le-do/anh-buoi-toi-ben-bo-nuoc/thu-ao-khi-cam-hoa/",
    section: "client-work",
    labels: ["Holding a bouquet in evening portraits", "Thử trang phục khi cầm hoa chụp ảnh buổi tối"],
    title: "Fitting a Wedding Jacket for Bouquet Portraits | S.T Tailor",
    description: "Two waterfront photographs show a bouquet against a blue jacket and a red waistcoat. Try the arm positions at a wedding fitting to check the back and cuffs.",
    summary: [
      "In the blue jacket portrait, the bouquet rests high on one shoulder, close to the shirt collar. In the second photograph, a white sleeve frames the red back of a waistcoat beneath the flowers.",
      "Trong ảnh khách mặc áo khoác xanh, bó hoa tựa cao trên vai, sát cổ sơ mi. Ở bức ảnh thứ hai, tay sơ mi trắng nổi bật bên thân sau màu đỏ của chiếc ghi lê, ngay dưới bó hoa."
    ],
    views: [
      ["ghi-le-do-bo-hoa-ben-bo-nuoc", "marina-blue-jacket-bouquet-profile", "marina-red-waistcoat-bouquet-rear"]
    ],
    photoCollectionHeading: ["The bouquet above the red waistcoat", "Bó hoa trên nền ghi lê đỏ"],
    details: [
      ["Rehearse the handover", "Thử động tác trao hoa",
        "If you will be carrying flowers at a wedding, bring a rolled programme to the fitting as a stand-in for the stems. Hold it at your waist, then offer it to someone beside you. Notice whether the collar lifts when you turn or the sleeve catches at the elbow.",
        "Nếu dự định cầm hoa trong lễ cưới, bạn có thể cuộn một tờ chương trình để cầm thay cho cuống hoa khi thử đồ. Giữ cuộn giấy ngang eo rồi đưa cho người bên cạnh. Hãy để ý xem cổ áo có nhấc lên khi xoay người hay tay áo có vướng ở khuỷu tay không."],
      ["A photograph from behind", "Một góc chụp từ phía sau",
        "For a portrait with the bouquet over one shoulder, try the pose with your jacket on and again in your waistcoat. Ask for a rear view in the mirror. You can see how much of the pattern remains visible and where the white shirt gathers as your arm rises.",
        "Nếu muốn chụp ảnh với bó hoa tựa trên vai, hãy thử tạo dáng khi mặc áo khoác, sau đó cởi áo khoác và giữ nguyên ghi lê. Nhờ thợ chỉnh gương để nhìn từ phía sau. Bạn sẽ thấy phần hoa văn còn lộ ra và những chỗ sơ mi trắng dồn nếp khi nâng tay."]
    ],
    related: ["/du-an/ao-ghi-le-do/", "/san-pham/ao-ghi-le-do-hoa-tiet/", "/cam-nang-may-do/chuan-bi-trang-phuc-cuoi/mot-bo-suit-hai-cach-phoi/", "/dich-vu/le-phuc-cuoi/"]
  }),
  illustratedStudy({
    route: "/du-an/chi-tiet-so-mi-may-do/thu-mang-set-voi-khuy-roi/",
    section: "craft-and-style",
    labels: ["A shirt cuff for a pair of cufflinks you own", "May măng sét theo đôi khuy rời bạn có sẵn"],
    title: "Fitting a Shirt Cuff to Your Cufflinks | S.T Tailor",
    description: "Bring a favourite pair of cufflinks to S.T Tailor. Check the thickness of a folded white cuff against the length of the post and see where the face will sit.",
    summary: [
      "The open box on the showroom shelf gives you a good view of the cufflink faces. Turn a link over and the distance between the face and the fastening tells us how much folded cloth it can hold.",
      "Trong chiếc hộp mở trên kệ nhà may, bạn nhìn rõ mặt đôi khuy măng sét. Lật khuy lại, khoảng cách từ mặt khuy đến chốt cài cho biết phần vải gập có thể dày đến đâu."
    ],
    views: [
      ["chi-tiet-so-mi-may-do", "boxed-cufflinks-showroom-shelf"],
      ["mang-set-trang-va-ao-khoac-den", "/media/2026/12/st-tailor-white-pleated-shirt-cuff-fold.webp"],
      ["phoi-so-mi-va-ao-le-phuc", "black-evening-sleeve-and-white-cuff"]
    ],
    details: [
      ["The space behind the face", "Khoảng trống phía sau mặt khuy",
        "Bring both links, particularly if the pair has been in the family for years. Try each one through a sample cuff of similar thickness. Check that the fastening closes fully and that you can undo it with the other hand.",
        "Bạn hãy mang theo cả đôi, nhất là với đôi khuy gia đình đã giữ nhiều năm. Thử cài từng chiếc qua mẫu măng sét có độ dày tương tự. Kiểm tra xem chốt có đóng hết không và bạn có thể dùng tay kia để mở khuy dễ dàng không."],
      ["Which way should the initials face?", "Đặt chữ khắc trên khuy theo hướng nào?",
        "If a link carries initials or a crest, rest your forearm on the table. Turn the face until the engraving reads the way you want. Then put on your jacket to see whether the sleeve covers the top of the design. Show us that position before we mark the buttonholes.",
        "Nếu trên khuy có khắc chữ cái hoặc gia huy, hãy đặt cẳng tay lên bàn. Xoay mặt khuy đến khi chữ hay hình nằm đúng chiều bạn muốn. Mặc thêm áo khoác để xem cửa tay có che phần trên của hình khắc không. Hãy chỉ cho thợ vị trí bạn chọn trước khi đánh dấu chỗ làm khuyết."]
    ],
    related: ["/du-an/thu-mang-set-voi-tay-ao-khoac/", "/cam-nang-may-do/chon-mang-set-so-mi/", "/dich-vu/so-mi-may-do/"]
  }),
  illustratedStudy({
    route: "/du-an/hai-nguoi-ban-hai-bo-suit/do-rong-ong-quan-khi-gap-goi/",
    section: "client-work",
    labels: ["Room at the knee in charcoal trousers", "Độ rộng ngang gối của quần tây xám than"],
    title: "Trouser Fit at the Knee, Seated and Kneeling | S.T Tailor",
    description: "A client drops to one knee for a portrait of his friend. Follow the folds in his charcoal trousers and see how to check the fit above and below the knee.",
    summary: [
      "For a lower angle, the gentleman in charcoal went down on one knee. As he rested his free hand on the other knee, the trouser hem lifted above his ankle.",
      "Để chụp bạn từ góc thấp hơn, vị khách mặc suit xám than quỳ một gối. Khi anh đặt tay lên đầu gối bên kia, lai quần nhấc lên trên mắt cá chân."
    ],
    views: [
      ["suit-xam-than-ca-vat-navy", "/media/2026/12/st-tailor-charcoal-suit-and-tie-behind-the-camera.webp", "/media/2026/12/st-tailor-charcoal-suit-seated-beside-ivory-suit.webp"],
      ["hai-nguoi-ban-hai-bo-suit", "/media/2026/12/st-tailor-client-in-ivory-and-friend-in-charcoal-at-the-showroom.webp"]
    ],
    details: [
      ["Two knees at different angles", "Hai chân co ở hai góc khác nhau",
        "On the bench, one foot sits close to the seat and the other reaches forward. Look at the folds behind each knee. You can try both positions in a chair at your fitting and tell us where the cloth feels tight.",
        "Khi ngồi trên ghế dài, anh đặt một chân sát ghế, chân kia đưa ra trước. Hãy nhìn các nếp vải sau mỗi đầu gối. Khi thử quần, bạn có thể ngồi trên ghế, lần lượt co và duỗi chân rồi chỉ cho thợ chỗ vải bị căng."],
      ["Where the hem stops", "Khi ống quần vướng ở bắp chân",
        "Stand up and leave the hems alone for a moment. If one leg catches on the calf, show the tailor exactly where it stops. Try a little more width there before deciding to lengthen the trousers.",
        "Đứng lên và khoan kéo lại lai quần. Nếu một bên ống vướng ở bắp chân, hãy chỉ cho thợ đúng chỗ đó. Bạn có thể thử nới ống tại đây trước khi quyết định xả lai cho quần dài thêm."]
    ],
    related: ["/du-an/hai-nguoi-ban-hai-bo-suit/lai-quan-va-giay-luoi/", "/du-an/thu-ao-khoac-tu-dung-den-ngoi/gau-quan-khi-ngoi/", "/cam-nang-may-do/chon-do-dai-lai-quan-tay/"]
  }),
  illustratedStudy({
    route: "/san-pham/jumpsuit-mau-nga-tui-dap/duong-eo-cua-jumpsuit-va-suit-nu/",
    section: "womenswear",
    labels: ["The waist of an ivory jumpsuit and trouser suit", "Đường eo trên jumpsuit và suit nữ màu ngà"],
    title: "Ivory Jumpsuit or Trouser Suit? Fitting the Waist | S.T Tailor",
    description: "Compare two ivory outfits at S.T Tailor. See how a gathered jumpsuit waist moves with the shoulders and how to choose the rise of separate trousers.",
    summary: [
      "On the jumpsuit, the row of shirt buttons ends at a gathered waist just below the patch pockets. On the suit, a single ivory button draws the jacket in over wide-leg trousers.",
      "Trên bộ jumpsuit, hàng khuy sơ mi kết thúc ở đường eo nhún nhẹ bên dưới hai túi đắp. Với bộ suit nữ, chiếc áo khoác phối cùng quần ống rộng chỉ có một khuy màu ngà ở eo."
    ],
    views: [
      ["jumpsuit-mau-nga-tui-dap", "/media/2026/12/st-tailor-white-garment-on-stand.webp", "/media/2026/12/st-tailor-navy-jacket-beside-ivory-outfit.webp"],
      ["suit-nga-quan-ong-rong", "ivory-suit-wide-trousers-full-length"]
    ],
    details: [
      ["A little length above the gathers", "Độ chùng phía trên đường eo",
        "Place a finger at the gathered seam and reach forward with your other hand. Notice how far the seam travels. Ask the tailor to pin a little more fullness above the waist and compare the way the shirt front falls over the gathers.",
        "Đặt một ngón tay lên đường ráp eo rồi với tay kia về phía trước. Bạn sẽ cảm nhận được đường eo dịch chuyển bao nhiêu. Hãy nhờ thợ ghim thử để thân trên chùng thêm một chút rồi xem vạt áo buông thế nào trên phần eo nhún."],
      ["Two heights to choose separately", "Chọn riêng vị trí cạp quần và khuy áo",
        "With the suit, settle the trouser waistband where it feels comfortable when seated. Stand, put on the jacket and ask to see the fastening pinned at two heights. Watch how much of the red neckline shows between the lapels each time.",
        "Với bộ suit, trước tiên hãy ngồi để chọn vị trí cạp quần dễ chịu nhất. Sau đó đứng lên, mặc áo khoác và nhờ thợ ghim thử chỗ cài khuy ở hai độ cao. Mỗi lần ghim, hãy nhìn phần cổ áo đỏ lộ giữa hai ve."]
    ],
    related: ["/dich-vu/trang-phuc-nu/", "/du-an/thu-quan-ong-rong-nu/", "/cam-nang-may-do/thu-suit-nu-voi-ao-trong/"]
  }),
  illustratedStudy({
    route: "/du-an/so-mi-do-tham-va-xanh-co-vit-khi-mac/vi-tri-mang-hoa-tiet-tren-than-ao/",
    section: "client-work",
    labels: ["A plum motif on one side of a petrol-blue shirt", "Mảng hoa văn màu mận trên một bên thân sơ mi xanh cổ vịt"],
    title: "Placing a Floral Panel on a Petrol-Blue Shirt | S.T Tailor",
    description: "Follow a plum floral panel from the showroom form to a client wearing the shirt. See how to position a one-sided motif beside the buttons before cutting.",
    summary: [
      "The plum flowers run down one side of the button band. On the form, the panel looks broad and almost flat. On the wearer, its outer edge curves away under the arm.",
      "Dải hoa màu mận chạy dọc một bên nẹp khuy. Khi áo ở trên ma-nơ-canh, mảng hoa trải rộng và gần như phẳng. Khi khách mặc, mép ngoài của dải hoa ôm theo thân người về phía dưới cánh tay."
    ],
    views: [
      ["so-mi-do-tham-va-xanh-co-vit-khi-mac", "/media/2026/12/st-tailor-petrol-plum-shirt-on-body.webp"],
      ["so-mi-xanh-co-vit-phoi-sac-man", "/media/2026/12/st-tailor-petrol-plum-shirt-front.webp", "/media/2026/12/st-tailor-petrol-plum-shirt-three-quarter.webp"]
    ],
    details: [
      ["Choose the side on your own shirt", "Chọn bên đặt hoa văn theo người mặc",
        "A mirror can make left and right surprisingly hard to describe. Put a small clip on the side where you want the flowers. Ask the tailor to note the side from your point of view, especially if you send a mirror photograph.",
        "Nhìn ảnh chụp qua gương rất dễ nhầm bên trái với bên phải. Dùng một chiếc kẹp nhỏ để đánh dấu bên áo bạn muốn đặt hoa văn. Khi gửi ảnh, hãy ghi rõ bên trái hay bên phải theo hướng của người mặc."],
      ["Leave room for the fold", "Chừa phần vải gấp vào nẹp",
        "Before cutting, fold the cloth where the finished button band will sit. Hold it against the chest and shift the fold by the width of a petal. Notice which flowers stay whole beside the buttons and which disappear into the fold.",
        "Trước khi cắt, hãy nhờ thợ gấp vải theo mép nẹp khuy dự kiến rồi ướm lên ngực. Thử dịch nếp gấp một khoảng bằng chiều rộng một cánh hoa. Bạn sẽ thấy bông nào còn nguyên cạnh hàng khuy, bông nào khuất vào nẹp."]
    ],
    related: ["/san-pham/so-mi-xanh-co-vit-phoi-sac-man/co-ao-lai-va-hoa-tiet/", "/san-pham/bo-lua-satin-hoa-tim/bo-tri-hoa-tiet-khi-cat/", "/cam-nang-may-do/chuan-bi-anh-tham-khao/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-ghi-le-mau-da-tui-vien/vien-tui-tren-vai-tron-va-vai-hoa-tiet/",
    section: "suits-and-jackets",
    labels: ["Waistcoat welts on plain and patterned cloth", "Viền túi ghi-lê trên vải trơn và vải họa tiết"],
    title: "Waistcoat Pocket Welts in Stone and Black | S.T Tailor",
    description: "Look closely at two waistcoat pockets. Compare a narrow stone welt with a fine black pattern and see how to choose the width and angle of the pocket opening.",
    summary: [
      "A welt is the strip of cloth that finishes the pocket opening. On the stone waistcoat, a dark line of shadow traces its upper edge. On the black one, tiny flecks of colour continue across the strip.",
      "Viền túi là dải vải may dọc miệng túi. Trên chiếc ghi-lê be xám, một vệt bóng mảnh chạy theo mép trên của dải viền. Ở chiếc ghi-lê đen, những chấm màu li ti trải cả trên phần viền túi."
    ],
    views: [
      ["ao-ghi-le-mau-da-tui-vien", "/media/2026/12/st-tailor-stone-waistcoat-pocket-welt-and-hem.webp", "/media/2026/12/st-tailor-stone-waistcoat-pocket-in-hand.webp", "/media/2026/12/st-tailor-stone-waistcoat-pocket-interior.webp"],
      ["mieng-tui-va-nep-trong", "/media/2026/12/st-tailor-black-waistcoat-welt-beside-buttonhole.webp"]
    ],
    details: [
      ["Set the angle before cutting", "Chọn độ nghiêng trước khi cắt túi",
        "Pin a narrow strip across the waistcoat front. Keep the end nearest the buttons in place and lower the other end a little. Compare the space between the strip and the hem with the waistcoat fastened.",
        "Ghim thử một dải vải hẹp lên thân trước áo ghi-lê. Giữ nguyên đầu gần hàng khuy và hạ đầu còn lại xuống một chút. Cài khuy áo rồi so khoảng cách từ dải vải đến lai áo ở hai đầu."],
      ["Count the rows of pattern", "Đếm số hàng họa tiết",
        "On the black waistcoat, follow a row of pale dots up to the pocket. A wider welt would show more rows. Fold a sample at two widths and hold each against the waistcoat to see how distinct you want the edge to be.",
        "Trên áo ghi-lê đen, hãy nhìn theo một hàng chấm sáng đến miệng túi. Viền càng rộng càng lộ nhiều hàng chấm. Gấp mẫu vải thành hai bản rộng khác nhau rồi ướm lần lượt lên áo để chọn mức độ nổi bật của đường viền."]
    ],
    related: ["/san-pham/ao-ghi-le-den-hoa-tiet-nho/", "/cam-nang-may-do/thu-ao-ghi-le/", "/du-an/thu-ao-ghi-le-xam-bac/"]
  }),
  illustratedStudy({
    route: "/du-an/duong-cat-va-chi-tiet-may/ba-hay-bon-khuy-tay-ao/",
    section: "craft-and-style",
    labels: ["Three or four buttons at the cuff", "Ba hay bốn khuy ở cửa tay áo khoác"],
    title: "Three or Four Buttons on a Jacket Sleeve? | S.T Tailor",
    description: "Compare three dark buttons on a pale sleeve with four on a grey jacket. Try both arrangements and check the room for buttonholes at your fitting.",
    summary: [
      "The four dark buttons on the grey sleeve sit close together beside four stitched buttonholes. The pale jacket carries the same close spacing through a row of three.",
      "Trên tay áo xám, bốn khuy sẫm màu nằm sát nhau bên bốn đường khuyết viền chỉ. Tay áo khoác sáng màu cũng đính khuy sát nhau nhưng chỉ có ba chiếc."
    ],
    views: [
      ["ao-khoac-xam-lot-hoa", "grey-floral-lined-jacket-sleeve-buttons", "grey-floral-lined-jacket-front"],
      ["duong-cat-va-lop-lot", "pale-jacket-three-cuff-buttons"]
    ],
    details: [
      ["Keep the first button in place", "Giữ nguyên vị trí khuy đầu tiên",
        "Lay three loose buttons along the cuff, starting near the sleeve edge. Add a fourth towards the elbow. If you prefer the shorter row but like all four buttons, try a smaller diameter or bring the edges closer together.",
        "Đặt thử ba chiếc khuy dọc cửa tay, bắt đầu từ chiếc gần lai tay nhất. Thêm chiếc thứ tư về phía khuỷu tay. Nếu vẫn muốn có bốn khuy trong một hàng ngắn, hãy thử khuy nhỏ hơn hoặc xếp các khuy sát nhau hơn."],
      ["Before the buttonholes are cut", "Trước khi trổ khuyết",
        "Ask which buttons will unfasten. Once a buttonhole is cut, shortening the sleeve at the cuff brings the hole closer to the edge. Check both sleeves with your shirt on while there is still room to adjust the length.",
        "Hãy hỏi thợ những khuy nào có thể mở được. Khi đã trổ khuyết, nếu lên lai tay áo thì khuyết sẽ nằm gần mép tay hơn. Hãy mặc sơ mi để thử lại chiều dài hai tay áo khoác trước khi thợ trổ khuyết."]
    ],
    related: ["/cam-nang-may-do/chon-khuy-ao-khoac/", "/du-an/thu-mang-set-voi-tay-ao-khoac/", "/du-an/thu-mang-set-voi-tay-ao-khoac/bon-khuy-tren-tay-ao-navy/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-do-gach/so-mi-do-gach-va-do-tham-duoi-ao-khoac/",
    section: "shirts-and-trousers",
    labels: ["Choosing a red shirt to wear with a jacket", "Chọn sơ mi đỏ gạch hay đỏ thẫm để phối với áo khoác"],
    title: "Rust Red or Crimson? Choosing a Shirt for a Jacket | S.T Tailor",
    description: "Compare a rust-red shirt with a crimson shirt covered in dark swirls. Use the opening between your jacket lapels to judge how much pattern will show.",
    summary: [
      "On the rust-red shirt, a coppery highlight runs from the collar towards the shoulder. Dark swirls fill the same space on the crimson shirt. A jacket will hide most of that shoulder.",
      "Ở chiếc sơ mi đỏ gạch, một vệt sáng ánh đồng chạy từ cổ áo về phía vai. Trên chiếc đỏ thẫm, những vân xoáy sẫm màu phủ kín vùng này. Khi mặc thêm áo khoác, phần lớn vai sơ mi sẽ khuất đi."
    ],
    views: [
      ["so-mi-do-gach", "rust-red-shirt-collar-and-placket", "rust-red-tailored-shirt-front"],
      ["so-mi-do-tham-hoa-tiet", "/media/2026/12/st-tailor-crimson-shirt-three-quarter.webp", "/media/2026/12/st-tailor-crimson-shirt-front.webp"]
    ],
    details: [
      ["Frame the shirt with the lapels", "Nhìn phần sơ mi giữa hai ve áo",
        "Bring the jacket you wear most often. With it buttoned, hold each swatch inside the V of the lapels. On the crimson sample, shift the cloth until a whole swirl sits beside the shirt buttons. Compare that small area with the quieter rust red.",
        "Mang theo chiếc áo khoác bạn thường mặc nhất. Cài khuy áo rồi lần lượt ướm hai mẫu vải vào khoảng chữ V giữa hai ve. Dịch mẫu đỏ thẫm để một vân xoáy nằm trọn bên hàng khuy. So phần hoa văn đó với sắc đỏ gạch dịu hơn."],
      ["A second glimpse at the wrist", "Một dải màu ở cổ tay",
        "Fold the sample into a narrow band and hold it just below the jacket sleeve. At that width you may see only a dark curve from the crimson motif. If you like the effect, mark that part of the cloth for the cuff.",
        "Gấp mẫu vải thành một dải hẹp rồi đặt sát dưới mép tay áo khoác. Ở bề rộng này, họa tiết trên nền đỏ thẫm có thể chỉ còn một nét cong sẫm màu. Nếu thích chi tiết ấy, hãy đánh dấu đoạn vải đó để may măng sét."]
    ],
    related: ["/san-pham/so-mi-do-tham-hoa-tiet/nep-khuy-va-van-xoay/", "/du-an/phoi-co-so-mi-voi-ve-ao/", "/cam-nang-may-do/chon-mang-set-so-mi/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-sang-mau/ao-ru-va-so-mi-trang/",
    section: "client-work",
    labels: ["An ivory draped top and a white shirt", "Áo màu ngà dáng rủ và sơ mi trắng"],
    title: "Two Light Tops With Dark Trousers | S.T Tailor",
    description: "Compare an ivory draped top over wide-leg trousers with a white open-collar shirt. See how two clients wear light layers at the waist.",
    summary: [
      "A soft fold catches the light on an ivory top. In the second fitting, a white shirt draws a straight line from the open collar to the waistband. Dark trousers make the difference easy to see.",
      "Nếp vải mềm trên áo màu ngà bắt sáng. Ở buổi thử thứ hai, nẹp sơ mi trắng tạo một đường thẳng từ cổ mở đến cạp quần. Trên nền quần tối màu, hai dáng áo hiện lên rõ nét."
    ],
    views: [["trang-phuc-sang-mau", "draped-ivory-top-with-dark-trousers", "open-collar-white-shirt-with-dark-trousers", "white-shirt-cuff-and-trouser-waist"]],
    details: [
      ["Where the fold falls", "Điểm rơi của nếp vải",
        "With wide trousers, look at the top and trousers together in a full-length mirror. Turn slightly to see how far the fold projects from the body. A small change in the length of the top can bring the waist into view or let the folds continue over it.",
        "Khi mặc quần ống rộng, hãy ngắm cả bộ trong gương toàn thân. Xoay nhẹ người để xem nếp vải buông cách thân bao xa. Chỉ cần thay đổi chiều dài áo một chút là có thể để lộ đường eo hoặc cho nếp vải phủ qua cạp quần."],
      ["After sitting down", "Sau khi ngồi xuống",
        "For the tucked shirt, sit and stand once before smoothing the fabric. Notice where the shirt pulls free of the waistband. Bring the trousers you intend to wear so the tailor can see how much shirt length you need at the sides and back.",
        "Với sơ mi sơ vin, hãy ngồi xuống rồi đứng lên, khoan vuốt lại áo. Quan sát xem vạt áo tuột khỏi cạp ở đâu. Mang theo chiếc quần định mặc để thợ may xem cần chừa bao nhiêu chiều dài ở hai bên sườn và vạt sau."]
    ],
    related: ["/du-an/thu-quan-ong-rong-nu/", "/cam-nang-may-do/chon-lai-ao-so-mi/", "/dich-vu/trang-phuc-nu/"]
  }),
  illustratedStudy({
    route: "/du-an/trang-phuc-khi-mac/so-mi-trang-va-so-mi-anh-vang/",
    section: "client-work",
    labels: ["Gold and white shirts with dark suits", "Sơ mi vàng và sơ mi trắng phối cùng suit tối màu"],
    title: "Gold or White Shirt With a Dark Suit | S.T Tailor",
    description: "See two client portraits from S.T Tailor. Compare the contrast of a burgundy tie against white with a gold shirt and a matching accent at the breast pocket.",
    summary: [
      "In one portrait the burgundy tie stands out against a white shirt. In the other, gold extends across the shirt front and returns in a small fold at the breast pocket.",
      "Trong một bức ảnh, cà vạt đỏ rượu nổi bật trên nền sơ mi trắng. Ở bức còn lại, sắc vàng trải trên thân trước sơ mi rồi lặp lại ở một nếp khăn nhỏ nơi túi ngực."
    ],
    views: [["trang-phuc-khi-mac", "/media/2026/09/st-tailor-archive-gold-jacket-fitting.jpg", "/media/2026/09/st-tailor-gallery-navy-formal-front.jpg"]],
    details: [
      ["The view across a room", "Nhìn từ phía bên kia phòng",
        "In the navy suit, the white collar frames the knot and the tie gives the eye a vertical line to follow. If you expect a group photograph, ask to see a full-length view from several steps away before settling on a tie width.",
        "Với bộ suit navy, cổ sơ mi trắng làm nổi nút thắt, còn cà vạt tạo đường dọc giữa thân áo. Nếu sắp chụp ảnh tập thể, hãy nhờ người chụp toàn thân từ cách vài bước để chọn bản cà vạt phù hợp."],
      ["A second touch of gold", "Một nét vàng ở túi ngực",
        "The dark lapel separates the shirt from the pocket square. Start with a narrow fold of the square and try a deeper one. Compare the two with the jacket buttoned in light similar to the room where you will wear it.",
        "Ve áo tối màu ngăn cách mảng vàng của sơ mi và khăn túi ngực. Thử để lộ một nếp khăn hẹp rồi nâng khăn cao hơn. Cài khuy áo khoác và so sánh hai cách gấp dưới ánh sáng gần với nơi bạn sẽ mặc."]
    ],
    related: ["/du-an/phoi-khan-tui-nguc/", "/du-an/phoi-ca-vat-hoa-tiet/ca-vat-va-khan-vang/", "/du-an/trang-phuc-hoi-nghi/"]
  }),
  illustratedStudy({
    route: "/du-an/buoi-tu-van-may-do/doi-chieu-ma-vai/",
    section: "client-work",
    labels: ["Keeping track of a cloth choice", "Ghi lại mã vải đã chọn"],
    title: "How to Record a Cloth Choice for a Later Fitting | S.T Tailor",
    description: "Planning a second visit to Ho Chi Minh City? See which details to keep from the cloth book and how to compare a new fabric sample with a garment you own.",
    summary: [
      "Two dark swatches can look alike in a phone photograph. For a later visit, keep the name of the book, the cloth reference and a note of the garment you had in mind.",
      "Hai mẫu vải sẫm màu có thể trông rất giống nhau trên ảnh điện thoại. Để lần sau dễ tìm lại, hãy ghi tên sổ mẫu, mã vải và món đồ bạn định may."
    ],
    views: [["buoi-tu-van-may-do", "showroom-comparing-dark-fabric-swatches", "/media/2026/09/st-tailor-gallery-canonico-cloth-books.jpg", "showroom-consultation-desk"]],
    details: [
      ["Leave the reference in the frame", "Chụp cả phần ghi mã vải",
        "When you have narrowed the choice to two cloths, photograph each swatch beside its reference. Note what you liked about it, such as the open weave or the way it falls. Ask to see the composition and origin recorded for that particular article.",
        "Khi chỉ còn phân vân giữa hai mẫu, hãy chụp từng mẫu cùng mã vải. Ghi lại điểm bạn thích, chẳng hạn kiểu dệt thoáng hay độ rủ. Bạn có thể đề nghị xem thông tin về thành phần và xuất xứ của đúng mã vải ấy."],
      ["If you return for another pair of trousers", "Khi quay lại may thêm quần",
        "Bring the jacket from the original suit. Even with the same reference, a later dye lot can differ, and a worn jacket may have softened in colour. Compare the sample against the sleeve in daylight before deciding whether to match it or choose a deliberate contrast.",
        "Hãy mang theo áo khoác của bộ suit cũ. Cùng một mã vải nhưng lô nhuộm khác có thể lệch màu, còn áo đã mặc có thể nhạt đi. Đặt mẫu cạnh tay áo dưới ánh sáng tự nhiên rồi quyết định chọn màu gần nhất hay phối tương phản."]
    ],
    related: ["/chon-vai-may-do/vai-len-y/", "/chon-vai-may-do/lua-viet-nam/", "/cam-nang-may-do/dat-may-them-quan-cho-suit/", "/du-an/khach-hang-quoc-te/chon-mau-vai-truoc-chuyen-di/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-khoac-mau-nga/khuy-dong-mau-va-khuy-boc-vai/",
    section: "suits-and-jackets",
    labels: ["Tonal and fabric-covered jacket buttons", "Khuy đồng màu và khuy bọc vải trên áo khoác"],
    title: "Ivory and Floral Jacquard Jacket Buttons | S.T Tailor",
    description: "Compare a pale button on ivory cloth with a covered button on floral jacquard. See how scale, sheen and the cut of the motif affect each jacket front.",
    summary: [
      "One jacket carries the colour of the cloth into a pale four-hole button. The other takes a small piece of the floral jacquard and wraps it around the button itself.",
      "Áo khoác màu ngà dùng khuy bốn lỗ cùng tông với thân áo. Ở chiếc áo jacquard hoa, thợ may dùng một mảnh vải áo để bọc khuy."
    ],
    views: [
      ["ao-khoac-mau-nga", "ivory-jacket-button-and-weave", "ivory-notched-jacket-front", "ivory-notched-jacket-three-quarter"],
      ["duong-ve-va-nap-tui-ao-jacquard", "/media/2026/09/st-tailor-floral-dinner-jacket-front.png", "/media/2026/09/st-tailor-floral-dinner-jacket-texture.jpg"]
    ],
    details: [
      ["A glint against ivory", "Ánh khuy trên nền vải ngà",
        "Look just below the lapel. Light catches the rim of the button, while the thread around the lower buttonhole almost disappears into the weave. If you prefer a quieter finish, place a matt button beside a polished one on the same cloth. Tilt both towards a window before choosing.",
        "Ngay dưới ve áo, vành khuy bắt sáng còn chỉ viền khuyết bên dưới gần như hòa vào vân vải. Nếu thích khuy ít nổi bật, hãy đặt một khuy mờ cạnh một khuy bóng trên cùng nền vải rồi nghiêng cả hai về phía cửa sổ để so sánh."],
      ["Which part of the pattern to use", "Chọn phần hoa văn để bọc khuy",
        "At the left edge of the pocket photograph, the covered button picks up both magenta and violet. A large flower will rarely fit on a button. Ask to move a small circular opening across the swatch to see how a petal, a leaf or the ground colour would look at that scale.",
        "Bên trái ảnh cận nắp túi, khuy bọc vải có cả sắc hồng tím và tím đậm. Một bông hoa lớn khó nằm trọn trên mặt khuy. Hãy thử đặt một tờ giấy khoét lỗ tròn bằng mặt khuy lên mẫu vải rồi dịch qua từng cánh hoa, chiếc lá và phần nền để chọn."]
    ],
    related: ["/cam-nang-may-do/chon-khuy-ao-khoac/", "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/giu-khuy-du-phong/"]
  }),
  illustratedStudy({
    route: "/san-pham/ao-khoac-navy-lot-xanh/so-sanh-lot-xanh-va-lot-vang/",
    section: "suits-and-jackets",
    labels: ["Two navy jackets, blue and gold linings", "Hai áo khoác navy với lót xanh và lót vàng"],
    title: "Blue or Gold Lining for a Navy Jacket | S.T Tailor",
    description: "See inside two navy jackets in the S.T Tailor collection. Compare patterned blue lining, gold lining and the trim around the inside pockets.",
    summary: [
      "The blue jacket lining carries its warm colour in narrow checks around the pockets. In the second jacket, gold fills the back and the dark pocket edges stand out against it.",
      "Trên nền lót xanh, sắc ấm tập trung ở viền ca rô hẹp quanh miệng túi. Ở chiếc áo thứ hai, màu vàng phủ khắp lưng áo, làm nổi bật các đường viền túi sẫm màu."
    ],
    views: [
      ["ao-khoac-navy-lot-xanh", "blue-lining-inside-pockets-and-trim", "navy-jacket-open-with-blue-patterned-lining", "patterned-blue-lining-with-tailor-label"],
      ["ao-khoac-navy-lot-vang", "navy-jacket-gold-lining-inner-pockets", "navy-jacket-button-over-gold-lining"]
    ],
    details: [
      ["Start with the width of a pocket welt", "Thử màu trên một dải hẹp bằng viền túi",
        "The blue lining has a pattern of its own. A slim check is enough to pick out each pocket opening. Fold a sample of the trim into a narrow strip and set it across your lining swatch. A colour that looks strong on a whole page of the sample book can be quite discreet here.",
        "Lớp lót xanh đã có hoa văn riêng. Chỉ một dải ca rô mảnh cũng đủ làm rõ từng miệng túi. Hãy gấp mẫu vải viền thành dải hẹp rồi đặt ngang mẫu lót. Một màu trông khá đậm trên cả trang sách mẫu có thể rất nhẹ khi chỉ dùng làm viền."],
      ["Open the jacket over a chair", "Nhìn lớp lót khi vắt áo lên ghế",
        "The gold appears as a small fold beneath a dark button in one photograph and a broad field of colour in the other. If you take your jacket off during dinner, drape a larger lining sample over a chair with the navy cloth folded back along one side. This gives a better sense of the colour your guests will see.",
        "Ở một góc chụp, màu vàng chỉ lộ thành nếp nhỏ dưới chiếc khuy sẫm. Khi trải áo ra, cả mảng vàng hiện rõ. Nếu thường cởi áo khoác trong bữa tối, hãy vắt mẫu lót lớn lên lưng ghế và gập một mép vải navy dọc bên cạnh để hình dung màu sắc người ngồi cùng bàn sẽ thấy."]
    ],
    related: ["/cam-nang-may-do/chon-lot-ao-khoac/", "/du-an/thu-tui-trong-ao-khoac/"]
  }),
  illustratedStudy({
    route: "/san-pham/so-mi-xanh-nhat-tay-ngan/phoi-quan-short-va-quan-dai/",
    section: "shirts-and-trousers",
    labels: ["Short-sleeve shirts with shorts and trousers", "Sơ mi tay ngắn phối quần short và quần dài"],
    title: "Short-Sleeve Shirts with Shorts and Trousers | S.T Tailor",
    description: "Compare two untucked shirts at S.T Tailor, navy with dark trousers and light blue with beige shorts. Check where the hem falls with each waistband.",
    summary: [
      "A navy shirt falls over dark trousers in one showroom portrait. In the second fitting, the edge of a light blue shirt draws a clearer line across beige shorts.",
      "Trong ảnh tại nhà may, vạt sơ mi navy buông trên quần dài tối màu. Ở buổi thử thứ hai, đường lai sơ mi xanh nhạt hiện rõ hơn trên nền quần short màu be."
    ],
    views: [
      ["so-mi-navy-tay-ngan", "navy-short-sleeve-shirt-arm-bent", "navy-short-sleeve-shirt-showroom-portrait"],
      ["so-mi-xanh-nhat-tay-ngan", "light-blue-short-sleeve-shirt-front", "light-blue-short-sleeve-shirt-right-profile"]
    ],
    details: [
      ["Where the eye finds the hem", "Đường lai hiện rõ đến đâu",
        "On the navy shirt, follow the buttons down to the little opening at the bottom of the placket. That is the easiest place to see where shirt and trousers meet. On the lighter outfit, follow the whole curve from the front to the side. The contrast makes even a small change in length easy to see.",
        "Với sơ mi navy, hãy nhìn dọc hàng khuy đến khe hở nhỏ cuối nẹp. Đó là chỗ dễ thấy nhất nơi vạt áo chạm quần. Với bộ sáng màu, có thể nhìn theo cả đường cong của lai từ trước ra hông. Hai màu vải khác nhau giúp bạn nhận ra ngay cả khi chiều dài chỉ thay đổi đôi chút."],
      ["One shirt for two waistbands", "Một chiếc áo mặc với hai kiểu cạp quần",
        "Wear each pair at its usual height. Ask the tailor to pin the proposed hem, then sit and stand in both outfits. Check whether the belt shows at the side and whether the front covers more of the shorts than you would like. Agree on the length with your more frequently worn pair first.",
        "Hãy mặc từng chiếc quần ở độ cao cạp quen thuộc. Nhờ thợ may ghim thử lai áo rồi ngồi xuống và đứng lên với từng bộ. Xem thắt lưng có lộ ở hông và vạt trước có che quá nhiều phần quần short không. Nên chọn chiều dài trước theo chiếc quần bạn mặc thường xuyên hơn."]
    ],
    related: ["/dich-vu/so-mi-may-do/so-mi-tay-ngan/", "/cam-nang-may-do/chon-lai-ao-so-mi/"]
  }),
  illustratedStudy({
    route: "/du-an/buoi-thu-suit-navy/ao-co-tron-va-so-mi-ca-vat/",
    section: "client-work",
    labels: ["Navy suits with a crew neck or a tie", "Suit navy phối áo cổ tròn hoặc sơ mi và cà vạt"],
    title: "Navy Suit Fittings with a Crew Neck or Tie | S.T Tailor",
    description: "Compare two navy suit fittings in Ho Chi Minh City. See the lapels over a dark crew neck and the line of a striped tie above the jacket button.",
    summary: [
      "In one fitting, the tailor adjusts a navy lapel against a dark crew neck. In another, a pale shirt and striped tie make the opening between the lapels easy to trace down to the button.",
      "Trong một buổi thử, thợ may chỉnh ve áo navy trên nền áo cổ tròn sẫm màu. Ở bộ suit thứ hai, sơ mi sáng và cà vạt sọc giúp nhìn rõ khoảng mở giữa hai ve xuống đến khuy áo."
    ],
    views: [
      ["buoi-thu-suit-navy", "navy-suit-lapel-adjustment", "navy-suit-fitting-portrait", "navy-suit-fitting-profile"],
      ["suit-navy-mot-hang-khuy", "navy-single-breasted-suit-portrait", "navy-single-breasted-suit-front"]
    ],
    details: [
      ["The collar behind the neck", "Cổ áo khoác phía sau gáy",
        "With a crew neck, there is little shirt collar to fill the space behind the neck. Turn sideways and ask the tailor to check where the jacket collar rests. Then face the mirror with your hands lowered. Notice whether the lapels settle against your chest once you let go.",
        "Khi mặc áo cổ tròn, phía sau gáy không có lớp cổ sơ mi dựng lên. Hãy đứng nghiêng để thợ may xem cổ áo khoác tựa vào đâu. Sau đó, quay về phía gương, thả tay và quan sát xem ve áo có nằm êm trên ngực khi bạn buông tay không."],
      ["The line below the knot", "Đường cà vạt từ nút thắt xuống khuy áo",
        "In the second portrait, the diagonal stripes run down to the point where the jacket closes. If you wear both combinations, bring the shirt and tie to the same fitting. Fasten the shirt collar, tie your usual knot and check how much of the blade shows. Mention any change in pressure at the back of your neck.",
        "Trong ảnh bộ suit thứ hai, các sọc chéo chạy xuống điểm cài khuy áo khoác. Nếu thường mặc cả hai kiểu, hãy mang theo sơ mi và cà vạt đến cùng buổi thử. Cài khuy cổ, thắt cà vạt như thường ngày rồi xem phần bản lớn lộ ra bao nhiêu. Hãy cho thợ may biết nếu bạn thấy cổ áo ôm sát gáy hơn."]
    ],
    related: ["/du-an/phoi-co-so-mi-voi-ve-ao/", "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/kiem-tra-co-ao-khoac/"]
  }),
  illustratedStudy({
    route: "/du-an/thu-ao-khoac-tu-dung-den-ngoi/gau-quan-khi-ngoi/",
    section: "fittings",
    labels: ["Trouser length when seated", "Chiều dài ống quần khi ngồi"],
    title: "Trouser Hems When Seated and Standing | S.T Tailor",
    description: "See how light trousers fall over dark shoes with a plum blazer. Compare standing, seated and crossed-leg portraits before choosing the hem length.",
    summary: [
      "In the standing portrait the light trouser leg folds just above a dark shoe. Once the client sits, the hem lifts clear of the laces and the dark sock comes into view.",
      "Khi khách đứng, ống quần sáng màu tạo một nếp ngay trên giày sẫm. Lúc ngồi, gấu quần nâng lên khỏi dây giày, để lộ phần tất tối màu."
    ],
    views: [
      ["ao-khoac-tu-dung-den-ngoi", "plum-blazer-side-view-in-showroom-chair", "plum-blazer-full-length-cuff-check"],
      ["blazer-mau-man", "plum-blazer-seated", "plum-blazer-seated-crossed-legs"]
    ],
    details: [
      ["Both feet on the floor", "Đặt cả hai bàn chân xuống sàn",
        "The contrast between the pale trousers and dark socks makes the change in length easy to judge. At your fitting, sit back in a chair and place both feet on the floor. Check how far the hem rises and whether the trouser leg catches on the calf. Bring the socks you wear with these shoes.",
        "Màu quần sáng và màu tất sẫm giúp bạn dễ nhận ra gấu quần nâng lên bao nhiêu. Khi thử, hãy ngồi tựa lưng vào ghế, đặt hai bàn chân xuống sàn rồi xem gấu quần lên đến đâu và ống có vướng ở bắp chân không. Hãy mang đôi tất bạn thường đi với đôi giày này."],
      ["After crossing your legs", "Sau khi ngồi bắt chéo chân",
        "In the crossed-leg portrait, compare the two hems. Uncross your legs, stand and take a few steps before looking again. If the cloth still sits high, show the tailor where it catches. Extra length at the shoe may leave the same problem at the calf.",
        "Hãy so vị trí hai gấu quần trong ảnh khách ngồi bắt chéo chân. Khi thử, đặt chân xuống, đứng lên và đi vài bước rồi nhìn lại. Nếu ống quần vẫn bị kéo lên, hãy chỉ cho thợ may chỗ vướng. Nới thêm chiều dài ở gấu có thể vẫn chưa giải quyết được chỗ ôm ở bắp chân."]
    ],
    related: ["/du-an/phoi-giay-voi-suit/", "/cham-soc-khach-hang/thu-do-khi-ngoi/"]
  }),
  illustratedStudy({
    route: "/du-an/buoi-thu-suit-xam-nhat/chieu-dai-than-ao/",
    section: "fittings",
    labels: ["Jacket length at a pale grey suit fitting", "Chiều dài áo khoác khi thử suit xám nhạt"],
    title: "Jacket Length at a Pale Grey Suit Fitting | S.T Tailor",
    description: "Compare the front hem of a pale grey fitting jacket with a rear view in silver grey. See how the pockets and trouser line help you judge jacket length.",
    summary: [
      "The client holds the two front corners of a pale grey fitting jacket. A second view shows the lower edge of a silver-grey jacket from behind, where the trouser creases give a useful point of reference.",
      "Khách giữ hai đầu vạt trước khi thử áo khoác xám nhạt. Trong ảnh chụp từ sau, có thể dựa vào hai đường ly quần để xem tỷ lệ giữa gấu áo khoác xám bạc và phần ống quần lộ ra."
    ],
    views: [
      ["thu-do-qua-chuyen-dong", "pale-grey-fitting-jacket-hem", "pale-grey-fitting-standing", "pale-grey-fitting-turn"],
      ["chinh-vai-ao-xam-bac", "silver-grey-three-piece-back-fitting", "silver-grey-jacket-sleeve-finish"]
    ],
    details: [
      ["The space beneath the pockets", "Khoảng vải dưới miệng túi",
        "In the close view, use the pocket openings to judge the depth of cloth below them. Ask the tailor to fold one side of the hem under for a moment. You can see how a shorter length changes the space under the pocket as well as the curve of the front corner. Release both sides before assessing the fall.",
        "Trong ảnh cận, hãy lấy miệng túi làm mốc để xem phần vải phía dưới dài bao nhiêu. Nhờ thợ may gập thử một bên gấu vào trong. Bạn sẽ thấy khi áo ngắn đi, cả khoảng vải dưới túi lẫn đường cong ở đầu vạt đều thay đổi. Hãy buông cả hai vạt trước khi xem độ rủ."],
      ["A second view from behind", "Nhìn thêm từ phía sau",
        "The rear photograph shows the centre seam ending above the two trouser legs. Stand in your usual shoes and let your arms hang naturally. Ask to see the whole back in a second mirror. If you prefer a little more coverage over the seat, check the proposed length from the side as well as the back.",
        "Ảnh phía sau cho thấy đường ráp giữa lưng kết thúc ngay trên hai ống quần. Hãy đi đôi giày thường dùng, thả tay tự nhiên và nhờ thợ may đặt thêm gương để nhìn trọn thân sau. Nếu muốn áo che phần mông nhiều hơn, hãy xem chiều dài dự kiến từ cả phía sau lẫn bên hông."]
    ],
    related: ["/du-an/thu-than-sau-ao-suit/", "/cam-nang-may-do/kiem-tra-phom-suit/"]
  }),
  {
    route: "/san-pham/suit-nu-trang/chon-ao-mac-trong/",
    section: "womenswear",
    source: "ShowcasePhotoStory.html",
    labels: ["Choosing a top for a white tailored suit", "Chọn áo mặc trong cho suit nữ trắng"],
    title: "Choosing a Top for a White Women’s Suit | S.T Tailor",
    description: "Use S.T Tailor’s white women’s suit to compare neckline, colour and fabric opacity, and check each layer with the jacket open and fastened.",
    summary: ["The red top in this showroom photograph brings colour to the opening of a white notch-lapel jacket. Compare it with a pale top to decide how much contrast you want at the neckline.", "Áo đỏ trong ảnh tại nhà may tạo điểm nhấn giữa hai ve chữ K của áo khoác trắng. Hãy so với áo màu nhạt để chọn độ tương phản phù hợp ở vùng cổ."],
    image: "/media/2026/09/st-tailor-womens-white-suit.jpg",
    imageAlt: "White women’s suit with a red top visible between the jacket lapels | Suit nữ trắng với áo đỏ lộ giữa hai ve áo khoác",
    collections: [],
    details: [
      ["Compare the neckline with the jacket on", "So đường cổ khi mặc cùng áo khoác", "Bring one top close to the colour of the suit and another in a deeper shade. Stand a few paces back from the mirror to see where each neckline meets the lapels. Fasten the jacket, sit down, then check how the top settles when you stand. A narrow neckline can look different with the jacket open.", "Hãy mang một áo có màu gần với bộ suit và một áo tông đậm hơn. Đứng cách gương vài bước để xem đường cổ của từng áo nằm ở đâu so với ve áo khoác. Cài khuy, ngồi xuống rồi đứng lên để xem áo trong về dáng ra sao. Cổ áo hẹp có thể trông khác khi mở vạt."],
      ["Check for show-through in window light", "Thử độ che phủ dưới ánh sáng cửa sổ", "Look at the sleeve and side of the jacket as well as the open front. Dark fabric or raised seams underneath can show through some white cloths. Check the pairing under light similar to your venue. If you are commissioning a similar suit, ask to compare the proposed lining against the outer cloth and the top you intend to wear.", "Hãy nhìn cả tay áo và bên hông, bên cạnh phần vạt mở. Áo trong tông đậm hoặc đường may nổi có thể lộ qua một số loại vải trắng. Hãy xem lại dưới ánh sáng gần giống nơi bạn sẽ mặc. Nếu đặt may bộ tương tự, hãy nhờ nhà may đặt lớp lót dự định dùng cạnh vải ngoài và áo bạn muốn phối để so sánh."]
    ],
    related: ["/san-pham/suit-nu-trang/", "/san-pham/suit-nu-trang/tui-va-chieu-dai-ao/", "/chon-vai-may-do/so-sanh-vai-duoi-anh-sang/", "/dich-vu/trang-phuc-nu/", "/gallery/trang-phuc-nu/"]
  },
  {
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/thu-ao-cho-le-ky-ket/",
    section: "client-work",
    source: "ShowcasePhotoStory.html",
    labels: ["Fitting a jacket for a signing ceremony", "Thử áo khoác cho lễ ký kết"],
    title: "A Suit Fitting for a Signing Ceremony in HCMC | S.T Tailor",
    description: "At a fitting in Ho Chi Minh City, check jacket sleeves, shirt cuffs and the fit across your back as you sit to sign, exchange documents and stand for photographs.",
    summary: ["A jacket that looks right with your arms at your sides can feel quite different when you reach across a table. At the fitting, try the three movements you will make at the ceremony with a pen and a folder.", "Chiếc áo khoác vừa vặn khi buông tay có thể hơi căng lúc bạn vươn người qua bàn. Khi thử đồ, hãy dùng một cây bút và bìa hồ sơ để thử ba động tác thường gặp trong lễ ký kết."],
    image: "/media/2026/12/st-tailor-navy-suit-fitting-reaching-forward.webp",
    imageAlt: "The client extends both arms as the tailor checks the navy jacket. Four cuff buttons follow the raised forearm. | Khách đưa hai tay về trước khi thử áo navy. Bốn khuy ở cửa tay áo nằm dọc theo cẳng tay đang nâng lên.",
    collections: [],
    details: [
      ["Sit down and sign", "Ngồi vào bàn và ký tên", "Wear your usual watch and fasten the shirt cuffs. Rest your writing arm on the table and sign near the bottom of a sheet. Tell the tailor if the cuff catches on the watch or the sleeve presses against the inside of your elbow.", "Đeo chiếc đồng hồ thường dùng rồi cài khuy măng sét. Đặt cẳng tay thuận lên bàn và ký gần cuối trang giấy. Hãy cho thợ may biết nếu măng sét vướng vào đồng hồ hoặc tay áo ép vào mặt trong khuỷu tay."],
      ["Pass the folder across the table", "Trao hồ sơ qua bàn", "Hold the folder in both hands and pass it to someone sitting opposite. The navy fitting photograph shows a similar reach. Check whether the collar lifts away from the shirt or the back feels tight between the shoulder blades.", "Cầm bìa hồ sơ bằng hai tay và trao cho người ngồi đối diện. Trong ảnh thử áo navy, khách cũng đưa tay về phía trước như vậy. Hãy để ý xem cổ áo khoác có hở khỏi cổ sơ mi hay phần lưng giữa hai bả vai có bị căng không."],
      ["Stand for the photograph", "Đứng chụp ảnh", "Stand up, fasten the jacket and hold the open folder at the height planned for the photograph. Lower it again. If the front stays caught on the waistband, show the tailor where the fabric gathers before you smooth it down.", "Đứng dậy, cài khuy áo khoác rồi mở bìa hồ sơ và nâng đến độ cao dự kiến khi chụp ảnh. Sau đó hạ tay xuống. Nếu vạt áo còn mắc ở lưng quần, hãy chỉ cho thợ may chỗ vải bị dồn trước khi vuốt phẳng."]
    ],
    related: ["/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/", "/du-an/buoi-thu-suit-navy/cai-khuy-va-dua-tay-ve-truoc/", "/du-an/thu-mang-set-voi-tay-ao-khoac/tay-ao-khi-xem-dong-ho/", "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/anh-tap-the-chinh-thuc/", "/lien-he/"]
  },
  {
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/ngoai-troi-va-phong-hop/",
    section: "client-work",
    source: "ShowcasePhotoStory.html",
    labels: ["Conference clothing for outdoor arrivals and indoor meetings", "Trang phục hội nghị khi đón khách ngoài trời và họp trong phòng"],
    title: "Tailoring for Outdoor Arrivals and Indoor Meetings | S.T Tailor",
    description: "Plan conference formalwear for outdoor arrivals and air-conditioned rooms in Ho Chi Minh City. Compare swatches, lining and layers at the fitting.",
    summary: ["A reception outdoors and a long meeting in air conditioning can call for different layers. Ask the organiser when jackets need to stay on, then use that schedule to choose cloth, lining and what to wear underneath.", "Phần đón khách ngoài trời và buổi họp dài trong phòng máy lạnh có thể cần những lớp áo khác nhau. Hãy hỏi ban tổ chức khi nào cần mặc áo khoác, rồi dựa vào lịch đó để chọn vải, lớp lót và áo mặc trong."],
    image: "/media/2026/09/st-tailor-gallery-canonico-cloth-books.jpg",
    imageAlt: "Pale and charcoal Vitale Barberis Canonico suiting swatches in an open sample book at S.T Tailor | Mẫu vải suit sáng và xám than trong sổ mẫu Vitale Barberis Canonico mở tại S.T Tailor",
    collections: [],
    details: [
      ["Start with the programme", "Xem lịch trình trước khi chọn trang phục", "Find the longest period you will spend outdoors and the point at which you can remove your jacket. If the group must wear matching jackets for an arrival photograph, try them together with shoes, shirts and name badges. Check that the shirt or blouse also meets the dress code when the jacket comes off indoors.", "Hãy xem khoảng thời gian dài nhất bạn sẽ ở ngoài trời và lúc có thể cởi áo khoác. Nếu cả đoàn cần mặc áo khoác đồng bộ để chụp ảnh khi đến, hãy thử cùng giày, áo trong và thẻ tên. Kiểm tra xem sơ mi hay áo kiểu có còn phù hợp với quy định trang phục khi cởi áo khoác trong phòng không."],
      ["Compare cloth and lining together", "So sánh vải ngoài cùng lớp lót", "At the showroom, compare how two suiting cloths feel over the intended shirt. Ask the tailor to show how the proposed lining changes the weight and movement of the jacket. View the swatches by a window and under indoor lighting if the group will be photographed in both places.", "Tại nhà may, hãy so cảm giác của hai loại vải suit khi đặt trên chiếc sơ mi dự định mặc. Nhờ thợ may cho xem lớp lót đã chọn ảnh hưởng thế nào đến độ nặng và độ linh hoạt của áo khoác. Nếu đoàn sẽ chụp ảnh ở cả hai nơi, hãy xem mẫu cạnh cửa sổ và dưới ánh đèn trong nhà."],
      ["Rehearse the change during a fitting", "Mặc thử khi thay đổi lớp áo", "Wear the layers you plan to use and repeat a short walk, a seated discussion and a greeting. Take the jacket off and put it on again with the intended accessories in place. Tell the fitter where a layer bunches or catches so there is time to adjust it before collection.", "Mặc các lớp áo dự định dùng rồi thử đi vài bước, ngồi trao đổi và chào hỏi. Cởi rồi mặc lại áo khoác khi đã đeo đủ phụ kiện. Nếu có chỗ bị dồn vải hoặc vướng, hãy chỉ cho thợ may để kịp chỉnh trước khi nhận đồ."]
    ],
    related: ["/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/", "/du-an/trang-phuc-hoi-nghi/tu-phien-hop-den-tiec-chieu-dai/", "/cam-nang-may-do/chon-lot-ao-khoac/lot-toan-phan-va-ban-phan/", "/chon-vai-may-do/vai-len-y/", "/lien-he/"]
  },
  {
    route: "/san-pham/ao-khoac-navy-ve-chu-k/duong-xe-va-phom-sau/",
    section: "suits-and-jackets",
    source: "ShowcasePhotoStory.html",
    labels: ["The vent and back of a navy jacket", "Đường xẻ và phom lưng áo khoác navy"],
    title: "Back and Vent Fit on a Navy Notch-Lapel Jacket | S.T Tailor",
    description: "Compare front, side and back photographs of a finished S.T Tailor navy jacket. See how to check the rear vent and hem while standing, walking and sitting.",
    summary: ["The side and back photographs show how the navy jacket falls below the waist. Use these views to tell your fitter where the hem or vent changes shape as you move.", "Ảnh nghiêng và ảnh sau cho thấy thân áo khoác navy rủ thế nào từ eo trở xuống. Hãy dùng các góc nhìn này để chỉ cho thợ may chỗ gấu áo hoặc đường xẻ đổi dáng khi bạn cử động."],
    image: "/media/2026/09/navy-suit-construction.jpeg",
    imageAlt: "Four views of a navy jacket showing the front, a side view with the rear vent, the back and a lapel detail | Bốn góc áo khoác navy gồm mặt trước, mặt nghiêng thấy đường xẻ sau, mặt lưng và ảnh cận ve áo",
    collections: [],
    details: [
      ["Look at the hem from behind", "Quan sát gấu áo từ phía sau", "Stand in your usual posture with your hands by your sides. Ask to see the back in a second mirror. Note whether the vent lies flat and the hem hangs evenly. If an edge lifts or the vent spreads at rest, let the fitter check the balance and room through the seat before choosing an adjustment.", "Đứng ở tư thế tự nhiên, thả lỏng hai tay và dùng thêm một gương để xem mặt sau. Quan sát đường xẻ có nằm phẳng và gấu áo có rủ đều không. Nếu một mép gấu bị nhấc hoặc đường xẻ hở ngay khi đứng yên, hãy để thợ may kiểm tra độ cân bằng của áo và khoảng nới ngang mông trước khi chỉnh."],
      ["Check the vent after sitting", "Kiểm tra đường xẻ sau khi ngồi", "Open the front fastening, sit as you would at a desk or dinner table, then stand and walk a few paces. Tell the fitter if the vent catches or the back stays bunched. Try again with the trousers and shirt you expect to wear so the fitter can see how the layers move together.", "Mở khuy áo, ngồi như khi làm việc hoặc dự tiệc, rồi đứng dậy và bước vài bước. Hãy nói với thợ may nếu mép đường xẻ bị mắc hoặc phần lưng vẫn dồn vải. Thử lại với quần và sơ mi dự định mặc để thợ may quan sát các lớp khi bạn cử động."]
    ],
    related: ["/san-pham/ao-khoac-navy-ve-chu-k/", "/cam-nang-may-do/chon-duong-xe-ao-khoac/", "/dich-vu/ao-khoac-may-do/", "/gallery/ky-thuat-may-ao-khoac/"]
  },
  {
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/thu-do-khi-dung-xe-lan/",
    section: "client-work",
    source: "ShowcasePhotoStory.html",
    labels: ["Conference clothing for a wheelchair user", "Trang phục hội nghị cho người dùng xe lăn"],
    title: "Conference Tailoring and Wheelchair Fittings | S.T Tailor",
    description: "Plan a seated fitting for conference formalwear in Ho Chi Minh City. Check the jacket front, trouser hem and pocket access with the chair and the layers you use.",
    summary: ["The pale-grey suit shown here is a showroom reference. When planning conference clothing for a wheelchair user, assess the outfit with the wearer in their own chair and ask which movements and fastenings matter to them.", "Bộ suit xám nhạt trong ảnh là mẫu tham khảo tại nhà may. Khi chuẩn bị trang phục hội nghị cho người dùng xe lăn, hãy thử đồ với chiếc xe họ thường dùng và hỏi họ cần cử động hoặc thao tác với khuy, khóa ra sao."],
    image: "/media/2026/09/st-tailor-gallery-gray-double-breasted-suit.png",
    imageAlt: "Pale-grey double-breasted suit displayed on a tailoring form | Bộ suit xám nhạt hai hàng khuy trưng bày trên ma-nơ-canh",
    collections: [],
    details: [
      ["Plan the appointment with the wearer", "Lên lịch thử cùng người mặc", "Ask the wearer about their preferred fitting position, the space their chair needs and whether they want a companion present. Contact the showroom before booking to check the first-floor entrance and room to manoeuvre. For a group visit, give the wearer a fitting slot with enough time to try the full outfit at their own pace.", "Hãy hỏi người mặc muốn thử ở tư thế nào, xe cần bao nhiêu khoảng trống và họ có muốn người đi cùng hay không. Trước khi đặt lịch, hãy liên hệ nhà may để hỏi về lối lên lầu 1 và khoảng trống để di chuyển xe. Nếu đến cùng đoàn, nên dành một khung giờ đủ rộng để người mặc thử cả bộ theo nhịp của mình."],
      ["Check the clothes in the working position", "Kiểm tra trang phục ở tư thế làm việc", "Try the jacket open and fastened. Check where the front rests against the lap, how the sleeves sit near the hand rims or controls, and whether the wearer can reach the pockets and fastenings they use. Look at the trouser hem with their shoes and footrests in place. If the cloth catches or presses somewhere, show the fitter where it happens before the garment is finished.", "Hãy thử áo khoác cả khi mở vạt lẫn cài khuy. Quan sát vạt áo nằm ở đâu trên đùi, tay áo có vướng vành đẩy hoặc bộ điều khiển không và người mặc có dễ dùng túi, khuy hay khóa không. Kiểm tra lai quần khi đã mang giày và đặt chân lên bàn để chân. Nếu vải bị mắc hoặc cấn, hãy chỉ đúng vị trí cho thợ may trước khi hoàn thiện."],
      ["Rehearse the occasion at the final fitting", "Thử theo tình huống thật ở buổi cuối", "Bring any layer, badge or device you will use on the day. Try approaching a table, greeting someone and posing for a photograph. If the organiser needs a coordinated look, agree which visible details should match across the group and give each wearer room to choose the cut and closures that suit them.", "Mang theo áo mặc trong, thẻ đeo hoặc thiết bị sẽ dùng trong ngày hội nghị. Thử tiến đến bàn, chào hỏi và tạo dáng chụp ảnh. Nếu ban tổ chức cần trang phục đồng bộ, hãy thống nhất các chi tiết nhìn thấy cần giống nhau và để mỗi người chọn phom, khuy hoặc khóa phù hợp với mình."]
    ],
    related: ["/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/", "/cham-soc-khach-hang/chuan-bi-khi-can-ho-tro-di-lai/", "/cham-soc-khach-hang/thu-do-khi-ngoi/", "/lien-he/"]
  },
  {
    route: "/san-pham/suit-nau-nhat-lai-lat/ghim-cai-ve-ao/",
    section: "suits-and-jackets",
    source: "ShowcasePhotoStory.html",
    labels: ["Fitting a lapel pin on a light brown suit", "Thử ghim cài ve trên suit nâu nhạt"],
    title: "Fitting a Lapel Pin on a Tailored Suit | S.T Tailor",
    description: "See a gold-toned pin on a light brown S.T Tailor suit. Bring your pin, badge or boutonnière to check how the lapel carries it at your fitting.",
    summary: [
      "A small gold-toned pin sits on the notch lapel of this light brown suit, above the breast pocket and beside a darker tie. The close view shows how much space a single accessory takes up on the lapel.",
      "Chiếc ghim nhỏ ánh vàng nằm trên ve chữ K của bộ suit nâu nhạt, phía trên túi ngực và cạnh cà vạt tông đậm. Ảnh cận cho thấy kích thước của món phụ kiện so với bề rộng ve áo."
    ],
    image: "/media/2026/09/st-tailor-archive-founder-two.jpeg",
    imageAlt: "Gold-toned lapel pin on a light brown suit beside a white shirt collar and brown tie | Ghim cài ve ánh vàng trên suit nâu nhạt, cạnh cổ sơ mi trắng và cà vạt nâu",
    collections: [],
    details: [
      ["Bring the pin and its fastening", "Mang theo ghim và chốt giữ", "Bring the actual pin, event badge or boutonnière and any instructions from the organiser. Show the fitter how it attaches. An existing lapel buttonhole may take a narrow stem or fastening. For a larger piece, ask the tailor to assess its weight and the cloth before putting a new hole through a finished lapel.", "Hãy mang chiếc ghim, huy hiệu hoặc hoa cài bạn sẽ dùng, cùng hướng dẫn của ban tổ chức nếu có. Cho thợ may xem cách gắn. Khuyết ve có sẵn có thể giữ một cuống hoa nhỏ hoặc chốt mảnh. Với phụ kiện lớn hơn, hãy để thợ may xem trọng lượng và mặt vải trước khi xuyên ghim qua ve áo đã hoàn thiện."],
      ["Check how the lapel rolls with the jacket fastened", "Kiểm tra dáng ve khi cài khuy áo khoác", "Try the pin with the shirt and tie you plan to wear. Button the jacket as you normally would and turn slightly in the mirror. If the pin pulls the lapel down or its backing catches a layer underneath, ask the fitter to show you a second position or a way to support it from behind. Try the full combination before deciding where it should sit.", "Thử ghim cùng sơ mi và cà vạt bạn dự định mặc. Cài khuy áo khoác như thường lệ rồi xoay nhẹ người trước gương. Nếu ghim kéo trĩu ve hoặc mặt sau của chốt mắc vào lớp áo bên trong, hãy nhờ thợ may thử vị trí khác hoặc cách đỡ từ mặt trong. Thử cùng cả bộ trước khi chọn vị trí ghim."],
      ["Compare a close view and a full-length view", "So sánh ảnh cận và ảnh toàn thân", "Look at the lapel beside the tie and pocket square from a few paces away. For an event photograph, try the outfit in light close to the venue’s. Take the pin off before packing or cleaning the jacket and store the fastening with it.", "Đứng cách gương vài bước để nhìn ve áo cùng cà vạt và khăn túi ngực. Nếu sẽ chụp ảnh tại sự kiện, hãy thử cả bộ dưới ánh sáng gần giống nơi tổ chức. Tháo ghim trước khi đóng gói hoặc giặt áo khoác và cất chốt cùng ghim."]
    ],
    related: ["/san-pham/suit-nau-nhat-lai-lat/", "/cam-nang-may-do/chon-ve-ao-khoac/", "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/phoi-phu-kien-cua-doan/", "/bao-quan-giat-la/bao-quan-lop-lot-va-phu-lieu/"]
  },
  {
    route: champagneWrapDressTie,
    section: "womenswear",
    source: "ShowcasePhotoStory.html",
    labels: ["Fitting the waist tie on a wrap dress", "Thử vị trí thắt đai trên đầm quấn"],
    title: "Waist Tie and Front Overlap on a Wrap Dress | S.T Tailor",
    description: "Use the champagne wrap dress to see how tie placement changes the neckline and front overlap. Check both at a fitting before settling on a fastening.",
    summary: [
      "On the champagne dress, the cloth tie draws the two front panels together at the waist. At a fitting, check whether the knot suits the way you sit and move, and whether the front needs a separate fastening.",
      "Trên mẫu đầm màu vàng kem, đai vải giữ hai vạt trước tại eo. Khi thử, hãy xem nút thắt có vướng lúc ngồi hay cử động không, rồi cân nhắc có cần thêm chốt giữ vạt hay không."
    ],
    image: "/media/2026/12/st-tailor-champagne-wrap-dress.webp",
    imageAlt: "Champagne wrap dress on a dress form with the cloth knot visible at the waist and two overlapping skirt panels | Đầm quấn màu vàng kem trên ma-nơ-canh, thấy rõ nút thắt đai vải ở eo và hai vạt váy chồng lên nhau",
    collections: [],
    details: [
      ["Mark where the knot should sit", "Đánh dấu vị trí nút thắt", "Tie the dress with the same tension you would use to get ready for the event. A knot placed farther to one side may clear the front of a seat belt or sit more comfortably under a jacket. Have the fitter mark the point while you stand, then check it seated so the tie does not press into your waist.", "Thắt đai với độ chặt bạn thấy dễ chịu khi mặc đi dự tiệc. Nút thắt lệch sang một bên có thể bớt vướng khi cài dây an toàn hoặc mặc thêm áo khoác. Nhờ thợ may đánh dấu lúc đứng, rồi ngồi xuống để xem nút thắt có cấn ở eo không."],
      ["Check the neckline and the inner panel", "Kiểm tra đường cổ và vạt trong", "Fasten the dress in front of a mirror, reach forward and turn. If the neckline shifts or the inner panel pulls away, ask the fitter to pin the overlap in a second position so you can compare. Try each position with the undergarments you expect to wear.", "Mặc đầm trước gương, đưa tay ra trước rồi xoay người. Nếu đường cổ xê dịch hoặc vạt trong tách ra, nhờ thợ may ghim thử độ chồng vạt ở vị trí khác để so sánh. Thử từng vị trí với đồ lót bạn dự định mặc."],
      ["Decide how the dress should fasten", "Chọn cách giữ vạt đầm", "Ask whether a small inner tie or discreet fastener would hold the overlap without adding a visible ridge. Where the fabric is light, have the fitter show how the closure could be supported so it does not pull at a single point. Practise opening and fastening it on your own before the final check.", "Hỏi xem một dây buộc nhỏ bên trong hoặc chốt cài kín có thể giữ hai vạt mà không làm cộm mặt vải hay không. Với vải mỏng, nhờ thợ may chỉ cách gia cố chỗ cài để lực không dồn vào một điểm. Hãy tự mở và cài lại trước khi kiểm tra lần cuối."]
    ],
    related: [champagneWrapDress, "/cam-nang-may-do/thu-dam-va-chan-vay/", "/san-pham/dam-quan-hoa-hong-tim/dat-hoa-tiet-tren-vat-cheo/", "/dich-vu/trang-phuc-nu/", "/gallery/trang-phuc-nu/"]
  },
  {
    route: birdMotifCutting,
    section: "suits-and-jackets",
    source: "ShowcasePhotoStory.html",
    labels: ["Setting the direction of a jacket pattern", "Đặt hướng họa tiết trên áo khoác"],
    title: "How to Lay Out Directional Motifs on a Jacket | S.T Tailor",
    description: "Use the S.T Tailor bird-motif jacket to see where a directional design meets a lapel and a pocket flap, and what to agree before cutting.",
    summary: [
      "On this royal-blue jacket, birds and branches run across the front, sleeves and flap pockets. See what to look for when laying out a cloth with a directional pattern.",
      "Trên áo khoác xanh lam đậm này, họa tiết chim và cành trải qua thân trước, tay áo và nắp túi. Xem những điểm cần cân nhắc khi bố trí vải có hoa văn theo một hướng."
    ],
    image: "/media/2026/12/st-tailor-royal-blue-bird-motif-jacket.webp",
    imageAlt: "Royal-blue jacket on a hanger with tonal bird-and-branch motifs over the front, sleeves and flap pockets | Áo khoác xanh lam đậm treo trên móc, có họa tiết chim và cành cùng tông trên thân trước, tay áo và nắp túi",
    collections: [],
    details: [
      ["Lay out a full repeat", "Xem trọn một lần lặp của hoa văn", "Ask to see enough cloth to follow a whole bird and the branches around it. Look at the cloth upright, as it will hang on the body. Decide which motif you want most visible on the chest or lower front, then let the cutter check where that position falls on the grain and how much cloth the layout needs.", "Hãy xem một đoạn vải đủ rộng để thấy trọn hình chim và các cành xung quanh. Đặt mẫu vải theo chiều sẽ rủ trên người khi mặc. Chọn hình bạn muốn thấy rõ nhất ở ngực hoặc thân dưới, rồi để thợ cắt kiểm tra vị trí đó theo canh sợi và tính lượng vải cần dùng."],
      ["Check the lapel and flap edges", "Xem mép ve áo và nắp túi", "The lapel folds back, and each flap covers part of the jacket front. Compare which parts of a motif will be visible with the jacket buttoned and open. At a pocket, decide whether the pattern should continue across the flap or whether you would prefer a quieter section of cloth there.", "Ve áo gập ra ngoài, còn nắp túi che một phần thân trước. Hãy so xem phần nào của họa tiết lộ ra khi cài khuy và khi mở áo. Ở miệng túi, bạn có thể chọn để họa tiết chạy tiếp qua nắp hoặc dùng một khoảng vải ít hoa văn hơn."],
      ["Judge the scale at a distance", "Quan sát tỷ lệ họa tiết từ xa", "Step back from the mirror and turn to see the sleeves in profile. Under softer light, a tonal motif may first read as texture. Bring a plain shirt or top to the fitting so you can see how much of the pattern you want the jacket to carry on its own.", "Lùi khỏi gương rồi xoay người để xem tay áo từ bên hông. Dưới ánh sáng dịu, họa tiết cùng tông có thể trông như vân vải. Hãy mang sơ mi hoặc áo trong trơn đến buổi thử để cân nhắc mức độ nổi bật của hoa văn trên áo khoác."]
    ],
    related: [birdMotifJacket, "/du-an/thu-vien-vai/vai-hoa-van-hac-va-paisley/", "/chon-vai-may-do/so-sanh-vai-duoi-anh-sang/", "/cam-nang-may-do/chon-tui-ao-khoac/", "/dich-vu/ao-khoac-may-do/"]
  },
  {
    route: "/san-pham/suit-trang-nga-quan-ong-rong/phoi-ao-va-quan-roi/",
    section: "womenswear",
    source: "ShowcasePhotoStory.html",
    labels: ["Wearing an ivory suit as separates", "Phối riêng áo khoác và quần suit trắng ngà"],
    title: "How to Wear an Ivory Trouser Suit as Separates | S.T Tailor",
    description: "See how the jacket and wide-leg trousers of an S.T Tailor ivory suit can work as separates. Bring the tops and shoes you plan to wear to your fitting.",
    summary: [
      "This finished ivory suit pairs a one-button jacket with wide-leg trousers. A red top shows at the neckline. If you plan to wear the jacket and trousers separately, bring the pieces you would pair with each to the fitting.",
      "Bộ suit trắng ngà đã hoàn thiện gồm áo khoác một khuy và quần ống rộng. Một phần áo đỏ lộ ở cổ. Nếu muốn mặc riêng áo khoác hoặc quần, hãy mang đến buổi thử những món bạn định phối cùng từng phần."
    ],
    image: photoSource("ivory-suit-wide-trousers-full-length"),
    imageAlt: "Ivory notch-lapel jacket and matching wide-leg trousers with a red neckline accent on a dress form | Áo khoác trắng ngà ve chữ K, quần ống rộng đồng màu và điểm đỏ ở cổ trên ma-nơ-canh",
    collections: [],
    details: [
      ["Wear the jacket with a different waistline", "Thử áo khoác cùng một kiểu cạp hoặc eo khác", "The flap pockets give you a reference for where the jacket ends against a skirt or a darker trouser. Bring your usual separates and fasten the jacket over each. Check from the side whether the other waistband makes a ridge under the front and whether you can sit comfortably with the jacket on.", "Túi nắp là mốc để quan sát chiều dài áo khi phối chân váy hoặc quần tối màu. Hãy mang những món bạn thường mặc và thử cài áo khoác với từng món. Nhìn nghiêng xem phần cạp bên trong có hằn lên thân trước áo hay không, rồi ngồi xuống để thử độ thoải mái."],
      ["Try the trousers with a top you would wear on its own", "Thử quần cùng chiếc áo bạn sẽ mặc riêng", "Without the jacket, the waist and pockets are more visible. Try the trousers with a blouse worn as you normally wear it. Sit for a moment, stand and look at the front and side. If you will wear a different heel with the separates, bring both pairs of shoes and choose which pair sets the finished hem.", "Khi bỏ áo khoác, phần cạp và túi quần lộ rõ hơn. Hãy thử quần với áo kiểu theo đúng cách bạn thường mặc. Ngồi một lúc, đứng lên rồi quan sát thân trước và bên hông. Nếu sẽ đổi độ cao gót khi mặc quần riêng, hãy mang cả hai đôi giày và chọn đôi làm mốc khi chốt lai."],
      ["Care for the jacket and trousers together", "Chăm sóc cả áo khoác và quần đồng bộ", "If one piece is worn more often, check both in daylight before wearing them together again. Follow the care instructions for the cloth and ask a cleaner to assess both pieces when the suit needs cleaning. Bring the two pieces to the showroom if you later want to check a change in fit or add a matching item.", "Nếu mặc một món thường xuyên hơn, hãy xem cả hai dưới ánh sáng tự nhiên trước khi phối lại thành bộ. Làm theo hướng dẫn bảo quản của vải. Khi cần làm sạch, hãy nhờ nơi giặt chuyên nghiệp xem cả hai món. Nếu sau này muốn kiểm tra độ vừa hoặc may thêm món đồng bộ, hãy mang cả áo và quần đến nhà may."]
    ],
    related: ["/san-pham/suit-trang-nga-quan-ong-rong/", "/dich-vu/quan-tay-may-do/quan-tay-nu/", "/cam-nang-may-do/thu-suit-nu-voi-ao-trong/", "/chon-vai-may-do/kiem-tra-do-xuyen-sang-cua-vai/", "/bao-quan-giat-la/", "/gallery/trang-phuc-nu/"]
  },
  {
    route: "/du-an/khach-hang-quoc-te/",
    section: "client-work",
    source: "ShowcasePhotoStory.html",
    labels: ["Tailoring for clients visiting from abroad", "May đo cho khách từ nước ngoài"],
    title: "Bespoke Tailoring for Clients Visiting Vietnam | S.T Tailor",
    description: "See client fittings and garment handovers at S.T Tailor. Plan a bespoke order around your visit to Ho Chi Minh City or trip home to Vietnam.",
    summary: [
      "A showroom photograph captures a client receiving a finished order at S.T Tailor. If you live abroad, tell us which days you will be in Ho Chi Minh City and when you need the outfit. We can then discuss the pieces you have in mind and the time available for fittings.",
      "Ảnh tại nhà may ghi lại lúc khách nhận trang phục đã hoàn thiện ở S.T Tailor. Nếu đang sống ở nước ngoài, hãy cho chúng tôi biết những ngày bạn có mặt tại TP. Hồ Chí Minh và ngày cần mặc. Nhà may sẽ cùng bạn trao đổi về từng món dự định may và thời gian có thể dành cho các buổi thử."
    ],
    image: "/media/2026/09/st-tailor-gallery-international-client-one.jpg",
    imageAlt: "Client and S.T Tailor team member shake hands at a showroom garment handover | Khách và đại diện S.T Tailor bắt tay khi bàn giao trang phục tại nhà may",
    collections: [],
    details: [
      ["From your first message to the first fitting", "Từ tin nhắn đầu tiên đến buổi thử đầu", "Mention the main piece first, such as a suit, dress or jacket, and tell us where you will wear it. Photos of pieces you already own are especially helpful if you can point to a collar, shoulder or trouser line you like. At the showroom, we can compare cloth in person and work out which parts of the fit to prioritise, using English or Vietnamese as you prefer.", "Hãy nêu món chính trước, chẳng hạn như suit, đầm hoặc áo khoác, và cho biết bạn sẽ mặc ở đâu. Ảnh trang phục bạn đang có sẽ hữu ích hơn nếu chỉ rõ kiểu cổ, đường vai hoặc dáng quần bạn thích. Khi đến nhà may, chúng tôi có thể cùng bạn xem mẫu vải trực tiếp và xác định những điểm cần ưu tiên khi thử, bằng tiếng Anh hoặc tiếng Việt tùy bạn."],
      ["Let the intended wardrobe guide the fitting", "Thử đồ cùng những món bạn sẽ mặc", "In our client archive, Thái, a Vietnamese client based in Germany, wears his grey jacket over a black roll-neck. The standing and seated portraits show how the same jacket sits with that layer in place. Bring a layer of similar thickness to the first fitting if the clothes you will wear with your jacket are at home.", "Trong bộ ảnh khách hàng của nhà may, anh Thái, một khách người Việt sinh sống tại Đức, mặc áo khoác xám ngoài áo cổ lọ đen. Ảnh đứng và ngồi cho thấy phom áo khoác thay đổi thế nào khi mặc cùng lớp áo đó. Nếu các món dự định phối đang để ở nhà, hãy mang một lớp áo có độ dày tương tự đến buổi thử đầu tiên."],
      ["Make time to try on the finished pieces", "Dành thời gian mặc thử đồ hoàn thiện", "If the garments will travel with you, plan collection early enough to try on the complete outfit before you pack. If you will leave the city before collection, discuss a later visit or an available delivery option before you place the order. For a wedding or another fixed occasion, decide which piece you need on the day and which can follow later.", "Nếu sẽ mang trang phục theo khi đi xa, hãy sắp lịch nhận đủ sớm để mặc thử cả bộ trước khi xếp hành lý. Nếu rời thành phố trước ngày nhận, hãy trao đổi về lần ghé tiếp theo hoặc phương án giao phù hợp trước khi đặt may. Với lễ cưới hoặc sự kiện có ngày cố định, hãy xác định món nào cần mặc hôm đó và món nào có thể nhận sau."]
    ],
    related: ["/gallery/khach-hang-va-lich-hen/", "/du-an/ao-khoac-xam-cua-anh-thai/", "/du-an/ban-giao-trang-phuc-tai-showroom/", "/cam-nang-may-do/thu-do-khi-du-lich/", "/cham-soc-khach-hang/tu-van-may-do-tu-xa/", "/cham-soc-khach-hang/sap-xep-giao-trang-phuc/giao-trang-phuc-ra-nuoc-ngoai/", "/du-an/khach-hang-quoc-te/chinh-sua-suit-trong-chuyen-di-ngan/"]
  },
  {
    route: "/du-an/khach-hang-quoc-te/thu-so-mi-lua-voi-ao-khoac-len/",
    section: "client-work",
    source: "ShowcasePhotoStory.html",
    labels: ["Fitting a silk shirt under a wool jacket", "Thử sơ mi lụa cùng áo khoác len"],
    title: "Vietnamese Silk Shirts with Wool Jackets | S.T Tailor",
    description: "Visiting Ho Chi Minh City with a wool jacket? Bring it to a silk shirt fitting to compare collar height, cuff length and the colour of the cloth in daylight.",
    summary: [
      "If you are visiting Ho Chi Minh City to have a silk shirt made, bring the jacket you plan to wear with it back home. Just a few centimetres of silk will show at each wrist, while a much larger area catches the light between the lapels.",
      "Nếu dịp về TP. Hồ Chí Minh này bạn định may sơ mi lụa, hãy mang theo chiếc áo khoác sẽ mặc cùng khi trở về nơi mình sống. Ở mỗi cổ tay chỉ lộ một dải lụa nhỏ, còn khoảng lụa giữa hai ve áo rộng hơn và bắt sáng rõ hơn."
    ],
    image: "/media/2026/12/st-tailor-grey-pinstriped-swatch-in-book.webp",
    imageAlt: "Pale pinstripes across a grey sample in an open Vitale Barberis Canonico cloth book | Sọc mảnh sáng màu trên mẫu vải xám trong cuốn vải Vitale Barberis Canonico đang mở",
    collections: [],
    details: [
      ["Place the silk beside the lapel", "Đặt lụa cạnh ve áo", "Fold the silk sample to the width of a shirt front and slip one edge under the lapel. Turn towards the window, then step away. With a fine stripe like the one in this Vitale Barberis Canonico book, check whether the stripe still stands out when the silk catches the light.", "Gấp mẫu lụa theo bề rộng phần sơ mi lộ ra trước ngực rồi luồn một mép xuống dưới ve áo. Hãy xoay người về phía cửa sổ rồi lùi lại. Với sọc mảnh như trên mẫu vải Vitale Barberis Canonico trong ảnh, hãy xem đường sọc có còn rõ khi mặt lụa bắt sáng không."],
      ["Try the collar as you wear it", "Thử cổ áo theo thói quen", "If you usually leave the top button open, try the shirt that way. Sit down and turn your head. Look at the tips of the collar. If one slips outside the lapel, show us how you would like the collar to sit before we adjust the point length.", "Nếu thường mở khuy trên cùng, bạn cứ để như vậy khi thử áo. Hãy ngồi xuống, quay đầu sang hai bên rồi quan sát hai đầu lá cổ. Nếu một bên trượt ra ngoài ve áo, hãy chỉ cho nhà may vị trí bạn muốn trước khi chỉnh độ dài lá cổ."],
      ["Check each cuff before travelling", "Kiểm tra từng măng sét trước khi lên đường", "Put your watch on and reach for a bag. Check where each cuff settles when you lower your arms. Before leaving, ask us to note the cloth code and care instructions for the shirt separately from those for the jacket. Our Vietnamese silk comes from a producer with more than 35 years of experience making mulberry silk.", "Đeo đồng hồ rồi thử với lấy túi xách. Khi buông tay, hãy xem hai măng sét nằm ở đâu. Trước khi về, bạn có thể nhờ nhà may ghi riêng mã vải và cách chăm sóc sơ mi, tránh nhầm với hướng dẫn dành cho áo khoác. Lụa Việt Nam tại S.T Tailor đến từ đơn vị có hơn 35 năm kinh nghiệm sản xuất lụa tơ tằm."]
    ],
    related: ["/du-an/khach-hang-quoc-te/", "/chon-vai-may-do/lua-viet-nam/", "/chon-vai-may-do/vai-len-y/", "/du-an/phoi-co-so-mi-voi-ve-ao/", "/cham-soc-khach-hang/dat-may-tiep/so-sanh-so-mi-sau-khi-giat/", "/lien-he/"]
  },
  {
    route: "/du-an/khach-hang-quoc-te/chinh-sua-suit-trong-chuyen-di-ngan/",
    section: "client-work",
    source: "ShowcasePhotoStory.html",
    labels: ["Suit alterations on a short visit", "Chỉnh sửa suit trong chuyến đi ngắn"],
    title: "Suit Alterations for Visitors in Ho Chi Minh City | S.T Tailor",
    description: "Bringing a suit to Ho Chi Minh City? Plan an assessment around your departure, decide which changes to prioritise and leave time to try the finished work.",
    summary: [
      "If a suit you already own needs an adjustment during a short visit to Ho Chi Minh City, tell us when you arrive and when you need to wear it again. Bring the full suit so the tailor can see which changes would improve the fit and which would require more time.",
      "Nếu muốn chỉnh lại bộ suit đang có trong chuyến ghé ngắn ngày ở TP. Hồ Chí Minh, hãy cho nhà may biết ngày bạn đến và lúc cần mặc lại bộ đồ. Mang cả áo lẫn quần để thợ may xem phần nào chỉnh được và phần nào cần thêm thời gian."
    ],
    image: "/media/2026/09/st-tailor-client-fitting-suit-back.jpg",
    imageAlt: "Back of a black suit during a fit check at the showroom mirror | Mặt sau bộ suit đen khi kiểm tra phom trước gương tại nhà may",
    collections: [],
    details: [
      ["Show us what changes when you move", "Chỉ cho thợ may thấy phom thay đổi khi cử động", "Wear the shirt, shoes and belt you plan to use. Show the tailor where the garment pulls when you sit or lift your arms. Mention any earlier alterations. A tighter waistband and a sleeve that catches on a cuff call for separate checks, even if they are part of the same suit.", "Hãy mặc sơ mi, giày và thắt lưng bạn dự định dùng. Chỉ cho thợ may chỗ vải bị kéo khi bạn ngồi hoặc nâng tay. Nếu đồ từng được chỉnh sửa, hãy nói rõ. Cạp quần bị chật và tay áo mắc vào măng sét cần được kiểm tra riêng, dù cùng một bộ suit."],
      ["Agree on the work that fits your stay", "Chọn hạng mục phù hợp với thời gian lưu lại", "Tell us which concern makes the suit hardest to wear. Once we can see the seams, lining and construction, we can discuss what can be changed, the cost and a collection time. If one alteration needs longer, ask whether it can be left for another visit while the more urgent work goes ahead.", "Hãy nói điểm nào làm bạn khó mặc bộ suit nhất. Sau khi xem đường may, lớp lót và kết cấu, nhà may sẽ trao đổi về hạng mục có thể chỉnh, chi phí và lịch nhận. Nếu một hạng mục cần thêm thời gian, bạn có thể hỏi xem có thể để lại cho lần ghé sau và làm phần cấp thiết trước hay không."],
      ["Try the suit before you pack", "Mặc thử bộ suit trước khi xếp hành lý", "Set aside time to try the altered pieces together. Repeat the movement that exposed the problem and check the fit with the same shirt, shoes and belt. If you will leave before the work can be completed, discuss a later collection or ask which delivery options apply before proceeding.", "Dành thời gian thử lại các món đã chỉnh cùng nhau. Lặp lại động tác khiến trang phục bị căng hoặc vướng, rồi kiểm tra phom với đúng sơ mi, giày và thắt lưng lúc trước. Nếu phải rời thành phố trước khi hoàn thành, hãy trao đổi về việc nhận vào dịp khác hoặc hỏi phương án giao đồ trước khi làm."]
    ],
    related: ["/du-an/khach-hang-quoc-te/", "/chinh-sua-trang-phuc/", "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/thu-lai-khi-thay-doi-so-do/", "/cham-soc-khach-hang/sap-xep-giao-trang-phuc/"]
  },
  {
    route: "/du-an/khach-hang-quoc-te/ve-viet-nam-du-le-cuoi/",
    section: "client-work",
    source: "ShowcasePhotoStory.html",
    labels: ["Tailoring for a family wedding in Vietnam", "May đo khi về Việt Nam dự lễ cưới gia đình"],
    title: "Returning to Vietnam for a Family Wedding | S.T Tailor",
    description: "Plan suit or occasionwear fittings in Ho Chi Minh City when you return to Vietnam for a family wedding. Build the order around the first ceremony.",
    summary: [
      "If you are returning to Vietnam for a family wedding, work back from the first part of the event in which you take part. The S.T Tailor photograph shows a finished white trouser suit in wear, an example to consider when planning tailored separates for your own occasion.",
      "Nếu về Việt Nam dự lễ cưới gia đình, hãy tính ngược từ phần lễ đầu tiên bạn sẽ tham gia. Ảnh của S.T Tailor ghi lại một bộ suit quần trắng đã hoàn thiện khi mặc, để bạn tham khảo nếu muốn phối các món may đo cho dịp của mình."
    ],
    image: "/media/2026/09/st-tailor-client-womens-white-suit.jpg",
    imageAlt: "Client in a white trouser suit and pink top on a palm-lined promenade | Khách mặc suit quần trắng và áo hồng trên lối đi có hàng cọ",
    collections: [],
    details: [
      ["Ask which part of the wedding sets the dress code", "Hỏi rõ yêu cầu trang phục ở từng phần lễ", "A family ceremony and an evening reception can have different requirements. Ask the family which outfit they would like for the ceremony and whether a change makes sense before the reception. If you will wear áo dài for the ceremony and change later, plan the fitting around the separate outfit you would like made. Give the tailor the first date and time you need that outfit.", "Lễ gia đình và tiệc tối có thể có yêu cầu trang phục khác nhau. Hãy hỏi gia đình muốn bạn mặc gì trong phần lễ và có nên thay trước tiệc không. Nếu mặc áo dài khi làm lễ rồi thay đồ sau đó, hãy lên lịch thử cho bộ thứ hai bạn muốn đặt may. Cho thợ may biết ngày và giờ sớm nhất cần mặc bộ đó."],
      ["Fit the outfit with the rest of the wedding wardrobe", "Thử đồ cùng giày và áo phối cho lễ cưới", "Bring the shoes and layers you will use for each part of the day. A suit jacket can sit differently over a silk blouse than over a thicker top. If you plan to change shoes between the ceremony and reception, try the trousers with both pairs and decide which pair should set the final hem.", "Hãy mang theo giày và áo phối dùng trong từng phần của ngày cưới. Áo khoác suit có thể rủ khác khi mặc ngoài áo kiểu lụa so với khi phối áo dày hơn. Nếu sẽ đổi giày từ phần lễ sang tiệc, hãy thử quần với cả hai đôi và chọn đôi làm mốc khi chốt lai."],
      ["Prioritise the piece needed on the day", "Ưu tiên món cần mặc trong ngày cưới", "Family visits and travel between cities can leave gaps in the fitting schedule. Ask which pieces can be ready for the wedding after a final try-on. If a second piece would leave too little time, discuss finishing it for a later collection or using something you already own with the main piece.", "Lịch thăm gia đình và di chuyển giữa các thành phố có thể làm các buổi thử cách xa nhau. Hãy hỏi nhà may món nào có thể hoàn thiện và thử lần cuối kịp ngày cưới. Nếu thêm món thứ hai khiến lịch quá sát, hãy trao đổi về việc nhận món đó sau hoặc phối món chính với đồ bạn đang có."]
    ],
    related: ["/du-an/khach-hang-quoc-te/", "/gallery/trang-phuc-nu/", "/cam-nang-may-do/chuan-bi-trang-phuc-cuoi/", "/cam-nang-may-do/chuan-bi-trang-phuc-cuoi/trang-phuc-cha-me-hai-ben/", "/dich-vu/le-phuc-cuoi/", "/san-pham/suit-nu-trang/"]
  },
  {
    route: "/du-an/khach-hang-quoc-te/thu-va-nhan-do-khac-chuyen-di/",
    section: "client-work",
    source: "ShowcasePhotoStory.html",
    labels: ["Fitting and collecting on separate trips", "Thử và nhận trang phục ở hai chuyến đi"],
    title: "Bespoke Fittings Across Two Visits to Vietnam | S.T Tailor",
    description: "Arrange a first tailoring fitting in Ho Chi Minh City and plan final checks on a later visit, with guidance on fit changes, storage and handover.",
    summary: [
      "Some clients can return to Ho Chi Minh City for a final fitting and collection on a later trip. Use the first visit to agree on the garment and note what still needs checking. This view of Thái’s grey jacket shows the sort of outer layer and shoes worth bringing back to the next fitting.",
      "Một số khách có thể trở lại TP. Hồ Chí Minh để thử lần cuối và nhận đồ trong chuyến sau. Hãy dùng chuyến đầu để thống nhất mẫu và ghi lại những điểm cần xem lại. Góc chụp áo khoác xám của anh Thái cho thấy kiểu áo phối cùng và đôi giày nên mang lại ở buổi thử sau."
    ],
    image: photoSource("thai-grey-jacket-standing-profile"),
    imageAlt: "Thái in profile wearing a grey jacket, dark cuffed trousers and black lace-up shoes | Anh Thái nhìn nghiêng, mặc áo khoác xám, quần tối màu lai lật và giày đen buộc dây",
    collections: [],
    details: [
      ["Decide what can be finished between visits", "Thống nhất phần có thể hoàn thiện giữa hai chuyến", "Share the date of your next visit and explain whether you will wear the outfit immediately after you return. Ask which decisions, such as cloth and pocket style, can be settled at the first visit and which measurements or hems the tailor would prefer to check again. If your next trip is uncertain, ask how long the showroom can keep a garment and discuss a handover plan.", "Hãy cho nhà may biết ngày dự kiến ghé lại và bạn có cần mặc trang phục ngay khi trở về không. Hỏi những phần có thể chốt ở chuyến đầu, như chọn vải và kiểu túi, và phần số đo hay đường lai nào thợ may muốn kiểm tra lại. Nếu chưa chắc lịch chuyến sau, hãy hỏi nhà may có thể giữ đồ trong bao lâu và trao đổi cách nhận."],
      ["Repeat the first fitting with the same layers", "Mang lại các lớp áo đã mặc ở buổi thử đầu", "Bring the same shoes, trousers and layers if they determined the fitting. Tell the tailor if your measurements or plans have changed. Try closing the jacket, then sit down and reach forward. If the cloth pulls differently from the first visit, show the tailor where you feel it before the garment is pressed and packed.", "Hãy mang lại giày, quần và các lớp áo đã dùng khi thử nếu chúng ảnh hưởng đến phom. Cho thợ may biết nếu số đo hoặc dự định mặc đã thay đổi. Thử cài áo khoác rồi ngồi xuống và đưa tay ra trước. Nếu vải căng khác lần đầu, hãy chỉ vị trí bạn cảm nhận được trước khi nhà may là và đóng gói đồ."],
      ["Choose how you will collect each piece", "Chọn cách nhận từng món", "Allow time for the final try-on before your flight. If you can take the jacket now and the trousers need more work, discuss which pieces to collect and which to send later. Keep the order reference so the showroom can identify the remaining pieces if your dates change.", "Hãy dành thời gian thử lần cuối trước chuyến bay. Nếu có thể lấy áo khoác trước nhưng quần còn phải chỉnh, hãy trao đổi món nào nhận trực tiếp và món nào gửi sau. Giữ thông tin nhận diện đơn để nhà may dễ đối chiếu phần còn lại nếu lịch của bạn thay đổi."]
    ],
    related: ["/du-an/khach-hang-quoc-te/", "/gallery/chan-dung-khach-hang/", "/du-an/ao-khoac-xam-cua-anh-thai/", "/du-an/ao-khoac-xam-cua-anh-thai/thu-ao-khoac-voi-ao-len/", "/cham-soc-khach-hang/sap-xep-giao-trang-phuc/nhan-tai-nha-may-va-gui-phan-con-lai/", "/cam-nang-may-do/nhan-trang-phuc-may-do/"]
  },
  {
    route: "/du-an/khach-hang-quoc-te/chon-mau-vai-truoc-chuyen-di/",
    section: "client-work",
    source: "ShowcasePhotoStory.html",
    labels: ["Shortlisting cloth before a visit to Vietnam", "Chọn trước mẫu vải khi sắp về Việt Nam"],
    title: "Shortlist Tailoring Cloth Before Visiting Vietnam | S.T Tailor",
    description: "Prepare a fabric shortlist before an appointment at S.T Tailor in Ho Chi Minh City. Compare Italian wool and Vietnamese silk swatches in person before ordering.",
    summary: [
      "Swatch books are ready to compare at the S.T Tailor showroom. If your visit is short, tell us what you are having made and where you will wear it so we can prepare a small selection for your first appointment.",
      "Tại nhà may S.T Tailor, bạn có thể xem và so sánh các sổ mẫu vải. Nếu chỉ ghé thành phố ít ngày, hãy cho chúng tôi biết bạn định may gì và sẽ mặc ở đâu để nhà may chuẩn bị một nhóm mẫu phù hợp cho buổi hẹn đầu."
    ],
    image: "/media/2026/09/st-tailor-gallery-canonico-cloth-books.jpg",
    imageAlt: "Vitale Barberis Canonico fabric books arranged for swatch comparison at S.T Tailor | Các sổ mẫu vải Vitale Barberis Canonico để so sánh chất liệu tại S.T Tailor",
    collections: [],
    details: [
      ["Describe the place you’ll wear the garment", "Mô tả nơi bạn sẽ mặc trang phục", "Say whether the garment is for an outdoor reception in Vietnam, an air-conditioned conference or regular wear after you return home. Mention the layers you normally wear and send a reference photo if there is a colour or surface you like. The same navy can look quite different in a crisp wool and a cloth with a softer finish.", "Hãy cho biết trang phục dùng cho tiệc ngoài trời tại Việt Nam, hội nghị trong phòng điều hòa hay mặc thường xuyên sau khi trở về. Nếu bạn thích một màu hoặc bề mặt vải cụ thể, hãy gửi ảnh tham khảo và cho biết những lớp áo thường mặc cùng. Cùng là xanh navy nhưng vải len đứng phom và vải có bề mặt mềm có thể lên màu rất khác nhau."],
      ["Compare a short list at the showroom", "So sánh vài mẫu đã chọn tại nhà may", "At your appointment, place two or three swatches next to the shirt, top or accessories you plan to wear. Ask to see the weave and fibre information for the cloth you like. If you are considering silk, hold the swatch over the intended lining or underlayer. Look again by the window to see how the colour and sheen change.", "Khi đến hẹn, hãy đặt hai hoặc ba mẫu cạnh sơ mi, áo trong hoặc phụ kiện dự định phối. Bạn có thể hỏi về kiểu dệt và thành phần sợi của mẫu mình thích. Nếu chọn lụa, hãy đặt mẫu lên lớp lót hoặc lớp áo trong dự định dùng, rồi xem lại cạnh cửa sổ để thấy màu và độ bóng thay đổi ra sao."],
      ["Keep the swatch reference with your order", "Lưu mã mẫu vải cùng thông tin đơn", "Ask which swatch is available for your order and whether a similar cloth could work if the first choice falls through. Save the book and swatch reference together with the garment details. If you plan to order matching pieces later, the reference gives the showroom a starting point for checking availability and shade.", "Hãy hỏi mẫu nào còn đủ vải cho đơn của bạn và có chất liệu nào tương tự nếu mẫu đầu tiên không còn. Lưu tên sổ, mã mẫu và thông tin trang phục cùng nhau. Nếu sau này muốn may thêm món đồng bộ, nhà may có thể dùng mã đó để kiểm tra lại nguồn vải và sắc độ."]
    ],
    related: ["/du-an/khach-hang-quoc-te/", "/gallery/thu-vien-chat-lieu/", "/chon-vai-may-do/vai-len-y/", "/chon-vai-may-do/lua-viet-nam/", "/chon-vai-may-do/so-sanh-vai-duoi-anh-sang/", "/chon-vai-may-do/doc-thong-tin-mau-vai/"]
  },
  {
    route: "/du-an/khach-hang-quoc-te/chon-giay-truoc-buoi-thu/",
    section: "client-work",
    source: "ShowcasePhotoStory.html",
    labels: ["Choosing shoes before a fitting in Vietnam", "Chọn giày trước buổi thử đồ tại Việt Nam"],
    title: "Which Shoes to Bring to a Trouser Fitting in Vietnam | S.T Tailor",
    description: "Plan a trouser fitting at S.T Tailor while visiting Ho Chi Minh City. Compare the hem with your usual shoes or bring a substitute if the intended pair is at home.",
    summary: [
      "In this side view, Thái wears dark cuffed trousers and black lace-up shoes with his grey jacket. The angle shows the distance between the trouser hem and the shoe. If you are visiting Ho Chi Minh City, settle which shoes to fit with before you pack.",
      "Ở góc nghiêng này, anh Thái mặc áo khoác xám, quần tối màu lai lật và giày đen buộc dây. Góc chụp cho thấy khoảng cách từ lai quần đến giày. Nếu sắp đến TP. Hồ Chí Minh, hãy chọn trước đôi giày sẽ mang khi thử đồ."
    ],
    image: photoSource("thai-grey-jacket-standing-profile"),
    imageAlt: "Side view of Thái in a grey jacket with dark cuffed trousers and black lace-up shoes | Góc nghiêng anh Thái mặc áo khoác xám, quần tối màu lai lật và giày đen buộc dây",
    collections: [],
    details: [
      ["Pack the pair you expect to wear most", "Mang đôi giày bạn sẽ đi thường xuyên nhất", "For a suit you will wear at a particular event, bring the shoes for that event. For trousers you will wear regularly, start with your usual pair. If the shoes are at home, bring a pair with a similar sole height and shape over the instep. Tell the tailor about any differences and use a side photograph of the intended shoes as a reference.", "Nếu may suit cho một sự kiện cụ thể, hãy mang đôi giày dự định đi hôm đó. Với quần mặc thường xuyên, hãy thử cùng đôi giày bạn hay đi nhất. Nếu đôi giày ấy đang ở nhà, hãy mang đôi có độ cao đế và dáng mu tương tự. Cho thợ may biết những điểm khác nhau và dùng ảnh chụp nghiêng của đôi giày dự định đi để tham khảo."],
      ["Look at the front and back hems in the mirror", "Quan sát lai quần phía trước và phía sau trong gương", "Stand naturally while the tailor pins the hem. Look at the crease where the trouser front meets the shoe, then check the back from the side. Walk a few steps to see whether the cloth catches on the shoe. If you wear both dress shoes and trainers, compare both pairs before you choose the finished length.", "Hãy đứng tự nhiên khi thợ may ghim lai. Quan sát nếp gãy nơi mặt trước ống quần chạm giày, rồi xem lai sau từ góc nghiêng. Đi vài bước để kiểm tra vải có vướng vào giày không. Nếu thường đi cả giày tây lẫn giày thể thao, hãy thử với cả hai đôi trước khi chọn chiều dài hoàn thiện."],
      ["Keep the same shoes for collection", "Dùng lại đôi giày đó khi đến nhận quần", "Bring the fitting pair back for the final try-on. If you collect on another trip, keep a note of which pair you used and how much of the shoe you wanted to show. That gives you and the tailor the same reference when you check the pressed hem.", "Hãy mang lại đôi giày đã dùng khi thử để kiểm tra lần cuối. Nếu nhận quần vào chuyến khác, hãy ghi lại đôi giày đã đi khi thử và phần giày bạn muốn để lộ. Khi xem lại lai quần đã là, bạn và thợ may sẽ có cùng một mốc để đối chiếu."]
    ],
    related: ["/du-an/khach-hang-quoc-te/thu-va-nhan-do-khac-chuyen-di/", "/du-an/ao-khoac-xam-cua-anh-thai/", "/dich-vu/quan-tay-may-do/", "/cam-nang-may-do/chon-do-dai-lai-quan-tay/", "/gallery/chan-dung-khach-hang/"]
  },
  {
    route: "/du-an/khach-hang-quoc-te/may-ao-khoac-cho-noi-se-mac/",
    section: "client-work",
    source: "ShowcasePhotoStory.html",
    labels: ["Fitting a jacket for the climate where you will wear it", "Thử áo khoác theo khí hậu nơi bạn sẽ mặc"],
    title: "Fitting a Jacket in Vietnam for a Cooler Climate | S.T Tailor",
    description: "Choose cloth, lining and room for knitwear when ordering a jacket in Ho Chi Minh City to wear in a cooler climate. See Thái’s grey jacket.",
    summary: [
      "Thái, a Vietnamese client based in Germany, wears his grey jacket over a black roll-neck in this showroom portrait. If you are ordering in Ho Chi Minh City and will wear the jacket in a cooler climate, bring the layers you plan to wear at home.",
      "Trong ảnh chụp tại nhà may, anh Thái, một khách người Việt sinh sống tại Đức, mặc áo khoác xám ngoài áo cổ lọ đen. Nếu đặt may tại TP. Hồ Chí Minh để mặc ở nơi có khí hậu mát hơn, hãy mang theo những lớp áo bạn dự định phối khi trở về."
    ],
    image: photoSource("thai-grey-jacket-seated"),
    imageAlt: "Thái seated in a textured grey notch-lapel jacket over a black roll-neck | Anh Thái ngồi mặc áo khoác xám có vân, ve chữ K, bên ngoài áo cổ lọ đen",
    collections: [],
    details: [
      ["Tell us where the jacket will be worn", "Cho nhà may biết bạn sẽ mặc áo ở đâu", "Describe a typical day in the jacket. If you will spend most of it indoors and commute in an overcoat, bring that coat to see how both shoulders sit together. If the jacket will be your outer layer in mild weather, ask to compare denser and lighter wool swatches with the same knit underneath.", "Hãy kể về một ngày thường mặc chiếc áo này. Nếu phần lớn thời gian ở trong nhà và bạn mặc thêm măng tô khi di chuyển, hãy mang măng tô đến để thử phần vai của hai lớp áo cùng lúc. Nếu dùng áo khoác làm lớp ngoài trong thời tiết dịu mát, hãy so mẫu len dệt sít và mẫu len nhẹ hơn với cùng một lớp áo len bên trong."],
      ["Fit with the thickest layer you expect to wear", "Thử cùng lớp áo dày nhất dự định phối", "Try the jacket with your usual knit, then with a shirt if you will wear it that way. Fasten it and reach forward as you would at your desk. Check the upper sleeve and chest for pressure through the knit, then see how the collar and shoulder settle over the shirt. This gives the tailor a reference for the amount of room both combinations need.", "Hãy thử áo khoác với áo len thường mặc rồi đổi sang sơ mi nếu bạn cũng định phối theo cách đó. Cài áo và đưa tay ra trước như khi ngồi làm việc. Chú ý phần bắp tay và ngực có bị chật khi mặc áo len, rồi xem cổ và vai áo khoác nằm thế nào trên sơ mi. Hai lần thử giúp thợ may xác định độ rộng phù hợp cho cả hai cách phối."],
      ["Record the layer and cloth at collection", "Ghi lại lớp áo phối cùng và mã vải khi nhận đồ", "Bring the same knit to the final try-on even if the weather is warm in Vietnam. Keep the cloth reference and the care instructions with your order details. If you later ask about matching trousers or another jacket, mention which layer we fitted over and how the jacket feels in regular use.", "Dù thời tiết ở Việt Nam đang nóng, hãy mang lại chiếc áo len đó khi thử lần cuối. Lưu mã vải và hướng dẫn bảo quản cùng thông tin đơn may. Nếu sau này muốn đặt thêm quần đồng bộ hoặc một áo khoác khác, hãy nhắc lại lớp áo đã dùng khi thử và cảm giác khi mặc chiếc áo khoác trong sinh hoạt thường ngày."]
    ],
    related: ["/du-an/khach-hang-quoc-te/", "/du-an/ao-khoac-xam-cua-anh-thai/", "/du-an/ao-khoac-xam-cua-anh-thai/thu-ao-khoac-voi-ao-len/", "/chon-vai-may-do/vai-len-y/", "/cam-nang-may-do/chon-lot-ao-khoac/", "/cam-nang-may-do/thu-do-khi-du-lich/"]
  },
  {
    route: "/san-pham/suit-do-gach-hai-manh/phoi-so-mi-va-giay/",
    section: "suits-and-jackets",
    source: "ShowcasePhotoStory.html",
    labels: ["Shirts and shoes for a brick-red suit", "Sơ mi và giày phối cùng suit đỏ gạch"],
    title: "How to Style a Brick-Red Suit | S.T Tailor",
    description: "See S.T Tailor’s brick-red two-piece with an ivory shirt. Compare shirt colours, shoes and accessories before your bespoke suit fitting.",
    summary: [
      "In the S.T Tailor photograph, an ivory shirt softens the contrast against the brick-red jacket, while the trousers continue the same colour below. Bring your proposed shirt and shoes to the fitting to check the palette and the proportions as a whole.",
      "Trong ảnh của S.T Tailor, sơ mi màu ngà tạo độ tương phản dịu với áo khoác đỏ gạch, còn quần giữ cùng sắc đỏ cho cả bộ. Hãy mang sơ mi và giày dự định phối đến buổi thử để xem màu sắc và tỷ lệ trang phục khi mặc đầy đủ."
    ],
    image: "/media/2026/12/st-tailor-brick-red-two-piece-suit.webp",
    imageAlt: "Brick-red two-piece suit with notch lapels and flap pockets, hung with matching trousers and an ivory shirt on a brass-toned rail. | Bộ suit hai mảnh đỏ gạch với ve chữ K và túi có nắp, treo trên giá màu đồng cùng quần đồng bộ và sơ mi màu ngà.",
    collections: [],
    details: [
      ["Compare ivory with a crisper white", "So sánh màu ngà với màu trắng sáng", "Hold each shirt between the lapels under the same light. Ivory gives the warm red a softer edge, while white makes the outline of the neckline more pronounced. Try the collar open and fastened. If a tie is required, bring it to check the knot against the collar opening and the width of the lapels.", "Đặt từng chiếc sơ mi giữa hai ve áo dưới cùng một nguồn sáng. Màu ngà làm dịu sắc đỏ ấm, còn màu trắng khiến đường cổ nổi rõ hơn. Hãy thử khi mở cổ và khi cài kín. Nếu cần đeo cà vạt, hãy mang theo để xem nút thắt có cân với độ mở của cổ sơ mi và chiều rộng ve áo không."],
      ["Let the shoes set the trouser length", "Chọn chiều dài quần theo đôi giày sẽ đi", "Compare dark brown and black shoes if the dress code allows either. Brown can continue the warm palette, while black gives a defined edge below the red. Wear the intended pair while we pin the hem. Check where the front of the trouser meets the instep and how much shoe is visible after you take a few steps.", "Nếu quy định trang phục cho phép, hãy thử cả giày nâu sẫm và giày đen. Giày nâu nối tiếp tông ấm, còn giày đen tạo đường nét rõ dưới ống quần đỏ. Hãy đi đúng đôi dự định dùng khi nhà may ghim lai. Quan sát nơi ống quần chạm mu giày và phần giày lộ ra sau khi đi vài bước."],
      ["Check one accessory at a time", "Thử từng phụ kiện một", "The jacket already supplies most of the colour. At a daytime fitting, start with the shirt and shoes, then add a tie or a pocket square and look in a full-length mirror. If you will wear the suit indoors in the evening, compare the same combination under a warmer light before you settle on the accessories.", "Màu áo khoác đã là điểm nổi bật của bộ đồ. Khi thử ban ngày, hãy mặc sơ mi, đi giày rồi lần lượt thêm cà vạt hoặc khăn túi ngực và ngắm trong gương toàn thân. Nếu định mặc suit trong nhà vào buổi tối, hãy xem lại cách phối dưới nguồn sáng ấm hơn trước khi chọn phụ kiện."]
    ],
    related: ["/san-pham/suit-do-gach-hai-manh/", "/san-pham/so-mi-mau-nga-co-nhon/", "/cam-nang-may-do/chon-co-ao-so-mi/", "/cam-nang-may-do/chon-do-dai-lai-quan-tay/", "/chon-vai-may-do/so-sanh-vai-duoi-anh-sang/", "/gallery/suit-va-blazer/"]
  },
  {
    route: "/san-pham/bo-suu-tap-lua-100/ao-khoac-lua-mau-nga-khong-co/",
    section: "womenswear",
    source: "ShowcasePhotoStory.html",
    labels: ["Collarless ivory silk jacket", "Áo khoác lụa màu ngà không cổ"],
    title: "Collarless Ivory Mulberry Silk Jacket | S.T Tailor",
    description: "See the shaped fronts, narrow welt pockets and sheer crossover layer of S.T Tailor’s collarless ivory jacket in Vietnamese mulberry silk.",
    summary: [
      "The collarless jacket from our 100% Vietnamese mulberry silk collection frames a sheer crossover layer. Two narrow welt pockets sit near the hips. The curved front edges open below the waist and leave part of the layer underneath in view.",
      "Áo khoác không cổ thuộc bộ sưu tập 100% lụa tơ tằm Việt Nam của nhà may, phối cùng lớp áo mỏng bắt chéo. Hai túi viền hẹp nằm gần hông. Mép hai vạt cong mở dần dưới eo, để lộ một phần lớp áo bên trong."
    ],
    image: "/media/2026/12/st-tailor-100-percent-silk-collection.webp",
    imageAlt: "Collarless ivory silk jacket with narrow welt pockets over a sheer crossover layer | Áo khoác lụa màu ngà không cổ có túi viền hẹp, phối lớp áo mỏng bắt chéo bên trong",
    collections: [],
    details: [
      ["The neckline works with the layer beneath", "Đường cổ phối cùng lớp áo bên trong", "The jacket’s neckline leaves the diagonal of the crossover in view. Try the intended underlayer with the jacket on, then sit and turn slightly. If the crossover rides upward or shifts into the jacket opening, bring that change to the tailor’s attention so the two pieces can be checked together.", "Đường cổ áo khoác để lộ nếp chéo của lớp mặc trong. Hãy thử đúng lớp áo dự định phối cùng áo khoác, rồi ngồi và xoay nhẹ người. Nếu phần bắt chéo bị kéo lên hoặc xô vào giữa hai vạt, hãy chỉ cho thợ may để kiểm tra phom của cả hai lớp."],
      ["Keep the pocket and the front edge in balance", "Cân đối vị trí túi và đường vạt áo", "The horizontal pocket openings sit near the curved fronts. At a fitting, check their height against the waistband or skirt waist you will wear with the jacket. If you plan to carry a small card or key, test the pocket with it in place and look for a visible mark or a change in how the front falls.", "Miệng túi ngang nằm gần đường cong hai vạt. Khi thử, hãy xem độ cao của túi so với cạp quần hoặc eo chân váy dự định phối. Nếu muốn để thẻ nhỏ hoặc chìa khóa, hãy đặt món đó vào túi và xem mặt vải có hằn hay vạt áo có thay đổi độ rủ không."],
      ["Check each layer before choosing the cloth", "Kiểm tra từng lớp trước khi chọn vải", "Ivory silk can look different against the layers underneath in window light and in photographs. Compare a swatch over the colour you intend to wear and discuss the lining separately. Ask to review the available fibre and origin documentation for the chosen silk, and bring the jacket and crossover layer together when you check the final fit.", "Lụa màu ngà có thể lên sắc khác trên từng lớp áo dưới ánh sáng cửa sổ và khi chụp ảnh. Hãy đặt mẫu lụa lên màu áo bạn định mặc và trao đổi riêng về lớp lót. Bạn có thể xem tài liệu hiện có về thành phần sợi và xuất xứ của mẫu lụa đã chọn. Khi thử lần cuối, hãy mặc cùng lúc áo khoác và lớp áo bắt chéo."]
    ],
    related: ["/san-pham/bo-suu-tap-lua-100/", "/gallery/lua-va-trang-phuc-du-tiec/", "/chon-vai-may-do/lua-viet-nam/", "/chon-vai-may-do/kiem-tra-do-xuyen-sang-cua-vai/", "/dich-vu/trang-phuc-nu/", "/bao-quan-giat-la/bao-quan-trang-phuc-lua/"]
  },
  {
    route: "/san-pham/so-mi-xanh-xam-nep-mo/nep-mo-ngan/",
    section: "shirts-and-trousers",
    source: "ShowcasePhotoStory.html",
    labels: ["Short open placket on a sage-green shirt", "Nẹp mở ngắn trên sơ mi xanh xám"],
    title: "Short Open Placket on a Tailored Shirt | S.T Tailor",
    description: "See how the collar and short placket meet on S.T Tailor’s sage-green shirt. Check the opening depth, stitching and layering at your fitting.",
    summary: ["Two folds of sage-green cloth frame the opening below the pointed collar. The close view shows the stitching at the foot of the placket. The wider photograph shows where the opening ends on the chest and how the cloth falls below it.", "Hai nếp gấp của vải xanh xám tạo thành hai mép mở dưới cổ nhọn. Ảnh cận cho thấy đường chỉ ở chân nẹp. Ảnh toàn áo cho thấy miệng nẹp dừng ở đâu trên ngực và phần vải bên dưới rủ thế nào."],
    image: photoSource(sageShirtPlacket[0]),
    imageAlt: sageShirtPlacket.slice(1).join(" | "),
    photoCollectionHeading: ["The opening in the full silhouette", "Vị trí miệng nẹp trên toàn thân áo"],
    collections: [{ ...sagePlacketShirt, photos: [sageShirtFullView, sageShirtPlacket] }],
    details: [
      ["Where the opening ends", "Vị trí chân nẹp", "The edges narrow towards a short horizontal line of stitching at the base. Below that line, the front falls in one continuous panel. Try the shirt with your shoulders relaxed, then reach forward. If lines pull diagonally from the base, show the tailor the position in which they appear so the opening and the room across the chest can be assessed together.", "Hai mép mở thu dần về đường chỉ ngang ngắn ở chân nẹp. Bên dưới, thân trước là một mảng vải liền. Khi thử, hãy thả lỏng vai rồi đưa hai tay ra trước. Nếu nếp căng chạy chéo từ chân nẹp, hãy giữ tư thế đó để thợ may xem độ mở và độ rộng ngang ngực cùng lúc."],
      ["Check the opening while sitting", "Kiểm tra độ mở khi ngồi", "Look at where the collar points sit and how much of the neckline shows when you sit at a table or lean slightly forward. Bring the undershirt you expect to wear. Its neckline can sit below the opening or show deliberately as a separate layer. Checking both positions makes it easier to decide where the placket should end.", "Khi ngồi vào bàn hoặc hơi nghiêng người về phía trước, hãy xem hai đầu cổ nằm ở đâu và cổ áo mở đến mức nào. Mang theo lớp áo dự định mặc trong. Chọn cổ áo trong thấp hơn miệng nẹp nếu muốn giấu lớp trong, hoặc để lộ lớp áo ấy như một phần của cách phối. Thử ở cả hai tư thế sẽ giúp chọn vị trí dừng của nẹp."],
      ["Show the tailor your usual layers", "Thử cùng các lớp áo thường mặc", "Try putting on and taking off the shirt before settling on the opening. Then put on the jacket you plan to wear, if any, and see where its lapels cross the shirt opening. Ask the tailor to mark any adjustment on the fitting garment so you can check its effect on the collar and chest before the shirt is finished.", "Hãy thử mặc vào và cởi ra trước khi chốt độ mở. Nếu định mặc cùng áo khoác, hãy mặc thử để xem ve áo nằm ở đâu so với miệng nẹp. Bạn có thể nhờ thợ may đánh dấu chỗ cần chỉnh trên áo thử để xem thay đổi đó ảnh hưởng đến cổ và ngực thế nào trước khi hoàn thiện."]
    ],
    related: ["/san-pham/so-mi-xanh-xam-nep-mo/", "/san-pham/so-mi-trang-co-mo-rong/nep-khuy-ao-so-mi/", "/cam-nang-may-do/chon-co-ao-so-mi/", "/cam-nang-may-do/kiem-tra-phom-so-mi/", "/dich-vu/so-mi-may-do/"]
  },
  {
    route: "/san-pham/ao-ghi-le-mau-nga/",
    section: "suits-and-jackets",
    source: "ShowcaseIvoryWaistcoat.html",
    labels: ["Textured ivory waistcoat", "Áo ghi-lê màu ngà có vân dệt"],
    title: "Textured Ivory Tailored Waistcoat | S.T Tailor",
    description: "See the shaping dart, welt pocket and dark buttons of an ivory S.T Tailor waistcoat, and learn what to check when fitting this style.",
    summary: ["Two close views of this ivory waistcoat show a narrow welt pocket, a vertical shaping dart and dark buttons beside the stitched front edge. Compare those details with the shirt, trousers and jacket you plan to wear.", "Hai ảnh cận của ghi-lê màu ngà cho thấy túi viền hẹp, đường chiết dọc tạo dáng và khuy tối cạnh đường chỉ dọc mép thân trước. Hãy xem các chi tiết này cùng sơ mi, quần và áo khoác bạn dự định mặc."],
    image: photoSource("ivory-waistcoat-front-dart-pocket-welt"),
    imageAlt: "Welt pocket and shaping dart on an ivory tailored waistcoat | Túi viền và đường chiết trên áo ghi-lê may đo màu ngà"
  },
  {
    route: "/san-pham/ao-khoac-xanh-tren-ma-no-canh/ao-khoac-xanh-khan-tui-nguc-vang/",
    section: "suits-and-jackets",
    source: "ShowcaseBlueJacketYellowSquare.html",
    labels: ["Blue tailored jacket with a yellow pocket square", "Áo khoác xanh phối khăn túi ngực vàng"],
    title: "Blue Tailored Jacket With Yellow Pocket Square | S.T Tailor",
    description: "See a finished S.T Tailor jacket in blue with a yellow pocket square, shown with an open-collar shirt and with a pale blue tie.",
    summary: ["A peaked yellow pocket square sets off the blue of this tailored jacket. The front photograph shows it with an open-collar shirt, while the three-quarter view pairs it with a pale blue tie and shows the shoulder and sleeve.", "Khăn túi ngực vàng xếp chóp làm nổi màu xanh của áo khoác may đo. Ảnh chính diện phối sơ mi mở cổ, còn góc ba phần tư phối cà vạt xanh nhạt và cho thấy đường vai, tay áo."],
    image: photoSource("blue-jacket-with-yellow-square-close-front"),
    imageAlt: "Blue jacket with a yellow pocket square and open-collar white shirt on a form | Áo khoác xanh phối khăn túi ngực vàng và sơ mi trắng mở cổ trên ma-nơ-canh"
  },
  {
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/chon-so-mi-va-quan-du-phong/",
    section: "client-work",
    source: "ShowcasePhotoStory.html",
    labels: ["Spare shirts and trousers for a multi-day conference", "Sơ mi và quần dự phòng cho hội nghị nhiều ngày"],
    title: "Spare Shirts and Trousers for a Multi-Day Conference | S.T Tailor",
    description: "Plan tailored spares for a multi-day conference. Decide when a second shirt or matching trousers will help and what to check before handover.",
    summary: [
      "A fresh shirt can make the same jacket usable on a second day if the programme permits. The white shirt pictured here is a finished S.T Tailor example. Check the collar and cuffs on both shirts with the jacket, and decide early whether you need a second pair of trousers in the same cloth.",
      "Nếu chương trình cho phép, bạn có thể mặc lại áo khoác vào ngày thứ hai với một chiếc sơ mi khác. Ảnh chụp một mẫu sơ mi trắng đã hoàn thiện tại S.T Tailor. Hãy thử cổ và măng sét của cả hai sơ mi cùng áo khoác, rồi sớm quyết định có cần may thêm quần bằng cùng chất vải không."
    ],
    image: "/media/2026/09/st-tailor-gallery-duk-9913.jpg",
    imageAlt: "Folded white tailored shirt with checked fabric inside the cuff | Sơ mi trắng may đo gấp gọn, mặt trong măng sét có vải ca rô",
    collections: [],
    details: [
      ["Choose what each person may need to change", "Xác định từng người cần thay món nào", "Start with the programme and the time between sessions. A spare shirt or blouse is practical when there is a long day or a change before dinner. If the second shirt will be worn for official photographs, compare its white or pale tone with the rest of the delegation under the same light. Try it with the actual tie, badge and jacket.", "Xem lịch trình và khoảng nghỉ giữa các phiên trước. Một chiếc sơ mi hoặc áo kiểu dự phòng tiện dùng khi lịch kéo dài cả ngày hoặc cần thay đồ trước tiệc tối. Nếu sẽ mặc áo thứ hai khi chụp ảnh chính thức, hãy so sắc trắng hoặc sắc sáng của áo với trang phục cả đoàn dưới cùng nguồn sáng. Thử với đúng cà vạt, thẻ tên và áo khoác sẽ dùng."],
      ["Set aside matching trouser cloth early", "Dự trù vải cho quần đồng bộ từ đầu", "If the jacket has to match both pairs of trousers, ask the tailor to check how much cloth is available in the same dye lot before cutting. Bring the intended shoes when both pairs are marked for length. Compare the two finished hems side by side if they will be worn interchangeably.", "Nếu áo khoác cần đồng bộ với cả hai chiếc quần, hãy nhờ nhà may kiểm tra lượng vải còn lại trong cùng lô nhuộm trước khi cắt. Mang đôi giày dự định đi khi lấy dấu chiều dài cho cả hai chiếc. Nếu sẽ mặc luân phiên, hãy đặt hai lai quần đã hoàn thiện cạnh nhau để đối chiếu."],
      ["Pack spares by wearer", "Xếp đồ dự phòng theo từng người", "At handover, lay out each person’s main outfit and spares. Check that the extra shirt works with the jacket cuffs and that the spare trousers match the jacket under the same light. Put the wearer’s approved label on the bag and keep each person’s pieces together if the group will dress away from the showroom.", "Khi nhận, hãy bày riêng trang phục chính và đồ dự phòng của từng người. Kiểm tra măng sét áo sơ mi dự phòng khi mặc cùng áo khoác, rồi so màu quần dự phòng với áo khoác dưới cùng nguồn sáng. Gắn nhãn theo tên đã thống nhất và xếp đồ của từng người vào cùng túi nếu cả đoàn sẽ thay đồ ở nơi khác."]
    ],
    related: ["/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/", "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/anh-tap-the-chinh-thuc/", "/cam-nang-may-do/dat-may-them-quan-cho-suit/", "/cham-soc-khach-hang/dat-may-theo-nhom/dong-bo-mau-vai-qua-cac-dot/", "/du-an/ban-giao-trang-phuc-tai-showroom/nhan-va-doi-chieu-tung-mon/", "/gallery/so-mi-may-do/"]
  },
  {
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/thu-do-song-ngu/",
    section: "client-work",
    source: "ShowcaseConferenceBilingualFittings.html",
    labels: ["Bilingual fittings for a conference delegation", "Thử đồ song ngữ cho đoàn dự hội nghị"],
    title: "Bilingual Conference Fittings in Ho Chi Minh City | S.T Tailor",
    description: "Prepare an English and Vietnamese fitting brief for a conference delegation in Ho Chi Minh City. Agree on cloth, timing and individual fit changes.",
    summary: ["Agree on the dress code and shared cloth before the group arrives, then handle each wearer’s fitting separately. A brief in English and Vietnamese helps the coordinator, wearer and tailor use the same fabric references and dates.", "Hãy thống nhất quy định trang phục và chất liệu chung trước khi đoàn đến, sau đó thử đồ riêng cho từng người. Bản tóm tắt bằng tiếng Anh và tiếng Việt giúp đầu mối, người mặc và thợ may dùng chung mã vải và lịch hẹn."],
    image: photoSource("navy-jacket-fitting-conversation"),
    imageAlt: "Client in a navy jacket speaking with the tailor during a showroom fitting | Khách mặc áo khoác navy trao đổi với thợ may khi thử đồ tại nhà may"
  },
  {
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/doan-den-lech-ngay/",
    section: "client-work",
    source: "ShowcaseConferenceStaggeredArrivals.html",
    labels: ["Conference fittings when delegates arrive on different days", "Xếp lịch thử đồ khi đại biểu đến khác ngày"],
    title: "Conference Fittings for Staggered Arrivals | S.T Tailor",
    description: "Plan separate fittings for conference guests arriving on different dates in Ho Chi Minh City, with clear collection times and a fallback outfit.",
    summary: ["When a delegation arrives over several days, work back from each wearer’s first appearance. A guest who lands last may need to wear their suit first. Use those two dates to plan the fitting and check which pieces can be ready in time.", "Khi thành viên trong đoàn đến vào nhiều ngày khác nhau, hãy xếp lịch từ thời điểm xuất hiện đầu tiên của từng người. Người đến sau cùng có thể cần mặc suit sớm nhất. Dựa vào hai mốc này để lên lịch thử và xem món nào có thể hoàn thiện kịp."],
    image: photoSource("showroom-navy-and-grey-jackets-on-rail"),
    imageAlt: "Navy and checked grey tailored jackets on a rail at S.T Tailor | Áo khoác may đo màu navy và xám ca rô trên sào tại nhà may S.T Tailor"
  },
  {
    route: "/san-pham/ao-co-cao-trang-hoa-thuc-vat/chon-quan-mac-cung/",
    section: "womenswear",
    source: "ShowcaseBotanicalTunicTrousers.html",
    labels: ["Choosing trousers for a botanical-print tunic", "Chọn quần mặc cùng áo dáng dài họa tiết hoa lá"],
    title: "Trousers for a White Botanical-Print Tunic | S.T Tailor",
    description: "Use S.T Tailor’s white botanical-print tunic to compare trouser width, hem length and cloth opacity at a fitting in Ho Chi Minh City.",
    summary: ["Pale trousers let the red and blue print set the colour of this outfit. At a fitting, compare two trouser widths with the tunic on and check how the two hems fall when you walk and sit.", "Quần sáng màu làm nổi hoa văn đỏ và xanh của chiếc áo dáng dài. Khi thử đồ, hãy so hai độ rộng ống quần cùng áo rồi xem lai áo và lai quần rủ ra sao khi đi và ngồi."],
    image: "/media/2026/09/st-tailor-gallery-womenswear-window-frame.jpg",
    imageAlt: "White botanical-print tunic worn over pale trousers in the S.T Tailor showroom window | Áo trắng dáng dài họa tiết hoa lá phối quần sáng màu tại cửa kính nhà may S.T Tailor"
  },
  {
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/chuyen-trang-phuc-giua-hai-dia-diem/",
    section: "client-work",
    source: "ShowcaseConferenceVenueHandover.html",
    labels: ["Moving formalwear between conference venues", "Chuyển lễ phục giữa các địa điểm hội nghị"],
    title: "Formalwear Between Conference Venues | S.T Tailor",
    description: "Plan which tailored pieces to carry and which to send ahead when a conference delegation changes venues in Ho Chi Minh City.",
    summary: ["A conference programme can put the day’s second outfit at a different venue from the first. Agree who will carry or receive each garment, allow a place to hang it and keep the first outfit available until the second has arrived.", "Lịch hội nghị có thể yêu cầu bộ trang phục thứ hai ở một địa điểm khác. Hãy thống nhất ai mang hoặc nhận từng món, dành chỗ treo đồ và giữ bộ đang mặc cho đến khi bộ tiếp theo đã đến nơi."],
    image: "/media/2026/11/st-tailor-showroom-tailoring-garment-bag.webp",
    imageAlt: "Client and tailor holding a garment bag at the S.T Tailor showroom | Khách và thợ may cầm túi đựng trang phục tại nhà may S.T Tailor"
  },
  {
    route: "/san-pham/so-mi-xanh-nhat-tay-ngan/lai-ao-khi-mac-ngoai/",
    section: "shirts-and-trousers",
    source: "ShowcaseLightBlueShirtUntucked.html",
    labels: ["Untucked hem on a light blue shirt", "Lai sơ mi xanh nhạt khi mặc ngoài quần"],
    title: "Untucked Hem on a Light Blue Tailored Shirt | S.T Tailor",
    description: "Study the side profile of a finished blue short-sleeve shirt. Check how the untucked hem sits against the waistband when standing, seated and reaching.",
    summary: ["The side view shows where the light blue shirt ends against the beige shorts. Bring trousers or shorts with the rise you normally wear and check the hem with your hands at rest and when reaching for a pocket.", "Góc nhìn bên cho thấy vị trí lai sơ mi xanh nhạt so với quần short be. Hãy mang quần có độ cao cạp tương tự quần bạn thường mặc và xem lai áo khi thả tay cũng như lúc đưa tay vào túi."],
    image: photoSource("light-blue-short-sleeve-shirt-right-profile"),
    imageAlt: "Right-side view of a light blue short-sleeve shirt worn untucked over beige shorts | Góc bên phải của sơ mi xanh nhạt tay ngắn mặc ngoài quần short be"
  },
  {
    route: "/san-pham/suit-nu-trang/tui-va-chieu-dai-ao/",
    section: "womenswear",
    source: "ShowcaseWhiteSuitPocketAndLength.html",
    labels: ["Pocket and jacket length on a white women’s suit", "Túi và chiều dài áo khoác trên bộ suit nữ trắng"],
    title: "White Women’s Suit Pocket and Jacket Length | S.T Tailor",
    description: "See the narrow pocket opening, notch lapels and jacket length on a finished white women’s suit. Learn how to check pocket position at a fitting.",
    summary: ["A narrow horizontal pocket sits below the fastening on this white jacket. The side view shows how the pocket relates to the hem and how much of the red top the lapels reveal.", "Miệng túi ngang hẹp nằm thấp hơn điểm cài áo trên chiếc áo khoác trắng. Góc nghiêng cho thấy vị trí túi so với lai áo và phần áo đỏ lộ ra giữa hai ve."],
    image: "/media/2026/09/st-tailor-womens-white-suit.jpg",
    imageAlt: "Side view of a white women’s suit on a dress form with notch lapels, a narrow hip pocket and a red top | Góc nghiêng bộ suit nữ trắng trên ma-nơ-canh, thấy ve chữ K, miệng túi hẹp ngang hông và áo đỏ bên trong"
  },
  {
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/trang-phuc-cho-nu-dai-bieu/",
    section: "client-work",
    source: "ShowcaseConferenceWomenswear.html",
    labels: ["Conference tailoring for women delegates", "May đo trang phục hội nghị cho nữ đại biểu"],
    title: "Conference Tailoring for Women Delegates | S.T Tailor",
    description: "Plan a tailored suit, dress or separates for a conference in Ho Chi Minh City. Use the host’s dress code and try the complete outfit seated and standing.",
    summary: ["Start with the host’s dress code and the work you will do during the session. At the fitting, try the full outfit with your own shoes and check the jacket, skirt or trousers in both seated and standing positions.", "Hãy bắt đầu từ quy định trang phục của đơn vị chủ trì và nhiệm vụ của bạn trong phiên họp. Khi thử, hãy mang giày dự định sử dụng, mặc đủ các món rồi kiểm tra áo khoác, chân váy hoặc quần ở cả tư thế ngồi lẫn đứng."],
    image: "/media/2026/09/st-tailor-client-womens-white-suit.jpg",
    imageAlt: "Client in a white trouser suit and pink top on a palm-lined promenade | Khách mặc suit quần trắng và áo hồng trên lối đi có hàng cọ"
  },
  {
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/trang-phuc-cho-bo-phan-le-tan/",
    section: "client-work",
    source: "ShowcaseConferenceReceptionTeam.html",
    labels: ["Conference attire for the reception team", "Trang phục hội nghị cho bộ phận lễ tân"],
    title: "Conference Reception Team Tailoring | S.T Tailor",
    description: "Plan coordinated suits and separates for a conference reception team in Ho Chi Minh City. Check the palette, movement, badge placement and handover.",
    summary: ["The reception desk, door and guest escort can call for different movements within one dress code. Use the showroom rail above to discuss a shared palette, then try each piece in the way it will be worn on duty.", "Người trực quầy, đón khách tại cửa và dẫn khách có thể cần cử động khác nhau dù cùng theo một quy định trang phục. Hãy tham khảo dãy áo tại nhà may trong ảnh để chọn bảng màu chung, rồi thử từng món theo cách sẽ mặc khi làm việc."],
    image: photoSource("cloth-room-suits-along-the-rail"),
    imageAlt: "Blue, grey, lilac and ivory tailored jackets arranged on a rail at the S.T Tailor showroom | Áo khoác may đo màu xanh, xám, tím nhạt và trắng ngà treo trên thanh tại nhà may S.T Tailor"
  },
  {
    route: "/san-pham/so-mi-xanh-nhat-tay-ngan/co-ao-va-hang-khuy/",
    section: "shirts-and-trousers",
    source: "ShowcaseLightBlueShirtCollar.html",
    labels: ["Collar and button front on a light blue shirt", "Cổ áo và hàng khuy của sơ mi xanh nhạt"],
    title: "Light Blue Short-Sleeve Shirt Collar and Front | S.T Tailor",
    description: "See the open collar and button front of a finished light blue S.T Tailor shirt, with practical fitting checks for everyday wear in Ho Chi Minh City.",
    summary: ["In this front view of the finished light blue shirt, the open neckline frames the neck and the visible buttons lead down the front. At a fitting, try your usual collar opening and see how the front sits when you sit down.", "Trong góc nhìn từ trước của chiếc sơ mi xanh nhạt đã hoàn thiện, cổ áo để mở và hàng khuy hiện rõ dọc thân trước. Khi thử, hãy mở số khuy như bạn thường mặc rồi ngồi xuống để xem thân áo nằm thế nào."],
    image: photoSource("light-blue-short-sleeve-shirt-front"),
    imageAlt: "Client wearing a light blue short-sleeve shirt with an open collar, visible front buttons and beige shorts | Khách mặc sơ mi xanh nhạt tay ngắn mở cổ, thấy hàng khuy trước, phối quần short be"
  },
  {
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/thu-trang-phuc-mang-theo/",
    section: "client-work",
    source: "ShowcaseConferenceExistingWardrobe.html",
    labels: ["Fitting the formalwear you bring to a conference", "Thử lễ phục mang theo khi dự hội nghị"],
    title: "Conference Attire Alterations in HCMC | S.T Tailor",
    description: "Find out what to bring to an alterations fitting in Ho Chi Minh City when you plan to wear your existing suit or formalwear to a conference.",
    summary: ["If you already own the clothes you plan to wear, bring the full outfit to the showroom before the event. We can check the pieces together and explain which adjustments are practical in the time available.", "Nếu đã có sẵn trang phục dự hội nghị, hãy mang cả bộ đến nhà may trước sự kiện. Chúng tôi có thể kiểm tra từng món khi mặc cùng nhau và trao đổi những chỉnh sửa khả thi trong thời gian còn lại."],
    image: photoSource("navy-blazer-seated-with-cloth-at-table"),
    imageAlt: "Client wearing a navy blazer and leaning towards cloth samples at the S.T Tailor showroom | Khách mặc blazer navy, nghiêng người xem mẫu vải tại nhà may S.T Tailor"
  },
  {
    route: "/san-pham/so-mi-xanh-co-vit-hoa-tiet/phoi-so-mi-hoa-tiet-nho/",
    section: "shirts-and-trousers",
    source: "ShowcaseTealShirtStyling.html",
    labels: ["Styling a teal patterned shirt", "Phối sơ mi xanh cổ vịt có họa tiết"],
    title: "Styling a Teal Patterned Shirt | S.T Tailor",
    description: "See the small repeat and untucked hem of a teal S.T Tailor shirt. Compare trouser colours, jacket textures and how much of the pattern remains visible.",
    summary: ["The teal shirt’s small repeat is visible across the chest, while the long sleeves and untucked front let more of the cloth show. Compare this look with the same shirt tucked in or under a plain jacket.", "Họa tiết nhỏ trên sơ mi xanh cổ vịt hiện rõ ở thân trước, còn tay dài và lai thả ngoài quần để lộ nhiều diện tích vải hơn. Hãy so cách mặc này với lúc sơ vin hoặc phối cùng áo khoác trơn."],
    image: "/media/2026/12/st-tailor-teal-patterned-shirt-three-quarter.webp",
    imageAlt: "Three-quarter view of a client in a teal patterned shirt worn untucked over dark trousers | Góc chếch của khách mặc sơ mi xanh cổ vịt họa tiết thả ngoài quần tối màu"
  },
  {
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/phoi-phu-kien-cua-doan/",
    section: "client-work",
    source: "ShowcaseConferenceDelegationAccessories.html",
    labels: ["Coordinating accessories for a delegation", "Phối phụ kiện cho đoàn dự hội nghị"],
    title: "Coordinating Conference Delegation Accessories | S.T Tailor",
    description: "Plan ties, scarves, pocket squares and name badges for a conference delegation. See how to agree a common palette and check it at a fitting.",
    summary: ["When a delegation needs a coordinated appearance, choose the shared colour and the accessory that will carry it. The navy and grey jackets in this showroom photograph are examples for comparing backgrounds before choosing ties, scarves or pocket squares.", "Khi đoàn cần trang phục đồng bộ, hãy chọn màu chung và xác định phụ kiện nào sẽ sử dụng màu ấy. Hai áo khoác navy và xám trong ảnh tại nhà may là ví dụ để so màu nền trước khi chọn cà vạt, khăn quàng hay khăn túi ngực."],
    image: photoSource("showroom-navy-and-grey-jackets-on-rail"),
    imageAlt: "Navy and checked grey jackets hanging side by side at S.T Tailor, with a gold lining visible on the navy jacket | Áo khoác navy và áo xám ca rô treo cạnh nhau tại S.T Tailor, chiếc áo navy để lộ lớp lót vàng"
  },
  {
    route: "/san-pham/quan-tay-xanh-xam-xep-ly/tui-va-duong-vien/",
    section: "shirts-and-trousers",
    source: "ShowcaseSlateTrouserPocket.html",
    labels: ["Pocket finish on slate-blue trousers", "Đường viền túi quần tây xanh xám"],
    title: "Pocket Finish on Slate-Blue Tailored Trousers | S.T Tailor",
    description: "Examine the narrow pocket opening on finished slate-blue trousers by S.T Tailor, and learn how to check pocket depth and drape during a fitting.",
    summary: ["In the close photograph, a narrow pocket opening and dark stitching stand out against the smooth blue-grey cloth. At a fitting, look at the edge before and after placing an everyday item in the pocket.", "Trong ảnh cận, miệng túi hẹp và đường chỉ sẫm nổi trên nền vải xanh xám phẳng. Khi thử quần, hãy quan sát mép túi trước và sau khi đặt một vật thường mang vào túi."],
    image: photoSource("blue-grey-trousers-folded-pocket-detail"),
    imageAlt: "Folded slate-blue tailored trousers showing a narrow pocket opening and dark stitching | Quần tây xanh xám gấp gọn, thấy miệng túi hẹp và đường chỉ sẫm"
  },
  {
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/thu-ao-cho-nguoi-phat-bieu/",
    section: "client-work",
    source: "ShowcaseConferenceSpeakerFitting.html",
    labels: ["Fitting formalwear for a conference speaker", "Thử trang phục cho người phát biểu tại hội nghị"],
    title: "Conference Speaker Attire in Ho Chi Minh City | S.T Tailor",
    description: "Prepare for a conference fitting in Ho Chi Minh City. Check how your jacket, shirt or blouse sits at the lectern, on a panel and under camera lighting.",
    summary: ["A speaker may spend the same session behind a lectern and seated on a panel. Bring the event brief to your fitting, along with the shirt or blouse you intend to wear. This navy jacket is a showroom example for judging the lapels and colours at camera distance.", "Trong cùng một phiên, người phát biểu có thể đứng ở bục rồi ngồi tham gia tọa đàm. Hãy mang theo thông tin sự kiện và chiếc sơ mi hoặc áo kiểu dự định mặc khi đến thử đồ. Mẫu áo khoác navy tại nhà may giúp hình dung đường ve và màu sắc khi nhìn qua máy quay."],
    image: "/media/2026/12/st-tailor-navy-jacket-gold-square-pale-blue-tie-front.webp",
    imageAlt: "Navy notch-lapel jacket with a white shirt, pale blue tie and gold pocket square on an S.T Tailor dress form | Áo khoác navy ve chữ K phối sơ mi trắng, cà vạt xanh nhạt và khăn túi ngực vàng trên ma-nơ-canh S.T Tailor"
  },
  {
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/thu-ao-voi-may-thu-phien-dich/",
    section: "client-work",
    source: "ShowcaseConferenceReceiver.html",
    labels: ["Fitting a jacket for an interpretation receiver", "Thử áo khoác với máy thu phiên dịch"],
    title: "Fitting a Jacket for an Interpretation Receiver | S.T Tailor",
    description: "Plan where to carry an interpretation receiver during a conference. Check jacket pockets, headset leads and access to the controls while seated.",
    summary: ["At a multilingual conference, a delegate may need to listen through a headset and change channels while seated. The jacket pocket pictured here gives us a starting point for checking how a receiver sits against the body.", "Tại hội nghị đa ngôn ngữ, đại biểu có thể cần nghe qua tai nghe và chuyển kênh ngay tại chỗ ngồi. Với kiểu túi trong áo khoác như trong ảnh, thợ may có thể cùng bạn thử vị trí đặt máy sao cho thoải mái."],
    image: photoSource("inside-pocket-with-gold-patterned-trim"),
    imageAlt: "Hand opening a dark jacket’s inside pocket trimmed with gold-patterned cloth | Bàn tay mở túi trong của áo khoác sẫm màu, để lộ mép túi viền vải hoa văn vàng"
  },
  {
    route: "/san-pham/ao-khoac-mau-cat-tui-dap/khuy-tay-va-mang-set/",
    section: "suits-and-jackets",
    source: "ShowcaseSandJacketSleeve.html",
    labels: ["Dark cuff buttons on the sand jacket", "Hàng khuy tay trên áo khoác màu cát"],
    title: "Sand Jacket Cuff Buttons and Sleeve Length | S.T Tailor",
    description: "See the dark cuff buttons and white shirt cuff on a finished sand-coloured jacket. Compare both sleeves at a fitting before deciding their length.",
    summary: ["The close view shows three finishes together: dark buttons at the end of the sand sleeve, the edge of a white shirt cuff and the rounded corner of the patch pocket. Looking at the full jacket shows where those details sit when the arm hangs naturally.", "Ảnh cận cho thấy hàng khuy sẫm ở cuối tay áo màu cát, mép măng sét trắng và góc bo tròn của túi đắp. Ở ảnh toàn thân áo, bạn có thể thấy tương quan giữa các chi tiết này khi tay buông tự nhiên."],
    image: "/media/2026/11/st-tailor-sand-jacket-rounded-patch-pocket.webp",
    imageAlt: "Dark sleeve buttons beside the rounded patch pocket of a sand jacket, with a white shirt cuff below | Hàng khuy tay sẫm cạnh túi đắp bo tròn trên áo khoác màu cát, bên dưới lộ măng sét trắng"
  },
  {
    route: "/san-pham/ao-khoac-mau-cat-tui-dap/tui-dap-bo-tron/",
    section: "suits-and-jackets",
    source: "ShowcasePhotoStory.html",
    labels: ["Rounded patch pockets on the sand jacket", "Túi đắp bo tròn trên áo khoác màu cát"],
    title: "Rounded Patch Pockets on a Tailored Sand Jacket | S.T Tailor",
    description: "See the rounded patch pocket on a finished sand jacket and use the detail to compare pocket position, depth and its effect on the jacket front.",
    summary: [
      "The sand-coloured jacket has rounded patch pockets sewn onto the front. The side view shows how the pocket curves near the hem, below the dark cuff buttons and the edge of a white shirt cuff.",
      "Áo khoác màu cát có túi đắp bo tròn may trên thân trước. Góc nghiêng cho thấy đáy túi cong gần lai áo, phía dưới hàng khuy tay sẫm màu và mép măng sét sơ mi trắng."
    ],
    image: "/media/2026/11/st-tailor-sand-patch-pocket-jacket-05.webp",
    imageAlt: "Side of a sand-coloured jacket on its stand with a rounded patch pocket and a white cuff below the sleeve | Góc nghiêng áo khoác màu cát trên giá, có túi đắp bo tròn và măng sét trắng lộ dưới tay áo",
    collections: [],
    details: [
      ["See where the pocket lands on the front", "Xem vị trí túi trên thân áo", "Stand with the jacket fastened and let your arms rest. Look from the front and the side to see how the pocket sits between the waist and hem. On a shorter jacket, a pocket of the same depth may look larger in relation to the front. Ask the fitter to mark a second position if you want to compare.", "Cài khuy áo rồi đứng thả lỏng hai tay. Nhìn từ trước và từ bên hông để xem túi nằm ở đâu giữa eo và lai. Trên áo ngắn hơn, túi có cùng độ sâu có thể trông lớn hơn so với thân áo. Nếu muốn so sánh, hãy nhờ thợ may đánh dấu thử vị trí khác."],
      ["Test the opening with what you carry", "Thử miệng túi với món đồ thường mang", "Bring a slim item you might put in the pocket, such as a card case. Try reaching it with the jacket open, then fastened. Check whether the mouth gapes or the weight pulls the front out of line. A second pocket can keep the two fronts visually balanced even if you normally use only one.", "Mang một món mỏng bạn có thể để trong túi, chẳng hạn ví đựng thẻ. Thử lấy món đồ khi mở vạt rồi khi cài khuy áo. Xem miệng túi có hở rộng hay sức nặng có kéo lệch thân áo không. Một túi ở phía đối diện có thể giữ hai vạt cân đối về hình thức dù bạn thường chỉ dùng một bên."],
      ["Review the curve and stitching at collection", "Kiểm tra đường bo và đường chỉ khi nhận áo", "Compare both pocket openings and the rounded lower corners. Look at the stitching where the opening meets the front, then sit with the pocket empty and check how the jacket hangs again. If you are choosing a pocket for a dressier jacket, compare the patch pocket with a narrow welt before the cloth is cut.", "So hai miệng túi và các góc bo ở đáy. Quan sát đường chỉ ở hai đầu miệng túi, rồi ngồi với túi rỗng và kiểm tra lại độ rủ của áo. Nếu đặt may áo khoác cho dịp trang trọng hơn, hãy so túi đắp với túi viền hẹp trước khi nhà may cắt vải."]
    ],
    related: ["/san-pham/ao-khoac-mau-cat-tui-dap/", "/san-pham/ao-khoac-mau-cat-tui-dap/khuy-tay-va-mang-set/", "/san-pham/ao-khoac-navy-hai-kieu-tui/", "/cam-nang-may-do/chon-tui-ao-khoac/"]
  },
  {
    route: "/san-pham/so-mi-mau-nga-co-nhon/lai-ao-khi-mac-ngoai/",
    section: "shirts-and-trousers",
    source: "ShowcaseIvoryShirtUntucked.html",
    labels: ["The curved hem of the ivory point-collar shirt", "Lai cong của sơ mi màu ngà cổ nhọn"],
    title: "Ivory Point-Collar Shirt with a Curved Hem | S.T Tailor",
    description: "See the curved hem on a finished ivory S.T Tailor shirt. Use its side view to compare the length worn untucked, tucked in or under a jacket.",
    summary: ["The angled view of this finished ivory shirt shows the line from the side seam to the lower front. That curve is especially easy to see when the shirt is worn outside the trousers.", "Ảnh chụp nghiêng chiếc sơ mi màu ngà đã hoàn thiện cho thấy đường lai từ sườn xuống thân trước. Đường cong này hiện rõ nhất khi thả áo ngoài quần."],
    image: "/media/2026/11/st-tailor-ivory-point-collar-shirt-three-quarter.jpg",
    imageAlt: "Ivory point-collar shirt on a form, seen at an angle showing the curved hem and long button cuffs | Sơ mi màu ngà cổ nhọn trên ma-nơ-canh, nhìn nghiêng để thấy lai cong và măng sét cài khuy"
  },
  {
    route: "/du-an/ban-giao-trang-phuc-tai-showroom/nhan-va-doi-chieu-tung-mon/",
    section: "client-work",
    source: "ShowcaseShowroomHandoverPieces.html",
    labels: ["Collecting several tailored pieces at the showroom", "Đối chiếu từng món khi nhận đồ tại nhà may"],
    title: "Collecting Bespoke Garments at the Showroom | S.T Tailor",
    description: "See a handover in the S.T Tailor client archive and learn how to check several tailored pieces before leaving the Le Thanh Ton showroom.",
    summary: ["A second photograph from the handover shows the client and an S.T Tailor team member holding the garment bag together. If you are collecting more than one outfit, use the time before packing to match each item to its set.", "Ảnh thứ hai của buổi bàn giao ghi lại khách và đại diện S.T Tailor cùng cầm túi đựng trang phục. Nếu nhận nhiều bộ, hãy dành thời gian trước khi đóng túi để đối chiếu từng món với bộ tương ứng."],
    image: "/media/2026/09/st-tailor-gallery-international-client-two.jpg",
    imageAlt: "A client and an S.T Tailor team member facing the camera with a garment bag at the showroom | Khách và đại diện S.T Tailor nhìn về phía máy ảnh, tay cầm túi đựng trang phục tại nhà may"
  },
  {
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/anh-tap-the-chinh-thuc/",
    section: "client-work",
    source: "ShowcaseConferenceGroupPhoto.html",
    labels: ["Tailoring for an official group photograph", "May đo trang phục cho ảnh tập thể chính thức"],
    title: "Tailored Attire for Official Delegation Photographs | S.T Tailor",
    description: "Plan a coherent suit palette, visible details and fitting checks for official delegation photographs in Ho Chi Minh City.",
    summary: ["For an official group photograph, agree on the degree of coordination before anyone orders cloth. The grey, charcoal and navy swatches shown here are examples from our showroom for comparing tone under the same light.", "Với ảnh tập thể chính thức, hãy thống nhất mức độ đồng bộ trước khi mỗi người chọn vải. Các mẫu xám, xám than và navy trong hình là ví dụ tại nhà may để so sắc độ dưới cùng nguồn sáng."],
    image: photoSource("grey-and-navy-cloth-books"),
    imageAlt: "Open cloth books with grey, navy and charcoal suiting swatches under the same light at S.T Tailor | Các sổ mẫu vải suit xám, navy và xám than mở dưới cùng nguồn sáng tại S.T Tailor"
  },
  {
    route: "/san-pham/quan-tay-toi-mau/nep-ly-la-than-truoc/",
    section: "shirts-and-trousers",
    source: "ShowcaseDarkTrouserCrease.html",
    labels: ["The pressed crease on dark tailored trousers", "Nếp ly ủi thân trước quần tây tối màu"],
    title: "A Pressed Front Crease on Tailored Trousers | S.T Tailor",
    description: "Look at the pressed line on folded dark trousers from S.T Tailor. See how to judge the crease, leg and hem together during a fitting.",
    summary: ["In the folded photograph, light picks out the pressed front crease of a dark pair. A fitting shows how that line sits once the leg is upright and the hem meets the shoe.", "Trong ảnh quần gấp, ánh sáng làm nổi nếp ly ủi thân trước trên nền vải tối. Khi thử, có thể nhìn đường ly lúc ống quần rủ thẳng và lai tiếp xúc với giày."],
    image: photoSource("dark-trouser-fold-waist-and-front-crease"),
    imageAlt: "Dark tailored trousers folded to show the waistband and pressed front crease | Quần tây tối màu gấp để lộ cạp và nếp ly ủi thân trước"
  },
  {
    route: "/du-an/trang-phuc-hoi-nghi/tu-phien-hop-den-tiec-chieu-dai/",
    section: "client-work",
    source: "ShowcaseConferenceReception.html",
    labels: ["From a conference session to a reception", "Từ phiên họp đến tiệc chiêu đãi"],
    title: "Conference and Reception Attire in Ho Chi Minh City | S.T Tailor",
    description: "Plan a tailored outfit for daytime sessions and an evening reception in Ho Chi Minh City. Check the invitation, layers and fitting before you travel.",
    summary: ["When a conference day ends with a reception, compare the two dress codes before deciding what to pack and what to commission. This showroom portrait shows a navy suit as an example of daytime business dress.", "Khi một ngày hội nghị kết thúc bằng tiệc chiêu đãi, hãy so yêu cầu về trang phục của hai dịp trước khi quyết định mang theo hay đặt may món nào. Ảnh chụp tại nhà may minh họa trang phục công vụ ban ngày với bộ suit navy."],
    image: "/media/2026/09/st-tailor-archive-navy-formal-profile.jpg",
    imageAlt: "Profile portrait of a navy suit with a white shirt and burgundy tie | Chân dung góc nghiêng trong suit navy phối sơ mi trắng và cà vạt đỏ rượu"
  },
  {
    route: "/san-pham/suit-nau-nhat-lai-lat/nep-lat-tren-giay-buoc-day/",
    section: "shirts-and-trousers",
    source: "ShowcaseLightBrownTrouserTurnUp.html",
    labels: ["A trouser turn-up above a leather lace-up", "Lai lật quần tây trên giày da buộc dây"],
    title: "Trouser Turn-Up on a Light Brown Suit | S.T Tailor",
    description: "Look closely at the folded hem of this light brown S.T Tailor suit. Compare turn-up depth and how the crease meets a leather lace-up at a fitting.",
    summary: ["The light brown trouser leg ends in a visible fold above a brown lace-up. This close view lets you compare the depth of the fold with the space between the trouser hem and the shoe.", "Ống quần nâu nhạt kết thúc bằng nếp lật rõ phía trên giày buộc dây màu nâu. Ảnh cận giúp so độ cao của nếp lật với khoảng cách từ lai quần đến giày."],
    image: "/media/2026/09/st-tailor-archive-founder-one.jpeg",
    imageAlt: "Turned-up brown trouser hems above brown lace-up leather shoes | Lai lật của quần nâu phía trên giày da buộc dây màu nâu"
  },
  {
    route: "/du-an/trang-phuc-hoi-nghi/",
    section: "client-work",
    source: "ShowcaseConferenceTailoring.html",
    labels: ["Tailoring for conferences and official occasions", "May đo trang phục hội nghị và công vụ"],
    title: "Tailoring for Conferences and Official Events | S.T Tailor",
    description: "Explore S.T Tailor’s formalwear experience for ASEAN and other official events in Vietnam. Plan cloth, fittings and collection in Ho Chi Minh City.",
    summary: ["Our archive includes suits and formalwear prepared for guests attending ASEAN conferences in Vietnam. We have also tailored for Vietnamese and international guests attending other Southeast Asian meetings, national-level events and government conferences. At our Ho Chi Minh City showroom, we plan the garment around the host’s dress code, the wearer’s itinerary and the time available for fittings.", "Hồ sơ nhà may ghi nhận các đơn may suit và lễ phục cho khách dự hội nghị ASEAN tại Việt Nam. Chúng tôi cũng từng may cho khách Việt Nam và quốc tế dự các cuộc họp khác trong khu vực Đông Nam Á, sự kiện cấp quốc gia và hội nghị của cơ quan nhà nước. Tại nhà may ở TP. Hồ Chí Minh, chúng tôi cùng khách chọn trang phục theo quy định của đơn vị chủ trì, lịch trình và thời gian có thể đến thử."],
    image: photoSource("grey-and-navy-cloth-books"),
    imageAlt: "Open showroom cloth books with grey, charcoal and navy suiting swatches on a wooden table | Sổ mẫu vải suit xám, xám than và navy mở trên bàn gỗ tại nhà may"
  },
  {
    route: "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/",
    section: "client-work",
    source: "ShowcaseConferenceDelegation.html",
    labels: ["Planning conference attire for a delegation", "Chuẩn bị trang phục hội nghị cho đoàn"],
    title: "Planning Conference Attire for a Delegation | S.T Tailor",
    description: "Use the host’s dress code and a multi-day itinerary to coordinate clothing, individual fittings and collection for a visiting delegation in Ho Chi Minh City.",
    summary: ["For a delegation with several engagements, bring the host’s dress code and programme to the showroom. We can use them to identify what needs to coordinate across the group and what each person needs for their own schedule.", "Nếu đoàn có nhiều hoạt động, hãy mang theo quy định về trang phục và lịch trình của đơn vị chủ trì. Từ đó, nhà may cùng bạn xác định những điểm cần đồng bộ cho cả đoàn và những món đồ từng người cần theo lịch riêng."],
    image: "/media/2026/09/st-tailor-gallery-navy-formal-front.jpg",
    imageAlt: "Full-length portrait of a navy suit with a white shirt and burgundy tie | Chân dung toàn thân trong suit navy, sơ mi trắng và cà vạt đỏ rượu"
  },
  {
    route: "/san-pham/suit-navy-mot-hang-khuy/khuy-cai-va-do-mo-vat/",
    section: "suits-and-jackets",
    source: "ShowcaseNavySingleBreastedFastening.html",
    labels: ["The front fastening of a single-breasted navy suit", "Khuy cài và độ mở vạt của suit navy một hàng khuy"],
    title: "Single-Breasted Navy Suit Front Fastening | S.T Tailor",
    description: "See the front closure on a finished navy suit by S.T Tailor and check how the jacket falls when worn fastened and open.",
    summary: ["A client checks the front fastening of this navy suit. The white pocket square gives a reference point for reading the breast pocket and lapel against the dark cloth.", "Khách kiểm tra khuy cài thân trước của bộ suit navy. Khăn túi ngực trắng tạo mốc để quan sát vị trí túi ngực và đường ve trên nền vải sẫm."],
    image: photoSource("navy-single-breasted-suit-fastening"),
    imageAlt: "A client in a single-breasted navy suit checking the front fastening, with his white pocket square visible | Khách mặc suit navy một hàng khuy đang kiểm tra khuy cài thân trước, phía trên thấy khăn túi ngực trắng"
  },
  {
    route: "/san-pham/ao-tim-nhat-hoa-tiet/do-phong-tay-va-mang-set/",
    section: "womenswear",
    source: "ShowcaseLilacBlouseGatheredCuffs.html",
    labels: ["Gathered sleeves on a lilac blouse", "Tay áo nhún trên áo kiểu tím nhạt"],
    title: "Gathered Sleeves and Cuffs on a Lilac Blouse | S.T Tailor",
    description: "See how a finished lilac S.T Tailor blouse gathers at the cuffs. Check sleeve fullness and wrist clearance when commissioning a similar blouse.",
    summary: ["The looping pattern follows the full sleeve down to a narrow cuff. See how the gathers meet the cuff, then try the shape with your jacket, watch or bracelet.", "Họa tiết uốn lượn chạy dọc tay áo rộng đến măng sét hẹp. Xem phần nhún ở cửa tay rồi thử dáng tay áo cùng áo khoác, đồng hồ hoặc vòng tay bạn thường đeo."],
    image: photoSource("lilac-patterned-long-sleeve-blouse"),
    imageAlt: "Lilac patterned blouse on a hanger, with full sleeves gathered into narrow cuffs | Áo kiểu tím nhạt họa tiết treo trên móc, tay rộng nhún vào măng sét hẹp"
  },
  {
    route: "/du-an/thu-trang-phuc-xanh-co-vit/can-doi-lai-ao-va-cap-quan/",
    section: "fittings",
    source: "ShowcaseTealSetShirtTrouserProportions.html",
    labels: ["Balancing the shirt and trouser line on a teal set", "Cân đối lai áo và dáng quần của bộ xanh cổ vịt"],
    title: "Shirt and Trouser Proportions at a Teal Set Fitting | S.T Tailor",
    description: "Use two views from this S.T Tailor fitting to compare an untucked dark teal shirt with matching trousers through the hip, seat and hem.",
    summary: ["The untucked dark teal shirt meets trousers in the same colour. The front and profile photographs show how the shirt hem sets the proportions of the outfit.", "Áo xanh cổ vịt mặc ngoài quần đồng màu. Hai ảnh chụp chính diện và góc nghiêng cho thấy vị trí lai áo ảnh hưởng thế nào đến tỷ lệ của cả bộ."],
    image: photoSource("dark-teal-matching-set-fitting-front"),
    imageAlt: "Front view at a fitting of a dark teal shirt worn untucked over matching trousers | Góc chính diện khi thử áo xanh cổ vịt mặc ngoài quần đồng màu"
  },
  {
    route: "/san-pham/ao-khoac-navy-lot-vang/chon-sac-lot-canh-vai-ngoai/",
    section: "suits-and-jackets",
    source: "ShowcaseNavyGoldLiningContrast.html",
    labels: ["Gold lining against navy suiting", "Lót vàng trên nền vải suit navy"],
    title: "Gold Lining Against Navy Suiting | S.T Tailor",
    description: "Compare the gold lining and navy facings of a finished S.T Tailor jacket. See how much colour shows at the edges with the jacket open or fastened.",
    summary: ["When this navy jacket is turned inside out on the dress form, the gold lining sits between dark facings. Laid flat, the jacket shows only a narrow strip of gold at the front.", "Khi lộn mặt trong chiếc áo khoác navy trên ma-nơ-canh, lớp lót vàng nằm giữa hai nẹp tối. Khi trải áo, chỉ một dải vàng hẹp hiện ở thân trước."],
    image: photoSource("navy-jacket-flat-with-glimpse-of-gold"),
    imageAlt: "Navy jacket laid flat with a narrow strip of gold lining visible at the front | Áo khoác navy trải phẳng, để lộ một dải lót vàng hẹp ở thân trước"
  },
  {
    route: "/du-an/thu-suit-xanh-la-dam/thu-mau-vai-voi-ao-lop-trong/",
    section: "fittings",
    source: "ShowcaseGreenSuitColourFitting.html",
    labels: ["Checking the colour of a deep green suit at a fitting", "Xem sắc xanh lá đậm của bộ suit khi thử đồ"],
    title: "Colour at a Deep Green Suit Fitting | S.T Tailor",
    description: "Compare the deep green suit and white inner layer at an S.T Tailor fitting, then see how to assess the cloth with your own shirt and under different lighting.",
    summary: ["At this showroom fitting, a white crew neck gives a clear reference against the green jacket and trousers. The angled photograph shows how light and shadow change what you can see of the cloth.", "Trong buổi thử tại nhà may, áo cổ tròn trắng làm nền để quan sát sắc xanh của áo khoác và quần. Ảnh nghiêng cho thấy ánh sáng và bóng đổ làm thay đổi cách nhìn bề mặt vải."],
    image: photoSource("deep-green-suit-fitting-angle"),
    imageAlt: "Angled showroom fitting of a deep green suit over a white crew-neck shirt | Góc nghiêng khi thử suit xanh lá đậm phối áo cổ tròn trắng tại nhà may"
  },
  {
    route: "/san-pham/ao-khoac-den-lot-do/tui-trong-vien/",
    section: "suits-and-jackets",
    source: "ShowcaseCrimsonLiningInsidePocket.html",
    labels: ["A jetted inside pocket on a black jacket", "Túi trong viền trên áo khoác đen"],
    title: "Jetted Inside Pocket on a Black Jacket | S.T Tailor",
    description: "See a slim jetted pocket set into the crimson lining of a finished black jacket. Learn how to choose an inside pocket for what you carry.",
    summary: ["A slim dark welt outlines the inside pocket of this black jacket. The close-up shows the opening alongside the S.T Tailor label and the bird-and-flower pattern in the crimson lining.", "Viền tối mảnh tạo đường nét cho túi trong của chiếc áo khoác đen. Ảnh cận cho thấy miệng túi cạnh nhãn S.T Tailor và họa tiết chim, hoa trên nền lót đỏ thẫm."],
    image: photoSource("black-jacket-inside-pocket-and-label"),
    imageAlt: "Jetted inside pocket and S.T Tailor label against crimson bird-and-flower jacket lining | Túi trong viền và nhãn S.T Tailor trên lớp lót áo khoác đỏ thẫm họa tiết chim và hoa"
  },
  {
    route: "/du-an/buoi-thu-suit-xam-nhat/kiem-tra-vong-nach-truoc-khi-tra-tay/",
    section: "fittings",
    source: "ShowcasePaleGreyFittingArmhole.html",
    labels: ["Checking the armhole before the sleeve is set", "Kiểm tra vòng nách trước khi tra tay áo"],
    title: "Checking an Open Armhole at a Suit Fitting | S.T Tailor",
    description: "See what a pale grey fitting jacket reveals before the sleeve is set, and what S.T Tailor checks again once the sleeve is in place.",
    summary: ["The side view of a pale grey fitting jacket shows the open armhole and the hem above the matching trousers. At this stage the tailor can assess the shape of the body before moving on to the sleeve.", "Ảnh nghiêng của áo thử xám nhạt cho thấy vòng nách chưa tra tay và lai áo phía trên quần đồng bộ. Ở bước này, thợ may có thể xem dáng thân áo trước khi chuyển sang phần tay."],
    image: photoSource("pale-grey-fitting-side-profile"),
    imageAlt: "Side view of a pale grey fitting jacket with an open armhole and matching trousers | Góc nghiêng áo thử xám nhạt với vòng nách chưa tra tay và quần đồng bộ"
  },
  {
    route: "/san-pham/so-mi-xanh-nhat-tay-ngan/cua-tay-va-do-ru/",
    section: "shirts-and-trousers",
    source: "ShowcaseLightBlueShirtSleeveOpening.html",
    labels: ["Sleeve opening and drape on a light blue shirt", "Cửa tay và độ rủ của sơ mi xanh nhạt"],
    title: "Sleeve Opening on a Light Blue Short-Sleeve Shirt | S.T Tailor",
    description: "See the sleeve opening and side drape of a light blue S.T Tailor shirt. Compare sleeve length and room at the upper arm before ordering.",
    summary: ["The profile view of this short-sleeve shirt shows the edge of the sleeve and the way the cloth falls when the wearer’s arm is relaxed. It is a useful point of comparison when choosing the length and opening of your own shirt sleeves.", "Ảnh nghiêng của chiếc sơ mi tay ngắn này cho thấy mép cửa tay và cách vải buông khi người mặc thả lỏng tay. Đây là góc tham khảo để chọn chiều dài và độ rộng cửa tay cho chiếc sơ mi của bạn."],
    image: photoSource("light-blue-short-sleeve-shirt-left-profile"),
    imageAlt: "Side profile of a light blue short-sleeve shirt with the wearer’s arm relaxed | Góc nghiêng sơ mi xanh nhạt tay ngắn khi người mặc thả lỏng tay"
  },
  {
    route: "/san-pham/dam-quan-hoa-hong-tim/dat-hoa-tiet-tren-vat-cheo/",
    section: "womenswear",
    source: "ShowcaseWrapDressPrintPlacement.html",
    labels: ["Placing a floral print across a wrap front", "Bố trí hoa văn trên vạt đầm quấn"],
    title: "Floral Print Placement on a Wrap Dress | S.T Tailor",
    description: "See the violet floral print at the overlapping front of a finished S.T Tailor wrap dress. Compare pattern placement before cutting your own dress.",
    summary: ["A close view of the magenta wrap dress shows where the overlapping edge crosses the violet floral print. If you bring a print to the showroom, use the example to discuss what stays visible after the dress is tied.", "Ảnh cận đầm quấn hồng tím cho thấy mép vạt chéo chạy qua họa tiết hoa tím. Nếu mang vải in đến nhà may, bạn có thể dùng mẫu này để trao đổi những bông hoa nào sẽ còn hiện rõ sau khi buộc đầm."],
    image: "/media/2026/09/st-tailor-magenta-floral-wrap-dress-detail.jpg",
    imageAlt: "Violet floral motifs beside the overlapping edge of a magenta wrap dress | Họa tiết hoa tím cạnh mép vạt bắt chéo của đầm quấn hồng tím"
  },
  {
    route: "/san-pham/ao-ghi-le-xam-bac/hang-khuy-va-dau-vat/",
    section: "suits-and-jackets",
    source: "ShowcaseSilverGreyWaistcoatFastening.html",
    labels: ["Buttonholes and front points on a silver-grey waistcoat", "Khuyết áo và đầu vạt trên ghi-lê xám bạc"],
    title: "Buttonholes on a Silver-Grey Waistcoat | S.T Tailor",
    description: "See the stitching around two buttonholes on a silver-grey waistcoat and check how the fastening sits above its pointed fronts and matching trousers.",
    summary: ["Two stitched buttonholes sit close to the folded front edge of this finished silver-grey waistcoat. The lower front shows how the fastening leads into two points above the matching trousers.", "Hai khuyết áo được may sát mép gập thân trước ghi-lê xám bạc. Phần dưới thân áo cho thấy hàng khuy dẫn xuống hai đầu vạt phía trên quần đồng bộ."],
    image: photoSource("silver-grey-waistcoat-stitched-buttonholes"),
    imageAlt: "Two stitched buttonholes beside the folded edge of a silver-grey waistcoat, with the fine weave visible | Hai khuyết may cạnh mép gập ghi-lê xám bạc, thấy rõ vân dệt mịn"
  },
  {
    route: "/san-pham/ao-ghi-le-xam-bac/vong-nach-khi-mac-cung-so-mi/",
    section: "suits-and-jackets",
    source: "ShowcaseSilverGreyWaistcoatArmhole.html",
    labels: ["The armhole of a silver-grey waistcoat", "Vòng nách áo ghi-lê xám bạc"],
    title: "Armhole Fit on a Silver-Grey Waistcoat | S.T Tailor",
    description: "Examine the lining at the armhole of a silver-grey waistcoat and learn how to check for ease with your own shirt and jacket at a fitting.",
    summary: ["A sliver of pale lining follows the curve of this silver-grey waistcoat. To check the fit along that edge, button the waistcoat over the shirt you intend to wear.", "Một dải lót sáng màu men theo đường cong vòng nách của ghi-lê xám bạc. Để kiểm tra độ vừa ở mép này, hãy cài khuy ghi-lê khi mặc cùng chiếc sơ mi bạn định phối."],
    image: photoSource("silver-grey-waistcoat-armhole-edge"),
    imageAlt: "Pale lining at the armhole of a finely woven silver-grey waistcoat | Lớp lót sáng ở vòng nách ghi-lê xám bạc có vân dệt mịn"
  },
  {
    route: "/du-an/thu-suit-den-tai-showroom/ghi-lai-phom-truoc-va-sau/",
    section: "fittings",
    source: "ShowcaseBlackSuitFittingPhotoNotes.html",
    labels: ["Recording front and rear views at a black suit fitting", "Ghi lại phom suit đen từ trước và sau"],
    title: "Front and Rear Fitting Photos of a Black Suit | S.T Tailor",
    description: "Compare the front and rear archive views from a black suit fitting at S.T Tailor and learn which photographs help when discussing an adjustment.",
    summary: ["The rear photograph records a relaxed stance at the showroom mirror. The front catches the client with both arms extended. The two images show why a fitting note should record how the person was standing or moving.", "Ảnh sau ghi lại tư thế thả lỏng trước gương tại nhà may. Ảnh chính diện chụp lúc khách dang hai tay. Hai ảnh cho thấy vì sao ghi chú thử đồ nên nêu rõ khách đang đứng hay cử động thế nào."],
    image: "/media/2026/09/st-tailor-client-fitting-suit-back.jpg",
    imageAlt: "Client in a black suit viewed from behind in a relaxed stance at the S.T Tailor showroom mirror | Góc sau khách mặc suit đen đứng thả lỏng trước gương tại nhà may S.T Tailor"
  },
  {
    route: "/san-pham/suit-xam-nhat-ve-chu-k/tui-nap-va-tui-vien/",
    section: "suits-and-jackets",
    source: "ShowcaseLightGreySuitPocketStyles.html",
    labels: ["Flap and jetted pockets on a light grey suit", "Túi nắp và túi viền trên suit xám nhạt"],
    title: "Flap and Jetted Pockets on a Light Grey Suit | S.T Tailor",
    description: "Compare a flap pocket and a jetted pocket on S.T Tailor’s light grey suit. See how each finish meets the shaped front of the jacket.",
    summary: ["A flap pocket and a jetted pocket are visible on the same light grey suit jacket. The pale cloth makes it easy to follow each opening and the shaping lines around it.", "Cùng một áo khoác suit xám nhạt có cả túi nắp và túi viền không nắp. Nền vải sáng giúp dễ quan sát miệng túi và các đường may tạo dáng quanh đó."],
    image: photoSource("light-grey-notch-lapel-jacket-front-pocket-detail"),
    imageAlt: "Front of a light grey notch-lapel jacket showing curved shaping seams, a flap pocket and a jetted pocket | Thân trước áo khoác xám nhạt ve chữ K, có đường may tạo dáng cong, một túi nắp và một túi viền không nắp"
  },
  {
    route: "/san-pham/blazer-xanh-hai-hang-khuy/phoi-voi-quan-xam/",
    section: "suits-and-jackets",
    source: "ShowcaseBlueBlazerGreyTrousers.html",
    labels: ["A blue double-breasted blazer with grey trousers", "Blazer xanh hai hàng khuy phối quần xám"],
    title: "Blue Double-Breasted Blazer With Grey Trousers | S.T Tailor",
    description: "See a blue double-breasted blazer paired with grey trousers and black shoes. Learn how to choose the weight and proportions of tailored separates.",
    summary: ["A blue double-breasted blazer, grey trousers and black shoes form a tailored outfit in three tones. The full-length photograph shows how the overlapping jacket front sits above the trouser crease.", "Blazer xanh hai hàng khuy, quần xám và giày đen tạo thành một bộ phối may đo ba tông. Ảnh toàn thân cho thấy thân áo chồng vạt nằm như thế nào phía trên đường ly là của quần."],
    image: photoSource("double-breasted-blue-blazer-grey-trousers"),
    imageAlt: "Full-length view of a blue double-breasted blazer with grey tailored trousers and black shoes | Ảnh toàn thân blazer xanh hai hàng khuy phối quần tây xám và giày đen"
  },
  {
    route: "/du-an/thu-ao-khoac-tu-dung-den-ngoi/dua-tay-ra-truoc/",
    section: "fittings",
    source: "ShowcaseNavyBlazerForwardReach.html",
    labels: ["Reaching forward in a navy blazer fitting", "Thử blazer navy khi đưa tay ra trước"],
    title: "Forward Reach at a Navy Blazer Fitting | S.T Tailor",
    description: "See the sleeve and cuff of a navy blazer while the client stands and brings his forearm forward. Try the same checks at a showroom fitting.",
    summary: ["One photograph shows the client standing with an arm relaxed. In the other, he brings his forearm forward and looks down towards his watch. Compare the sleeve and cuff in the two positions before trying a similar movement at your own fitting.", "Một ảnh ghi lại khách đứng với một tay buông tự nhiên. Trong ảnh còn lại, khách đưa cẳng tay ra trước và nhìn xuống đồng hồ. Hãy so sánh tay áo và cửa tay ở hai tư thế trước khi thử động tác tương tự trong buổi thử đồ của bạn."],
    image: photoSource("navy-blazer-fitting-forward-reach"),
    imageAlt: "Client in a navy blazer seen from the side, looking towards his watch with his forearm raised | Góc nghiêng khách mặc blazer navy, đưa cẳng tay lên và nhìn về phía đồng hồ"
  },
  {
    route: "/san-pham/ao-nu-mau-nga-ru-cheo/lai-cheo-vien-ren/",
    section: "womenswear",
    source: "ShowcaseIvoryTopScallopedHem.html",
    labels: ["Scalloped lace on the slanted hem of an ivory top", "Viền ren lượn sóng trên lai chéo của áo màu ngà"],
    title: "Scalloped Lace on an Asymmetric Hem | S.T Tailor",
    description: "See how scalloped lace traces the long diagonal of an ivory top by S.T Tailor, and compare its outline over dark and tonal separates at a fitting.",
    summary: ["At a S.T Tailor fitting in Ho Chi Minh City, dark trousers make the scalloped lace on an ivory top easy to see. The diagonal grows longer across the front, and the lace shows the colour beneath it.", "Trong buổi thử tại S.T Tailor ở TP. Hồ Chí Minh, nền quần tối làm rõ viền ren lượn sóng trên áo màu ngà. Đường lai buông dài dần theo thân trước, để màu quần hiện qua lớp ren."],
    image: "/media/2026/09/st-tailor-client-womens-fitting.jpg",
    imageAlt: "Side view of an ivory tailored top with a curved scalloped lace edge over dark wide-leg trousers | Góc nghiêng của áo màu ngà may đo có viền ren lượn sóng buông trên quần ống rộng tối màu"
  },
  {
    route: "/san-pham/so-mi-le-phuc-xep-ly/mang-xep-ly-va-phu-kien-eo/",
    section: "shirts-and-trousers",
    source: "ShowcasePleatedDressShirtWaistCovering.html",
    labels: ["A pleated dress shirt with a cummerbund or waistcoat", "Sơ mi lễ phục xếp ly phối đai eo hoặc ghi-lê"],
    title: "Pleated Dress Shirt With a Cummerbund | S.T Tailor",
    description: "See S.T Tailor’s white pleated dress shirt with black trousers and learn to fit the pleated panel with a cummerbund or evening waistcoat.",
    summary: ["The white dress shirt in the showroom has narrow pleats on either side of the buttons. Use the shirt and black trousers as an example for checking where the pleats meet a cummerbund or low-cut waistcoat.", "Sơ mi lễ phục trắng tại nhà may có những nếp ly nhỏ hai bên hàng khuy. Từ cách phối sơ mi và quần đen trong ảnh, hãy xem vị trí mảng xếp ly so với đai eo hoặc ghi-lê khoét thấp."],
    image: "/media/2026/09/st-tailor-gallery-duk-9733.jpg",
    imageAlt: "White dress shirt on a tailoring form, with narrow pleats flanking the button line above black trousers | Sơ mi lễ phục trắng trên ma-nơ-canh, có nếp ly nhỏ hai bên hàng khuy, phối với quần đen"
  },
  {
    route: "/du-an/phoi-trang-phuc-du-tiec-doi/thu-trang-phuc-khi-chup-anh-doi/",
    section: "craft-and-style",
    source: "ShowcaseOccasionwearPairPortraits.html",
    labels: ["A floral wrap dress and navy suit in a shared portrait", "Phối đầm quấn hoa và suit navy khi chụp ảnh đôi"],
    title: "Floral Wrap Dress and Navy Suit for Portraits | S.T Tailor",
    description: "Use S.T Tailor’s floral wrap dress and navy suit pairing to plan full-length and seated portraits. Check the side tie, jacket front and trouser hem.",
    summary: ["A magenta wrap dress and navy suit share a showroom display in Ho Chi Minh City. Their different silhouettes give you a way to plan how two tailored outfits will sit together in a portrait.", "Đầm quấn hồng tím và suit navy được trưng bày cạnh nhau tại nhà may ở TP. Hồ Chí Minh. Hai dáng trang phục gợi ý cách sắp xếp khung hình khi chụp ảnh đôi."],
    image: "/media/2026/09/st-tailor-magenta-floral-wrap-dress-and-navy-suit.jpg",
    imageAlt: "Magenta floral wrap dress displayed beside a navy suit with a patterned tie at S.T Tailor | Đầm quấn hoa hồng tím trưng bày cạnh suit navy phối cà vạt họa tiết tại S.T Tailor"
  },
  {
    route: "/san-pham/bo-lua-satin-hoa-tim/khoa-keo-va-lop-ao-trong/",
    section: "shirts-and-trousers",
    source: "ShowcaseSilkSatinZipJacket.html",
    labels: ["The zip-front jacket in purple floral silk satin", "Áo khoác khóa kéo bằng lụa satin hoa tím"],
    title: "Purple Floral Silk Satin Zip Jacket | S.T Tailor",
    description: "Explore S.T Tailor’s mulberry silk satin zip jacket. See the open front over a plain purple top and learn how to test the fastening and cuff at a fitting.",
    summary: ["This zip-front jacket belongs to a matching set in mulberry silk satin. The showroom photograph shows it worn open over a plain purple top, with solid purple cuffs framing the floral print.", "Áo khoác khóa kéo thuộc bộ trang phục đồng bộ bằng lụa satin tơ tằm dâu. Ảnh tại nhà may ghi lại cách mặc mở khóa ngoài áo tím trơn, với hai cửa tay tím trơn làm nổi bật nền hoa."],
    image: photoSource("mulberry-satin-silk-purple-jacket-and-trousers"),
    imageAlt: "Purple floral silk satin jacket worn open above matching trousers, showing a plain purple top and cuffs | Áo khoác lụa satin hoa tím mở khóa, phối quần đồng bộ, thấy rõ áo trong và cửa tay tím trơn"
  },
  {
    route: "/du-an/buoi-thu-suit-xam-nhat/dau-phan-tren-ve-ao/",
    section: "fittings",
    source: "ShowcasePaleGreyFittingChalkMarks.html",
    labels: ["Chalk marks at a pale grey suit fitting", "Dấu phấn may trong buổi thử suit xám nhạt"],
    title: "Tailor’s Chalk at a Pale Grey Suit Fitting | S.T Tailor",
    description: "See blue chalk at the lapel and the open armhole of a pale grey fitting jacket. Learn what to discuss before the jacket sleeve and front are finished.",
    summary: ["The pale grey jacket is still in fitting. Blue chalk is visible at the lapel, and the open armhole gives a clear view of the shoulder before the sleeve is set.", "Áo khoác xám nhạt đang ở giai đoạn thử. Dấu phấn xanh còn trên ve, còn vòng nách chưa tra tay giúp nhìn rõ đường vai."],
    image: photoSource("pale-grey-fitting-chalk-lapel"),
    imageAlt: "Blue tailor’s chalk along a pale grey lapel beside the client’s hands | Dấu phấn may xanh dọc ve áo xám nhạt cạnh tay khách"
  },
  {
    route: "/san-pham/tuxedo-den-ve-sam/tui-va-vat-truoc/",
    section: "suits-and-jackets",
    source: "ShowcaseTuxedoFrontPockets.html",
    labels: ["Pockets and curved fronts on a black tuxedo", "Túi và vạt trước cong trên tuxedo đen"],
    title: "Pocket Flaps and Curved Fronts on a Black Tuxedo | S.T Tailor",
    description: "See how a hip-pocket flap sits beside the curved front of a black shawl-lapel tuxedo. Compare pocket styles and check the jacket at a fitting.",
    summary: ["A close view of the tuxedo shows the dark pocket flap beside the front curve. The full view puts both pocket flaps in proportion with the fastening.", "Ảnh cận tuxedo cho thấy nắp túi tối màu cạnh mép vạt cong. Góc nhìn toàn bộ áo cho thấy vị trí của hai nắp túi so với khuy cài."],
    image: photoSource("black-tuxedo-pocket-and-front-curvature"),
    imageAlt: "Close-up of a dark hip-pocket flap beside the curved front edge and single button of a black tuxedo | Cận nắp túi ngang hông tối màu cạnh mép vạt trước cong và khuy cài duy nhất của tuxedo đen"
  },
  {
    route: "/du-an/thu-trang-phuc-xanh-co-vit/thu-co-ao-va-lop-ao-trong/",
    section: "fittings",
    source: "ShowcaseTealSetCollarLayers.html",
    labels: ["Collar trim and layering at a dark teal fitting", "Thử cổ áo viền sáng và lớp áo trong của bộ xanh cổ vịt"],
    title: "Collar and Layers at a Dark Teal Fitting | S.T Tailor",
    description: "Compare the front and side of a dark teal fitting at S.T Tailor in Ho Chi Minh City. Check how light collar piping sits over a crew-neck top.",
    summary: ["Pale piping traces the dark teal shirt collar. Two fitting photographs show what changes when you look at the collar and the layer beneath from the front and side.", "Đường viền sáng chạy dọc cổ áo xanh cổ vịt đậm. Hai ảnh thử đồ cho thấy cổ áo và lớp áo trong từ phía trước và bên hông."],
    image: photoSource("dark-teal-matching-set-fitting-side"),
    imageAlt: "Side view of a client wearing a dark teal shirt and matching trousers during a showroom fitting | Góc nghiêng khách mặc áo xanh cổ vịt đậm và quần đồng bộ trong buổi thử tại nhà may"
  },
  {
    route: "/san-pham/so-mi-trang-co-mo-rong/duong-rap-vai-va-tay-ao/",
    section: "shirts-and-trousers",
    source: "ShowcaseWhiteShirtShoulder.html",
    labels: ["Shoulder and sleeve on a white spread-collar shirt", "Đường ráp vai và tay áo sơ mi trắng cổ mở rộng"],
    title: "Shoulder and Sleeve Fit on a White Tailored Shirt | S.T Tailor",
    description: "See how the sleeve meets the shoulder on a finished white spread-collar shirt by S.T Tailor. Check shoulder width and reach during a fitting.",
    summary: ["The angled photograph makes the seam between the sleeve and the shoulder easy to see. At a shirt fitting, check how that line sits when your arms are at rest and how the upper back feels when you reach.", "Góc chụp nghiêng làm rõ đường ráp giữa tay áo và vai. Khi thử sơ mi, hãy xem đường ráp nằm ở đâu lúc thả lỏng tay và cảm nhận phần lưng trên khi với tay ra trước."],
    image: photoSource("white-spread-collar-shirt-shoulder"),
    imageAlt: "Angled close-up of a white spread-collar shirt showing the curved seam between the shoulder and sleeve | Ảnh cận góc nghiêng sơ mi trắng cổ mở rộng, thấy đường ráp cong giữa vai và tay áo"
  },
  {
    route: "/san-pham/ao-tim-nhat-hoa-tiet/nep-co-xe-va-khuy/",
    section: "womenswear",
    source: "ShowcaseLilacBlouseNeckline.html",
    labels: ["The split neckline of a lilac blouse", "Cổ xẻ của áo tím nhạt"],
    title: "Split Neckline and Placket on a Lilac Blouse | S.T Tailor",
    description: "Look closely at the curved collar band, narrow placket and tonal buttons on a finished lilac blouse by S.T Tailor in Ho Chi Minh City.",
    summary: ["The curved collar band ends at a short front opening, with small tonal buttons against a repeating fan motif.", "Dải cổ cong dừng ở đường xẻ ngắn giữa thân trước, với các khuy nhỏ cùng tông trên nền họa tiết cánh quạt lặp lại."],
    image: photoSource("lilac-blouse-neckline-fan-pattern"),
    imageAlt: "Close view of a curved lilac collar band and small tonal buttons on a blouse patterned with fans | Cận dải cổ cong và các khuy nhỏ cùng tông trên áo tím nhạt họa tiết cánh quạt"
  },
  {
    route: "/san-pham/dam-mau-dao-theu-la/lai-tay-ngan/",
    section: "womenswear",
    source: "ShowcasePeachDressSleeveHem.html",
    labels: ["The short sleeve hem of a peach embroidered dress", "Lai tay ngắn của đầm màu đào thêu lá"],
    title: "Short Sleeve and Hem Finish on a Peach Dress | S.T Tailor",
    description: "See the folded sleeve hem and fine stitching on a peach embroidered dress by S.T Tailor. Check the sleeve opening and movement at a fitting.",
    summary: ["Fine stitching runs parallel to the folded opening of this short sleeve. The full dress shows how the quiet finish leaves the leaf embroidery at the neckline and skirt in view.", "Đường chỉ nhỏ chạy song song với mép gập ở cửa tay ngắn. Nhìn toàn bộ chiếc đầm, tay áo hoàn thiện gọn để làm nổi các cụm lá thêu ở cổ và thân váy."],
    image: photoSource("peach-dress-sleeve-seam"),
    imageAlt: "Folded short sleeve hem of a peach dress with a fine row of stitching | Lai tay ngắn gập vào trong của đầm màu đào với một hàng chỉ may nhỏ"
  },
  {
    route: "/du-an/thu-suit-xanh-la-dam/thu-phom-quan-nhin-tu-sau/",
    section: "fittings",
    source: "ShowcaseGreenSuitTrouserRear.html",
    labels: ["The trouser line from behind at a deep green suit fitting", "Dáng quần nhìn từ sau trong buổi thử suit xanh lá đậm"],
    title: "Rear Trouser Fit on a Deep Green Suit | S.T Tailor",
    description: "Compare two rear views of the trousers at a deep green S.T Tailor suit fitting. See what the stance changes and how to check the knee and hem.",
    summary: ["Two rear views from the same fitting show the line of the green trousers from the jacket hem to the shoes. Compare an even stance with one foot forward before deciding which folds need a second look.", "Hai góc sau của cùng buổi thử cho thấy dáng quần xanh từ lai áo khoác xuống giày. Hãy so lúc đứng cân hai chân và lúc đặt một chân ra trước để biết nếp nào cần xem lại."],
    image: photoSource("deep-green-suit-straight-rear-fitting"),
    imageAlt: "Straight rear view of a client standing with feet apart in a deep green suit at S.T Tailor | Góc sau chính diện của khách đứng hai chân hơi tách trong bộ suit xanh lá đậm tại S.T Tailor"
  },
  {
    route: "/san-pham/ao-khoac-xam-dang-dai/khoa-keo-trong-lop-lot/",
    section: "suits-and-jackets",
    source: "ShowcaseLonglineJacketInsideZip.html",
    labels: ["The inside zip of a longline grey jacket", "Khóa kéo trong lớp lót áo khoác xám dáng dài"],
    title: "Inside Zip and Blue Lining of a Longline Jacket | S.T Tailor",
    description: "See a gold-toned zip in the blue patterned lining of a longline grey S.T Tailor jacket and check the placement of an inside closure at a fitting.",
    summary: ["The pale grey lapels frame a blue lining with a small repeating motif. A closer view shows the gold-toned zip set into the lining. Its position is worth testing with the jacket on and the layers you plan to wear.", "Hai ve xám nhạt ôm quanh lớp lót xanh có họa tiết nhỏ lặp lại. Ảnh cận cho thấy khóa kéo tông vàng nằm trong lớp lót. Khi thử, hãy xem vị trí khóa có vừa tầm tay khi mặc áo khoác cùng các lớp áo dự định phối không."],
    image: photoSource("longline-grey-jacket-patterned-blue-lining"),
    imageAlt: "Gold-toned zip partly open in the blue patterned lining of a longline grey jacket | Khóa kéo tông vàng mở một phần trên lớp lót xanh họa tiết của áo khoác xám dáng dài"
  },
  {
    route: "/du-an/phoi-blazer-xanh-navy/thu-tui-quan-cung-ao-khoac/",
    section: "fittings",
    source: "ShowcaseNavyBlazerTrouserPockets.html",
    labels: ["Testing trouser pockets under a navy blazer", "Thử túi quần khi mặc blazer navy"],
    title: "Navy Blazer and Trouser Pocket Fit | S.T Tailor",
    description: "Compare two showroom views of a navy blazer and grey trousers. Check how the jacket drapes and how easily you can reach the trouser pockets.",
    summary: ["The client wears the same navy blazer and grey trousers in two showroom photographs. When both hands go into the trouser pockets, the sleeves bend and the jacket fronts shift. The two views give a useful fitting check for an outfit worn together.", "Khách mặc cùng blazer navy và quần xám trong hai ảnh tại nhà may. Khi đưa hai tay vào túi quần, tay áo gập và hai vạt áo thay đổi vị trí. Cặp ảnh gợi ý một cách kiểm tra khi thử cả bộ trang phục."],
    image: photoSource("navy-blazer-fitting-hand-in-trouser-pocket"),
    imageAlt: "Client wearing a navy blazer and grey trousers with both hands in the trouser pockets | Khách mặc blazer navy và quần xám, hai tay đặt trong túi quần"
  },
  {
    route: "/san-pham/so-mi-mau-nga-co-nhon/mang-set-khi-deo-dong-ho/",
    section: "shirts-and-trousers",
    source: "ShowcaseIvoryShirtWatchCuff.html",
    labels: ["An ivory shirt cuff worn with a watch", "Măng sét sơ mi màu ngà khi đeo đồng hồ"],
    title: "Ivory Shirt Cuff Fit With a Watch | S.T Tailor",
    description: "See the button cuffs on a finished ivory S.T Tailor shirt. Check cuff room with a watch and how the shirt sleeve sits under a jacket.",
    summary: ["An angled view of the finished ivory shirt shows the button cuffs and curved hem. Bring your usual watch to a fitting so we can check the cuff while your wrist is at rest and in motion.", "Ảnh góc nghiêng của sơ mi màu ngà đã hoàn thiện cho thấy măng sét cài khuy và lai cong. Hãy mang đồng hồ bạn thường đeo để nhà may kiểm tra măng sét khi thả lỏng cổ tay và khi cử động."],
    image: "/media/2026/11/st-tailor-ivory-point-collar-shirt-three-quarter.jpg",
    imageAlt: "Angled view of an ivory shirt on a form showing its button cuffs and curved hem | Sơ mi màu ngà trên ma-nơ-canh nhìn nghiêng, thấy măng sét cài khuy và lai cong"
  },
  {
    route: "/du-an/suit-le-phuc-navy/phoi-ca-vat-do-ruou/",
    section: "client-work",
    source: "ShowcaseNavySuitBurgundyTie.html",
    labels: ["A navy formal suit with a burgundy tie", "Suit lễ phục navy phối cà vạt đỏ rượu"],
    title: "Navy Formal Suit With a Burgundy Tie | S.T Tailor",
    description: "See a client’s navy formal suit with a white shirt, burgundy tie and black shoes. Compare colour, tie knot and overall proportions at a fitting.",
    summary: ["A white collar frames the burgundy tie in the full-length client portrait. See how the tie reads against navy and what to check with your own shirt and jacket.", "Cổ sơ mi trắng làm nổi cà vạt đỏ rượu trong ảnh toàn thân của khách. Xem sắc cà vạt trên nền navy và các điểm nên kiểm tra khi thử với sơ mi và áo khoác của bạn."],
    image: "/media/2026/09/st-tailor-gallery-navy-formal-front.jpg",
    imageAlt: "Front view of a client in a navy suit, white shirt, burgundy tie and black shoes | Góc chính diện khách mặc suit navy, sơ mi trắng, cà vạt đỏ rượu và giày đen"
  },
  {
    route: "/san-pham/quan-tay-ca-ro-xam/mieng-tui-ben/",
    section: "shirts-and-trousers",
    source: "ShowcaseGreyCheckedTrouserPocket.html",
    labels: ["Side pocket on grey checked trousers", "Miệng túi bên trên quần tây ca rô xám"],
    title: "Side Pocket on Grey Checked Tailored Trousers | S.T Tailor",
    description: "See the side pocket and fine check on grey trousers by S.T Tailor. Check how the pocket opens, lies against the hip or carries a small item at a fitting.",
    summary: ["A close view of the folded trousers shows where the pocket opening meets the grey check. Try the pocket with the waistband in place to see how it sits when you stand, sit and reach.", "Ảnh cận quần gấp cho thấy vị trí miệng túi trên nền ca rô xám. Khi thử, hãy để cạp ở đúng vị trí mặc rồi quan sát túi lúc đứng, ngồi và đưa tay vào."],
    image: "/media/2026/09/tailored-trouser-check.jpg",
    imageAlt: "Side pocket and waistband of grey checked trousers folded on a wooden surface | Túi bên và cạp của quần tây ca rô xám gấp trên mặt gỗ"
  },
  {
    route: "/san-pham/ao-co-cao-trang-hoa-thuc-vat/vi-tri-hoa-tiet/",
    section: "womenswear",
    source: "ShowcaseBotanicalTunicPrintPlacement.html",
    labels: ["Placement of the print on a white tunic", "Bố trí họa tiết trên áo dáng dài trắng"],
    title: "Botanical Print Placement on a Tailored Tunic | S.T Tailor",
    description: "See where red and blue botanical motifs fall on a white S.T Tailor tunic. Plan the placement of a large print around the neckline and hem.",
    summary: ["Red and blue motifs stand out against the white cloth near the upper body and hem. A full-length view shows how much pale space between the two areas is part of the design.", "Họa tiết đỏ và xanh nổi trên nền vải trắng ở thân trên và gần lai. Góc nhìn toàn thân cho thấy khoảng nền sáng giữa hai cụm hoa cũng góp phần định hình chiếc áo."],
    image: "/media/2026/09/st-tailor-gallery-womenswear-window-frame.jpg",
    imageAlt: "White high-collared tunic with red and blue motifs at the upper body and near the hem | Áo trắng cổ cao có họa tiết đỏ xanh ở thân trên và gần lai"
  },
  {
    route: "/du-an/chon-vai-cung-khach/xem-mau-vai-tren-mang-lon/",
    section: "craft-and-style",
    source: "ShowcaseClothBeyondSwatch.html",
    labels: ["Looking beyond the cloth swatch", "Xem màu và họa tiết trên mảng vải lớn"],
    title: "See the Cloth Beyond a Swatch | S.T Tailor Consultation",
    description: "See how S.T Tailor compares suiting samples at the showroom. Learn what a small swatch reveals and what to check on a larger length of cloth.",
    summary: ["A photograph from the showroom shows dark suiting samples beside a lighter one in an open book. A larger swatch or fabric length makes it easier to assess the scale of a stripe, the balance of a check and how they may read on a finished garment.", "Ảnh tại nhà may ghi lại các mẫu vải suit tối màu đặt cạnh một mẫu sáng hơn trong sổ mở. Mảng vải lớn hơn giúp quan sát độ rộng của sọc, nhịp ca rô và hiệu ứng của chúng trên trang phục hoàn thiện."],
    image: photoSource("showroom-comparing-dark-fabric-swatches"),
    imageAlt: "Hand comparing dark suiting swatches and a lighter cloth in an open book at S.T Tailor | Tay so sánh các mẫu vải suit sẫm màu với mẫu sáng hơn trong sổ vải mở tại S.T Tailor"
  },
  {
    route: "/san-pham/ao-khoac-xam-ve-chu-k/khuyet-tren-ve-ao/",
    section: "suits-and-jackets",
    source: "ShowcaseGreyJacketLapelButtonhole.html",
    labels: ["A stitched buttonhole on a grey notch lapel", "Khuyết trên ve chữ K của áo khoác xám"],
    title: "Grey Jacket Notch Lapel and Buttonhole | S.T Tailor",
    description: "See a stitched lapel buttonhole in the grey cloth of an S.T Tailor jacket. Compare the lapel, spread collar and room for a wedding flower or pin.",
    summary: ["On a grey tailored jacket, a small stitched buttonhole sits below the notch. The close view shows how the dark stitching reads against the weave and how the white spread collar frames the detail.", "Trên chiếc áo khoác xám may đo, một khuyết nhỏ được viền chỉ nằm dưới góc ve chữ K. Ảnh cận cho thấy đường chỉ tối nổi thế nào trên nền vải dệt và lá cổ sơ mi trắng mở rộng tạo khung cho chi tiết này."],
    image: photoSource("grey-jacket-lapel-and-collar"),
    imageAlt: "Grey notch lapel with a dark stitched buttonhole beside a white spread collar | Ve chữ K màu xám có khuyết viền chỉ tối bên cạnh lá cổ sơ mi trắng mở rộng"
  },
  {
    route: "/du-an/phoi-blazer-xanh-navy/kiem-tra-vat-ao-khi-cai-khuy/",
    section: "fittings",
    source: "ShowcaseNavyBlazerFrontFastening.html",
    labels: ["Checking the front of a navy blazer", "Kiểm tra vạt trước blazer xanh navy"],
    title: "Checking a Navy Blazer at the Front Button | S.T Tailor",
    description: "Compare three views of a client’s navy blazer at S.T Tailor. See what to look for at the button, under the lapels and along the hem during a fitting.",
    summary: ["A client holds the two fronts of a navy blazer together over an open-collar white shirt. Three showroom photographs give a close look at the fastening and show where to check the line of the jacket from the front and side.", "Khách đưa hai vạt blazer xanh navy lại gần nhau trên nền sơ mi trắng mở cổ. Ba ảnh tại nhà may ghi lại vị trí cài khuy và gợi ý cách quan sát dáng áo từ phía trước và bên hông."],
    image: photoSource("navy-blazer-fastening"),
    imageAlt: "Client’s hands holding the fronts of a navy blazer over a white shirt and grey trousers | Tay khách giữ hai vạt blazer navy trên sơ mi trắng và quần xám"
  },
  {
    route: "/san-pham/ao-khoac-den-lot-do/tiep-giap-vai-lot-va-nep-trong/",
    section: "suits-and-jackets",
    source: "ShowcaseCrimsonLiningAndFacing.html",
    labels: ["Crimson lining against a dark facing", "Lót đỏ thẫm tiếp giáp nẹp trong tối màu"],
    title: "Crimson Patterned Lining and Dark Facing | S.T Tailor",
    description: "See where crimson bird-and-blossom lining meets the dark facing of a black tailored jacket. Compare how much pattern shows when the jacket opens.",
    summary: ["Inside this black tailored jacket, a dark facing follows the front edge beside a crimson bird-and-blossom lining. Opening the jacket reveals the pattern a little at a time, from a narrow band near the edge to a fuller view beside the inside pocket.", "Bên trong áo khoác đen may đo, nẹp tối màu chạy theo mép vạt, sát lớp lót đỏ thẫm họa tiết chim và hoa. Khi mở áo, họa tiết hiện dần từ một dải hẹp cạnh mép vạt đến mảng lớn hơn bên túi trong."],
    image: photoSource("black-jacket-lining-reveal"),
    imageAlt: "Black jacket held open over a white shirt to show crimson patterned lining beside its facing | Áo khoác đen mở vạt trên sơ mi trắng để thấy lớp lót đỏ có họa tiết cạnh nẹp trong"
  },
  {
    route: "/du-an/so-mi-xanh-o-liu-khi-mac/cau-vai-va-do-rong-than-sau/",
    section: "client-work",
    source: "ShowcaseOliveShirtBackYoke.html",
    labels: ["The yoke and ease of an olive shirt", "Cầu vai và độ cử động của sơ mi ô liu"],
    title: "Olive Shirt Back Yoke and Ease When Tucked | S.T Tailor",
    description: "Study the back yoke of an olive tailored shirt worn with ivory trousers. Test how much ease the shirt needs when tucked, while sitting and reaching.",
    summary: ["From the back, daylight picks up the seam of the olive shirt’s yoke and the soft folds above the ivory trouser waistband. The front and rear views show why a tucked shirt should be checked with the trousers and belt you intend to wear.", "Nhìn từ phía sau, ánh sáng ban ngày làm rõ đường ráp cầu vai sơ mi ô liu và các nếp vải mềm trên cạp quần màu ngà. Hai góc trước và sau cho thấy vì sao nên thử sơ vin cùng quần và thắt lưng dự định mặc."],
    image: photoSource("olive-shirt-yoke-and-back-drape"),
    imageAlt: "Back of an olive shirt tucked into ivory trousers, showing the shoulder yoke and ease above the waistband | Lưng sơ mi ô liu sơ vin với quần màu ngà, thấy cầu vai và độ dư trên cạp quần"
  },
  {
    route: "/san-pham/ao-khoac-xanh-da-troi/tui-vien-khong-nap/",
    section: "suits-and-jackets",
    source: "ShowcaseLightBlueJacketJettedPockets.html",
    labels: ["Jetted pockets on a light blue jacket", "Túi viền không nắp trên áo khoác xanh nhạt"],
    title: "Jetted Pockets on a Light Blue Tailored Jacket | S.T Tailor",
    description: "See how narrow jetted pockets sit on S.T Tailor’s light blue jacket. Compare a pocket with and without a flap before your fitting.",
    summary: ["Two narrow pocket openings follow the lower front of this light blue tailored jacket. The angled view shows why their position and width matter on a pale cloth.", "Hai miệng túi viền hẹp nằm ngang trên thân trước áo khoác xanh nhạt. Góc chụp nghiêng cho thấy vị trí và độ rộng của miệng túi ảnh hưởng thế nào đến đường nét trên nền vải sáng."],
    image: "/media/2026/09/st-tailor-gallery-duk-9991.jpg",
    imageAlt: "Angled view of the light blue jacket showing two slim horizontal jetted pockets below its notch lapels | Góc nghiêng áo khoác xanh nhạt, thấy hai túi viền ngang hẹp bên dưới ve chữ K"
  },
  {
    route: "/du-an/thu-suit-xanh-la-dam/thu-voi-ao-co-tron/",
    section: "fittings",
    source: "ShowcaseGreenSuitCrewNeck.html",
    labels: ["A deep green suit over a white crew-neck", "Suit xanh lá đậm phối áo cổ tròn trắng"],
    title: "Deep Green Suit With a White Crew-Neck at Fitting | S.T Tailor",
    description: "See a client’s deep green suit with a white crew-neck. Check the neckline, sleeve and jacket drape if you also plan to wear a collared shirt.",
    summary: ["At a fitting, a white crew neck sits beneath the deep green waistcoat and jacket. The angled and rear views show where to look if you want the jacket to work over both a T-shirt and a collared shirt.", "Trong buổi thử, khách mặc áo cổ tròn trắng bên trong ghi-lê và áo khoác xanh lá đậm. Góc nghiêng và góc sau gợi ý những điểm nên kiểm tra nếu bạn muốn mặc áo khoác với cả áo thun lẫn sơ mi."],
    image: photoSource("deep-green-suit-fitting-angle"),
    imageAlt: "Three-quarter view of a client in a deep green suit with a white crew-neck visible between the lapels | Khách mặc suit xanh lá đậm ở góc ba phần tư, với cổ áo tròn trắng lộ giữa hai ve"
  },
  {
    route: "/san-pham/ao-le-phuc-do-ruou-co-dung/hoa-tiet-o-cua-tay/",
    section: "suits-and-jackets",
    source: "ShowcaseCeremonialJacketCuff.html",
    labels: ["Pattern at the cuff of a ceremonial jacket", "Họa tiết ở cửa tay áo lễ phục"],
    title: "Patterned Cuff on a Burgundy Ceremonial Jacket | S.T Tailor",
    description: "See the gold-orange cuff of S.T Tailor’s burgundy ceremonial jacket and how its red wave motif echoes the panel at the centre front.",
    summary: ["At the end of the burgundy sleeve, a gold-orange panel carries a red wave motif. This close view shows how the colour and pattern at the front of the jacket return in a smaller detail at the wrist.", "Cuối tay áo đỏ rượu là mảng vải vàng cam với họa tiết sóng đỏ. Ảnh cận cho thấy màu sắc và hoa văn ở thân trước được nhắc lại gọn hơn tại cổ tay."],
    image: photoSource("burgundy-sleeve-gold-orange-cuff-panel"),
    imageAlt: "Burgundy jacket sleeve ending in a gold-orange cuff panel with red wave motifs | Tay áo đỏ rượu kết thúc bằng mảng cửa tay vàng cam có họa tiết sóng đỏ"
  },
  {
    route: "/san-pham/ao-khoac-mau-o-liu/phoi-so-mi-va-ca-vat/",
    section: "suits-and-jackets",
    source: "ShowcaseOliveJacketShirtAndTie.html",
    labels: ["A white shirt and blue tie with pale olive", "Áo khoác ô liu nhạt phối sơ mi trắng và cà vạt xanh"],
    title: "Styling a Pale Olive Jacket With a Shirt and Tie | S.T Tailor",
    description: "See S.T Tailor’s pale olive jacket with a white shirt and a light blue dotted tie. Plan the scale of the collar, knot and pattern at your fitting.",
    summary: ["On this pale olive jacket, a light blue dotted tie sits between white collar points and notch lapels. The muted palette makes the proportions of the collar and knot easy to read.", "Trên chiếc áo khoác ô liu nhạt, cà vạt xanh nhạt chấm bi nằm giữa hai lá cổ sơ mi trắng và ve chữ K. Các màu dịu giúp dễ quan sát tỷ lệ giữa cổ áo và nút thắt."],
    image: "/media/2026/09/st-tailor-gallery-duk-9858.jpg",
    imageAlt: "Front of a pale olive notch-lapel jacket with a white shirt and a light blue dotted tie | Mặt trước áo khoác ô liu nhạt ve chữ K phối sơ mi trắng và cà vạt xanh nhạt chấm bi"
  },
  {
    route: "/du-an/ao-khoac-xam-cua-anh-thai/lai-lat-va-giay-buoc-day/",
    section: "client-work",
    source: "ShowcaseThaiTurnUpsAndShoes.html",
    labels: ["Turn-ups and lace-ups in Thái’s fitting", "Lai quần lật và giày buộc dây của anh Thái"],
    title: "Thái’s Trouser Turn-Ups and Lace-Ups | S.T Tailor Client Work",
    description: "Use Thái’s side and seated portraits to compare dark trouser turn-ups and black lace-ups. See what to check when choosing a cuffed hem.",
    summary: ["In Thái’s showroom portraits, a defined turn-up finishes the dark trouser leg above his black lace-ups. The standing and seated views show how the hem relates to the shoe as the knee bends.", "Trong ảnh tại nhà may của anh Thái, lai lật tạo một nếp rõ ở cuối ống quần tối, phía trên giày đen buộc dây. Hai tư thế đứng và ngồi cho thấy vị trí của lai so với giày thay đổi thế nào khi gập gối."],
    image: photoSource("thai-grey-jacket-standing-profile"),
    imageAlt: "Standing profile of Thái in a grey jacket, dark turn-up trousers and black lace-up shoes | Góc nghiêng anh Thái đứng trong áo khoác xám, quần tối lai lật và giày đen buộc dây"
  },
  {
    route: ninaCamposPortraits.route,
    section: "collaborations",
    source: "ShowcaseNinaCamposTwoPortraits.html",
    labels: ninaCamposPortraits.labels,
    title: "Niña Campos’s Stage Suit in Two Portraits | S.T Tailor",
    description: "See Niña Campos’s pale tailored suit in a full-length stage group photo and a mirror portrait, with close views of its lapels, front pleats and styling.",
    summary: ninaCamposPortraits.summary,
    image: photoSource(ninaGroupPortrait),
    imageAlt: ninaGroupPortraitAlt.join(" | "),
    photoCollection: ninaCamposPortraits,
    photoCollectionHeading: ["The mirror portrait", "Chân dung qua gương"]
  },
  {
    route: "/du-an/thu-vien-vai/doc-thong-tin-tren-bien-vai/",
    section: "craft-and-style",
    source: "ShowcaseSuitingSelvedge.html",
    labels: ["Reading the selvedge of suiting cloth", "Đọc thông tin trên biên vải may suit"],
    title: "Reading Suiting Cloth Selvedges | S.T Tailor",
    description: "Read the gold lettering on Vitale Barberis Canonico suiting at S.T Tailor, compare the swatch and record its reference if you plan to order more cloth.",
    summary: ["Gold lettering on these lengths of Italian suiting shows the mill and its Perennial collection. See what the selvedge can tell you and which swatch details to keep for a future order.", "Hàng chữ vàng trên những tấm vải suit Ý cho biết tên nhà dệt và dòng vải Perennial. Xem cách đọc biên vải và những thông tin nên lưu nếu muốn đặt may thêm sau này."],
    image: "/media/2026/09/st-tailor-gallery-trouser-interior-detail.jpg",
    imageAlt: "Grey suiting lengths with gold Vitale Barberis Canonico and Perennial lettering along the selvedges | Những tấm vải suit xám có chữ Vitale Barberis Canonico và Perennial dệt màu vàng ở biên vải"
  },
  {
    route: "/san-pham/ao-khoac-xam-dang-dai/thu-duong-eo-va-lai-ao/",
    section: "suits-and-jackets",
    source: "ShowcaseLonglineJacketWaistAndHem.html",
    labels: ["Fitting the waist and hem of a longline jacket", "Thử đường eo và lai áo khoác dáng dài"],
    title: "Waist and Hem of a Longline Tailored Jacket | S.T Tailor",
    description: "Study the waist seams and hem of a finished pale grey S.T Tailor jacket. Compare lengths over the trousers, skirt or dress you plan to wear.",
    summary: ["A close view of the finished pale grey jacket shows the shaped front and the seam below the fastening. Use the full-length view to plan where the waist and hem of your own jacket should sit.", "Ảnh cận áo khoác xám nhạt đã hoàn thiện cho thấy đường chiết thân trước và đường ráp dưới khuy cài. Dùng ảnh toàn dáng để cân nhắc vị trí eo và lai khi thử áo của bạn."],
    image: photoSource("longline-grey-jacket-waist-fastening"),
    imageAlt: "Pale grey longline jacket showing the vertical shaping seams, light front button and horizontal join below it | Áo khoác xám nhạt dáng dài với đường chiết dọc, khuy cài sáng màu và đường ráp ngang bên dưới"
  },
  {
    route: "/san-pham/blazer-mau-man/phoi-so-mi-hoa-tiet/",
    section: "suits-and-jackets",
    source: "ShowcasePlumBlazerWithPrint.html",
    labels: ["Plum blazer with a patterned shirt", "Blazer màu mận phối sơ mi họa tiết"],
    title: "Plum Blazer With a Patterned Shirt | S.T Tailor",
    description: "Study a plum blazer with an open-collar patterned shirt and pale trousers. Use the showroom photographs to compare colour, contrast and proportion.",
    summary: ["A plum blazer frames a patterned shirt. Pale trousers keep the focus on the jacket. See how to balance a print with coloured tailoring.", "Hai ve blazer màu mận để lộ sơ mi họa tiết ở cổ, còn quần sáng giúp áo khoác giữ vai trò điểm nhấn. Xem cách cân đối họa tiết khi phối cùng blazer có màu."],
    image: photoSource("plum-blazer-open-collar-front-portrait"),
    imageAlt: "Client standing in a plum blazer with a patterned open-collar shirt and pale trousers | Khách đứng mặc blazer màu mận, sơ mi họa tiết mở cổ và quần sáng màu"
  },
  {
    route: "/du-an/nina-campos/thu-suit-khi-bieu-dien-ngoi/",
    section: "collaborations",
    source: "ShowcaseNinaCamposSeatedStageFit.html",
    labels: ["Fitting a stage suit for a seated set", "Thử suit cho tiết mục biểu diễn khi ngồi"],
    title: "Fitting a Stage Suit for a Seated Set | S.T Tailor",
    description: "Start with Niña Campos’s standing stage portrait, then plan fit checks for a seated set using your performance chair, instruments and footwear.",
    summary: ["Niña Campos wears her pale suit standing on stage. For an outfit that also needs to work in a seated set, the fitting can reproduce the actual chair height, posture and reach.", "Niña Campos mặc suit sáng màu khi đứng trên sân khấu. Nếu cần dùng suit cho cả tiết mục ngồi, hãy thử đồ ở đúng độ cao ghế và lặp lại tư thế, động tác tay của tiết mục."],
    image: photoSource("nina-campos-performance-audience-view"),
    imageAlt: "An audience view of Niña Campos standing in a pale suit beside another performer | Ảnh từ phía khán giả, Niña Campos mặc suit sáng màu đứng cạnh một người biểu diễn khác"
  },
  {
    route: "/san-pham/so-mi-trang-co-dung/mac-cung-ao-khoac/",
    section: "shirts-and-trousers",
    source: "ShowcaseStandCollarShirtWithJackets.html",
    labels: ["A stand-collar shirt under a jacket", "Sơ mi cổ đứng mặc cùng áo khoác"],
    title: "White Stand-Collar Shirt With a Tailored Jacket | S.T Tailor",
    description: "See how a low stand collar, tonal buttons and a curved hem affect the way this white S.T Tailor shirt sits under an open tailored jacket.",
    summary: ["A closer look at the finished white stand-collar shirt, with fitting checks for the neckline, cuffs and curved hem when you wear it under a jacket.", "Xem kỹ chiếc sơ mi trắng cổ đứng đã hoàn thiện và cách kiểm tra phần cổ, măng sét và lai cong khi mặc cùng áo khoác."],
    image: photoSource("white-stand-collar-shirt-front"),
    imageAlt: "White shirt on a form with a low stand collar, tonal front buttons and a curved hem | Sơ mi trắng trên ma-nơ-canh, có cổ đứng thấp, hàng khuy cùng tông và lai cong"
  },
  {
    route: "/du-an/ao-khoac-xam-cua-anh-thai/thu-ao-khoac-voi-ao-len/",
    section: "client-work",
    source: "ShowcaseThaiJacketOverKnitwear.html",
    labels: ["Fitting Thái’s jacket over knitwear", "Thử áo khoác của anh Thái cùng áo len"],
    title: "Tailored Jackets Over Knitwear | Thái’s Grey Jacket | S.T Tailor",
    description: "Compare the front and side of Thái’s grey jacket over a black roll-neck. Check collar contact, sleeve clearance and fit when you change layers.",
    summary: ["Thái wears his textured grey jacket over a black roll-neck. The side and three-quarter views show what to check when you expect to wear the same jacket over knitwear and shirts.", "Anh Thái mặc áo khoác xám có vân bên ngoài áo cổ lọ đen. Góc nghiêng và góc ba phần tư gợi ý những điểm cần kiểm tra nếu bạn muốn mặc cùng một áo khoác với cả áo len lẫn sơ mi."],
    image: photoSource("thai-grey-jacket-standing-profile"),
    imageAlt: "Side view of Thái standing in a grey tailored jacket, black roll-neck and dark trousers | Góc nghiêng anh Thái đứng trong áo khoác xám may đo, áo cổ lọ đen và quần tối màu"
  },
  {
    route: "/du-an/nina-campos/kiem-tra-phom-tren-bac-thang/",
    section: "collaborations",
    source: "ShowcaseNinaCamposStageSteps.html",
    labels: ["Checking a stage suit on steps", "Kiểm tra phom suit sân khấu trên bậc thang"],
    title: "Checking a Stage Suit on Steps | Niña Campos & S.T Tailor",
    description: "Use Niña Campos’s staircase portrait to plan a fit check for pleated stage trousers, shoe clearance and jacket movement on steps.",
    summary: ["A full-length staircase portrait shows Niña Campos’s matching pale trousers and trainers under the open jacket. Use that view to choose what to observe while stepping up and down in your own performance clothes.", "Ảnh toàn thân bên cầu thang cho thấy quần sáng đồng bộ và giày thể thao bên dưới áo khoác mở vạt của Niña Campos. Góc nhìn này giúp bạn chọn những điểm cần quan sát khi bước lên xuống bậc trong đồ biểu diễn."],
    image: "/media/2026/09/st-tailor-gallery-singer-feedback-two.jpg",
    imageAlt: "Niña Campos poses by the staircase in a pale suit with pleated trousers and light trainers | Niña Campos tạo dáng bên cầu thang trong bộ suit sáng, quần xếp ly và giày thể thao sáng màu"
  },
  {
    route: "/san-pham/blazer-mau-be/",
    section: "suits-and-jackets",
    source: "ShowcaseBeigeBlazer.html",
    labels: ["Beige double-breasted blazer", "Blazer be hai hàng khuy"],
    title: "Beige Double-Breasted Blazer by S.T Tailor",
    description: "Examine a finished beige double-breasted blazer by S.T Tailor, with peaked lapels, warm-toned buttons and matching trousers.",
    summary: ["Peaked lapels and warm-toned buttons on a soft beige jacket, photographed with matching trousers.", "Áo khoác màu be dịu với ve nhọn và khuy tông ấm, chụp cùng quần đồng bộ."],
    image: "/media/2026/09/st-tailor-gallery-beige-double-breasted-suit.png",
    imageAlt: "Beige double-breasted blazer with peaked lapels and matching trousers on a tailoring form | Blazer be hai hàng khuy, ve nhọn và quần đồng bộ trên ma-nơ-canh"
  },
  {
    route: "/san-pham/suit-navy-hai-hang-khuy/",
    section: "suits-and-jackets",
    source: "ShowcaseNavySuit.html",
    labels: ["Navy double-breasted suit", "Suit xanh navy hai hàng khuy"],
    title: "Navy Double-Breasted Suit by S.T Tailor",
    description: "See the finished jacket of a navy double-breasted suit by S.T Tailor and consider lapel width, button stance and fit when commissioning your own.",
    summary: ["A deep navy jacket with peaked lapels, dark buttons and a defined shoulder line.", "Áo suit xanh navy đậm, ve nhọn, khuy tối màu và đường vai rõ nét."],
    image: "/media/2026/09/st-tailor-navy-double-breasted-front.jpeg",
    imageAlt: "Front of S.T Tailor’s navy double-breasted jacket with dark buttons and flap pockets | Mặt trước áo suit xanh navy hai hàng khuy tối màu và túi có nắp của S.T Tailor"
  },
  {
    route: "/san-pham/suit-den-ve-chu-k/",
    section: "suits-and-jackets",
    source: "ShowcaseBlackNotchSuit.html",
    labels: ["Black notch-lapel suit", "Suit đen ve chữ K"],
    title: "Black Notch-Lapel Suit by S.T Tailor",
    description: "See a finished black two-piece suit with notch lapels, straight-leg trousers and a white shirt. Compare the cut with a shawl-lapel tuxedo.",
    summary: ["A black two-piece suit paired with a white shirt. The full-length view shows the notch lapels, sleeve length and straight trouser line.", "Bộ suit đen hai mảnh phối sơ mi trắng. Ảnh toàn thân cho thấy ve chữ K, chiều dài tay áo và đường ống quần suông."],
    image: "/media/2026/09/st-tailor-black-suit-full-length.jpeg",
    imageAlt: "Black notch-lapel jacket and matching straight-leg trousers on a tailoring form with a white shirt | Áo khoác đen ve chữ K và quần ống suông đồng bộ trên ma-nơ-canh, phối sơ mi trắng"
  },
  {
    route: "/san-pham/ao-khoac-xanh-da-troi/",
    section: "suits-and-jackets",
    source: "ShowcaseLightBlueJacket.html",
    labels: ["Light blue tailored jacket", "Áo khoác may đo xanh da trời"],
    title: "Light Blue Tailored Jacket | S.T Tailor",
    description: "See a light blue tailored jacket with notch lapels and jetted pockets. Compare the cloth in two photographs and explore shirt and trouser pairings.",
    summary: ["A pale tailored jacket with notch lapels and jetted pockets, photographed from the front and at an angle.", "Áo khoác may đo sáng màu với ve chữ K và túi viền không nắp, chụp chính diện và góc nghiêng."],
    image: "/media/2026/09/st-tailor-gallery-duk-9988.jpg",
    imageAlt: "Light blue tailored jacket with notch lapels and jetted pockets on a black hanger | Áo khoác may đo xanh da trời nhạt, ve chữ K và túi viền không nắp trên móc đen"
  },
  {
    route: "/san-pham/ao-khoac-du-tiec-det-van/",
    section: "suits-and-jackets",
    source: "ShowcaseDinnerJacket.html",
    labels: ["Textured dinner jacket", "Áo khoác dự tiệc dệt vân"],
    title: "Textured Bespoke Dinner Jacket by S.T Tailor",
    description: "Explore a dark textured dinner jacket by S.T Tailor. See the raised woven motif, curved patch pockets and round button at the waist.",
    summary: ["An evening jacket with a dark woven pattern, patch pockets and a round button at the waist.", "Áo khoác dự tiệc tối màu dệt hoa văn nổi, có túi đắp và khuy tròn ở eo."],
    image: "/media/2026/09/st-tailor-gallery-brocade-dinner-jacket.jpg",
    imageAlt: "Dark patterned S.T Tailor dinner jacket with patch pockets and a round button | Áo khoác dự tiệc tối màu dệt hoa văn, có túi đắp và khuy tròn của S.T Tailor"
  },
  {
    route: "/san-pham/suit-xam-nhat-hai-hang-khuy/",
    section: "suits-and-jackets",
    source: "ShowcaseLightGreyDoubleBreastedSuit.html",
    labels: ["Light grey double-breasted suit", "Suit xám nhạt hai hàng khuy"],
    title: "Light Grey Double-Breasted Suit | S.T Tailor",
    description: "View a light grey double-breasted suit with wide lapels and matching trousers. Compare button position, jacket length and cloth for your own fitting.",
    summary: ["Light grey tailoring with wide lapels, an overlapping front and matching trousers.", "Suit xám nhạt với ve bản rộng, hai vạt áo chồng lên nhau và quần đồng bộ."],
    image: "/media/2026/09/st-tailor-gallery-gray-double-breasted-suit.png",
    imageAlt: "Light grey double-breasted suit with wide lapels and matching trousers on a tailoring form | Suit xám nhạt hai hàng khuy, ve bản rộng và quần đồng bộ trên ma-nơ-canh"
  },
  {
    route: "/san-pham/suit-hai-hang-khuy/",
    section: "suits-and-jackets",
    source: "ShowcaseDoubleBreastedCollection.html",
    labels: ["Double-breasted tailoring in three colours", "Suit hai hàng khuy trong ba tông màu"],
    title: "Double-Breasted Tailoring in Three Colours | S.T Tailor",
    description: "Compare beige, light grey and navy double-breasted tailoring from S.T Tailor. See how shirt colour, button contrast and trouser pairing change each look.",
    summary: ["Compare three finished S.T Tailor looks in beige, light grey and navy. Start with the jacket and trousers together, then consider the shirt, buttons and shoes you would wear with each.", "So sánh ba mẫu trang phục hoàn thiện của S.T Tailor với các tông be, xám nhạt và navy. Trước hết, hãy xem áo khoác và quần trong cùng một bộ, rồi cân nhắc sơ mi, khuy áo và giày sẽ phối cùng từng mẫu."],
    image: "/media/2026/09/st-tailor-gallery-beige-double-breasted-suit.png",
    imageAlt: "Beige double-breasted blazer on a tailoring form with pointed lapels, warm-toned buttons and matching trousers | Blazer be hai hàng khuy trên ma-nơ-canh, với ve nhọn, khuy tông ấm và quần đồng màu"
  },
  {
    route: "/san-pham/tuxedo-den-ve-sam/",
    section: "suits-and-jackets",
    source: "ShowcaseBlackTuxedo.html",
    labels: ["Black shawl-lapel tuxedo", "Tuxedo đen ve sam"],
    title: "Black Shawl-Lapel Tuxedo by S.T Tailor",
    description: "See a finished black tuxedo by S.T Tailor, with satin shawl lapels and a single-button front, photographed from the front and side in Ho Chi Minh City.",
    summary: ["A black evening jacket with a continuous satin shawl lapel, shown over a white dress shirt.", "Áo tuxedo đen với ve sam satin liền nét, phối cùng sơ mi trắng dùng cho lễ phục."],
    image: "/media/2026/09/st-tailor-gallery-duk-0010.jpg",
    imageAlt: "Black one-button tuxedo jacket with satin shawl lapels and white dress shirt on a tailoring form | Áo tuxedo đen một khuy, ve sam satin và sơ mi trắng trên ma-nơ-canh"
  },
  {
    route: "/san-pham/ao-le-phuc-do-ruou-co-dung/",
    section: "suits-and-jackets",
    source: "ShowcaseBurgundyCeremonialJacket.html",
    labels: ["Burgundy stand-collar ceremonial jacket", "Áo lễ phục đỏ rượu cổ đứng"],
    title: "Burgundy Stand-Collar Ceremonial Jacket | S.T Tailor",
    description: "View a burgundy ceremonial jacket with a short standing collar and red dragon motifs on an ochre panel. Explore pattern placement for an occasion garment.",
    summary: ["A short standing collar and red dragon motifs on an ochre front panel, framed by burgundy sleeves and sides.", "Cổ đứng thấp và họa tiết rồng đỏ trên mảng thân trước màu vàng đất, điểm cùng tay áo và hai bên thân màu đỏ rượu."],
    image: "/media/2026/09/st-tailor-gallery-ceremonial-jacket-frame.jpg",
    imageAlt: "Burgundy stand-collar jacket with red dragon motifs on an ochre front panel | Áo lễ phục đỏ rượu cổ đứng với họa tiết rồng đỏ trên mảng thân trước màu vàng đất"
  },
  {
    route: "/san-pham/dam-lua-hong-phan-theu-hoa/",
    section: "womenswear",
    source: "ShowcaseSilkDress.html",
    labels: ["Embroidered silk dress in the archive", "Ảnh lưu trữ đầm lụa thêu lá"],
    title: "Embroidered Silk Dress in the Archive | S.T Tailor",
    description: "See S.T Tailor’s archive photograph of a blush silk dress with short sleeves, a round neckline and autumn-toned leaf embroidery.",
    summary: ["An archive photograph of blush silk, showing warm leaf embroidery, a round neckline and short sleeves.", "Ảnh lưu trữ của đầm lụa hồng phấn, với lá thêu sắc ấm, cổ tròn và tay ngắn."],
    image: "/media/2026/09/st-tailor-gallery-blush-silk-floral-dress.jpg",
    imageAlt: "Blush silk dress with gold and rust leaf embroidery and short sleeves | Đầm lụa hồng phấn tay ngắn, thêu lá sắc vàng và nâu gạch"
  },
  {
    route: "/san-pham/suit-nu-trang/",
    section: "womenswear",
    source: "ShowcaseWhiteWomensSuit.html",
    labels: ["White women’s suit", "Suit nữ màu trắng"],
    title: "White Tailored Women’s Suit by S.T Tailor",
    description: "See a finished white women’s suit by S.T Tailor with a notch-lapel jacket and matching trousers. Consider layering, opacity and hem length at your fitting.",
    summary: ["A white jacket with notch lapels and matching trousers, photographed on a tailoring form.", "Áo khoác trắng ve chữ K và quần đồng bộ, chụp trên ma-nơ-canh."],
    image: "/media/2026/09/st-tailor-womens-white-suit.jpg",
    imageAlt: "White women’s suit with a notch-lapel jacket and matching trousers on a tailoring form | Suit nữ màu trắng gồm áo ve chữ K và quần đồng bộ trên ma-nơ-canh"
  },
  {
    route: "/san-pham/dam-quan-hoa-hong-tim/",
    section: "womenswear",
    source: "ShowcaseFloralWrapDress.html",
    labels: ["Magenta floral wrap dress", "Đầm quấn hoa tông hồng tím"],
    title: "Magenta Floral Wrap Dress | S.T Tailor",
    description: "See a finished S.T Tailor wrap dress with a V-neck, long sleeves and a side tie. Read what to check at a made-to-measure dress fitting.",
    summary: ["The overlapping front forms a V-neck and ties at the waist. Violet flowers run across the deep magenta cloth.", "Hai vạt đầm bắt chéo tạo cổ chữ V và buộc ở eo. Họa tiết hoa tím trải trên nền vải hồng đậm."],
    image: "/media/2026/09/st-tailor-magenta-floral-wrap-dress-full-length.jpg",
    imageAlt: "Long magenta floral wrap dress with a side tie, displayed beside a navy suit | Đầm quấn dài họa tiết hoa tông hồng tím, buộc nơ bên eo, trưng bày cạnh suit xanh navy"
  },
  {
    route: "/san-pham/ao-khoac-jacquard/",
    section: "suits-and-jackets",
    source: "ShowcaseWovenEveningJackets.html",
    labels: ["Jacquard and brocade evening jackets", "Áo khoác dự tiệc jacquard và gấm"],
    title: "Jacquard and Brocade Evening Jackets | S.T Tailor",
    description: "Compare a floral jacquard, a dark textured dinner jacket and silver-blue brocade from S.T Tailor. See how woven pattern, sheen and seam placement shape an evening jacket.",
    summary: ["Three evening jackets from S.T Tailor show what changes with pattern scale, sheen and seam placement. Compare floral jacquard, dark textured cloth and silver-blue brocade before choosing fabric for a commission.", "Ba mẫu áo khoác dự tiệc của S.T Tailor cho thấy cách khổ họa tiết, độ ánh và vị trí đường ráp ảnh hưởng đến dáng áo. So sánh jacquard hoa, vải tối dệt vân và gấm xanh bạc trước khi chọn vải đặt may."],
    image: "/media/2026/09/st-tailor-floral-dinner-jacket-showroom.png",
    imageAlt: "Magenta and violet floral jacquard evening jacket with a shawl lapel on a tailoring form | Áo khoác dự tiệc jacquard hoa hồng tím với ve sam trên ma-nơ-canh"
  },
  {
    route: "/san-pham/ao-khoac-jacquard-hoa/",
    section: "suits-and-jackets",
    source: "ShowcaseFloralJacquardJacket.html",
    labels: ["Floral jacquard evening jacket", "Áo khoác dự tiệc jacquard hoa"],
    title: "Floral Jacquard Evening Jacket | S.T Tailor",
    description: "Explore a finished S.T Tailor jacket in magenta and violet floral jacquard. See the shawl lapel, fabric-covered button and flap pockets.",
    summary: ["Violet flowers are woven into the magenta ground. A shawl lapel and one fabric-covered button leave much of the pattern visible.", "Hoa tím được dệt trên nền hồng đậm. Ve sam và một khuy bọc vải để lộ phần lớn họa tiết trên thân áo."],
    image: "/media/2026/09/st-tailor-floral-dinner-jacket-showroom.png",
    imageAlt: "Magenta and violet floral jacquard jacket with a shawl lapel and flap pockets on a dress form | Áo khoác jacquard hoa hồng tím với ve sam và túi có nắp trên ma-nơ-canh"
  },
  {
    route: "/san-pham/ao-khoac-trang-nga-ve-den/",
    section: "suits-and-jackets",
    source: "ShowcaseIvoryJacket.html",
    labels: ["Ivory jacket with black lapels", "Áo khoác trắng ngà ve đen"],
    title: "Ivory Tailored Jacket With Black Lapels | S.T Tailor",
    description: "See S.T Tailor’s ivory jacket with black contrast lapels, worn with a dark shirt and tailored trousers. Consider cloth, contrast and fit for your own commission.",
    summary: ["An ivory jacket with black lapels, worn open with a dark shirt and charcoal trousers.", "Áo khoác trắng ngà ve đen, mặc mở cùng sơ mi tối màu và quần xám than."],
    image: "/media/2026/09/st-tailor-gallery-client-white-jacket.jpg",
    imageAlt: "Ivory jacket with black lapels, dark shirt and charcoal trousers worn outside S.T Tailor | Áo khoác trắng ngà ve đen, sơ mi tối và quần xám than trước S.T Tailor"
  },
  {
    route: "/san-pham/so-mi-trang-vien-ca-ro/",
    section: "shirts-and-trousers",
    source: "ShowcaseCheckedTrimShirt.html",
    labels: ["White shirt with checked trim", "Sơ mi trắng phối viền ca rô"],
    title: "White Tailored Shirt With Checked Trim | S.T Tailor",
    description: "Explore a white shirt finished by S.T Tailor, with checked trim at the inner collar and cuff. See the details and what to consider at a shirt fitting.",
    summary: ["A white shirt with a discreet checked detail inside the collar and cuff.", "Sơ mi trắng điểm họa tiết ca rô ở mặt trong cổ áo và cổ tay."],
    image: "/media/2026/09/st-tailor-gallery-duk-9905.jpg",
    imageAlt: "White tailored shirt folded on navy cloth | Sơ mi trắng may đo gấp trên nền vải xanh navy"
  },
  {
    route: "/san-pham/so-mi-trang-vien-ca-ro/nep-co-tay/",
    section: "shirts-and-trousers",
    source: "ShowcaseCheckedShirtCuff.html",
    labels: ["Checked facing inside a white shirt cuff", "Vải ca rô lót mặt trong cổ tay sơ mi trắng"],
    title: "White Tailored Shirt With a Checked Cuff Facing | S.T Tailor",
    description: "See the white shirt’s blue checked cuff facing, and compare how much of the detail shows when you fasten, turn or roll the sleeve.",
    summary: ["A white shirt with blue checks along the inside of the cuff. The detail is easiest to see when the sleeve is turned back, while the closed cuff keeps the outside white.", "Cổ tay sơ mi trắng có lớp vải ca rô xanh ở mặt trong. Họa tiết hiện rõ khi lật cổ tay áo, còn lúc cài khuy, mặt ngoài vẫn là vải trắng."],
    image: "/media/2026/09/st-tailor-gallery-duk-9908.jpg",
    imageAlt: "White shirt cuff with blue checked fabric along its inside edge | Cổ tay sơ mi trắng với vải ca rô xanh dọc mép trong"
  },
  {
    route: "/san-pham/so-mi-le-phuc-xep-ly/",
    section: "shirts-and-trousers",
    source: "ShowcasePleatedDressShirt.html",
    labels: ["White pleated-front dress shirt", "Sơ mi lễ phục trắng xếp ly"],
    title: "White Pleated-Front Dress Shirt | S.T Tailor",
    description: "See a white pleated-front dress shirt by S.T Tailor, displayed with black trousers. Learn how to check the shirt front, collar and cuffs with a tuxedo.",
    summary: ["A white long-sleeve dress shirt with narrow pleats on both sides of the button line, shown with black trousers. See how to check the pleats, collar and cuffs during a tuxedo fitting.", "Sơ mi lễ phục trắng tay dài, có các nếp ly nhỏ dọc hai bên hàng khuy, trưng bày cùng quần đen. Xem cách kiểm tra nếp ly, cổ và măng sét khi thử cùng tuxedo."],
    image: "/media/2026/09/st-tailor-gallery-duk-9733.jpg",
    imageAlt: "White pleated-front dress shirt and black trousers on a tailoring form, with brown shoes beside it | Sơ mi lễ phục trắng xếp ly cùng quần đen trên ma-nơ-canh, bên cạnh là đôi giày nâu"
  },
  {
    route: "/san-pham/so-mi-trang-co-mo-rong/nep-khuy-ao-so-mi/",
    section: "shirts-and-trousers",
    source: "ShowcaseShirtPlackets.html",
    labels: ["Shirt fronts and button plackets", "Thân trước và nẹp khuy sơ mi"],
    title: "Shirt Fronts and Button Plackets | S.T Tailor",
    description: "Compare the plain button front of an S.T Tailor spread-collar shirt with a pleated dress shirt. Learn how to check the placket at a made-to-measure fitting.",
    summary: ["Two finished white shirts show how a plain front and narrow pleats change the area visible between jacket lapels. See how to check the button line when standing and seated.", "Hai mẫu sơ mi trắng đã hoàn thiện cho thấy thân trước trơn và nếp ly nhỏ làm thay đổi phần áo lộ giữa hai ve. Xem cách kiểm tra hàng khuy khi đứng và ngồi."],
    image: photoSource("white-spread-collar-shirt-placket"),
    imageAlt: "Close view of the white shirt’s open spread collar and plain button front on an S.T Tailor form | Cận cảnh cổ mở rộng và thân trước trơn của sơ mi trắng trên ma-nơ-canh S.T Tailor"
  },
  {
    route: "/san-pham/so-mi-xanh-hoa-van/",
    section: "shirts-and-trousers",
    source: "ShowcaseBluePatternedShirt.html",
    labels: ["Blue floral shirt", "Sơ mi xanh họa tiết hoa"],
    title: "Blue Floral Tailored Shirt | S.T Tailor",
    description: "See a finished blue floral shirt by S.T Tailor, with warm-toned flowers and pale buttons. Learn what to check at a tailored shirt fitting.",
    summary: ["Copper-toned flowers on a blue shirt with pale buttons and a pointed collar.", "Hoa tông đồng nổi trên nền sơ mi xanh, phối khuy sáng màu và cổ nhọn."],
    image: "/media/2026/09/st-tailor-gallery-patterned-shirt.jpg",
    imageAlt: "Blue long-sleeved shirt with copper-toned floral motifs and pale buttons on a dress form | Sơ mi xanh dài tay họa tiết hoa tông đồng và khuy sáng màu trên ma-nơ-canh"
  },
  {
    route: "/san-pham/quan-tay-ca-ro-xam/",
    section: "shirts-and-trousers",
    source: "ShowcaseGreyCheckedTrousers.html",
    labels: ["Grey checked trousers", "Quần tây ca rô xám"],
    title: "Grey Checked Tailored Trousers by S.T Tailor",
    description: "See the subtle check, waistband and pocket on a pair of grey tailored trousers by S.T Tailor. Read how to assess the waist, leg line and hem at a fitting.",
    summary: ["A fine check in grey, visible across the folded leg and near the waistband.", "Họa tiết ca rô nhỏ trên nền xám, thấy rõ ở phần ống gấp và gần cạp quần."],
    image: "/media/2026/09/tailored-trouser-check.jpg",
    imageAlt: "Grey checked tailored trousers with the waistband and side pocket visible, folded on wood | Quần tây ca rô xám gấp trên mặt gỗ, thấy rõ cạp và túi bên"
  },
  {
    route: "/san-pham/ao-co-cao-trang-hoa-thuc-vat/",
    section: "womenswear",
    source: "ShowcaseBotanicalTunic.html",
    labels: ["White botanical-print tunic", "Áo dáng dài cổ cao trắng họa tiết hoa lá"],
    title: "White Botanical-Print Tunic by S.T Tailor",
    description: "See a long white tunic with a high collar and a red-and-blue botanical print, photographed in the S.T Tailor showroom window.",
    summary: ["Red and blue flowers cross the upper body and lower edge of this long white tunic, shown with pale trousers in the showroom window.", "Họa tiết hoa đỏ và xanh điểm trên thân trên và gần gấu áo trắng dáng dài, được trưng bày cùng quần sáng màu tại cửa kính nhà may."],
    image: "/media/2026/09/st-tailor-gallery-womenswear-window-frame.jpg",
    imageAlt: "Long white high-collared tunic with red and blue botanical motifs in the S.T Tailor showroom window | Áo trắng dáng dài cổ cao họa tiết hoa lá đỏ và xanh tại cửa kính nhà may S.T Tailor"
  },
  {
    route: "/san-pham/ao-nu-mau-nga-ru-cheo/",
    section: "womenswear",
    source: "ShowcaseDrapedIvoryTop.html",
    labels: ["Draped ivory top", "Áo nữ màu ngà rủ chéo"],
    title: "Draped Ivory Tailored Top With Lace Trim | S.T Tailor",
    description: "See how soft folds and a slanted lace-trimmed hem shape an ivory top by S.T Tailor, photographed with dark wide-leg trousers during a fitting.",
    summary: ["Soft folds run diagonally across the front of this ivory top. Lace follows the slanted hem, which falls over dark wide-leg trousers in photographs from the S.T Tailor showroom.", "Các nếp vải mềm chạy chéo trên thân trước áo màu ngà. Viền ren men theo đường lai chéo, phủ nhẹ trên quần ống rộng tối màu trong ảnh tại showroom S.T Tailor."],
    image: "/media/2026/11/st-tailor-draped-ivory-top-with-dark-trousers.webp",
    imageAlt: "Client wearing an ivory top with diagonal folds and a lace-trimmed hem over dark wide-leg trousers | Khách mặc áo màu ngà có nếp rủ chéo và lai viền ren cùng quần ống rộng tối màu"
  },
  {
    route: "/san-pham/quan-tay-xanh-xam-xep-ly/",
    section: "shirts-and-trousers",
    source: "ShowcaseSlatePleatedTrousers.html",
    labels: ["Slate-blue pleated trousers", "Quần tây xanh xám xếp ly"],
    title: "Slate-Blue Pleated Trousers by S.T Tailor",
    description: "See the front pleats, belt loops and waistband of a finished slate-blue pair and learn what to check when commissioning pleated trousers.",
    summary: ["Folded slate-blue trousers show the front pleat, waistband and belt loops. See how those details affect the way a new pair fits and wears.", "Ảnh quần tây xanh xám gấp gọn cho thấy ly trước, cạp và đỉa quần. Xem những chi tiết này ảnh hưởng thế nào đến phom và cảm giác khi mặc."],
    image: "/media/2026/09/st-tailor-gallery-duk-9920.jpg",
    imageAlt: "Folded slate-blue tailored trousers with a front pleat and belt loops | Quần tây xanh xám gấp gọn, thấy ly trước và đỉa quần"
  },
  {
    route: "/san-pham/so-mi-soc-nho-co-trang/",
    section: "shirts-and-trousers",
    source: "ShowcaseStripedContrastCollarShirt.html",
    labels: ["Fine-striped shirt with a white collar", "Sơ mi sọc nhỏ phối cổ trắng"],
    title: "Fine-Striped Dress Shirt With a White Collar | S.T Tailor",
    description: "See how fine pale pink stripes, a white point collar and a patterned tie work together in this S.T Tailor showroom example.",
    summary: ["Fine pink stripes and a plain white point collar frame a geometric tie in this showroom display.", "Sọc hồng nhỏ và cổ nhọn trắng trơn làm nền cho cà vạt họa tiết hình học trên mẫu trưng bày tại nhà may."],
    image: "/media/2026/09/st-tailor-gallery-jacket-lining-mannequin.jpg",
    imageAlt: "Pale pink fine-striped shirt with a white point collar and geometric tie under an open dark jacket | Sơ mi sọc hồng nhạt có cổ nhọn trắng và cà vạt họa tiết bên dưới áo khoác tối mở vạt"
  },
  {
    route: "/du-an/thu-so-mi-trang-va-quan-toi-mau/",
    section: "fittings",
    source: "ShowcaseShirtTrouserFitting.html",
    labels: ["A white shirt and dark trousers at fitting", "Thử sơ mi trắng và quần tây tối màu"],
    title: "White Shirt and Dark Trousers at a Fitting | S.T Tailor",
    description: "See a client fitting of a white shirt and dark trousers at S.T Tailor, with practical checks for a tucked shirt, waistband and trouser hem.",
    summary: ["A client tries an open-collar white shirt tucked into dark trousers. The full-length photograph shows how the two pieces meet at the waist.", "Khách mặc thử sơ mi trắng mở cổ và sơ vin vào quần tối màu. Ảnh toàn thân cho thấy hai món phối với nhau ở phần eo như thế nào."],
    image: "/media/2026/09/st-tailor-client-shirt-trouser-fitting.jpg",
    imageAlt: "Client standing in an open-collar white shirt tucked into dark trousers at an S.T Tailor fitting | Khách đứng thử sơ mi trắng mở cổ sơ vin cùng quần tây tối màu tại S.T Tailor"
  },
  {
    route: "/du-an/ben-trong-cap-quan-tay/",
    section: "craft-and-style",
    source: "ShowcaseTrouserWaistband.html",
    labels: ["Inside a tailored trouser waistband", "Bên trong cạp quần tây may đo"],
    title: "Inside a Tailored Trouser Waistband | S.T Tailor",
    description: "Look inside a pair of tailored trousers and see how the waistband, closure and pocket area work together when the trousers are worn.",
    summary: ["An inside view of a tailored pair shows the waistband facing and the construction around the pocket. See what to check when trying on trousers.", "Ảnh mặt trong quần tây cho thấy đáp cạp và phần may quanh túi. Xem những chi tiết cần kiểm tra khi thử quần."],
    image: "/media/2026/09/st-tailor-gallery-duk-9926.jpg",
    imageAlt: "Folded dark trousers showing the inside waistband and pocket construction | Quần tây tối màu gấp gọn để lộ phần trong cạp và kết cấu túi"
  },
  {
    route: "/du-an/nina-campos/",
    section: "collaborations",
    source: "ShowcaseNinaCampos.html",
    labels: ["Niña Campos collaboration", "Hợp tác cùng Niña Campos"],
    heading: "Niña Campos",
    title: "Niña Campos in a Tailored Stage Suit | S.T Tailor",
    description: "See the pale stage suit S.T Tailor made for singer Niña Campos in nine photographs, with details on her open jacket, front-pleated trousers and footwear.",
    summary: ninaCampos.summary,
    image: photoSource(ninaCover),
    imageAlt: ninaCoverAlt.join(" | "),
    photoCollection: ninaCampos,
    photoCollectionHeading: ["On stage and in portraits", "Ảnh sân khấu và chân dung"]
  },
  {
    route: "/san-pham/suit-nu-sang-mau-quan-xep-ly/",
    section: "womenswear",
    source: "ShowcasePaleWomensPleatedSuit.html",
    labels: ["Pale women’s suit with front-pleated trousers", "Suit nữ sáng màu với quần xếp ly trước"],
    title: "Pale Women’s Suit With Pleated Trousers | S.T Tailor",
    description: "Explore a pale women’s suit made to measure in Ho Chi Minh City for Niña Campos, with a notch-lapel jacket and matching front-pleated trousers.",
    summary: ["This two-piece commission pairs a pale notch-lapel jacket with matching front-pleated trousers. The open jacket frames a darker top, and the full-length portrait shows how the hems fall with open-toe heels.", "Bộ suit hai mảnh đặt may gồm áo khoác sáng màu ve chữ K và quần đồng bộ xếp ly trước. Áo khoác mở vạt làm nổi lớp áo tối, còn ảnh toàn thân cho thấy vị trí lai quần khi phối giày cao gót hở mũi."],
    image: photoSource(ninaMirrorPortrait),
    imageAlt: ninaMirrorPortraitAlt.join(" | "),
    photoCollection: ninaCamposPortraits,
    photoCollectionHeading: ["The suit at full length", "Bộ suit nhìn toàn thân"]
  },
  {
    route: "/du-an/trang-phuc-san-khau/",
    section: "craft-and-style",
    source: "ShowcaseStageTailoring.html",
    labels: ["Tailoring for the stage", "May đo trang phục sân khấu"],
    title: "Stage and Performance Tailoring | S.T Tailor",
    description: "Plan a tailored stage outfit around lighting, movement, microphones and fittings, with photographs from S.T Tailor’s work with singer Niña Campos.",
    summary: ["What to bring to a stagewear consultation and how to try the cloth, shoes and layers before a performance.", "Những gì nên mang đến buổi tư vấn may trang phục sân khấu và cách thử vải, giày, các lớp áo trước buổi biểu diễn."],
    image: "/media/2026/11/st-tailor-nina-campos-light-suit-on-stage.webp",
    imageAlt: "Singer Niña Campos holding a microphone in a pale suit under blue and red stage lights | Ca sĩ Niña Campos cầm micro trong bộ suit sáng màu dưới ánh đèn sân khấu xanh và đỏ"
  },
  {
    route: "/du-an/ao-ghi-le-do/",
    section: "client-work",
    source: "ShowcaseRedWaistcoat.html",
    labels: ["Red waistcoat in wear", "Áo ghi-lê đỏ khi mặc"],
    title: "Red Patterned Waistcoat in Wear | S.T Tailor Project",
    description: "See an S.T Tailor client’s red patterned waistcoat in wear, with photographs showing the rear adjuster, colour pairings and evening light.",
    summary: ["A red patterned waistcoat worn with cool-toned trousers, photographed from the side and back.", "Áo ghi-lê đỏ họa tiết phối quần tông lạnh, ghi lại qua các góc nghiêng và sau lưng."],
    image: "/media/2026/10/st-tailor-red-waistcoat-turning-view.jpg",
    imageAlt: "Client turning in a red patterned waistcoat with an adjustable back strap | Khách xoay người, để lộ đai điều chỉnh sau lưng áo ghi-lê đỏ họa tiết"
  },
  {
    route: "/du-an/suit-le-phuc-navy/",
    section: "client-work",
    source: "ShowcaseNavyFormalClient.html",
    labels: ["Navy formal suit in wear", "Suit lễ phục navy khi mặc"],
    title: "Navy Formal Suit in Wear | S.T Tailor Project",
    description: "Explore a client’s navy formal suit from the front, side and back, styled with a burgundy tie. See what each angle reveals at a suit fitting.",
    summary: ["Three views of a navy suit with a burgundy tie show the jacket balance and trouser line.", "Ba góc nhìn bộ suit navy phối cà vạt đỏ rượu cho thấy độ cân đối của áo khoác và đường ống quần."],
    image: "/media/2026/09/st-tailor-archive-navy-formal-profile.jpg",
    imageAlt: "Client seen from the side in a navy suit and black shoes beside a timber wall | Khách mặc suit navy và giày đen, chụp góc nghiêng cạnh vách gỗ"
  },
  {
    route: "/du-an/buoi-thu-suit-lot-vang/",
    section: "fittings",
    source: "ShowcaseGoldLiningFitting.html",
    labels: ["Fitting a suit with gold lining", "Buổi thử suit lót vàng"],
    title: "Fitting a Dark Suit With Gold Lining | S.T Tailor Project",
    description: "See the front of a client’s dark suit and the gold lining revealed when the jacket is opened during a fitting at S.T Tailor in Ho Chi Minh City.",
    summary: ["Photographs from a fitting show how a gold shirt, pocket square and lining change the appearance of a dark suit as the jacket opens.", "Ảnh buổi thử cho thấy sơ mi, khăn túi ngực và lớp lót vàng hiện lên thế nào trên bộ suit tối màu khi mở áo khoác."],
    image: "/media/2026/09/st-tailor-archive-gold-jacket-fitting.jpg",
    imageAlt: "Client in a dark suit with a gold shirt and pocket square during a fitting at S.T Tailor | Khách thử suit tối màu phối sơ mi và khăn túi ngực màu vàng tại S.T Tailor"
  },
  {
    route: "/du-an/thu-suit-den-tai-showroom/",
    section: "fittings",
    source: "ShowcaseBlackSuitMirrorFitting.html",
    labels: ["Fitting a black suit at the mirror", "Thử suit đen trước gương"],
    title: "Black Suit Fitting From Front and Back | S.T Tailor",
    description: "Follow an S.T Tailor fitting from the front of a black suit to its rear view at the mirror. See how arm movement and a natural stance reveal the jacket balance.",
    summary: ["At the showroom mirror, a client in a black suit extends his arms and then stands at ease. Compare the front and back of the jacket with his arms outstretched and at rest.", "Trước gương tại nhà may, khách mặc suit đen thử dang tay rồi đứng thả lỏng. Hãy quan sát thân trước và thân sau áo khoác, chú ý đến dáng áo khi khách dang tay và khi buông tay."],
    image: "/media/2026/09/st-tailor-client-fitted-suit.jpg",
    imageAlt: "Client in a black suit and gold shirt extending his arms during a fitting at S.T Tailor | Khách mặc suit đen và sơ mi vàng, dang hai tay trong buổi thử tại S.T Tailor"
  },
  {
    route: "/du-an/chon-vai-cung-khach/",
    section: "client-work",
    source: "ShowcaseClothConsultation.html",
    labels: ["Choosing suit cloth at a consultation", "Chọn vải may suit trong buổi tư vấn"],
    title: "Choosing Suit Cloth With a Client | S.T Tailor",
    description: "See a fabric consultation at S.T Tailor in Ho Chi Minh City and learn how to compare colour, pattern scale and drape before commissioning a suit.",
    summary: ["A client and tailor compare swatches at the showroom. See how to read colour and pattern in a small sample and what to ask about the way the finished cloth will hang.", "Khách và thợ may so sánh các mẫu vải tại showroom. Xem cách nhận biết màu sắc, họa tiết trên mẫu nhỏ và những điều nên hỏi về độ rủ của trang phục sau khi may."],
    image: "/media/2026/09/st-tailor-client-fabric-consultation.jpg",
    imageAlt: "Tailor and client seated over an open fabric book at the S.T Tailor showroom | Thợ may và khách ngồi xem quyển mẫu vải mở tại showroom S.T Tailor"
  },
  {
    route: "/du-an/thu-quan-ong-rong-nu/",
    section: "fittings",
    source: "ShowcaseWomensTrouserFitting.html",
    labels: ["Fitting women’s wide-leg trousers", "Buổi thử quần nữ ống rộng"],
    title: "Women’s Wide-Leg Trouser Fitting | S.T Tailor",
    description: "See two views of a women’s wide-leg trouser fitting at S.T Tailor. Check the fall of the cloth, room for movement and hem length with your shoes.",
    summary: ["Two fitting-room photographs show how dark wide-leg trousers fall beneath a draped ivory top, from the front and the side.", "Hai ảnh trong phòng thử cho thấy độ rủ của quần tối màu ống rộng khi phối với áo màu ngà có nếp rủ, nhìn từ trước và từ bên."],
    image: "/media/2026/11/st-tailor-draped-ivory-top-with-dark-trousers.webp",
    imageAlt: "Front view of a client fitting dark wide-leg trousers with a draped ivory top at S.T Tailor | Góc trước khách thử quần tối màu ống rộng cùng áo màu ngà có nếp rủ tại S.T Tailor"
  },
  {
    route: "/du-an/ban-giao-trang-phuc-tai-showroom/",
    section: "client-work",
    source: "ShowcaseShowroomHandover.html",
    labels: ["A showroom garment handover", "Một buổi bàn giao trang phục tại showroom"],
    title: "A Garment Handover at the Showroom | S.T Tailor",
    description: "See a garment handover from the S.T Tailor client archive and plan how to carry your finished tailoring home after collecting it in Ho Chi Minh City.",
    summary: ["An archive photograph shows a client receiving a garment bag at the S.T Tailor showroom. See what to discuss when you will be travelling with your finished tailoring.", "Ảnh lưu niệm ghi lại khoảnh khắc khách nhận túi đựng trang phục tại showroom S.T Tailor. Xem những điều cần trao đổi nếu bạn sẽ mang trang phục hoàn thiện theo khi đi xa."],
    image: "/media/2026/09/st-tailor-gallery-international-client-one.jpg",
    imageAlt: "An S.T Tailor team member and a client shake hands while holding a garment bag at the showroom | Đại diện S.T Tailor và khách bắt tay khi đang cầm túi đựng trang phục tại showroom"
  },
  {
    route: "/du-an/kiem-tra-phom-ao-khoac-khi-ngoi/",
    section: "fittings",
    source: "ShowcaseSeatedJacketFit.html",
    labels: ["Checking jacket fit while seated", "Kiểm tra phom áo khoác khi ngồi"],
    title: "Checking Jacket Fit While Seated | S.T Tailor Fitting Study",
    description: "Compare two S.T Tailor showroom portraits and see how jacket fronts, shoulder lines and sleeves move as the wearer leans forward or sits back.",
    summary: ["Two showroom portraits show how a navy blazer and a plum blazer settle as their wearers sit in different positions.", "Hai ảnh tại showroom cho thấy blazer navy và blazer màu mận rủ ra sao khi khách ngồi ở hai tư thế khác nhau."],
    image: "/media/2026/11/st-tailor-navy-blazer-client-at-table.webp",
    imageAlt: "Client in a navy blazer and white shirt leaning forward at a showroom table | Khách mặc blazer navy và sơ mi trắng, hơi nghiêng người về phía bàn tại showroom"
  },
  {
    route: "/du-an/duong-luoc-tren-ao-khoac/",
    section: "craft-and-style",
    source: "ShowcaseJacketBasting.html",
    labels: ["Basting stitches on a tailored jacket", "Đường chỉ lược trên áo khoác may đo"],
    title: "Basting Stitches on a Tailored Jacket | S.T Tailor",
    description: "See pale basting threads on a black tailored jacket with red patterned lining and learn what temporary stitches do during jacket construction.",
    summary: ["Pale temporary stitches trace the lapel, shoulder and front of a dark jacket with red patterned lining.", "Đường chỉ lược sáng màu chạy dọc ve, vai và thân trước áo khoác tối màu có lớp lót đỏ họa tiết."],
    image: "/media/2026/09/sttailorhcm_3971189422263494295.jpg",
    imageAlt: "Black tailored jacket with pale temporary stitches, opened to show its red patterned lining | Áo khoác đen với đường chỉ lược sáng màu, mở vạt để lộ lớp lót đỏ họa tiết"
  },
  {
    route: "/san-pham/ao-khoac-nau-vang-ve-chu-k/",
    section: "suits-and-jackets",
    source: "ShowcaseTanNotchJacket.html",
    labels: ["Tan notch-lapel jacket", "Áo khoác nâu vàng ve chữ K"],
    title: "Tan Notch-Lapel Tailored Jacket | S.T Tailor",
    description: "Examine the warm tan cloth, notch lapels and two-button front of an S.T Tailor jacket and consider how to pair a similar jacket with separate trousers.",
    summary: ["The showroom photograph shows a warm tan jacket with visible texture in the cloth, notch lapels and two front buttons.", "Ảnh tại nhà may cho thấy áo khoác nâu vàng có vân vải rõ, ve chữ K và hai khuy trước."],
    image: "/media/2026/11/st-tailor-tan-tailored-jacket-on-rail.webp",
    imageAlt: "Warm tan tailored jacket with notch lapels and two front buttons on the showroom rail | Áo khoác may đo nâu vàng ve chữ K và hai khuy trước treo tại nhà may"
  },
  {
    route: "/san-pham/ao-khoac-xam-ca-ro-hai-hang-khuy/",
    section: "suits-and-jackets",
    source: "ShowcaseCheckedDoubleBreastedJacket.html",
    labels: ["Checked grey double-breasted jacket", "Áo khoác xám ca rô hai hàng khuy"],
    title: "Checked Grey Double-Breasted Jacket | S.T Tailor",
    description: "See the fine checks, two rows of buttons and patterned blue lining on a finished grey double-breasted jacket by S.T Tailor in Ho Chi Minh City.",
    summary: ["Fine grey checks run across the front of this double-breasted jacket. The showroom photograph shows the two rows of buttons, flap pockets and blue patterned lining.", "Ca rô mảnh chạy trên thân trước áo khoác xám hai hàng khuy. Ảnh tại nhà may cho thấy hai hàng khuy, túi có nắp và lớp lót xanh họa tiết."],
    image: "/media/2026/11/st-tailor-checked-grey-double-breasted-jacket-front.webp",
    imageAlt: "Grey checked double-breasted jacket on a hanger, with front flap pockets and patterned blue lining visible at the collar | Áo khoác xám ca rô hai hàng khuy trên móc, có túi nắp trước và lớp lót xanh họa tiết lộ ở cổ"
  },
  {
    route: "/san-pham/ao-khoac-xam-ca-ro-hai-hang-khuy/canh-hoa-tiet-ca-ro/",
    section: "suits-and-jackets",
    source: "ShowcaseCheckedJacketPatternPlacement.html",
    labels: ["Pattern placement on a checked jacket", "Canh họa tiết trên áo khoác ca rô"],
    title: "Pattern Placement on a Checked Jacket | S.T Tailor",
    description: "Follow the blue checks across an S.T Tailor grey double-breasted jacket. Learn what to check at the pockets, lapels and fastening before choosing a patterned cloth.",
    summary: ["Blue lines mark out a large grid on this grey double-breasted jacket. Follow them across the layered front and pocket flaps, then compare the scale of the pattern on a separate pair of trousers.", "Những đường xanh tạo ô lớn trên nền xám của áo khoác hai hàng khuy. Hãy theo dõi đường kẻ quanh hai vạt áo và nắp túi, rồi so tỷ lệ hoa văn với một mẫu quần tây ca rô chụp riêng."],
    image: photoSource("checked-grey-double-breasted-jacket-front"),
    imageAlt: "Grey double-breasted jacket with pale blue checks, two flap pockets and patterned blue lining | Áo khoác xám hai hàng khuy với ca rô xanh nhạt, hai túi nắp và lớp lót xanh họa tiết"
  },
  {
    route: "/san-pham/ao-khoac-xam-ca-ro-hai-hang-khuy/vi-tri-cai-khuy/",
    section: "suits-and-jackets",
    source: "ShowcaseDoubleBreastedFastening.html",
    labels: ["Fitting a double-breasted jacket closure", "Thử vị trí cài trên áo hai hàng khuy"],
    title: "Fitting a Double-Breasted Jacket Closure | S.T Tailor",
    description: "Compare three finished double-breasted jackets and see how to check the closing button, overlapping fronts and lapel line at your fitting.",
    summary: ["Checked grey, solid navy and beige jackets show how the two button rows and overlapping fronts shape the jacket. See what to check before the buttonholes are finished.", "Áo ca rô xám, navy trơn và màu be cho thấy hai hàng khuy và hai vạt chồng lên nhau tạo phom áo ra sao. Xem những điểm cần thử trước khi hoàn thiện khuyết."],
    image: photoSource("checked-grey-double-breasted-jacket-front"),
    imageAlt: "Open grey checked jacket showing two button columns, a front buttonhole and patterned blue lining | Áo khoác xám ca rô mở vạt, thấy hai hàng khuy, một khuyết phía trước và lớp lót xanh họa tiết"
  },
  {
    route: "/san-pham/ao-khong-tay-sang-mau-hoa-tiet-nho/",
    section: "womenswear",
    source: "ShowcaseTonalMotifTop.html",
    labels: ["Pale sleeveless top with tonal motifs", "Áo không tay sáng màu họa tiết cùng tông"],
    title: "Pale Sleeveless Top With Tonal Motifs | S.T Tailor",
    description: "See the armhole, shaping seam and small tonal motifs on a pale sleeveless top from S.T Tailor. Learn what to check when fitting a sleeveless design.",
    summary: ["A close showroom view shows how small tonal motifs read beside the armhole and across the shaped bodice.", "Ảnh cận tại nhà may cho thấy họa tiết nhỏ cùng tông hiện lên ra sao cạnh vòng nách và trên thân áo được tạo dáng."],
    image: "/media/2026/11/st-tailor-pale-sleeveless-top-embroidered-detail.webp",
    imageAlt: "Close view of small tonal motifs and a curved shaping seam beside the armhole of a pale sleeveless top on a form | Cận họa tiết nhỏ cùng tông và đường may tạo dáng cong cạnh vòng nách áo không tay sáng màu trên ma-nơ-canh"
  },
  {
    route: "/du-an/phoi-ao-khoac-xam-than/",
    section: "client-work",
    source: "ShowcaseCharcoalJacketInWear.html",
    labels: ["Charcoal jacket with dark separates", "Áo khoác xám than phối trang phục tối màu"],
    title: "A Charcoal Jacket With Dark Separates | S.T Tailor",
    description: "See a client wear a charcoal jacket over a dark top and trousers at S.T Tailor. Use the portrait to plan a layered outfit and check jacket movement.",
    summary: ["A showroom portrait shows how a charcoal jacket contrasts with a dark top and trousers, with one hand in a trouser pocket.", "Ảnh tại nhà may cho thấy áo khoác xám than tương phản nhẹ với áo trong và quần tối màu khi khách đặt một tay vào túi quần."],
    image: "/media/2026/09/st-tailor-gallery-client-charcoal-suit.jpg",
    imageAlt: "Client in an open charcoal jacket over a dark top and trousers, standing with one hand in a pocket at S.T Tailor | Khách mở vạt áo khoác xám than phối áo trong và quần tối màu, đứng với một tay trong túi quần tại S.T Tailor"
  },
  {
    route: "/san-pham/so-mi-hong-nhat-soc-min/",
    section: "shirts-and-trousers",
    source: "ShowcasePinkFineStripeShirt.html",
    labels: ["Pale pink fine-stripe shirt", "Sơ mi hồng nhạt sọc mảnh"],
    title: "Pale Pink Fine-Stripe Tailored Shirt | S.T Tailor",
    description: "See a pale pink S.T Tailor shirt with fine vertical stripes, a point collar and pale buttons. Compare it with solid ivory and contrast-collar shirts.",
    summary: ["Fine vertical stripes carry through the body and collar of this pale pink tailored shirt. The photograph shows the collar open and the pale buttons along the front.", "Sọc dọc mảnh chạy trên thân và cổ chiếc sơ mi may đo màu hồng nhạt. Ảnh cho thấy cổ áo mở và hàng khuy sáng phía trước."],
    image: "/media/2026/11/st-tailor-pale-pink-shirt-on-rail.webp",
    imageAlt: "Pale pink shirt with fine vertical stripes, an open point collar and pale buttons | Sơ mi hồng nhạt sọc dọc mảnh, cổ nhọn mở và hàng khuy sáng màu"
  },
  {
    route: sandPatchPocketJacket.route,
    section: "suits-and-jackets",
    source: "ShowcaseSandPatchPocketJacket.html",
    labels: ["Sand notch-lapel jacket with patch pockets", "Áo khoác màu cát ve chữ K, túi đắp"],
    title: "Sand Notch-Lapel Jacket with Patch Pockets | S.T Tailor",
    description: "See a sand-coloured S.T Tailor jacket from the front and both sides. The photographs show its notch lapels, rounded patch pockets and dark cuff buttons.",
    summary: ["A sand-coloured jacket with notch lapels, rounded patch pockets and a dark front button. See the full jacket over a white shirt, then look closer at the pocket stitching and cuff buttons.", "Áo khoác màu cát với ve chữ K, túi đắp bo tròn và khuy trước tối màu. Xem tổng thể áo phối sơ mi trắng, rồi quan sát gần đường chỉ túi và khuy tay."],
    image: photoSource(sandJacketCover),
    imageAlt: sandJacketCoverAlt.join(" | "),
    photoCollection: sandPatchPocketJacket
  },
  {
    route: "/san-pham/ao-khoac-mau-cat-tui-dap/phoi-quan-va-so-mi/",
    section: "suits-and-jackets",
    source: "ShowcaseSandJacketPairings.html",
    labels: ["Pairing the sand jacket with shirts and trousers", "Phối áo khoác màu cát với sơ mi và quần"],
    title: "Sand Jacket With White Shirts and Tailored Trousers | S.T Tailor",
    description: "See how a sand patch-pocket jacket frames a white shirt and dark buttons. Compare shirt and trouser pairings for your own separate jacket fitting.",
    summary: ["A three-quarter view shows a white cuff beside the rounded patch pocket. Use the picture to compare contrast, shirt length and trouser colours for a jacket worn as a separate.", "Góc nghiêng cho thấy măng sét trắng cạnh túi đắp bo tròn. Dùng ảnh để tham khảo độ tương phản, chiều dài tay sơ mi và màu quần khi phối áo khoác rời."],
    image: photoSource("sand-patch-pocket-jacket-01"),
    imageAlt: "Sand patch-pocket jacket at an angle showing a white shirt cuff beside the rounded pocket | Góc nghiêng áo khoác màu cát, thấy măng sét sơ mi trắng cạnh túi đắp bo tròn"
  },
  {
    route: "/san-pham/ao-khoac-navy-ve-chu-k/",
    section: "suits-and-jackets",
    source: "ShowcaseNavyNotchJacket.html",
    labels: ["Navy notch-lapel jacket", "Áo khoác navy ve chữ K"],
    title: "Navy Notch-Lapel Jacket with Jetted Pockets | S.T Tailor",
    description: "See a finished S.T Tailor navy jacket from the front, side and back. Examine its notch lapels, jetted pockets, curved front and contrast buttonhole.",
    summary: ["A navy jacket with notch lapels and jetted pockets, shown with a white shirt, a pale blue dotted tie and a yellow pocket square.", "Áo khoác navy ve chữ K và túi viền, phối cùng sơ mi trắng, cà vạt xanh nhạt chấm bi và khăn túi ngực màu vàng."],
    image: "/media/2026/09/navy-notch-lapel.jpg",
    imageAlt: "Navy notch-lapel jacket on a form with a pale blue dotted tie and yellow pocket square | Áo khoác navy ve chữ K trên mannequin, phối cà vạt xanh nhạt chấm bi và khăn túi ngực vàng"
  },
  {
    route: "/san-pham/suit-nau-nhat-lai-lat/",
    section: "suits-and-jackets",
    source: "ShowcaseLightBrownSuit.html",
    labels: ["Light brown suit with trouser turn-ups", "Suit nâu nhạt với quần lai lật"],
    title: "Light Brown Suit with Trouser Turn-Ups | S.T Tailor",
    description: "See a light brown S.T Tailor suit with notch lapels and trouser turn-ups. Compare the cloth, accessories and hem above a leather lace-up.",
    summary: ["A light brown notch-lapel suit with a white shirt, dark brown tie and turned-up trouser hems above brown lace-ups.", "Suit nâu nhạt ve chữ K, phối sơ mi trắng, cà vạt nâu đậm và quần lai lật trên giày da buộc dây nâu."],
    image: "/media/2026/09/st-tailor-archive-founder-six.jpeg",
    imageAlt: "Portrait in a light brown notch-lapel suit with a dark brown tie and small lapel pin | Chân dung trong suit nâu nhạt ve chữ K, phối cà vạt nâu đậm và ghim ve áo nhỏ"
  },
  {
    route: "/san-pham/ao-khoac-navy-hai-kieu-tui/",
    section: "suits-and-jackets",
    source: "ShowcaseNavyMixedPocketJacket.html",
    labels: ["Navy jacket with two pocket styles", "Áo khoác navy với hai kiểu túi"],
    title: "Navy Jacket with Flap and Jetted Pockets | S.T Tailor",
    description: "See how a flap pocket and jetted pocket sit on this two-button navy jacket. Check pocket position and depth at your S.T Tailor fitting.",
    summary: ["A two-button navy jacket with notch lapels and two different hip-pocket finishes, shown from the front.", "Áo khoác navy hai khuy, ve chữ K và hai kiểu túi hông khác nhau, chụp chính diện."],
    image: "/media/2026/09/sttailorhcm_3971191631789221081.jpg",
    imageAlt: "Front of a two-button navy jacket on a form with one flap and one jetted hip pocket | Thân trước áo khoác navy hai khuy trên ma-nơ-canh, với một túi nắp và một túi viền ở hông"
  },
  {
    route: "/san-pham/ao-khoac-gam-xanh-bac/",
    section: "suits-and-jackets",
    source: "ShowcaseSilverBlueBrocadeJacket.html",
    labels: ["Silver-blue brocade jacket", "Áo khoác gấm xanh bạc"],
    title: "Silver-Blue Brocade Jacket and Woven Detail | S.T Tailor",
    description: "See how the silver-blue woven motif changes around the shoulder of this S.T Tailor brocade jacket, with advice for choosing evening cloth.",
    summary: ["A close view of the shoulder and sleeve shows how a fine silver-blue motif catches the light along the curve of the seam.", "Ảnh cận vai và tay áo cho thấy họa tiết xanh bạc nhỏ bắt sáng theo đường cong của đường ráp."],
    image: "/media/2026/11/st-tailor-silver-blue-brocade-shoulder-detail.webp",
    imageAlt: "Curved shoulder and sleeve seam on a brocade jacket with a silver-blue woven motif | Đường ráp vai và tay áo cong trên áo khoác gấm dệt họa tiết xanh bạc"
  },
  {
    route: "/du-an/phoi-trang-phuc-du-tiec-doi/",
    section: "craft-and-style",
    source: "ShowcaseCoordinatedOccasionwear.html",
    labels: ["A floral dress and navy suit", "Đầm hoa phối cùng suit navy"],
    title: "A Floral Wrap Dress and Navy Suit, Styled Together | S.T Tailor",
    description: "See a magenta floral wrap dress displayed with a navy suit at S.T Tailor and explore how to coordinate two made-to-measure looks for an occasion.",
    summary: ["A magenta floral wrap dress and a navy suit, photographed together in the showroom, illustrate how two occasion outfits can share a palette of deeper tones.", "Đầm quấn hoa hồng tím và suit navy được chụp cạnh nhau tại showroom, gợi ý cách phối hai bộ trang phục dự tiệc với các tông màu trầm."],
    image: "/media/2026/09/st-tailor-magenta-floral-wrap-dress-and-navy-suit.jpg",
    imageAlt: "Navy suit with a patterned tie displayed beside a magenta floral wrap dress at S.T Tailor | Suit navy phối cà vạt họa tiết trưng bày cạnh đầm quấn hoa hồng tím tại S.T Tailor"
  },
  {
    route: "/du-an/lay-so-do-may-suit/",
    section: "fittings",
    source: "ShowcaseSuitMeasurements.html",
    labels: ["Taking measurements for a suit", "Lấy số đo may suit"],
    title: "Taking a Client’s Suit Measurements | S.T Tailor",
    description: "See a measuring appointment at S.T Tailor and learn how to discuss trouser waist position, layers and fit for a bespoke suit.",
    summary: ["A tailor takes a measurement at the client’s waist. The appointment is an opportunity to discuss where the trousers will sit and which layers will be worn with the suit.", "Thợ may lấy số đo ở ngang eo khách hàng. Đây cũng là dịp để trao đổi về vị trí cạp quần và những lớp áo sẽ mặc cùng bộ suit."],
    image: "/media/2026/09/st-tailor-client-measurement-session.jpg",
    imageAlt: "Tailor measuring near a client’s waist during a showroom appointment | Thợ may lấy số đo ngang eo khách trong buổi hẹn tại showroom"
  },
  {
    route: "/san-pham/ao-khoac-xam-tui-nap/",
    section: "suits-and-jackets",
    source: "ShowcaseGreyFlapPocketJacket.html",
    labels: ["Grey tailored jacket with flap pockets", "Áo khoác xám may đo có túi nắp"],
    title: "Grey Tailored Jacket With Flap Pockets | S.T Tailor",
    description: "See a finished grey jacket by S.T Tailor in Ho Chi Minh City. Examine the hip flap pocket, shoulder line and grey cloth in window light.",
    summary: ["A mid-grey jacket photographed beside a window, with a defined shoulder, a hip flap pocket and a white shirt underneath.", "Áo khoác xám trung tính chụp cạnh cửa sổ, với đường vai rõ nét, túi nắp ngang hông và sơ mi trắng bên trong."],
    image: "/media/2026/09/st-tailor-gallery-grey-suit.jpg",
    imageAlt: "Three-quarter view of a grey tailored jacket beside a window, showing the shoulder and hip flap pocket | Góc chụp ba phần tư của áo khoác xám may đo cạnh cửa sổ, thấy rõ vai áo và túi nắp ngang hông"
  },
  {
    route: "/du-an/phoi-co-so-mi-voi-ve-ao/",
    section: "craft-and-style",
    source: "ShowcaseShirtCollarAndLapels.html",
    labels: ["Pairing a shirt collar with jacket lapels", "Phối cổ sơ mi với ve áo khoác"],
    title: "Pairing a Shirt Collar With Jacket Lapels | S.T Tailor",
    description: "Compare a white shirt with checked collar trim and a navy jacket styled with a tie. See how to check collar, knot and lapels at a fitting.",
    summary: ["A checked-trim white collar and a navy jacket with a tied collar offer two ways to check the neckline before finishing an outfit.", "Cổ sơ mi trắng viền ca rô và áo khoác navy phối cà vạt cho thấy hai cách kiểm tra phần cổ trước khi hoàn thiện trang phục."],
    image: "/media/2026/09/st-tailor-gallery-navy-suit-mannequin-editorial.jpg",
    imageAlt: "Navy tailored jacket on a form at S.T Tailor, paired with a white shirt, patterned tie and yellow pocket square | Áo khoác navy trên ma-nơ-canh tại S.T Tailor, phối sơ mi trắng, cà vạt họa tiết và khăn túi ngực vàng"
  },
  {
    route: "/du-an/trang-phuc-may-do-len-anh/",
    section: "client-work",
    source: "ShowcaseTailoringInPortraits.html",
    labels: ["Tailoring in full-length and close portraits", "Trang phục may đo qua ảnh toàn thân và ảnh cận"],
    title: "How Tailoring Reads in Portraits | S.T Tailor",
    description: "Compare photographs of tailored looks worn by S.T Tailor clients, including Niña Campos, and see what to check for a portrait or an event.",
    summary: ["Client portraits show what comes into view at different distances, from a trouser hem and shoes to the lapel, neckline and tie.", "Ảnh khách hàng cho thấy chi tiết hiện lên ở từng khoảng cách, từ lai quần và giày đến ve áo, đường cổ và cà vạt."],
    image: "/media/2026/09/st-tailor-gallery-navy-formal-front.jpg",
    imageAlt: "Full-length portrait of a client in a navy suit, white shirt and burgundy tie | Chân dung toàn thân khách mặc suit navy, sơ mi trắng và cà vạt đỏ rượu"
  },
  {
    route: "/san-pham/ao-khoac-navy-tui-trong-vien-hoa-van/",
    section: "suits-and-jackets",
    source: "ShowcaseNavyPatternedPocketJacket.html",
    labels: ["Navy jacket with gold-patterned inside pockets", "Áo khoác navy có túi trong viền họa tiết vàng"],
    title: "Navy Jacket With Gold-Patterned Inside Pockets | S.T Tailor",
    description: "Look inside a finished S.T Tailor navy jacket. See its dark patterned lining, gold and brown pocket trim and buttoned inside pocket.",
    summary: ["Dark patterned lining and gold-and-brown pocket trim are visible when the navy jacket is opened over a fine-striped shirt and geometric tie.", "Khi mở vạt áo khoác navy, có thể thấy lớp lót tối màu có hoa văn và viền túi vàng nâu bên cạnh sơ mi sọc mảnh và cà vạt họa tiết hình học."],
    image: "/media/2026/09/st-tailor-gallery-jacket-lining-mannequin.jpg",
    imageAlt: "Open navy jacket on an S.T Tailor form, with dark patterned lining and gold-and-brown trim on the inside pockets | Áo khoác navy mở vạt trên ma-nơ-canh S.T Tailor, để lộ lớp lót tối có hoa văn và viền túi trong màu vàng nâu"
  },
  {
    route: "/san-pham/suit-ba-manh-xam-bac/",
    section: "suits-and-jackets",
    source: "ShowcaseSilverGreyThreePieceSuit.html",
    labels: ["Silver-grey three-piece suit", "Suit ba mảnh xám bạc"],
    title: "Silver-Grey Bespoke Three-Piece Suit | S.T Tailor",
    description: "Explore a finished silver-grey three-piece suit by S.T Tailor. See how the notch-lapel jacket, buttoned waistcoat and matching trousers sit together.",
    summary: ["A silver-grey jacket with notch lapels, a button-front waistcoat and matching trousers. The set is shown over a pale blue shirt at the S.T Tailor showroom.", "Áo khoác xám bạc ve chữ K, áo ghi-lê cài khuy và quần đồng màu. Bộ suit được phối cùng sơ mi xanh nhạt tại nhà may S.T Tailor."],
    image: "/media/2026/11/st-tailor-silver-grey-three-piece-front.webp",
    imageAlt: "Client wearing a silver-grey three-piece suit, pale blue shirt and straw hat at S.T Tailor | Khách mặc suit ba mảnh xám bạc, sơ mi xanh nhạt và mũ cói tại S.T Tailor"
  },
  {
    route: "/san-pham/ao-ghi-le-xam-bac/",
    section: "suits-and-jackets",
    source: "ShowcaseSilverGreyWaistcoat.html",
    labels: ["Silver-grey tailored waistcoat", "Áo ghi-lê may đo xám bạc"],
    title: "Silver-Grey Tailored Waistcoat | S.T Tailor",
    description: "Examine a finished silver-grey waistcoat from S.T Tailor, with pointed fronts, narrow welt pockets and stitched buttonholes.",
    summary: ["A silver-grey waistcoat with pointed fronts, narrow welt pockets and a single row of buttons, made as part of a three-piece suit.", "Áo ghi-lê xám bạc với hai vạt nhọn, túi viền hẹp và một hàng khuy, được may đồng bộ trong bộ suit ba mảnh."],
    image: "/media/2026/11/st-tailor-silver-grey-waistcoat-front-on-form.webp",
    imageAlt: "Silver-grey waistcoat on a form with pointed fronts, a single row of buttons and welt pockets | Áo ghi-lê xám bạc trên ma-nơ-canh với hai vạt nhọn, một hàng khuy và túi viền"
  },
  {
    route: "/san-pham/ao-ghi-le-do-hoa-tiet/",
    section: "suits-and-jackets",
    source: "ShowcasePatternedRedWaistcoat.html",
    labels: ["Red waistcoat with a patterned back", "Áo ghi-lê đỏ có họa tiết ở lưng"],
    title: "Red Tailored Waistcoat With a Patterned Back | S.T Tailor",
    description: "Examine the patterned back, armhole edges and adjustable strap of a finished red waistcoat from S.T Tailor.",
    summary: ["A finished red waistcoat with a dark motif across the back and a short strap to adjust the waist. Rear and angled views show how the back sits over a white shirt.", "Áo ghi-lê đỏ đã hoàn thiện, với hoa văn sẫm ở lưng và đai ngắn để chỉnh độ ôm ở eo. Ảnh phía sau và góc nghiêng cho thấy dáng lưng áo khi mặc ngoài sơ mi trắng."],
    image: "/media/2026/10/st-tailor-red-waistcoat-bouquet-back.jpg",
    imageAlt: "Back of a red patterned waistcoat worn with a white shirt and a bouquet over one shoulder | Mặt sau áo ghi-lê đỏ họa tiết phối sơ mi trắng, khách mang bó hoa trên vai"
  },
  {
    route: "/san-pham/bo-lua-satin-hoa-tim/phoi-quan-lua-hoa-tim/",
    section: "shirts-and-trousers",
    source: "ShowcasePhotoStory.html",
    labels: ["Styling purple floral silk satin trousers", "Phối quần lụa satin hoa tím"],
    title: "Styling Purple Floral Silk Satin Trousers | S.T Tailor",
    description: "See S.T Tailor’s purple floral mulberry silk satin trousers and compare how the print works with a matte jacket, a plain top and different shoes.",
    summary: [
      "The trousers in this matching set carry the purple flowers and gold-toned spots from waist to hem. Worn separately, they bring the print below the waist and leave room for a quieter top or jacket.",
      "Quần trong bộ đồ đồng điệu này có họa tiết hoa tím và đốm tông vàng từ cạp đến lai. Khi mặc riêng, họa tiết tập trung ở phần thân dưới, dễ phối với áo trong hoặc áo khoác có màu và bề mặt dịu hơn."
    ],
    image: photoSource("mulberry-satin-silk-purple-jacket-and-trousers"),
    imageAlt: "Purple floral mulberry silk satin trousers shown with the matching zip jacket and a solid purple shirt | Quần dài lụa satin tơ tằm hoa tím phối áo khoác khóa kéo đồng bộ và sơ mi tím trơn",
    collections: [],
    details: [
      ["Bring a plain piece with a matte surface", "Thử cùng một món trơn có bề mặt lì", "Start with a top in a shade picked from the print. Try a matte jacket over it if you want the satin trousers to catch most of the light. Step back from the mirror to see how the pattern balances with the larger area of plain colour above it.", "Hãy thử trước với áo trong cùng một sắc có sẵn trong họa tiết. Nếu muốn quần satin bắt sáng rõ hơn, hãy khoác thêm áo có bề mặt lì. Lùi ra xa gương để xem họa tiết cân đối thế nào với mảng màu trơn lớn ở phía trên."],
      ["Look at the waistband with the top tucked and untucked", "Xem vị trí cạp khi sơ vin và thả áo", "Compare the same trousers with the top tucked in and then worn loose. A tucked top shows where the print starts and gives the waistband a clear line. With a longer top, sit down and check whether the hem creases or bunches at the hips when you stand again.", "Hãy thử cùng một chiếc quần khi sơ vin rồi khi thả áo. Lúc sơ vin, đường cạp và điểm bắt đầu của họa tiết sẽ hiện rõ. Nếu phối áo dài hơn, hãy ngồi xuống rồi đứng dậy để xem lai áo có nhăn hoặc dồn ở hông không."],
      ["Fit the hem for the shoes you’ll wear most", "Thử lai quần với đôi giày bạn thường mang nhất", "At the fitting, start with the shoes you will wear most often with the trousers. Bring a second pair if the heel height differs appreciably. Walk and turn in both, then ask the tailor to show you where the fabric falls in relation to the toe and the back of each shoe.", "Khi thử, hãy đi đôi giày bạn sẽ phối với quần thường xuyên nhất trước. Mang thêm một đôi nếu độ cao gót chênh lệch rõ. Thử đi và xoay người với cả hai đôi, rồi nhờ thợ may chỉ vị trí lai quần so với mũi và gót giày."]
    ],
    related: ["/san-pham/bo-lua-satin-hoa-tim/", "/san-pham/bo-lua-satin-hoa-tim/khoa-keo-va-lop-ao-trong/", "/gallery/lua-va-trang-phuc-du-tiec/", "/chon-vai-may-do/lua-satin-to-tam/", "/cam-nang-may-do/chon-do-dai-lai-quan-tay/"]
  },
  {
    route: "/san-pham/bo-lua-satin-hoa-tim/",
    section: "shirts-and-trousers",
    source: "ShowcasePurpleSilkSatinSet.html",
    labels: ["Purple floral silk satin jacket and trousers", "Áo khoác và quần lụa satin hoa tím"],
    title: "Purple Floral Silk Satin Jacket and Trousers | S.T Tailor",
    description: "See a zip-front jacket and matching trousers in purple floral mulberry silk satin. Explore the print, the solid purple layer and what to bring to a fitting.",
    summary: ["A zip-front jacket and matching trousers in 100% mulberry silk satin, with large purple flowers and gold-toned spots. A solid purple shirt is visible at the opening.", "Áo khoác khóa kéo và quần đồng bộ bằng lụa satin 100% tơ tằm dâu, với hoa tím khổ lớn và đốm tông vàng. Sơ mi tím trơn hiện rõ giữa hai vạt áo."],
    image: photoSource("mulberry-satin-silk-purple-jacket-and-trousers"),
    imageAlt: "Purple floral silk satin zip jacket and matching trousers over a solid purple shirt | Áo khoác khóa kéo và quần lụa satin hoa tím phối sơ mi tím trơn"
  },
  {
    route: "/san-pham/trang-phuc-lua-satin-hoa-tiet/bo-so-mi-quan-short-hoa-tiet-ran/",
    section: "shirts-and-trousers",
    source: "ShowcaseSerpentSilkSatinSet.html",
    labels: ["Serpent-print silk satin shirt and shorts", "Bộ sơ mi và quần short lụa satin họa tiết rắn"],
    title: "Serpent-Print Silk Satin Shirt and Shorts | S.T Tailor",
    description: "See a dark mulberry silk satin shirt and shorts with a gold-toned serpent print. Compare motif placement, the open collar and the gathered waistband.",
    summary: ["A short-sleeve shirt and shorts in 100% mulberry silk satin. Gold-toned serpents curve across the dark cloth, with a gathered waistband visible below the shirt.", "Sơ mi tay ngắn và quần short bằng lụa satin 100% tơ tằm dâu. Họa tiết rắn tông vàng uốn trên nền tối, với phần cạp nhún hiện rõ dưới áo."],
    image: photoSource("mulberry-satin-silk-serpent-shirt-and-shorts"),
    imageAlt: "Dark silk satin shirt and gathered-waist shorts with a gold serpent print | Sơ mi và quần short cạp nhún lụa satin nền tối, họa tiết rắn vàng"
  },
  {
    route: "/san-pham/trang-phuc-lua-satin-hoa-tiet/bo-so-mi-quan-short-hoa-tim/co-mo-va-nep-than-truoc/",
    section: "shirts-and-trousers",
    source: "ShowcasePhotoStory.html",
    labels: ["Open collar and button front on a floral silk shirt", "Cổ mở và hàng khuy trên sơ mi lụa hoa tím"],
    title: "Open-Collar Purple Floral Silk Satin Shirt | S.T Tailor",
    description: "See the open collar, dark buttons and placement of the purple floral print on a finished mulberry silk satin shirt by S.T Tailor in Ho Chi Minh City.",
    summary: [
      "A wide, open collar frames the front of this short-sleeve shirt in purple floral mulberry silk satin. Small dark buttons run through the print, while another part of the pattern shows inside the neckline.",
      "Cổ mở bản rộng tạo đường nét cho thân trước chiếc sơ mi tay ngắn bằng lụa satin tơ tằm hoa tím. Hàng khuy nhỏ màu sẫm chạy trên nền hoa văn. Một phần khác của họa tiết lộ ra ở mặt trong cổ áo."
    ],
    image: photoSource("mulberry-satin-silk-purple-shirt-and-shorts"),
    imageAlt: "Open-collar purple floral silk satin shirt with dark buttons, hanging beside matching drawstring shorts | Sơ mi lụa satin hoa tím cổ mở, khuy màu sẫm, treo cạnh quần short dây rút đồng bộ",
    collections: [],
    details: [
      ["Check how much the collar opens", "Xem độ mở của cổ áo", "Leave the buttons at the neckline as you would wear them. See how the collar points sit at rest, then turn your head and lean forward. If you intend to wear the shirt open over a plain top, bring that top to the fitting so you can judge the neckline with both layers in place.", "Hãy cài khuy ở phần cổ theo cách thường mặc. Quan sát hai đầu cổ áo khi đứng thẳng, rồi quay đầu và nghiêng người ra trước. Nếu muốn mặc mở khuy bên ngoài áo trơn, hãy mang chiếc áo trơn đó đến buổi thử để xem đường cổ khi phối cả hai lớp."],
      ["Choose buttons against the actual print", "Chọn khuy trên nền hoa văn thật", "Lay the button samples on the part of the cloth that will become the front. On the photographed shirt, the dark buttons sit quietly among the purple and gold-toned areas. Check the samples under daylight and indoor light, then agree on their size and spacing before the buttonholes are made.", "Hãy đặt mẫu khuy lên phần vải sẽ dùng cho thân trước. Trên chiếc áo trong ảnh, khuy màu sẫm hòa vào các mảng tím và tông vàng. Xem mẫu dưới ánh sáng tự nhiên và đèn trong nhà, rồi chọn kích thước và khoảng cách giữa các khuy trước khi thợ may làm khuyết."],
      ["Check the button front while seated", "Kiểm tra hàng khuy khi ngồi", "Fasten the shirt as you would wear it and sit down. Pay attention to the space between buttons across the chest and waist. If the front pulls apart or twists to one side, show the tailor where it happens. Check again with the shorts if you plan to wear the pieces together.", "Hãy cài áo theo cách thường mặc rồi ngồi xuống. Quan sát phần vải giữa các khuy ở ngực và eo. Nếu nẹp bị hở hoặc lệch sang một bên, hãy chỉ cho thợ may đúng vị trí. Nếu định mặc cả bộ, hãy thử lại cùng quần short."]
    ],
    related: ["/san-pham/trang-phuc-lua-satin-hoa-tiet/bo-so-mi-quan-short-hoa-tim/", "/dich-vu/so-mi-may-do/so-mi-tay-ngan/", "/cam-nang-may-do/chon-co-ao-so-mi/", "/chon-vai-may-do/lua-satin-to-tam/", "/gallery/lua-va-trang-phuc-du-tiec/"]
  },
  {
    route: "/san-pham/trang-phuc-lua-satin-hoa-tiet/bo-so-mi-quan-short-hoa-tim/",
    section: "shirts-and-trousers",
    source: "ShowcasePurpleFloralSilkSatinShortSet.html",
    labels: ["Purple floral silk satin shirt and shorts", "Bộ sơ mi và quần short lụa satin hoa tím"],
    title: "Purple Floral Silk Satin Shirt and Shorts | S.T Tailor",
    description: "See a purple floral shirt and matching shorts in mulberry silk satin. Consider print placement, sleeve width and shorts length at a fitting.",
    summary: ["Purple flowers and gold-toned spots run across this short-sleeve shirt and matching shorts. Shown side by side on hangers, the pieces reveal how the print falls on each garment.", "Hoa tím và đốm tông vàng trải trên sơ mi tay ngắn và quần short đồng bộ. Hai món được treo cạnh nhau để thấy bố cục họa tiết trên từng món."],
    image: photoSource("mulberry-satin-silk-purple-shirt-and-shorts"),
    imageAlt: "Purple floral silk satin shirt and matching shorts on wooden hangers | Sơ mi và quần short lụa satin hoa tím đồng bộ trên hai móc gỗ"
  },
  {
    route: "/du-an/nina-campos/quan-xep-ly/",
    section: "collaborations",
    source: "ShowcaseNinaCamposPleatedTrousers.html",
    labels: ["Pleated trousers in Niña Campos’s stage suit", "Quần xếp ly trong bộ suit sân khấu của Niña Campos"],
    title: "Pleated Trousers in Niña Campos’s Stage Suit | S.T Tailor",
    description: "Compare the pale front-pleated trousers S.T Tailor made for Niña Campos in full-length portraits and in wear on stage with light trainers.",
    summary: ["Full-length portraits show the high waist, front pleats and light trainers in Niña Campos’s two-piece suit. The stage photograph gives a second view of the trouser line under coloured light.", "Ảnh chân dung toàn thân cho thấy cạp cao, ly trước và giày thể thao sáng màu trong bộ suit hai mảnh của Niña Campos. Ảnh sân khấu cho thêm một góc nhìn về dáng quần dưới ánh đèn màu."],
    image: "/media/2026/09/st-tailor-gallery-singer-feedback-two.jpg",
    imageAlt: "Niña Campos in pale pleated trousers, light trainers and an open jacket | Niña Campos mặc quần sáng xếp ly, giày thể thao sáng và áo khoác mở vạt"
  },
  {
    route: "/du-an/nina-campos/ao-khoac-san-khau/",
    section: "collaborations",
    source: "ShowcaseNinaCamposStageJacket.html",
    labels: ["The jacket in Niña Campos’s stage suit", "Áo khoác trong bộ suit sân khấu của Niña Campos"],
    title: "Niña Campos’s Tailored Stage Jacket | S.T Tailor",
    description: "See the pale jacket S.T Tailor made for singer Niña Campos over a dark top, as photographed close up and from the audience.",
    summary: ["A close portrait shows the pale jacket open over a dark top. The audience view shows which parts of the outfit remain distinct under coloured stage lighting.", "Ảnh cận cho thấy áo khoác sáng màu mở vạt ngoài áo tối. Ảnh từ phía khán giả cho thấy những phần nào của bộ đồ vẫn rõ dưới ánh đèn màu."],
    image: photoSource("nina-campos-light-lapel-group-portrait"),
    imageAlt: "Niña Campos in a pale open jacket over a dark top in a close group portrait | Niña Campos mặc áo khoác sáng mở vạt ngoài áo tối trong ảnh nhóm chụp cận"
  },
  {
    route: "/du-an/nina-campos/mau-vai-duoi-den-san-khau/",
    section: "collaborations",
    source: "ShowcaseNinaCamposStageLighting.html",
    labels: ["Niña Campos’s suit under stage lighting", "Bộ suit của Niña Campos dưới đèn sân khấu"],
    title: "Niña Campos’s Suit Under Stage Lighting | S.T Tailor",
    description: "Compare Niña Campos’s pale suit on stage and by the staircase. See how to test cloth against a stage backdrop and photograph swatches under the same lighting.",
    summary: ["The pale cloth takes on colour under the stage lights. Compare the performance photograph with a staircase portrait, then see how to test swatches at your own venue.", "Vải sáng bắt màu dưới đèn sân khấu. So sánh ảnh biểu diễn với chân dung bên cầu thang và xem cách thử mẫu vải tại nơi bạn sẽ biểu diễn."],
    image: photoSource("nina-campos-light-suit-on-stage"),
    imageAlt: "Niña Campos holding a microphone as green and violet light falls across her pale suit | Niña Campos cầm micro khi ánh đèn xanh lục và tím chiếu lên bộ suit sáng"
  },
  {
    route: "/du-an/nina-campos/thu-do-voi-micro/",
    section: "collaborations",
    source: "ShowcaseNinaCamposMicrophoneFitting.html",
    labels: ["A stage fitting with a microphone", "Thử trang phục sân khấu với micro"],
    title: "Stage Fittings With a Microphone | Niña Campos & S.T Tailor",
    description: "Use a performance photograph from S.T Tailor’s Niña Campos collaboration to plan a stage fitting with a handheld microphone, clip-on mic or bodypack.",
    summary: ["In a performance photograph, Niña Campos holds a handheld microphone in the pale suit made for her by S.T Tailor. The image gives performers a starting point for checking sleeve reach, clip placement and pocket access with their own equipment.", "Trong một ảnh biểu diễn, Niña Campos cầm micro khi mặc bộ suit sáng màu do S.T Tailor may riêng. Từ góc nhìn đó, người biểu diễn có thể chuẩn bị thử độ thoải mái khi đưa tay, vị trí cài micro và cách dùng túi với thiết bị của mình."],
    image: photoSource(ninaCover),
    imageAlt: ninaCoverAlt.join(" | ")
  },
  {
    route: "/san-pham/tuxedo-den-ve-sam/phoi-so-mi-va-no/",
    section: "suits-and-jackets",
    source: "ShowcaseTuxedoShirtAndBowTie.html",
    labels: ["Shirt and bow tie with a shawl-lapel tuxedo", "Phối sơ mi và nơ với tuxedo ve sam"],
    title: "Shawl-Lapel Tuxedo, Dress Shirt and Bow Tie | S.T Tailor",
    description: "Compare S.T Tailor’s black shawl-lapel tuxedo and white pleated dress shirt. Check the collar, bow tie, shirt front and cuffs together at a fitting.",
    summary: ["A black shawl-lapel tuxedo and a white pleated dress shirt from the S.T Tailor archive show what stays visible at the neck and chest. Bring both layers and your accessories to check the proportions together.", "Tuxedo đen ve sam và sơ mi lễ phục trắng xếp ly trong bộ ảnh của S.T Tailor cho thấy những phần còn lộ ra ở cổ và ngực khi phối áo. Hãy mang theo cả hai lớp áo và phụ kiện để thử tỷ lệ tổng thể."],
    image: "/media/2026/09/st-tailor-gallery-duk-0012.jpg",
    imageAlt: "Three-quarter view of a black tuxedo with a satin shawl lapel and white dress shirt | Góc ba phần tư của tuxedo đen ve sam satin và sơ mi lễ phục trắng"
  },
  {
    route: "/san-pham/dam-mau-dao-theu-la/bo-cuc-hoa-tiet-theu/",
    section: "womenswear",
    source: "ShowcasePeachDressEmbroideryPlacement.html",
    labels: ["Embroidery placement on the peach dress", "Bố cục họa tiết trên đầm màu đào"],
    title: "Embroidery Placement on a Tailored Peach Dress | S.T Tailor",
    description: "See how leaf embroidery connects the neckline and skirt of S.T Tailor’s peach dress, and which details to review before placing a motif on a tailored dress.",
    summary: ["Close views of the peach dress reveal how the gold and rust leaves draw the eye from the neckline toward the skirt. Try the proposed motif on the garment before settling its position.", "Ảnh cận đầm màu đào cho thấy lá thêu tông vàng và nâu gạch dẫn ánh nhìn từ đường cổ xuống thân váy. Hãy ướm họa tiết lên trang phục trước khi chốt vị trí."],
    image: photoSource("peach-dress-neckline-embroidery"),
    imageAlt: "Gold and rust leaf embroidery below the rounded neckline of a peach dress | Lá thêu tông vàng và nâu gạch bên dưới đường cổ tròn của đầm màu đào"
  },
  {
    route: "/du-an/nina-campos/chuan-bi-trang-phuc-truoc-gio-dien/",
    section: "collaborations",
    source: "ShowcaseNinaCamposStagewearPreparation.html",
    labels: ["Preparing a tailored suit before a performance", "Chuẩn bị suit may đo trước giờ diễn"],
    title: "Preparing a Stage Suit Before a Performance | S.T Tailor",
    description: "Use S.T Tailor’s Niña Campos collaboration as an example for preparing a tailored stage suit, from transport and soundcheck to final wardrobe checks.",
    summary: ["Niña Campos wears a pale two-piece suit over a dark top in the performance photographs. Use the visible layers and accessories as a starting point for planning your own wardrobe before a show.", "Trong ảnh biểu diễn, Niña Campos mặc suit hai mảnh sáng màu bên ngoài áo tối. Cách phối các lớp và phụ kiện trong ảnh là gợi ý để bạn chuẩn bị trang phục cho buổi diễn của mình."],
    image: photoSource("nina-campos-light-suit-stage-group"),
    imageAlt: "Niña Campos in a pale suit and dark top between two people on stage | Niña Campos mặc suit sáng và áo tối, đứng giữa hai người trên sân khấu"
  },
  {
    route: "/du-an/nina-campos/chon-lai-quan-voi-hai-doi-giay/",
    section: "collaborations",
    source: "ShowcaseNinaCamposTwoShoeHeights.html",
    labels: ["One stage suit, two shoe heights", "Một bộ suit sân khấu và hai kiểu giày"],
    title: "Niña Campos’s Stage Trousers With Trainers and Heels | S.T Tailor",
    description: "Compare Niña Campos’s pale stage trousers with light trainers and open-toe heels. Learn how to select one trouser length for two shoe profiles.",
    summary: ["Niña Campos wore light trainers in the staircase portrait and open-toe heels in the stage group photograph. The two views of the pale suit we made for her show why it helps to bring both pairs to a fitting.", "Niña Campos mang giày thể thao sáng màu trong ảnh bên cầu thang và giày cao gót hở mũi trong ảnh nhóm trên sân khấu. Hai góc nhìn của bộ suit sáng do S.T Tailor thực hiện cho thấy vì sao nên mang cả hai đôi giày đến buổi thử."],
    image: photoSource(ninaGroupPortrait),
    imageAlt: ninaGroupPortraitAlt.join(" | ")
  },
  {
    route: "/san-pham/suit-ba-manh-xam-bac/ao-khoac/",
    section: "suits-and-jackets",
    source: "ShowcaseSilverGreySuitJacket.html",
    labels: ["Jacket from the silver-grey three-piece suit", "Áo khoác trong bộ suit ba mảnh xám bạc"],
    title: "Silver-Grey Three-Piece Suit Jacket | S.T Tailor",
    description: "See the silver-grey notch-lapel jacket worn with its waistcoat and trousers, and see how to check the button stance, sleeve and waistcoat at a fitting.",
    summary: ["Worn over the matching waistcoat, the jacket frames a pale blue shirt. Front and rear views show how the hem, sleeve and jacket opening sit on the body.", "Áo khoác mặc ngoài ghi-lê đồng bộ, để lộ sơ mi xanh nhạt ở thân trước. Ảnh trước và sau cho thấy lai, tay áo và khoảng mở giữa hai vạt khi mặc."],
    image: photoSource("silver-grey-three-piece-front"),
    imageAlt: "Silver-grey notch-lapel jacket worn over a matching waistcoat and a pale blue shirt | Áo khoác xám bạc ve chữ K mặc ngoài ghi-lê đồng bộ và sơ mi xanh nhạt"
  },
  {
    route: "/du-an/thu-than-sau-ao-suit/",
    section: "fittings",
    source: "ShowcaseJacketBackFitting.html",
    labels: ["Checking a suit from behind", "Kiểm tra phom suit từ phía sau"],
    title: "Checking a Suit From Behind | S.T Tailor Fitting Study",
    description: "Compare rear views of deep green, silver-grey and navy suits at S.T Tailor. See how the collar, jacket hem and trousers sit from behind.",
    summary: ["Three S.T Tailor photographs show how the collar, hem and trousers read from behind, from a deep green showroom fitting to a finished navy formal look.", "Ba bức ảnh của S.T Tailor ghi lại chân cổ áo, đường lai và dáng quần nhìn từ phía sau, từ buổi thử suit xanh lá đậm đến bộ lễ phục navy hoàn thiện."],
    image: photoSource("deep-green-suit-fitting-back"),
    imageAlt: "Rear view of a client in a deep green suit facing the showroom mirror | Khách mặc suit xanh lá đậm, nhìn từ phía sau khi đứng trước gương"
  },
  {
    route: "/san-pham/quan-tay-xam-bac/",
    section: "shirts-and-trousers",
    source: "ShowcaseSilverGreyTrousers.html",
    labels: ["Silver-grey suit trousers", "Quần tây xám bạc"],
    title: "Silver-Grey Trousers From a Three-Piece Suit | S.T Tailor",
    description: "See the pressed crease and drape of S.T Tailor’s silver-grey trousers up close and on the wearer with the matching jacket and waistcoat.",
    summary: ["The crease in these silver-grey trousers catches the light along the front of the leg. A close-up of the cloth and two photographs of the client wearing the three-piece suit show the same trousers at different scales.", "Đường ly ép nổi rõ trên nền vải xám bạc ở thân trước ống quần. Ảnh cận chất vải và hai ảnh khách mặc bộ suit ba mảnh cho thấy dáng quần từ từng nếp vải đến tổng thể."],
    image: photoSource("silver-grey-three-piece-trouser-drape"),
    imageAlt: "Close-up of a silver-grey trouser leg with a pressed crease and shallow folds | Cận cảnh ống quần xám bạc với đường ly ép và những nếp gấp nhẹ"
  },
  {
    route: "/du-an/phoi-khan-tui-nguc/",
    section: "craft-and-style",
    source: "ShowcasePocketSquareFitting.html",
    labels: ["Pocket squares at the fitting", "Phối khăn túi ngực khi thử suit"],
    title: "Pocket Squares at a Suit Fitting | S.T Tailor",
    description: "Compare a low white fold with a gold pocket square on navy and grey jackets. See how S.T Tailor adjusts the fold with the shirt and tie in place.",
    summary: ["A client’s white pocket square shows as a narrow strip beside his striped tie. In the showroom, a gold square opens into points against a dark jacket. The photographs show how much a few centimetres of cloth can change the front of a suit.", "Khách phối một đường khăn trắng mảnh với cà vạt sọc. Trong ảnh tại nhà may, khăn vàng xếp thành những chóp nhỏ trên nền áo tối. Chỉ cần thay đổi phần khăn lộ ra trên miệng túi, diện mạo bộ suit đã khác."],
    image: photoSource("placing-a-gold-pocket-square"),
    imageAlt: "A hand adjusting the gold edge of a pocket square in a grey jacket’s breast pocket | Bàn tay chỉnh mép khăn vàng ở túi ngực áo khoác xám"
  },
  {
    route: "/du-an/thu-mang-set-voi-tay-ao-khoac/",
    section: "fittings",
    source: "ShowcaseCuffsAtFitting.html",
    labels: ["Fitting shirt cuffs with a jacket", "Thử măng sét sơ mi với tay áo khoác"],
    title: "Fit Shirt Cuffs With a Suit Jacket | S.T Tailor",
    description: "See how to check shirt cuffs and suit sleeves together, then fit them with a watch or cufflinks before the tailor finishes the jacket sleeves.",
    summary: ["A navy-suit portrait shows the cuffs with an arm bent. Bring your shirt, jacket and any wrist accessories to see how the sleeves sit both at rest and in motion.", "Ảnh mặc suit navy cho thấy măng sét khi gập tay. Hãy mang sơ mi, áo khoác và phụ kiện cổ tay để kiểm tra dáng tay áo khi đứng yên và lúc cử động."],
    image: photoSource("navy-single-breasted-suit-cuff"),
    imageAlt: "A client in a navy suit lifts one forearm and reaches across to his cuff | Khách mặc suit navy nâng một cẳng tay và đưa tay còn lại về phía măng sét"
  },
  {
    route: "/san-pham/ao-khoac-xam-lot-hoa-van/",
    section: "suits-and-jackets",
    source: "ShowcaseGreyTonalLiningJacket.html",
    labels: ["Grey jacket with tonal patterned lining", "Áo khoác xám lót hoa văn đồng tông"],
    title: "Grey Tailored Jacket With Tonal Patterned Lining | S.T Tailor",
    description: "See a grey tailored jacket in S.T Tailor’s archive, with a white shirt and gold pocket square outside and a tonal patterned lining inside.",
    summary: ["A grey jacket over a white shirt with a gold pocket square. The inside view shows a silver-grey scroll pattern, an inside pocket and a plain facing.", "Áo khoác xám phối sơ mi trắng và khăn túi ngực vàng. Ảnh mặt trong cho thấy hoa văn uốn lượn xám bạc, túi trong và phần nẹp trơn."],
    image: "/media/2026/09/st-tailor-archive-grey-double-breasted-suit.jpg",
    imageAlt: "Grey tailored jacket on a dress form with a white shirt and a gold pocket square | Áo khoác xám trên ma-nơ-canh phối sơ mi trắng và khăn túi ngực vàng"
  },
  {
    route: "/du-an/thu-tui-trong-ao-khoac/",
    section: "fittings",
    source: "ShowcaseInsidePocketFitting.html",
    labels: ["Fitting the inside pockets of a jacket", "Thử túi trong áo khoác may đo"],
    title: "How to Fit Inside Jacket Pockets | S.T Tailor",
    description: "Compare two finished S.T Tailor jacket interiors and see how to place an inside pocket for a phone or cardholder without pulling the jacket front.",
    summary: ["Two finished jacket interiors show how pocket height, opening and closure can vary. Use the items you carry to check access and drape at the fitting.", "Hai mặt trong áo khoác đã hoàn thiện cho thấy vị trí, miệng túi và cách đóng túi có thể khác nhau. Hãy mang theo vật dụng thường dùng để thử thao tác và quan sát dáng áo."],
    image: photoSource("inside-pocket-with-gold-patterned-trim"),
    imageAlt: "Fingers opening a dark jacket’s inside pocket at its gold-patterned edge | Ngón tay mở túi trong áo khoác tối màu ở mép viền hoa văn vàng"
  },
  {
    route: "/du-an/thu-lai-quan-voi-giay/",
    section: "fittings",
    source: "ShowcaseTrouserAndShoeFitting.html",
    labels: ["Fitting trouser hems with your shoes", "Thử lai quần tây với giày"],
    title: "Fitting Trouser Hems With Dress Shoes and Trainers | S.T Tailor",
    description: "Compare trouser hems above lace-ups and trainers in three S.T Tailor photographs, and see what to test before asking the tailor to finish the hem.",
    summary: ["A turned-up hem above brown lace-ups, a navy suit in profile and Niña Campos’s light trainers show how trouser hems meet shoes in three finished looks.", "Lai lật trên giày buộc dây nâu, ảnh suit navy chụp nghiêng và giày thể thao sáng của Niña Campos cho thấy lai quần tiếp giáp giày ra sao trong ba cách phối."],
    image: "/media/2026/09/st-tailor-archive-founder-one.jpeg",
    imageAlt: "A measuring tape beside turned-up trousers and brown leather lace-ups | Thước dây cạnh quần lai lật và đôi giày da nâu buộc dây"
  },
  {
    route: "/du-an/nina-campos/phoi-trang-phuc-bieu-dien-theo-nhom/",
    section: "client-work",
    source: "ShowcaseNinaCamposGroupWardrobe.html",
    labels: ["Coordinating outfits for a group performance", "Phối trang phục cho nhóm biểu diễn"],
    title: "Coordinating Group Stagewear | Niña Campos & S.T Tailor",
    description: "Use two views from S.T Tailor’s Niña Campos collaboration to plan a group’s palette, fit checks and photographs for a shared stage.",
    summary: ["A wide view shows Niña Campos’s pale S.T Tailor suit beside another performer. A closer group portrait shows how its dark inner layer relates to the tones around it. Use both distances when planning outfits for a performance group.", "Ảnh góc rộng ghi lại bộ suit sáng màu S.T Tailor may cho Niña Campos khi cô đứng cạnh một người biểu diễn khác. Ảnh nhóm chụp gần cho thấy áo tối bên trong hài hòa ra sao với những tông màu xung quanh. Có thể dùng cả hai khoảng cách khi lên phương án phối đồ cho nhóm biểu diễn."],
    image: photoSource("nina-campos-performance-audience-view"),
    imageAlt: "Audience view of Niña Campos in a pale suit beside another performer against a multicoloured stage backdrop | Góc nhìn từ khán giả cho thấy Niña Campos mặc suit sáng cạnh một người biểu diễn khác trước phông sân khấu nhiều màu"
  },
  {
    route: "/san-pham/bo-lua-satin-hoa-tim/bo-tri-hoa-tiet-khi-cat/",
    section: "shirts-and-trousers",
    source: "ShowcaseSilkSatinPrintPlacement.html",
    labels: ["Placing a large floral print on silk satin", "Bố trí hoa văn khổ lớn khi cắt lụa satin"],
    title: "Large Floral Print Placement on Silk Satin | S.T Tailor",
    description: "Compare two S.T Tailor garments in purple floral silk satin and plan the placement of large motifs around a jacket zip, shirt placket and trouser seams.",
    summary: ["The same purple floral print appears on a zip-front jacket and trousers and on a short-sleeve shirt with shorts. The two sets show how an opening, a change in length or an area of plain cloth can change the composition.", "Cùng một họa tiết hoa tím xuất hiện trên bộ áo khoác khóa kéo và quần dài cũng như bộ sơ mi tay ngắn và quần short. Hai bộ cho thấy mép mở, chiều dài trang phục và những mảng vải trơn có thể làm bố cục thay đổi thế nào."],
    image: photoSource("mulberry-satin-silk-purple-jacket-and-trousers"),
    imageAlt: "Large purple flowers on a silk satin jacket and trousers with a solid purple layer visible through the open zip | Hoa tím khổ lớn trên áo khoác và quần lụa satin, giữa hai mép khóa kéo là lớp áo tím trơn"
  },
  {
    route: "/du-an/thu-vien-vai/phoi-len-y-va-lua-viet/",
    section: "craft-and-style",
    source: "ShowcaseItalianWoolAndVietnameseSilk.html",
    labels: ["Pairing Italian wool and Vietnamese silk", "Phối vải len Ý với lụa Việt Nam"],
    title: "Pairing Italian Wool and Vietnamese Silk | S.T Tailor",
    description: "Plan a wool jacket with a Vietnamese silk layer at S.T Tailor in Ho Chi Minh City. Compare Vitale Barberis Canonico swatches, colour and fit.",
    summary: ["A wool jacket can give an outfit a defined shoulder while a Vietnamese silk blouse or top adds movement near the neckline. At our Ho Chi Minh City showroom, compare the silk you plan to wear with selected suiting swatches from Vitale Barberis Canonico.", "Áo khoác len tạo đường vai rõ nét, còn sơ mi hoặc áo kiểu bằng lụa Việt Nam tạo độ rủ mềm quanh cổ. Tại nhà may ở TP. Hồ Chí Minh, bạn có thể đặt mẫu lụa dự định mặc cạnh các mẫu vải suit chọn lọc của Vitale Barberis Canonico để so sánh."],
    image: "/media/2026/09/st-tailor-gallery-canonico-cloth-books.jpg",
    imageAlt: "Open Vitale Barberis Canonico cloth book with pale and charcoal suiting swatches at S.T Tailor | Sổ vải Vitale Barberis Canonico mở tại S.T Tailor, để lộ mẫu vải suit màu sáng và xám than"
  },
  {
    route: "/san-pham/ao-khoac-sang-lot-in-hoa-tiet/",
    section: "suits-and-jackets",
    source: "ShowcaseLightJacketPrintedLining.html",
    labels: ["Pale jacket with a printed lining", "Áo khoác sáng với lót in họa tiết"],
    title: "Pale Tailored Jacket with a Printed Lining | S.T Tailor",
    description: "See a pale S.T Tailor jacket with dark buttons and a rust-toned printed lining. Compare the cloth, print and inside finish before ordering a jacket.",
    summary: ["A pale jacket with dark buttons opens to reveal a large print in rust, ochre and black. Two photographs from our showroom show how the lining changes the character of the jacket when it is taken off or worn open.", "Chiếc áo khoác sáng màu với khuy tối để lộ lớp lót in họa tiết khổ lớn tông đỏ gạch, vàng đất và đen. Hai ảnh tại nhà may cho thấy lớp lót tạo điểm nhấn ra sao khi mở vạt hoặc cởi áo."],
    image: photoSource("light-jacket-bold-printed-lining"),
    imageAlt: "Pale tailored jacket laid open to show a large rust, ochre and black print across its lining | Áo khoác may đo sáng màu trải mở, để lộ họa tiết in khổ lớn tông đỏ gạch, vàng đất và đen ở mặt lót"
  },
  {
    route: "/san-pham/quan-tay-toi-mau/dai-chinh-cap/",
    section: "shirts-and-trousers",
    source: "ShowcaseTrouserSideAdjuster.html",
    labels: ["Side adjuster on dark tailored trousers", "Đai chỉnh cạp bên hông quần tây tối màu"],
    title: "Trouser Side Adjuster and Waistband Detail | S.T Tailor",
    description: "See the side adjuster, waistband and pressed crease of dark S.T Tailor trousers. Learn when to choose side adjusters and how to test the fit.",
    summary: ["A small metal buckle at the side of the waistband adjusts the fit of this dark tailored pair. The folded view shows how the tab sits near the pocket and above the pressed crease.", "Khóa kim loại nhỏ bên hông cạp giúp chỉnh độ ôm của chiếc quần tây tối màu này. Ảnh quần gấp cho thấy vị trí đai gần túi và phía trên đường ly là."],
    image: photoSource("dark-tailored-trousers-folded-front"),
    imageAlt: "Folded dark trousers with a metal side adjuster, a visible pocket and a pressed front crease | Quần tây tối màu gấp gọn, thấy khóa chỉnh cạp bên hông, túi và đường ly là phía trước"
  },
  {
    route: "/du-an/nina-campos/ghi-chu-trang-phuc-cho-ekip/",
    section: "collaborations",
    source: "ShowcaseNinaCamposWardrobeNotes.html",
    labels: ["Fitting notes to share with a wardrobe team", "Ghi chú thử đồ cho ê-kíp phục trang"],
    title: "Wardrobe Notes for a Stage Suit | Niña Campos & S.T Tailor",
    description: "Use the stage and close-up photographs of Niña Campos’s light suit to plan a wardrobe fitting brief for a performer, stylist and sound team.",
    summary: ["The audience view of Niña Campos’s light suit shows the overall line. A close group portrait shows the jacket opening over a dark top. Use both scales to brief the people helping with your own stage clothes.", "Góc nhìn từ khán giả cho thấy dáng tổng thể bộ suit sáng màu của Niña Campos. Ảnh nhóm chụp gần cho thấy khoảng mở của áo khoác trên nền áo tối. Hai cự ly ảnh là gợi ý để trao đổi với ê-kíp chuẩn bị trang phục sân khấu của bạn."],
    image: photoSource("nina-campos-light-lapel-group-portrait"),
    imageAlt: "Niña Campos in the centre of a group portrait wearing an open pale jacket over a dark top | Niña Campos ở giữa ảnh nhóm, mặc áo khoác sáng mở vạt ngoài áo tối màu"
  },
  {
    route: "/du-an/nina-campos/thay-lop-ao-giua-cac-tiet-muc/",
    section: "collaborations",
    source: "ShowcaseNinaCamposStageLayers.html",
    labels: ["Changing stage layers between sets", "Thay lớp áo giữa các tiết mục"],
    title: "Changing Stage Layers Between Sets | Niña Campos & S.T Tailor",
    description: "See how Niña Campos’s pale jacket frames a dark top, then plan how to add, remove and refit a stage layer during a short break.",
    summary: ["In this stage portrait from our collaboration, Niña Campos wears an open pale jacket over a dark top with matching pale trousers. The combination is a reference for planning an outer layer that can come on or off between sets.", "Trong ảnh chụp trên sân khấu của dự án, Niña Campos mặc áo khoác sáng mở vạt ngoài áo tối, phối cùng quần sáng đồng bộ. Cách phối này là gợi ý khi chọn lớp áo ngoài có thể mặc vào hoặc cởi ra giữa các tiết mục."],
    image: photoSource("nina-campos-light-suit-stage-group"),
    imageAlt: "Niña Campos standing between two people on stage in an open pale jacket, matching trousers and a dark top | Niña Campos đứng giữa hai người trên sân khấu, mặc áo khoác sáng mở vạt, quần đồng bộ và áo trong tối màu"
  },
  {
    route: "/san-pham/quan-tay-toi-mau/khoa-cai-cap-va-cua-quan/",
    section: "shirts-and-trousers",
    source: "ShowcaseDarkTrouserFastening.html",
    labels: ["Waistband fastening and fly on dark tailored trousers", "Khóa cài cạp và cửa quần tây tối màu"],
    title: "Waistband Fastening on Dark Tailored Trousers | S.T Tailor",
    description: "Inspect the open waistband of S.T Tailor’s dark tailored trousers and learn how to check the fastening, fly and front line while standing and sitting.",
    summary: ["The dark trousers are photographed with the waistband open, so the inside facing and the fastening can be examined together. At a fitting, check how the closure sits over the shirt you intend to wear.", "Quần tây tối màu được chụp khi mở cạp để thấy nẹp trong và phần cài. Khi thử, hãy sơ vin chiếc áo bạn dự định mặc cùng để xem cạp và cửa quần nằm thế nào."],
    image: photoSource("dark-trousers-waistband-open"),
    imageAlt: "Dark tailored trousers laid flat with the waistband open to show the inside facing and front fastening | Quần tây tối màu trải phẳng, mở cạp để thấy nẹp trong và phần cài phía trước"
  },
  ...photoStoryPages,
  ...archiveStudies
].map((entry) => {
  const alternate = listingThumbnails.get(entry.route);
  return alternate ? { ...entry, thumbnail: photoSource(alternate) } : entry;
});

export const showcasePages = [...showcaseHubs, ...showcaseEntries];

// Aim for two full rows between matching covers on the three-column listing.
// Small, single-commission sections can have fewer distinct views.
const thumbnailSpacing = 6;

const navyFormalPortrait = "/media/2026/09/st-tailor-gallery-navy-formal-front.jpg";
const doubleBreastedLook = "/media/2026/09/st-tailor-gallery-beige-double-breasted-suit.png";
const similarThumbnailKeys = new Map([
  ["/media/2026/12/st-tailor-plum-stand-collar-shirt-front.webp", "/media/2026/12/st-tailor-copper-stand-collar-shirt-front.webp"],
  ["/media/2026/12/st-tailor-charcoal-suit-and-tie-behind-the-camera.webp", "/media/2026/12/st-tailor-two-friends-smile-for-a-seated-suit-portrait.webp"],
  ["/media/2026/12/st-tailor-white-garment-on-stand.webp", "/media/2026/12/st-tailor-navy-jacket-beside-ivory-outfit.webp"],
  ["/media/2026/09/st-tailor-archive-navy-formal-profile.jpg", navyFormalPortrait],
  ["/media/2026/09/st-tailor-archive-navy-formal-back.jpg", navyFormalPortrait],
  ["/media/2026/09/st-tailor-gallery-gray-double-breasted-suit.png", doubleBreastedLook],
  ["/media/2026/09/st-tailor-gallery-navy-suit-mannequin.png", doubleBreastedLook],
  ["/media/2026/09/st-tailor-floral-dinner-jacket-texture.jpg", "/media/2026/09/st-tailor-floral-dinner-jacket-showroom.png"],
  ["/media/2026/09/st-tailor-archive-womens-suit-window.jpg", "/media/2026/09/st-tailor-gallery-womenswear-window-frame.jpg"],
  ["/media/2026/11/st-tailor-ivory-point-collar-shirt-front.jpg", photoSource("white-spread-collar-shirt-front")],
  ["/media/2026/09/st-tailor-gallery-international-client-two.jpg", "/media/2026/09/st-tailor-gallery-international-client-one.jpg"],
  ["/media/2026/09/st-tailor-gallery-client-charcoal-suit.jpg", photoSource("thai-grey-jacket-three-quarter")],
  [photoSource("plum-blazer-full-length-cuff-check"), photoSource("plum-blazer-side-view-in-showroom-chair")],
  [photoSource("thai-grey-jacket-seated"), photoSource("thai-grey-jacket-standing-profile")],
  [photoSource("deep-green-suit-straight-rear-fitting"), photoSource("deep-green-suit-fitting-angle")],
  [photoSource("dark-trousers-waistband-open"), photoSource("dark-tailored-trousers-folded-front")],
  ["/media/2026/12/st-tailor-teal-patterned-shirt-three-quarter.webp", "/media/2026/12/st-tailor-teal-patterned-shirt-front.webp"]
]);

export function showcaseThumbnailKey(image) {
  return similarThumbnailKeys.get(image) ?? image;
}

function separateNearbyThumbnails(entries, previousThumbnails) {
  const remaining = entries.map((entry) => ({ entry, thumbnail: showcaseThumbnailKey(entry.thumbnail ?? entry.image) }));
  const counts = new Map();
  for (const { thumbnail } of remaining) counts.set(thumbnail, (counts.get(thumbnail) ?? 0) + 1);

  // Separate repeat images and closely matched views across the three grid widths.
  const recentThumbnails = [...previousThumbnails];
  const canPlace = (thumbnail) => !recentThumbnails.includes(thumbnail);
  const ordered = [];
  while (remaining.length) {
    // Reserve one finishing slot for each equally frequent cover. If three
    // covers occur twice, all three need room to repeat after six other cards.
    const maxCount = Math.max(...counts.values());
    const tied = maxCount > 1 ? [...counts].filter(([, count]) => count === maxCount) : [];
    const slotsNeeded = (maxCount - 1) * (thumbnailSpacing + 1) + tied.length;
    const requiredThumbnail = slotsNeeded >= remaining.length
      ? tied.find(([thumbnail]) => canPlace(thumbnail))?.[0] : undefined;
    let nextIndex = remaining.findIndex(({ thumbnail }) => requiredThumbnail === undefined ? canPlace(thumbnail) : thumbnail === requiredThumbnail);
    if (nextIndex === -1) {
      const leastRecentThumbnail = recentThumbnails.find((thumbnail, index) => recentThumbnails.lastIndexOf(thumbnail) === index && counts.get(thumbnail) > 0);
      nextIndex = remaining.findIndex(({ thumbnail }) => thumbnail === leastRecentThumbnail);
    }
    const [{ entry, thumbnail }] = remaining.splice(nextIndex, 1);
    ordered.push(entry);
    counts.set(thumbnail, counts.get(thumbnail) - 1);
    if (recentThumbnails.push(thumbnail) > thumbnailSpacing) recentThumbnails.shift();
  }
  return ordered;
}

export function showcaseItemsFor(hubRoute) {
  const entries = showcaseEntries.filter(({ route }) => route.startsWith(hubRoute));
  const sections = showcaseHubs.find(({ route }) => route === hubRoute)?.sections;
  if (!sections) return entries;

  const ordered = [];
  for (const { id } of sections) {
    // Let visitors see each garment or commission before opening its individual studies.
    const group = entries.filter(({ section }) => section === id)
      .sort((first, second) => first.route.split("/").length - second.route.split("/").length);
    const previousThumbnails = ordered.slice(-thumbnailSpacing).map(({ thumbnail, image }) => showcaseThumbnailKey(thumbnail ?? image));
    ordered.push(...separateNearbyThumbnails(group, previousThumbnails));
  }
  return ordered;
}
