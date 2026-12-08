import { connect } from "node:tls";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type SMTPReply = { code: number; text: string };

class SMTPClient {
  private buffer = "";
  private responseLines: string[] = [];
  private replies: SMTPReply[] = [];
  private waiters: Array<{ resolve: (reply: SMTPReply) => void; reject: (error: Error) => void }> = [];

  constructor(private socket: ReturnType<typeof connect>) {
    socket.setEncoding("utf8");
    socket.on("data", (chunk: string) => this.onData(chunk));
    socket.on("error", (error) => this.rejectWaiters(error));
    socket.on("timeout", () => {
      socket.destroy(new Error("SMTP connection timed out"));
    });
  }

  private onData(chunk: string) {
    this.buffer += chunk;
    const lines = this.buffer.split("\r\n");
    this.buffer = lines.pop() ?? "";

    for (const line of lines) {
      this.responseLines.push(line);
      if (/^\d{3} /.test(line)) {
        const first = this.responseLines[0] ?? line;
        const reply = {
          code: Number(first.slice(0, 3)),
          text: this.responseLines.join("\n"),
        };
        this.responseLines = [];
        const waiter = this.waiters.shift();
        if (waiter) waiter.resolve(reply);
        else this.replies.push(reply);
      }
    }
  }

  private rejectWaiters(error: Error) {
    for (const waiter of this.waiters.splice(0)) waiter.reject(error);
  }

  readReply(): Promise<SMTPReply> {
    const reply = this.replies.shift();
    if (reply) return Promise.resolve(reply);
    return new Promise((resolve, reject) => this.waiters.push({ resolve, reject }));
  }

  async command(command: string, expected: number[]) {
    this.socket.write(command + "\r\n");
    const reply = await this.readReply();
    if (!expected.includes(reply.code)) {
      throw new Error("SMTP command failed (" + reply.code + "): " + reply.text);
    }
    return reply;
  }

  async data(message: string) {
    this.socket.write("DATA\r\n");
    const ready = await this.readReply();
    if (ready.code !== 354) throw new Error("SMTP server did not accept message data");
    const safeMessage = message.replace(/^\./gm, "..");
    this.socket.write(safeMessage + "\r\n.\r\n");
    const sent = await this.readReply();
    if (sent.code !== 250) throw new Error("SMTP server did not accept the message");
    return sent;
  }

  close() {
    this.socket.end();
  }
}

function cleanHeader(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function encodeSubject(value: string) {
  return "=?UTF-8?B?" + Buffer.from(value, "utf8").toString("base64") + "?=";
}

export async function POST(request: Request) {
  try {
    const smtpUser = process.env.ZOHO_SMTP_USER || "contact@visibyltechnologies.biz";
    const smtpPassword = process.env.ZOHO_SMTP_PASSWORD;
    const recipient = "contact@visibyltechnologies.biz";

    if (!smtpPassword) {
      return Response.json(
        { error: "The contact form is being configured. Please email contact@visibyltechnologies.biz directly for now." },
        { status: 503 },
      );
    }

    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > 16000) {
      return Response.json({ error: "Your message is too large. Please shorten it and try again." }, { status: 413 });
    }

    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const organisation = typeof body.organisation === "string" ? body.organisation.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const honeypot = typeof body.website === "string" ? body.website.trim() : "";

    if (honeypot) return Response.json({ success: true });
    if (name.length < 2 || name.length > 100) {
      return Response.json({ error: "Please enter your name." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (phone.length > 40 || organisation.length > 120 || subject.length < 3 || subject.length > 150 || message.length < 10 || message.length > 5000) {
      return Response.json({ error: "Please check the form fields and try again." }, { status: 400 });
    }

    const host = process.env.ZOHO_SMTP_HOST || "smtppro.zoho.com";
    const port = Number(process.env.ZOHO_SMTP_PORT || 465);
    const socket = connect({ host, port, servername: host });
    socket.setTimeout(15000);
    await new Promise<void>((resolve, reject) => {
      socket.once("secureConnect", resolve);
      socket.once("error", reject);
    });

    const smtp = new SMTPClient(socket);
    try {
      const greeting = await smtp.readReply();
      if (greeting.code !== 220) throw new Error("SMTP greeting failed");
      await smtp.command("EHLO visibyltechnologies.biz", [250]);
      await smtp.command("AUTH LOGIN", [334]);
      await smtp.command(Buffer.from(smtpUser).toString("base64"), [334]);
      await smtp.command(Buffer.from(smtpPassword).toString("base64"), [235]);
      await smtp.command("MAIL FROM:<" + smtpUser + ">", [250]);
      await smtp.command("RCPT TO:<" + recipient + ">", [250, 251]);

      const plainText = [
        "New website enquiry — Visibyl Technologies",
        "",
        "Name: " + name,
        "Email: " + email,
        "Phone: " + (phone || "Not provided"),
        "Organisation: " + (organisation || "Not provided"),
        "Subject: " + subject,
        "",
        "Message:",
        message,
        "",
        "Sent from the contact form at https://visibyltechnologies.biz/contact",
      ].join("\r\n");

      const mail = [
        "From: Visibyl Technologies <" + smtpUser + ">",
        "To: " + recipient,
        "Reply-To: " + cleanHeader(email),
        "Subject: " + encodeSubject("[Website enquiry] " + subject),
        "MIME-Version: 1.0",
        "Content-Type: text/plain; charset=UTF-8",
        "Content-Transfer-Encoding: 8bit",
        "",
        plainText,
      ].join("\r\n");

      await smtp.data(mail);
      await smtp.command("QUIT", [221]);
    } finally {
      smtp.close();
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Website contact form failed:", error);
    return Response.json(
      { error: "We couldn't send your message right now. Please try again or email contact@visibyltechnologies.biz." },
      { status: 500 },
    );
  }
}
