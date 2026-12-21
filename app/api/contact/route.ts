import { NextRequest, NextResponse } from 'next/server'
import { timingSafeEqual } from 'node:crypto'

interface ContactRequest {
  kind?: "stroy-callback" | "iltima-callback"
  website?: string
  name: string
  email: string
  phone: string
  message: string
}

const escapeHtml = (value: string) => value
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

async function sendTelegramMessage(message: string): Promise<void> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

  if (!botToken || !chatId) {
    console.error('Telegram credentials not configured')
    throw new Error('Telegram not configured')
  }

  const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      parse_mode: 'HTML',
    }),
  })

  if (!response.ok) {
    throw new Error('Failed to send Telegram message')
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log('[v0] Contact API received POST request')
    
    const body: ContactRequest = await request.json()
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Некорректная заявка" }, { status: 400 })
    }
    if (body.kind === "stroy-callback" || body.kind === "iltima-callback") {
      const iltima = body.kind === "iltima-callback"
      if (iltima) {
        const expected = process.env.ILTIMA_CALLBACK_RELAY_KEY
        if (!expected) return NextResponse.json({ error: "Маршрут не настроен" }, { status: 503 })
        const supplied = Buffer.from(request.headers.get("authorization") || "")
        const authorized = Buffer.from("Bearer " + expected)
        if (supplied.length !== authorized.length || !timingSafeEqual(supplied, authorized)) {
          return NextResponse.json({ error: "Маршрут недоступен" }, { status: 403 })
        }
      }
      if (body.website) return NextResponse.json({ success: true })
      const phone = typeof body.phone === "string" ? body.phone.trim() : ""
      const description = typeof body.message === "string" ? body.message.trim() : ""
      const name = typeof body.name === "string" ? body.name.trim().slice(0, 100) : ""
      if (!/^[+\d(). -]{10,30}$/.test(phone) || !/^\d{10,15}$/.test(phone.replace(/\D/g, "")) ||
          !description || description.length > 1000) {
        return NextResponse.json({ error: "Проверьте телефон и описание" }, { status: 400 })
      }
      const source = iltima ? "iltima.ru" : "cersanit-spb.ru"
      const section = iltima ? "Сайт Илтима" : "Раздел: Строителям"
      await sendTelegramMessage(
        `<b>📞 ЗАКАЗ ЗВОНКА · ${source}</b>\n${section}\nТелефон: <code>${escapeHtml(phone)}</code>\nИмя: ${escapeHtml(name || "Не указано")}\n\n${escapeHtml(description)}`
      )
      return NextResponse.json({ success: true })
    }

    if (typeof body.name !== "string" || !body.name.trim() || body.name.length > 100 ||
        typeof body.email !== "string" || !body.email.trim() || body.email.length > 254 ||
        typeof body.message !== "string" || !body.message.trim() || body.message.length > 2000 ||
        (body.phone != null && (typeof body.phone !== "string" || body.phone.length > 30))) {
      console.log('[v0] Missing required fields')
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Prepare message
    const contactMessage = `<b>📧 ЗАЯВКА С САЙТА · cersanit-spb.ru</b>

👤 <b>Имя:</b> ${escapeHtml(body.name)}
📧 <b>Email:</b> <code>${escapeHtml(body.email)}</code>
${body.phone ? `📱 <b>Телефон:</b> <code>${escapeHtml(body.phone)}</code>` : ''}

<b>💬 СООБЩЕНИЕ:</b>
${escapeHtml(body.message)}

<i>Сообщение поступило в ${new Date().toLocaleString('ru-RU')}</i>`

    console.log('[v0] Prepared message for Telegram')
    
    // Send to Telegram
    await sendTelegramMessage(contactMessage)
    console.log('[v0] Message sent to Telegram successfully')

    return NextResponse.json({
      success: true,
      message: 'Сообщение успешно отправлено',
    })
  } catch (error) {
    console.error('[v0] Contact form processing error:', error)
    return NextResponse.json(
      { error: 'Ошибка при отправке сообщения' },
      { status: 500 }
    )
  }
}
