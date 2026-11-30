// src/app/api/contact/route.ts
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const COMPANY_EMAIL = "nbstechsolutions3@gmail.com";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      type = "inquiry",
      name,
      email,
      phone,
      company,
      service,
      budget,
      message,
    } = body;

    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: "A valid email address is required." },
        { status: 400 }
      );
    }

    const clientEmail = email.trim().toLowerCase();
    const submissionTime = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "full",
      timeStyle: "medium",
    });

    // Handle lightweight newsletter / project-update requests
    if (type === "newsletter") {
      let emailSent = false;
      let dispatchMethod = "none";

      const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
      const gmailUser = process.env.GMAIL_USER || COMPANY_EMAIL;

      if (gmailAppPassword) {
        try {
          const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: { user: gmailUser, pass: gmailAppPassword },
          });
          await transporter.sendMail({
            from: `"NBS Updates" <${gmailUser}>`,
            to: COMPANY_EMAIL,
            replyTo: clientEmail,
            subject: `New Release Subscriber: ${clientEmail}`,
            text: `New subscriber requested project & release updates:\nEmail: ${clientEmail}\nTimestamp (IST): ${submissionTime}`,
          });
          emailSent = true;
          dispatchMethod = "gmail_smtp";
        } catch (err) {
          console.error("Newsletter Gmail dispatch failed:", err);
        }
      }

      console.log("=== NBS UPDATE SUBSCRIBER ===", {
        email: clientEmail,
        time: submissionTime,
        dispatchMethod,
      });

      return NextResponse.json({
        success: true,
        delivered: emailSent,
        method: dispatchMethod,
        message: "You're subscribed for NBS Tech Solutions project updates.",
      });
    }

    // Standard Project Inquiry Validation
    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json(
        { success: false, error: "Full name is required." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 5) {
      return NextResponse.json(
        { success: false, error: "Please provide a brief with at least 5 characters." },
        { status: 400 }
      );
    }

    const clientName = name.trim();
    const clientPhone = phone && typeof phone === "string" && phone.trim() ? phone.trim() : "Not provided";
    const clientCompany = company && typeof company === "string" && company.trim() ? company.trim() : "Not provided";
    const selectedService = service && typeof service === "string" ? service : "General Technology Inquiry";
    const selectedBudget = budget && typeof budget === "string" ? budget : "Not specified";
    const projectDetails = message.trim();

    const safeName = escapeHtml(clientName);
    const safeEmail = escapeHtml(clientEmail);
    const safePhone = escapeHtml(clientPhone);
    const safeCompany = escapeHtml(clientCompany);
    const safeService = escapeHtml(selectedService);
    const safeBudget = escapeHtml(selectedBudget);
    const safeDetails = escapeHtml(projectDetails);
    const safeTime = escapeHtml(submissionTime);

    const htmlEmail = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #05070d; color: #f5f7fa; margin: 0; padding: 24px; }
          .card { max-width: 600px; margin: 0 auto; background: #0b0f1a; border: 1px solid rgba(46, 107, 255, 0.3); border-radius: 16px; overflow: hidden; }
          .header { background: linear-gradient(135deg, #101628 0%, #172554 100%); padding: 28px 32px; border-bottom: 1px solid rgba(46, 107, 255, 0.2); }
          .header h1 { margin: 0; font-size: 20px; font-weight: 800; color: #ffffff; }
          .header p { margin: 6px 0 0; font-size: 12px; color: #00d2ff; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 600; }
          .content { padding: 32px; }
          .field-group { margin-bottom: 18px; }
          .field-label { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #8b93a7; margin-bottom: 4px; font-weight: 600; }
          .field-value { font-size: 15px; color: #ffffff; font-weight: 500; }
          .field-value a { color: #5b8cff; text-decoration: none; }
          .message-box { background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 12px; padding: 16px; margin-top: 6px; font-size: 14px; line-height: 1.6; color: #e2e8f0; white-space: pre-wrap; }
          .footer { padding: 18px 32px; background: #070a12; border-top: 1px solid rgba(255, 255, 255, 0.06); font-size: 12px; color: #64748b; text-align: center; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="header">
            <h1>NBS TECH SOLUTIONS</h1>
            <p>New Project Lead &bull; Client Inquiry</p>
          </div>
          <div class="content">
            <div class="field-group"><div class="field-label">Client Name</div><div class="field-value">${safeName}</div></div>
            <div class="field-group"><div class="field-label">Client Email</div><div class="field-value"><a href="mailto:${safeEmail}">${safeEmail}</a></div></div>
            <div class="field-group"><div class="field-label">Phone</div><div class="field-value">${safePhone}</div></div>
            <div class="field-group"><div class="field-label">Company</div><div class="field-value">${safeCompany}</div></div>
            <div class="field-group"><div class="field-label">Service</div><div class="field-value">${safeService}</div></div>
            <div class="field-group"><div class="field-label">Estimated Budget</div><div class="field-value">${safeBudget}</div></div>
            <div class="field-group"><div class="field-label">Project Brief</div><div class="message-box">${safeDetails}</div></div>
            <div class="field-group"><div class="field-label">Received (IST)</div><div style="font-size: 13px; color: #8b93a7;">${safeTime}</div></div>
          </div>
          <div class="footer">NBS Tech Solutions Automated Dispatch</div>
        </div>
      </body>
      </html>
    `;

    const textEmail = `
New Project Inquiry - NBS TECH SOLUTIONS
----------------------------------------
Name: ${clientName}
Email: ${clientEmail}
Phone: ${clientPhone}
Company: ${clientCompany}
Service: ${selectedService}
Budget: ${selectedBudget}
Timestamp (IST): ${submissionTime}

Project Brief:
${projectDetails}
    `.trim();

    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
    const gmailUser = process.env.GMAIL_USER || COMPANY_EMAIL;

    let emailSent = false;
    let dispatchMethod = "none";

    if (gmailAppPassword) {
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: { user: gmailUser, pass: gmailAppPassword },
        });

        await transporter.sendMail({
          from: `"NBS Leads" <${gmailUser}>`,
          to: COMPANY_EMAIL,
          replyTo: clientEmail,
          subject: `New Lead: ${clientName} — ${selectedService}`,
          text: textEmail,
          html: htmlEmail,
        });

        emailSent = true;
        dispatchMethod = "gmail_smtp";
      } catch (smtpErr) {
        console.error("Gmail SMTP dispatch failed:", smtpErr);
      }
    }

    const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (!emailSent && web3formsKey) {
      try {
        const w3Res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3formsKey,
            name: clientName,
            email: clientEmail,
            phone: clientPhone,
            company: clientCompany,
            service: selectedService,
            budget: selectedBudget,
            subject: `New Lead: ${clientName} — ${selectedService}`,
            message: `${projectDetails}\n\nCompany: ${clientCompany}\nBudget: ${selectedBudget}\nPhone: ${clientPhone}`,
            from_name: "NBS Portfolio Lead",
          }),
        });

        if (w3Res.ok) {
          emailSent = true;
          dispatchMethod = "web3forms";
        }
      } catch (w3Err) {
        console.error("Web3Forms dispatch failed:", w3Err);
      }
    }

    console.log("=== NEW NBS LEAD CAPTURED ===", {
      time: submissionTime,
      name: clientName,
      email: clientEmail,
      phone: clientPhone,
      company: clientCompany,
      service: selectedService,
      budget: selectedBudget,
      dispatchMethod,
    });

    return NextResponse.json({
      success: true,
      delivered: emailSent,
      method: dispatchMethod,
      clientName,
      clientEmail,
      message: "Your project inquiry has been dispatched to our founders.",
    });
  } catch (error) {
    console.error("API /api/contact error:", error);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred while processing your inquiry." },
      { status: 500 }
    );
  }
}
