import nodemailer, { type SentMessageInfo, type Transporter } from "nodemailer";

type SendEmailInput = {
  to: string | string[];
  subject: string;
  html: string;
};

const MAIL_ID = process.env.MAIL_ID ?? "";
const MAIL_PW = process.env.MAIL_PW ?? "";
if (!MAIL_ID || !MAIL_PW) throw new Error("MAIL_ID, MAIL_PW are required.");

let transporter: Transporter | null = null;
function getTransporter(): Transporter {
  if (transporter) return transporter;

  // 사용하는 메일의 service에 따라서 변경
  transporter = nodemailer.createTransport({
    service: "works mobile",
    host: "smtp.worksmobile.com",
    port: 465,
    secure: true,
    auth: { user: MAIL_ID, pass: MAIL_PW },
  });
  return transporter;
}

/**
 * 이메일 발송. 대량발송하는 경우 사용하는 서비스에 따라서 변경될 수 있음
 * @param param0 {to, subject, html} - to: 수신자(하나 혹은 배열), subject: 제목, html: 본문내용
 * @returns
 */
export const sendEmail = async ({ to, subject, html }: SendEmailInput): Promise<SentMessageInfo> => {
  const t = getTransporter();
  const option = {
    from: `헬로미디어 ${MAIL_ID}`,
    to,
    subject,
    html,
  };
  try {
    return await t.sendMail(option);
  } catch (e: any) {
    const nowKst = new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" });
    console.error(`Failed to send email: ${e?.message ?? e}. time(KST): ${nowKst}`);
    throw e;
  }
};
