type LeadPayload = {
  name: string;
  email: string;
  phone?: string;
  hotelGroup: string;
  properties?: string;
  country?: string;
  interest?: string;
};

export async function createClickUpTask(payload: LeadPayload) {
  const token = process.env.CLICKUP_TOKEN;
  const listId = process.env.CLICKUP_LIST_ID;
  if (!token || !listId) return { skipped: true };

  const res = await fetch(`https://api.clickup.com/api/v2/list/${listId}/task`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token
    },
    body: JSON.stringify({
      name: `Lead: ${payload.hotelGroup} ? ${payload.name}`,
      description: `Email: ${payload.email}\nPhone: ${payload.phone || ''}\nCountry: ${payload.country || ''}\nProperties: ${payload.properties || ''}\nInterest: ${payload.interest || ''}`,
      priority: 2,
      status: 'to do'
    })
  });
  if (!res.ok) throw new Error(`ClickUp error: ${res.status}`);
  return { ok: true };
}
