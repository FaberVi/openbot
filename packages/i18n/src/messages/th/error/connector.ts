import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/connector";

export const messages = {
  "error.connector.githubUnavailable": "OpenBot รุ่นนี้ไม่มี GitHub App",
  "error.connector.githubDenied": "การลงชื่อเข้าใช้ GitHub ถูกปฏิเสธ",
  "error.connector.githubCodeExpired": "รหัส GitHub หมดอายุแล้ว เชื่อมต่อ GitHub อีกครั้ง",
  "error.connector.githubDeviceFlowDisabled": "GitHub App ไม่อนุญาตให้ลงชื่อเข้าใช้ผ่านอุปกรณ์",
  "error.connector.githubClientUnknown": "GitHub ไม่รู้จัก Client ID ของ GitHub App นี้",
  "error.connector.githubUnexpected": "GitHub ส่งคำตอบที่ไม่คาดคิด: {detail}",
  "error.connector.githubUnreachable": "OpenBot เชื่อมต่อ GitHub ไม่ได้: {detail}",
  "error.connector.githubOffline":
    "OpenBot เชื่อมต่อ GitHub ไม่ได้ ตรวจสอบการเชื่อมต่ออินเทอร์เน็ตและการตั้งค่า DNS ของคอมพิวเตอร์หรือเซิร์ฟเวอร์ที่เรียกใช้ OpenBot แล้วลองอีกครั้ง",
  "error.connector.githubExpired": "การเชื่อมต่อ GitHub หมดอายุแล้ว เชื่อมต่อ GitHub อีกครั้ง",
  "error.connector.githubFileUnreadable": "อ่านไฟล์การเชื่อมต่อ GitHub ไม่ได้",
  "error.connector.githubFileTooLarge": "ไฟล์การเชื่อมต่อ GitHub มีขนาดใหญ่เกินไป",
  "error.connector.linkDenied": "การลงชื่อเข้าใช้ Link ถูกปฏิเสธ",
  "error.connector.linkCodeExpired": "การลงชื่อเข้าใช้ Link หมดอายุแล้ว เชื่อมต่อ Link อีกครั้ง",
  "error.connector.linkUnexpected": "Link ส่งคำตอบที่ไม่คาดคิด: {detail}",
  "error.connector.linkUnreachable": "OpenBot เชื่อมต่อ Link ไม่ได้: {detail}",
  "error.connector.linkExpired": "การเชื่อมต่อ Link หมดอายุแล้ว เชื่อมต่อ Link อีกครั้ง",
  "error.connector.linkNotConnected": "ยังไม่ได้เชื่อมต่อ Link เชื่อมต่อได้ใน การตั้งค่าเซิร์ฟเวอร์ > ห้องนิรภัย > บัตร",
  "error.connector.linkNoCard": "บัญชี Link ไม่มีบัตร เพิ่มบัตรใน Link",
  "error.connector.linkFileUnreadable": "อ่านไฟล์การเชื่อมต่อ Link ไม่ได้",
  "error.connector.linkFileTooLarge": "ไฟล์การเชื่อมต่อ Link มีขนาดใหญ่เกินไป",
  "error.connector.onePasswordCliMissing":
    "OpenBot หา 1Password CLI ไม่พบ ติดตั้งและเปิดการผสานรวมในแอป 1Password หรือใช้โทเค็นบัญชีบริการ",
  "error.connector.onePasswordCliInstallFailed":
    "OpenBot ติดตั้ง 1Password CLI ไม่ได้ ตรวจสอบการเชื่อมต่ออินเทอร์เน็ต แล้วลองอีกครั้ง",
  "error.connector.onePasswordCliSignedOut":
    "1Password CLI ยังไม่ได้ลงชื่อเข้าใช้ เปิดการผสานรวมในแอป 1Password แล้วเชื่อมต่ออีกครั้ง",
  "error.connector.onePasswordAppUnreachable":
    "OpenBot เชื่อมต่อแอป 1Password ไม่ได้ เปิดและปลดล็อก 1Password ใน Settings > Developer ตรวจสอบว่าเปิด “Integrate with 1Password CLI” อยู่ แล้วลองอีกครั้ง",
  "error.connector.onePasswordCliFailed": "1Password CLI ล้มเหลว: {detail}",
  "error.connector.onePasswordCliForbidden":
    "บัญชี 1Password ของคุณไม่อนุญาตให้สร้างตู้เซฟที่แชร์หรือบัญชีบริการ ขอสิทธิ์นี้จากเจ้าของหรือผู้ดูแลบัญชี หรือขอโทเค็นบัญชีบริการแล้วคลิก “ใช้โทเค็น”",
  "error.connector.onePasswordUnexpected": "1Password ส่งคำตอบที่ไม่คาดคิด: {detail}",
  "error.connector.onePasswordTokenRejected": "1Password ไม่ยอมรับโทเค็นบัญชีบริการ",
  "error.connector.onePasswordUnreachable": "OpenBot เชื่อมต่อ 1Password ไม่ได้ ตรวจสอบการเชื่อมต่ออินเทอร์เน็ต แล้วลองอีกครั้ง",
  "error.connector.onePasswordRateLimited": "1Password ได้รับคำขอมากเกินไป รอสักครู่ แล้วลองอีกครั้ง",
  "error.connector.onePasswordNoVault": "บัญชีบริการอ่านตู้เซฟไม่ได้ ให้สิทธิ์เข้าถึงตู้เซฟ แล้วลองอีกครั้ง",
  "error.connector.onePasswordReadFailed":
    "OpenBot อ่านข้อมูลเข้าสู่ระบบของคุณใน 1Password ไม่ได้ ยกเลิกการเชื่อมต่อ 1Password แล้วเชื่อมต่ออีกครั้ง",
  "error.connector.onePasswordFileUnreadable": "อ่านไฟล์การเชื่อมต่อ 1Password ไม่ได้",
  "error.connector.onePasswordFileTooLarge": "ไฟล์การเชื่อมต่อ 1Password มีขนาดใหญ่เกินไป",
  "error.connector.bitwardenFailed":
    "อ่าน Bitwarden ไม่ได้ ติดตั้ง bw CLI ลงชื่อเข้าใช้ ปลดล็อก และสร้างโฟลเดอร์หนึ่งโฟลเดอร์ชื่อ Shared with OpenBot เชื่อมต่อด้วยคีย์เซสชันใหม่",
  "error.connector.bitwardenCliMissing":
    "OpenBot หา Bitwarden CLI ไม่พบ ติดตั้ง bw ตรวจสอบว่าใช้งานได้ในเทอร์มินัลใหม่ แล้วเชื่อมต่ออีกครั้ง",
  "error.connector.bitwardenFolderMissing":
    "Bitwarden ต้องมีโฟลเดอร์ชื่อ Shared with OpenBot เพียงโฟลเดอร์เดียว สร้างโฟลเดอร์หรือนำโฟลเดอร์ที่เกินออก แล้วเชื่อมต่ออีกครั้ง",
  "error.connector.bitwardenHostInput": "ป้อนที่อยู่เซิร์ฟเวอร์ HTTPS, client_id และ client_secret ของคีย์ API และรหัสผ่านหลัก",
  "error.connector.bitwardenHostFailed":
    "เปิด Bitwarden บนเซิร์ฟเวอร์นี้ไม่ได้ ตรวจสอบที่อยู่เซิร์ฟเวอร์ คีย์ API และรหัสผ่านหลัก และตรวจสอบว่ามีโฟลเดอร์หนึ่งชื่อ Shared with OpenBot แล้วเชื่อมต่ออีกครั้ง",
  "error.connector.bitwardenHostSignInFailed":
    "ลงชื่อเข้าใช้ Bitwarden บนเซิร์ฟเวอร์นี้ไม่ได้ ตรวจสอบที่อยู่เซิร์ฟเวอร์และคีย์ API แล้วเชื่อมต่ออีกครั้ง",
  "error.connector.bitwardenHostUnlockFailed": "ปลดล็อก Bitwarden บนเซิร์ฟเวอร์นี้ไม่ได้ ตรวจสอบรหัสผ่านหลัก แล้วเชื่อมต่ออีกครั้ง",
  "error.connector.bitwardenCliInstallFailed":
    "ติดตั้ง Bitwarden CLI บนเซิร์ฟเวอร์นี้ไม่ได้ ตรวจสอบการเชื่อมต่อเครือข่ายของเซิร์ฟเวอร์ แล้วเชื่อมต่ออีกครั้ง",
  "error.connector.bitwardenFileUnreadable": "อ่านไฟล์การเชื่อมต่อ Bitwarden ไม่ได้",
  "error.connector.passwordManagerUnknown": "OpenBot ไม่รู้จักโปรแกรมจัดการรหัสผ่านนี้",
  "error.connector.passwordManagerMethod": "โปรแกรมจัดการรหัสผ่านนี้เชื่อมต่อด้วยวิธีนี้ไม่ได้",
  "error.connector.passwordManagerNoSignIn": "ไม่มีหน้าลงชื่อเข้าใช้ที่เปิดอยู่ เชื่อมต่ออีกครั้ง",
  "error.connector.protonPassFailed": "เชื่อมต่อ Proton Pass ไม่ได้ เชื่อมต่ออีกครั้ง",
  "error.connector.protonPassCliInstallFailed": "ติดตั้ง Proton Pass CLI ไม่ได้ ตรวจสอบการเชื่อมต่อเครือข่าย แล้วเชื่อมต่ออีกครั้ง",
  "error.connector.protonPassPlan": "แพ็กเกจ Proton ของคุณไม่อนุญาตให้ใช้ Proton Pass CLI เปลี่ยนแพ็กเกจ แล้วเชื่อมต่ออีกครั้ง",
  "error.connector.protonPassPlanMissing":
    "แพ็กเกจ Proton ของคุณไม่รวม Proton Pass CLI ต้องใช้แพ็กเกจ Proton ที่รวม Pass Plus เปลี่ยนแพ็กเกจ แล้วเชื่อมต่ออีกครั้ง",
  "error.connector.protonPassExpired": "สิทธิ์เข้าถึง Proton Pass สิ้นสุดแล้ว เชื่อมต่ออีกครั้ง",
  "error.connector.protonPassKeyInvalid": "ป้อนคีย์การเข้าถึง Proton Pass ที่ขึ้นต้นด้วย pst_",
  "error.connector.protonPassExtraPassword": "รหัสผ่านเพิ่มเติมไม่ถูกต้อง ป้อนอีกครั้ง",
  "error.connector.protonPassExtraPasswordNotAsked": "Proton Pass ไม่ได้ขอรหัสผ่านเพิ่มเติม",
  "error.connector.protonPassFileUnreadable": "อ่านไฟล์การเชื่อมต่อ Proton Pass ไม่ได้",
  "error.connector.protonPassSignInTimeout": "การลงชื่อเข้าใช้ Proton ใช้เวลานานเกินไป เชื่อมต่ออีกครั้ง",
  "error.connector.protonPassSetupFailed":
    "สร้างตู้เซฟ Shared with OpenBot หรือคีย์การเข้าถึงของตู้เซฟใน Proton Pass ไม่ได้ เชื่อมต่ออีกครั้ง",
} as const satisfies PartialTranslation<typeof source>;
