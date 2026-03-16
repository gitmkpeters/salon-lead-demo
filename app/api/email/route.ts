import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  const { lead } = await req.json();

  const response = await client.messages.create({
    model: "claude-sonnet-4-5",
    max_tokens: 400,
    system: `You are writing follow-up emails for Serenity Wellness Studio, a spa and wellness salon.
    Write warm, personalized, concise emails that feel human — not salesy.
    Always include: greeting, reference to their specific interest, a soft call to action, and a sign-off from "The Serenity Team".
    Format: Subject line first (prefix with "Subject: "), then a blank line, then the email body.`,
    messages: [
      {
        role: "user",
        content: `Write a follow-up email for this lead:
        Name: ${lead.name}
        Interest: ${lead.interest}
        Lead score: ${lead.score}/100
        Status: ${lead.status}
        Last interaction: ${lead.lastSeen}`,
      },
    ],
  });

  const text = response.content[0].type === "text" ? response.content[0].text : "";
  return NextResponse.json({ email: text });
}