import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { NextResponse } from "next/server";

type LeadPayload = {
  company: string;
  fullName: string;
  goals: string;
  teamSize: string;
  workEmail: string;
};

type StoredLead = LeadPayload & {
  id: string;
  submittedAt: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const storagePath = path.join(os.tmpdir(), "accredian-enterprise-leads.json");

async function readLeads() {
  try {
    const contents = await fs.readFile(storagePath, "utf8");
    return JSON.parse(contents) as StoredLead[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

async function writeLeads(leads: StoredLead[]) {
  await fs.writeFile(storagePath, JSON.stringify(leads, null, 2), "utf8");
}

function validateLead(body: Partial<LeadPayload>) {
  const fields = ["company", "fullName", "goals", "teamSize", "workEmail"] as const;

  for (const field of fields) {
    if (!body[field] || typeof body[field] !== "string" || !body[field]?.trim()) {
      return `${field} is required`;
    }
  }

  if (!emailPattern.test(body.workEmail!.trim())) {
    return "workEmail must be a valid email address";
  }

  return null;
}

export async function GET() {
  const leads = await readLeads();

  return NextResponse.json({
    count: leads.length,
    leads,
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<LeadPayload>;
    const validationError = validateLead(body);

    if (validationError) {
      return NextResponse.json({ message: validationError }, { status: 400 });
    }

    const lead: StoredLead = {
      company: body.company!.trim(),
      fullName: body.fullName!.trim(),
      goals: body.goals!.trim(),
      teamSize: body.teamSize!.trim(),
      workEmail: body.workEmail!.trim(),
      id: `lead_${Date.now()}`,
      submittedAt: new Date().toISOString(),
    };

    const leads = await readLeads();
    leads.unshift(lead);
    await writeLeads(leads);

    return NextResponse.json(
      {
        lead,
        message: "Thanks! Our enterprise advisor will reach out shortly.",
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      {
        message: "Something went wrong while capturing this enquiry.",
      },
      { status: 500 },
    );
  }
}
