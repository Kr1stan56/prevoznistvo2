import { NextRequest } from "next/server"

const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email"
const BREVO_API_KEY = process.env.BREVO_API_KEY || ""
const TO_EMAIL = process.env.CONTACT_EMAIL || "info@breznik-transport.si"
const TO_NAME = process.env.CONTACT_NAME || "Avtoprevozništvo Roman Brežnik s.p."

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, message } = body

    if (!name || !email || !message) {
      return Response.json({ error: "Ime, e-pošta in sporočilo so obvezni." }, { status: 400 })
    }

    if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
      return Response.json({ error: "Neveljavni podatki." }, { status: 400 })
    }

    if (name.length > 100 || email.length > 200 || message.length > 2000) {
      return Response.json({ error: "Podatki so predolgi." }, { status: 400 })
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: "Neveljaven e-poštni naslov." }, { status: 400 })
    }

    if (!BREVO_API_KEY) {
      console.warn("BREVO_API_KEY ni nastavljen. Pošiljanje preusmerjeno na konzolo.")
      console.log({ name, email, phone, message })
      return Response.json({ success: true, note: "development mode" })
    }

    const esc = (s: string) => s.replace(/</g, "&lt;").replace(/>/g, "&gt;")

    const res = await fetch(BREVO_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": BREVO_API_KEY,
      },
      body: JSON.stringify({
        sender: { name: "Spletni obrazec", email },
        to: [{ email: TO_EMAIL, name: TO_NAME }],
        subject: `Sporočilo s spletne strani - ${name}`,
        htmlContent: `<html><body><pre>${esc(`Ime: ${name}\nE-pošta: ${email}\nTelefon: ${phone || "Ni podan"}\nSporočilo: ${message}`)}</pre></body></html>`,
        replyTo: { email, name },
      }),
    })

    if (!res.ok) {
      const errText = await res.text()
      console.error("Brevo API napaka:", res.status, errText)
      return Response.json({ error: "Napaka pri pošiljanju." }, { status: 500 })
    }

    return Response.json({ success: true })
  } catch {
    return Response.json({ error: "Napaka pri pošiljanju." }, { status: 500 })
  }
}
