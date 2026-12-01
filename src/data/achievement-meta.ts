import type { RankTier, TournamentScope } from "@/types";

/**
 * ============================================================================
 *  ACHIEVEMENT META — ประเภทผลการแข่งขัน / ระดับการแข่งขัน (ค่าคงที่)
 * ============================================================================
 */

export const tierMeta: Record<
  RankTier,
  { label: string; className: string; dot: string }
> = {
  /* --------------------------- อันดับ / ถ้วย --------------------------- */
  champion: {
    label: "แชมป์",
    className: "bg-[#FFF3D6] text-[#8A6200] ring-[#F0D089]",
    dot: "bg-[#E3A008]",
  },
  "runner-up": {
    label: "รองชนะเลิศ",
    className: "bg-[#EEF2F8] text-[#40536F] ring-[#C9D6E6]",
    dot: "bg-[#8FA3BD]",
  },
  "runner-up-2": {
    label: "รองชนะเลิศอันดับ 2",
    className: "bg-[#F1F3F7] text-[#5B6B80] ring-[#D7DFE9]",
    dot: "bg-[#A5B2C3]",
  },
  third: {
    label: "จบอันดับ 3-4",
    className: "bg-[#FCEBD9] text-[#9A5B23] ring-[#F1CBA4]",
    dot: "bg-[#D98B3F]",
  },
  fourth: {
    label: "อันดับ 4",
    className: "bg-[#F7EDE4] text-[#8A6246] ring-[#E6D0BC]",
    dot: "bg-[#B98A68]",
  },
  top3: {
    label: "อันดับ 3",
    className: "bg-[#EAF6FC] text-[#1B6E96] ring-[#A9DDF5]",
    dot: "bg-[#2E9BD1]",
  },
  top4: {
    label: "ติด 4 อันดับแรก",
    className: "bg-[#EAF6FC] text-[#1B6E96] ring-[#A9DDF5]",
    dot: "bg-[#2E9BD1]",
  },
  top5: {
    label: "ติด 5 อันดับแรก",
    className: "bg-[#ECF7F3] text-[#1D7A63] ring-[#B5E3D3]",
    dot: "bg-[#39A886]",
  },
  top6: {
    label: "ติด 6 อันดับแรก",
    className: "bg-[#ECF7F3] text-[#1D7A63] ring-[#B5E3D3]",
    dot: "bg-[#39A886]",
  },

  /* -------------------------- รอบการแข่งขัน -------------------------- */
  top8: {
    label: "เข้ารอบ 8 ทีมสุดท้าย",
    className: "bg-[#FDEBF4] text-[#A8447A] ring-[#F4BFD5]",
    dot: "bg-[#E07BAE]",
  },
  top10: {
    label: "ติด 10 อันดับแรก",
    className: "bg-[#FDEBF4] text-[#A8447A] ring-[#F4BFD5]",
    dot: "bg-[#E07BAE]",
  },
  top12: {
    label: "ติด 12 อันดับแรก",
    className: "bg-[#F3EDFB] text-[#6C4A9C] ring-[#DCCCF0]",
    dot: "bg-[#A17BD1]",
  },
  top16: {
    label: "เข้ารอบ 16 ทีมสุดท้าย",
    className: "bg-[#F3EDFB] text-[#6C4A9C] ring-[#DCCCF0]",
    dot: "bg-[#A17BD1]",
  },
  top32: {
    label: "เข้ารอบ 32 ทีมสุดท้าย",
    className: "bg-[#EDF0FB] text-[#4658A0] ring-[#CCD5F0]",
    dot: "bg-[#7C8ED4]",
  },
  top64: {
    label: "เข้ารอบ 64 ทีมสุดท้าย",
    className: "bg-[#EDF0FB] text-[#4658A0] ring-[#CCD5F0]",
    dot: "bg-[#7C8ED4]",
  },
  "grand-final": {
    label: "เข้ารอบชิงชนะเลิศ",
    className: "bg-[#FFF3D6] text-[#8A6200] ring-[#F0D089]",
    dot: "bg-[#E3A008]",
  },
  semifinal: {
    label: "เข้ารอบรองชนะเลิศ",
    className: "bg-[#FCEBD9] text-[#9A5B23] ring-[#F1CBA4]",
    dot: "bg-[#D98B3F]",
  },
  "group-stage": {
    label: "ผ่านเข้ารอบแบ่งกลุ่ม",
    className: "bg-[#ECF7F3] text-[#1D7A63] ring-[#B5E3D3]",
    dot: "bg-[#39A886]",
  },
  playoff: {
    label: "ผ่านเข้ารอบเพลย์ออฟ",
    className: "bg-[#EAF6FC] text-[#1B6E96] ring-[#A9DDF5]",
    dot: "bg-[#2E9BD1]",
  },
  qualified: {
    label: "ผ่านเข้ารอบ",
    className: "bg-[#F1F5F9] text-[#4A5C73] ring-[#CBD5E1]",
    dot: "bg-[#94A3B8]",
  },
  participated: {
    label: "เข้าร่วมการแข่งขัน",
    className: "bg-[#F5F6F8] text-[#657286] ring-[#E1E5EA]",
    dot: "bg-[#AAB4C0]",
  },

  /* --------------------------- รางวัลพิเศษ --------------------------- */
  mvp: {
    label: "รางวัล MVP",
    className: "bg-[#FFF3D6] text-[#8A6200] ring-[#F0D089]",
    dot: "bg-[#E3A008]",
  },
  "best-team": {
    label: "ทีมยอดเยี่ยม",
    className: "bg-[#FDEBF4] text-[#A8447A] ring-[#F4BFD5]",
    dot: "bg-[#E07BAE]",
  },
  "fair-play": {
    label: "รางวัลแฟร์เพลย์",
    className: "bg-[#ECF7F3] text-[#1D7A63] ring-[#B5E3D3]",
    dot: "bg-[#39A886]",
  },
  special: {
    label: "รางวัลพิเศษ",
    className: "bg-[#F3EDFB] text-[#6C4A9C] ring-[#DCCCF0]",
    dot: "bg-[#A17BD1]",
  },
  other: {
    label: "ผลลัพธ์อื่น ๆ",
    className: "bg-[#F5F6F8] text-[#657286] ring-[#E1E5EA]",
    dot: "bg-[#AAB4C0]",
  },
};

/** ระดับการแข่งขัน เรียงจากเล็กไปใหญ่ */
export const scopeLabel: Record<TournamentScope, string> = {
  school: "ระดับโรงเรียน",
  province: "ระดับจังหวัด",
  regional: "ระดับภาค",
  national: "ระดับประเทศ",
  international: "ระดับนานาชาติ",
};

