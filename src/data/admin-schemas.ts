/**
 * ============================================================================
 *  ADMIN SCHEMAS — นิยามฟอร์มของแต่ละชนิดข้อมูลที่แก้ได้จากหน้า Admin
 * ============================================================================
 */

export type FieldType =
  | "text"
  | "textarea"
  | "image"
  | "select"
  | "date"
  | "number"
  | "toggle";

export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
  options?: { value: string; label: string }[];
  placeholder?: string;
  hint?: string;
  required?: boolean;
  /** แสดงเต็มบรรทัด */
  full?: boolean;
  /** คำอธิบายเพิ่มเติมสำหรับช่อง toggle */
  toggleHint?: string;
}

export const memberFields: FieldDef[] = [
  {
    key: "realName",
    label: "ชื่อจริง *",
    type: "text",
    required: true,
    placeholder: "เช่น สมชาย ใจดี",
  },
  {
    key: "inGameName",
    label: "ชื่อเล่น / In-game name",
    type: "text",
    placeholder: "เช่น PPS_IGN_01",
  },
  {
    key: "role",
    label: "ตำแหน่ง",
    type: "text",
    placeholder: "เช่น นักกีฬา / Player — Mid",
  },
  {
    key: "category",
    label: "หมวดหมู่ *",
    type: "select",
    required: true,
    options: [
      { value: "rov", label: "ทีม RoV" },
      { value: "freefire", label: "ทีม Free Fire" },
    ],
  },
  {
    key: "game",
    label: "สายเกม",
    type: "select",
    options: [
      { value: "rov", label: "RoV" },
      { value: "freefire", label: "Free Fire" },
    ],
    hint: "ใส่เฉพาะนักกีฬา / โค้ช / ผู้จัดการทีม",
  },
  {
    key: "bio",
    label: "แนะนำตัวสั้น ๆ",
    type: "textarea",
    full: true,
    placeholder: "ประวัติย่อ / จุดเด่น",
  },
  {
    key: "image",
    label: "พาธรูปโปรไฟล์",
    type: "image",
    full: true,
    placeholder: "/images/members/rov-player-02.jpg",
    hint: "วางไฟล์ไว้ที่ public/images/members/ แล้วใส่ชื่อไฟล์",
  },

  /* ------------------------- Player Profile ------------------------- */
  {
    key: "nickname",
    label: "ชื่อเล่น",
    type: "text",
    placeholder: "เช่น เตี๋ย",
  },
  {
    key: "rosterType",
    label: "ประเภทผู้เล่นในทีม",
    type: "select",
    options: [
      { value: "starter", label: "ผู้เล่นตัวจริง" },
      { value: "substitute", label: "ผู้เล่นตัวสำรอง" },
      { value: "coach", label: "โค้ช" },
      { value: "manager", label: "ผู้จัดการทีม" },
    ],
  },
  {
    key: "age",
    label: "อายุ (ปี)",
    type: "number",
    placeholder: "17",
  },
  {
    key: "grade",
    label: "ระดับชั้น",
    type: "text",
    placeholder: "เช่น ม.6",
  },
  {
    key: "instagram",
    label: "Instagram",
    type: "text",
    placeholder: "ppsesport.official หรือ https://instagram.com/...",
  },

  /* --------------------------- การเผยแพร่ --------------------------- */
  {
    key: "publish",
    label: "เผยแพร่โปรไฟล์นี้",
    type: "toggle",
    full: true,
    toggleHint: "ปิดไว้ = หน้าโปรไฟล์จะไม่แสดงข้อมูลส่วนตัวบนเว็บไซต์",
  },
  {
    key: "showAge",
    label: "แสดงอายุ",
    type: "toggle",
    toggleHint: "แสดงเฉพาะเมื่อกรอกอายุและเปิดสวิตช์นี้",
  },
  {
    key: "showGrade",
    label: "แสดงระดับชั้น",
    type: "toggle",
    toggleHint: "แสดงเฉพาะเมื่อกรอกระดับชั้นและเปิดสวิตช์นี้",
  },
  {
    key: "showInstagram",
    label: "แสดง Instagram",
    type: "toggle",
    toggleHint: "แสดงเฉพาะเมื่อกรอก Instagram และเปิดสวิตช์นี้",
  },
];

export const achievementFields: FieldDef[] = [
  {
    key: "tournament",
    label: "ชื่อรายการแข่งขัน *",
    type: "text",
    required: true,
    full: true,
    placeholder: "เช่น รายการชิงภาคปี 2568",
  },
  {
    key: "game",
    label: "เกม *",
    type: "select",
    required: true,
    options: [
      { value: "rov", label: "RoV" },
      { value: "freefire", label: "Free Fire" },
    ],
  },
  {
    key: "rank",
    label: "ผลการแข่งขัน *",
    type: "text",
    required: true,
    placeholder: "เช่น จบอันดับ 1 — คว้าแชมป์ / เข้ารอบ 16 ทีมสุดท้าย",
    hint: "เขียนให้บอกผลลัพธ์ก่อน ตามด้วยรางวัลหรืออันดับ",
  },
  {
    key: "tier",
    label: "ประเภทผลลัพธ์ *",
    type: "select",
    required: true,
    options: [
      /* อันดับ / ถ้วย */
      { value: "champion", label: "แชมป์" },
      { value: "runner-up", label: "รองชนะเลิศ" },
      { value: "runner-up-2", label: "รองชนะเลิศอันดับ 2" },
      { value: "third", label: "จบอันดับ 3-4" },
      { value: "fourth", label: "อันดับ 4" },
      { value: "top3", label: "อันดับ 3" },
      { value: "top4", label: "ติด 4 อันดับแรก" },
      { value: "top5", label: "ติด 5 อันดับแรก" },
      { value: "top6", label: "ติด 6 อันดับแรก" },
      /* รอบการแข่งขัน */
      { value: "top8", label: "เข้ารอบ 8 ทีมสุดท้าย" },
      { value: "top10", label: "ติด 10 อันดับแรก" },
      { value: "top12", label: "ติด 12 อันดับแรก" },
      { value: "top16", label: "เข้ารอบ 16 ทีมสุดท้าย" },
      { value: "top32", label: "เข้ารอบ 32 ทีมสุดท้าย" },
      { value: "top64", label: "เข้ารอบ 64 ทีมสุดท้าย" },
      { value: "grand-final", label: "เข้ารอบชิงชนะเลิศ" },
      { value: "semifinal", label: "เข้ารอบรองชนะเลิศ" },
      { value: "group-stage", label: "ผ่านเข้ารอบแบ่งกลุ่ม" },
      { value: "playoff", label: "ผ่านเข้ารอบเพลย์ออฟ" },
      { value: "qualified", label: "ผ่านเข้ารอบ" },
      { value: "participated", label: "เข้าร่วมการแข่งขัน" },
      /* รางวัลพิเศษ */
      { value: "mvp", label: "รางวัล MVP" },
      { value: "best-team", label: "ทีมยอดเยี่ยม" },
      { value: "fair-play", label: "รางวัลแฟร์เพลย์" },
      { value: "special", label: "รางวัลพิเศษ" },
      { value: "other", label: "ผลลัพธ์อื่น ๆ" },
    ],
  },
  {
    key: "scope",
    label: "ระดับการแข่งขัน",
    type: "select",
    options: [
      { value: "school", label: "ระดับโรงเรียน" },
      { value: "province", label: "ระดับจังหวัด" },
      { value: "regional", label: "ระดับภาค" },
      { value: "national", label: "ระดับประเทศ" },
      { value: "international", label: "ระดับนานาชาติ" },
    ],
  },
  {
    key: "date",
    label: "วันที่แข่งขัน",
    type: "date",
  },
  {
    key: "teamName",
    label: "ชื่อทีมที่เข้าร่วม",
    type: "text",
    placeholder: "เช่น PPS ROV",
  },
  {
    key: "note",
    label: "หมายเหตุ",
    type: "textarea",
    full: true,
  },
];
