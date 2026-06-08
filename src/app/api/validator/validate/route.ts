import { NextResponse } from "next/server";
import { validateHoldCandidate, type CandidateInput } from "@/lib/validator";

export async function POST(request: Request) {
  const candidate = (await request.json()) as CandidateInput;
  return NextResponse.json(validateHoldCandidate(candidate));
}
