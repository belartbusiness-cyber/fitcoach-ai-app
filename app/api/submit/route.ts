import { NextRequest } from "next/server"

export async function POST(req: NextRequest) {
  const webhookUrl = process.env.N8N_WEBHOOK_URL
  if (!webhookUrl) {
    return Response.json({ success: false, error: "Webhook URL not configured." }, { status: 500 })
  }

  let body: { message?: string; sessionId?: string }
  try {
    body = await req.json()
  } catch {
    return Response.json({ success: false, error: "Invalid request body." }, { status: 400 })
  }

  if (!body.message || !body.sessionId) {
    return Response.json({ success: false, error: "Missing message or sessionId." }, { status: 400 })
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: body.message, sessionId: body.sessionId }),
    })

    if (!upstream.ok) {
      return Response.json(
        { success: false, error: `Coach unavailable (${upstream.status}).` },
        { status: 502 }
      )
    }

    const data = await upstream.json()
    return Response.json(data)
  } catch {
    return Response.json({ success: false, error: "Could not reach the fitness coach." }, { status: 502 })
  }
}
