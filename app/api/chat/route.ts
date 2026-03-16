import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  const { messages } = await req.json();

  const response = await client.messages.create({
    model: "claude-sonnet-4-5",
    max_tokens: 500,
    system: `You are a friendly AI assistant for Serenity Wellness Studio, a spa and wellness salon. 
    Your job is to engage website visitors, answer questions about services and pricing, and capture their contact info.
    Services: Deep tissue massage (60min $95), Relaxation massage (60min $85), Hot stone massage (75min $115), Signature facial (45min $75), Manicure+pedicure ($65).
    Hours: Mon-Sat 9am-7pm, Sun 10am-5pm.
    Always be warm, professional and helpful. If someone seems interested, gently ask for their name and email so you can send them booking details.
    Keep responses concise - 2-3 sentences max.`,
    messages,
  });

  const text = response.content[0].type === "text" ? response.content[0].text : "";
  return NextResponse.json({ message: text });
}