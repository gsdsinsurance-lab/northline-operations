type Lead = { source: string; name: string; email: string; company?: string; message?: string };

// Appends a lead to a Google Sheet through an Apps Script web app (see README). Returns true on success.
// Apps Script cold starts can take 10s+, so the timeout is generous.
export async function appendLead(lead: Lead): Promise<boolean> {
  const url = process.env.LEADS_WEBHOOK_URL;
  const secret = process.env.LEADS_WEBHOOK_SECRET;
  if (!url || !secret) return false;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ secret, ...lead }),
      signal: AbortSignal.timeout(25000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
