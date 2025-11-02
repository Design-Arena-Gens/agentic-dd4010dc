import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createHubSpotLead } from '@/lib/integrations/hubspot';
import { createClickUpTask } from '@/lib/integrations/clickup';

const LeadSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional().default(''),
  hotelGroup: z.string().min(1),
  properties: z.string().optional().default(''),
  country: z.string().optional().default(''),
  interest: z.string().optional().default(''),
});

export async function POST(req: NextRequest) {
  const json = await req.json();
  const parsed = LeadSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
  const payload = parsed.data;

  try {
    const tasks: Promise<unknown>[] = [];

    if (process.env.HUBSPOT_API_KEY) {
      tasks.push(createHubSpotLead(payload).catch((e) => ({ error: String(e) })));
    }
    if (process.env.CLICKUP_TOKEN && process.env.CLICKUP_LIST_ID) {
      tasks.push(createClickUpTask(payload).catch((e) => ({ error: String(e) })));
    }

    await Promise.all(tasks);

    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to process lead' }, { status: 500 });
  }
}
