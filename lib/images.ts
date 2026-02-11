/**
 * 한의원 섹션별 적절한 이미지 URL (Unsplash 무료 이미지)
 * - 로컬 /images/ 파일이 있으면 우선 사용, 없거나 다양성이 필요할 때 사용
 */
const UNSPLASH = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80`;

// 히어로: 자연 친화적인 숲속 나무 이미지
export const IMG_HERO = UNSPLASH("1448375240586-882707db888b");
// About: 클리닉 외관
export const IMG_CLINIC = "https://img.hankyung.com/photo/202507/01.41191071.1.jpg";

// 서비스별 (침/한약/부항/추나/뜸)
export const IMG_ACUPUNCTURE =
  "https://cdn.jhealthmedia.joins.com/news/photo/201908/20801_17242_0919.jpg";
export const IMG_HERBAL =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQZebNDpzdHdgp-LqqUopbFFpQxwAlGbWUIA&s";
export const IMG_CUPPING = UNSPLASH("1512290746430-3ffb4fab31bc"); // 마사지/부항 분위기
export const IMG_CHUNA = UNSPLASH("1519823551278-64ac92734fb1"); // 수기 요법
export const IMG_MOXIBUSTION = UNSPLASH("1598555773577-8a7f55242b50"); // 뜸/온열

// 의료진 3명 각각 다른 프로필
export const IMG_DOCTOR_1 = UNSPLASH("1612349316228-5942a9b489c2"); // 남성 의사
export const IMG_DOCTOR_2 = UNSPLASH("1559839734-2b71ea197ec2"); // 여성 의사
export const IMG_DOCTOR_3 = UNSPLASH("1622253692010-333f2da6031d"); // 의사
