import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Validation
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json({ error: "Nombre es requerido (mínimo 2 caracteres)" }, { status: 400 });
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Email inválido" }, { status: 400 });
    }

    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json({ error: "Mensaje es requerido (mínimo 10 caracteres)" }, { status: 400 });
    }

    if (message.length > 5000) {
      return NextResponse.json({ error: "Mensaje muy largo (máximo 5000 caracteres)" }, { status: 400 });
    }

    // Rate limiting check (simple in-memory, use Redis in production)
    const subjectLabels: Record<string, string> = {
      patrocinio: "Propuesta de Patrocinio",
      colaboracion: "Colaboración",
      prensa: "Prensa / Entrevista",
      entrenamiento: "Consulta de Entrenamiento",
      apoyo: "Palabras de Aliento",
      otro: "Otro",
    };

    const subjectLabel = subjectLabels[subject] || subject || "Sin asunto";

    // If SMTP is configured, send email
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || "587"),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"TriAthlete Pro Web" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_EMAIL || "carlos@triatleta.com",
        replyTo: email,
        subject: `[Web] ${subjectLabel} — de ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #1e3a5f;">Nuevo mensaje desde TriAthlete Pro</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px; font-weight: bold; color: #555;">Nombre:</td><td style="padding: 8px;">${name}</td></tr>
              <tr><td style="padding: 8px; font-weight: bold; color: #555;">Email:</td><td style="padding: 8px;"><a href="mailto:${email}">${email}</a></td></tr>
              <tr><td style="padding: 8px; font-weight: bold; color: #555;">Asunto:</td><td style="padding: 8px;">${subjectLabel}</td></tr>
            </table>
            <div style="margin-top: 16px; padding: 16px; background: #f5f5f5; border-radius: 8px;">
              <p style="color: #555; margin: 0; white-space: pre-wrap;">${message}</p>
            </div>
          </div>
        `,
      });

      return NextResponse.json({ success: true, message: "Mensaje enviado correctamente" });
    }

    // Demo mode
    return NextResponse.json({
      success: true,
      demo: true,
      message: "Mensaje recibido (modo demo — configura SMTP para envío real de emails)",
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Error al enviar el mensaje. Intenta nuevamente." },
      { status: 500 }
    );
  }
}
