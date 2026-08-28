import nodemailer from "nodemailer";

const RATE_LIMIT_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 3;
const rateLimitMap = new Map();

const sanitizeText = (value, fieldName, maxLength) => {
  if (typeof value !== "string") {
    throw new Error(`${fieldName} is invalid`);
  }

  const trimmed = value.replace(/\s+/g, " ").trim();

  if (!trimmed) {
    throw new Error(`${fieldName} is required`);
  }

  if (trimmed.length > maxLength) {
    throw new Error(`${fieldName} is too long`);
  }

  return trimmed;
};

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const isAllowedIp = (ip) => {
  const now = Date.now();
  const key = ip || "unknown-ip";
  const current = rateLimitMap.get(key);

  if (!current || now - current.windowStart > RATE_LIMIT_MS) {
    rateLimitMap.set(key, { count: 1, windowStart: now });
    return true;
  }

  if (current.count >= MAX_REQUESTS) {
    return false;
  }

  current.count += 1;
  return true;
};

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      Allow: "POST, OPTIONS",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

export async function GET() {
  return Response.json({ success: false, error: "Method not allowed" }, { status: 405 });
}

export async function POST(req) {
  const contentType = req.headers.get("content-type") || "";

  if (!contentType.includes("application/json")) {
    return Response.json({ success: false, error: "Invalid content type" }, { status: 415 });
  }

  const forwardedFor = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown-ip";
  const ip = forwardedFor.split(",")[0].trim();

  if (!isAllowedIp(ip)) {
    return Response.json({ success: false, error: "Too many requests. Please try again later." }, { status: 429 });
  }

  try {
    const payload = await req.json();
    const website = typeof payload.website === "string" ? payload.website.trim() : "";

    if (website) {
      return Response.json({ success: false, error: "Spam protection triggered" }, { status: 400 });
    }

    const name = sanitizeText(payload.name, "Name", 100);
    const email = sanitizeText(payload.email, "Email", 254).toLowerCase();
    const subject = sanitizeText(payload.subject, "Subject", 200);
    const message = sanitizeText(payload.message, "Message", 2000);

    if (!isValidEmail(email)) {
      return Response.json({ success: false, error: "Please provide a valid email address" }, { status: 400 });
    }

    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;

    if (!user || !pass) {
      console.error("Email service is not configured");
      return Response.json({ success: false, error: "Email service is not configured" }, { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: user,
      to: user,
      subject: `New message from ${name} - ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });

    return Response.json({ success: true });
  } catch (err) {
    console.error("Email error:", err);
    return Response.json({ success: false, error: "Unable to send message right now" }, { status: 500 });
  }
}
