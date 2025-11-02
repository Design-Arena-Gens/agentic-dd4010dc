type LeadPayload = {
  name: string;
  email: string;
  phone?: string;
  hotelGroup: string;
  properties?: string;
  country?: string;
  interest?: string;
};

export async function createHubSpotLead(payload: LeadPayload) {
  const key = process.env.HUBSPOT_API_KEY;
  if (!key) return { skipped: true };

  // Create contact
  const contactRes = await fetch('https://api.hubapi.com/crm/v3/objects/contacts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${key}`,
    },
    body: JSON.stringify({
      properties: {
        email: payload.email,
        firstname: payload.name,
        phone: payload.phone || '',
        company: payload.hotelGroup,
        country: payload.country || '',
        message: payload.interest || ''
      }
    })
  });
  if (!contactRes.ok) throw new Error(`HubSpot contact error: ${contactRes.status}`);
  const contact = await contactRes.json();

  // Create company
  const companyRes = await fetch('https://api.hubapi.com/crm/v3/objects/companies', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${key}`,
    },
    body: JSON.stringify({
      properties: {
        name: payload.hotelGroup,
        numberofemployees: payload.properties || '',
        country: payload.country || ''
      }
    })
  });
  if (!companyRes.ok) throw new Error(`HubSpot company error: ${companyRes.status}`);
  const company = await companyRes.json();

  // Associate contact to company
  await fetch(`https://api.hubapi.com/crm/v4/associations/contacts/companies/batch/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${key}`,
    },
    body: JSON.stringify({
      inputs: [
        { from: { id: contact.id }, to: { id: company.id }, type: 'contact_to_company' }
      ]
    })
  });

  // Create deal
  await fetch('https://api.hubapi.com/crm/v3/objects/deals', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${key}`,
    },
    body: JSON.stringify({
      properties: {
        dealname: `${payload.hotelGroup} - OneHotel Lead`,
        amount: '0',
        dealstage: 'appointmentscheduled',
        pipeline: 'default',
        description: payload.interest || ''
      }
    })
  });

  return { ok: true };
}
