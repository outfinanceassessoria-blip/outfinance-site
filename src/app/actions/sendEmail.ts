"use server";

import nodemailer from "nodemailer";

export async function sendEmail(formData: FormData) {
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const company = formData.get("company") as string;
    const subject = formData.get("subject") as string;

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER, // Your gmail
            pass: process.env.EMAIL_PASS, // Your gmail app password
        },
    });

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: "outfinanceassessoria@gmail.com",
        subject: `Novo Diagnóstico Solicitado - ${subject}`,
        text: `
      Nome: ${name}
      Telefone: ${phone}
      Empresa: ${company}
      Assunto: ${subject}
    `,
        html: `
      <h2>Nova Solicitação de Diagnóstico</h2>
      <p><strong>Nome:</strong> ${name}</p>
      <p><strong>Telefone:</strong> ${phone}</p>
      <p><strong>Empresa:</strong> ${company}</p>
      <p><strong>Assunto:</strong> ${subject}</p>
    `,
    };

    try {
        await transporter.sendMail(mailOptions);
        return { success: true };
    } catch (error) {
        console.error("Error sending email:", error);
        return { success: false, error: "Falha ao enviar o email." };
    }
}
