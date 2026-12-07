// Pair each Gallery photo with the reviewed, metadata-stripped download.
// Pin the reviewed bytes so a camera original cannot replace a published archive.
const approvedOriginals = [
  {
    photo: "/media/2026/11/st-tailor-light-grey-notch-lapel-jacket-front-pocket-detail.webp",
    original: "/media/sources/2026/11/IMG_2352.heic",
    sha256: "38e23d8c806d98efee576fdb67a6c81fea1a5a1b4c5e4356a040346d1708984f"
  },
  {
    photo: "/media/2026/11/st-tailor-light-grey-notch-lapel-suit-with-trousers.webp",
    original: "/media/sources/2026/11/IMG_2355.heic",
    sha256: "879691720c80ef92584c359439058076287e58868e765d5e6f045d634bb47c3d"
  },
  {
    photo: "/media/2026/11/st-tailor-white-stand-collar-shirt-front.webp",
    original: "/media/sources/2026/11/IMG_2366.heic",
    sha256: "e56a0850aad153a405c853eca2600b3ee803562597a5d1f953de99908c1e5b8a"
  },
  {
    photo: "/media/2026/11/st-tailor-lilac-patterned-long-sleeve-blouse.webp",
    original: "/media/sources/2026/11/IMG_2421.heic",
    sha256: "aaf6a8f51701cd4a61bd020e1e634a17734ca9a1bbcca1a194c488d07afda819"
  },
  {
    photo: "/media/2026/11/st-tailor-dark-teal-matching-set-fitting-side.webp",
    original: "/media/sources/2026/11/IMG_2443.heic",
    sha256: "4f793fbb0069f9219067d7594fada96dac3bd53f7b70f4387331babbe759fe5b"
  },
  {
    photo: "/media/2026/11/st-tailor-dark-teal-matching-set-fitting-front.webp",
    original: "/media/sources/2026/11/IMG_2445.heic",
    sha256: "07a1fd7de4153c742397c6a48d1fbcbf64c55c37ade4a2d18a7d45d54dbac26e"
  },
  {
    photo: "/media/2026/12/st-tailor-petrol-plum-shirt-front.webp",
    original: "/media/sources/2026/12/IMG_2556.heic",
    sha256: "ed6af002f276986cb3cb815f8299e5c8fbaea489655f4de87baeae93470fcf1d"
  },
  {
    photo: "/media/2026/12/st-tailor-petrol-plum-shirt-three-quarter.webp",
    original: "/media/sources/2026/12/IMG_2557.heic",
    sha256: "ffe991815021a2856c8389e494b1ea7ed4879ec2c2a6a7bfdd37417afac0719e"
  },
  {
    photo: "/media/2026/12/st-tailor-crimson-shirt-front.webp",
    original: "/media/sources/2026/12/IMG_2559.heic",
    sha256: "ec78dcca5a6abb15b7f19cbc1da3fdb7877e429672862d0fd1edb911ce6c2fe1"
  },
  {
    photo: "/media/2026/12/st-tailor-crimson-shirt-three-quarter.webp",
    original: "/media/sources/2026/12/IMG_2563.heic",
    sha256: "6f14f3c2755ffd9a55876af0ac4983ae9cfc2db2746f15ae810af2a6d46b7c29"
  },
  {
    photo: "/media/2026/12/st-tailor-crimson-shirt-on-body.webp",
    original: "/media/sources/2026/12/IMG_2569.heic",
    sha256: "b845b10ad6713e19dae3c63cf5ec69c12cc0834c5d7ee7ef0bebfe950b839bd4"
  },
  {
    photo: "/media/2026/12/st-tailor-petrol-plum-shirt-on-body.webp",
    original: "/media/sources/2026/12/IMG_2570.heic",
    sha256: "1c0aeb889a54fc6021882b889ba7b43b41d56ae3ec9d8736aa7c1c9bf1f5efdf"
  }
];

export const publicPhotoArchives = new Map(approvedOriginals.map(({ original, sha256 }) => [original, sha256]));
export const publicPhotoArchiveDownloads = new Map(approvedOriginals.map(({ photo, original }) => [photo, original]));
