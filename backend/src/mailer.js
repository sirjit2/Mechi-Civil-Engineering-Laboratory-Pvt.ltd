import nodemailer from 'nodemailer'

export function createMailer(env) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, QUOTE_TO } = env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !QUOTE_TO) return null

  const port = Number(SMTP_PORT) || 465
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  })

  return (quote) =>
    transport.sendMail({
      from: SMTP_USER,
      to: QUOTE_TO,
      replyTo: quote.email || undefined,
      subject: 'New quote request from the website',
      text: [
        `Name: ${quote.name}`,
        `Phone: ${quote.phone}`,
        `Email: ${quote.email}`,
        `Location: ${quote.location}`,
        `Tests: ${quote.tests.join(', ')}`,
        `Details: ${quote.details}`,
        `Received: ${quote.receivedAt}`,
      ].join('\n'),
    })
}
