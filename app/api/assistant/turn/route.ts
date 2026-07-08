import { NextRequest, NextResponse } from "next/server";
import {
  assistantStageOrder,
  AssistantTurnRequest,
} from "@/lib/assistant/types";
import {
  initializeAssistantSession,
  processAssistantTurn,
} from "@/lib/assistant/engine";
import { assistantSessionRepository } from "@/lib/assistant/session-repository";
import { validateTextField } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as AssistantTurnRequest;

    if (!body.sessionId && !body.message) {
      const { response } = await initializeAssistantSession(body.companyId);
      return NextResponse.json(response, { status: 200 });
    }

    if (body.stage && !assistantStageOrder.includes(body.stage)) {
      return NextResponse.json(
        { error: "Invalid assistant stage." },
        { status: 400 },
      );
    }

    const messageError = validateTextField({
      label: "Assistant message",
      value: body.message,
      min: 1,
      max: 400,
    });
    if (messageError) {
      return NextResponse.json({ error: messageError }, { status: 400 });
    }

    const session = body.sessionId
      ? await assistantSessionRepository.getById(body.sessionId)
      : null;
    if (!session) {
      const { response } = await initializeAssistantSession(body.companyId);
      return NextResponse.json(response, { status: 200 });
    }

    const response = await processAssistantTurn({
      session,
      message: body.message ?? "",
    });
    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error("[assistant/turn] Failed to process turn", error);
    return NextResponse.json(
      {
        error:
          "The assistant could not complete this turn. You can continue with the manual assessment, contact form, or free audit booking flow.",
      },
      { status: 500 },
    );
  }
}
