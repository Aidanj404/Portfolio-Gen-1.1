import nodemailer from "nodemailer";

const rateLimitMap = new Map();
const RATE_LIMIT_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 3;

export async function POST(req) {
  if (req.method !== "POST") {
    return Response.json({ success: false, error: "Method not allowed" }, { status: 405 });
  }

  // Basic Rate Limiting
  const ip = req.headers.get('x-forwarded-for') || 'unknown-ip';
  const now = Date.now();
  
  if (rateLimitMap.has(ip)) {
    const userData = rateLimitMap.get(ip);
    if (now - userData.lastRequest < RATE_LIMIT_MS) {
      if (userData.count >= MAX_REQUESTS) {
        return Response.json({ success: false, error: "Too many requests. Please try again later." }, { status: 429 });
      }
      userData.count++;
      userData.lastRequest = now;
    } else {
      // Reset if time passed
      rateLimitMap.set(ip, { count: 1, lastRequest: now });
    }
  } else {
    rateLimitMap.set(ip, { count: 1, lastRequest: now });
  }

  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !subject || !message) {
      return Response.json({ success: false, error: "All fields are required" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New message from ${name} - ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });

    return Response.json({ success: true });
  } catch (err) {
    console.error("Email error:", err);
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}
