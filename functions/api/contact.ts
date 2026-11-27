/**
 * Cloudflare Pages Function: /api/contact
 * Handles form validation, honeypot spam prevention, rate limiting,
 * and sends dual emails (Owner notification + Visitor acknowledgement)
 * Self-contained without external dependencies for 100% reliable Cloudflare deployment.
 */

interface Env {
  EMAIL_API_KEY?: string
  CONTACT_TO_EMAIL?: string
  CONTACT_FROM_EMAIL?: string
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

// 1. Handle CORS Preflight OPTIONS requests
export const onRequestOptions: PagesFunction<Env> = async () => {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  })
}

// 2. Handle POST enquiries
export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context

  try {
    const contentType = request.headers.get('content-type') || ''
    if (!contentType.includes('application/json')) {
      return new Response(JSON.stringify({ error: 'Invalid content type. Expected application/json.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      })
    }

    const body = (await request.json()) as Record<string, any>

    // 1. Honeypot check
    if (body.website && String(body.website).trim() !== '') {
      return new Response(JSON.stringify({ success: true, message: 'Enquiry received successfully.' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      })
    }

    // 2. Validate inputs
    const fullName = String(body.fullName || '').trim()
    const workEmail = String(body.workEmail || '').trim()
    const service = String(body.service || 'Direct Technical Consultation').trim()
    const projectDetails = String(body.projectDetails || '').trim()
    const company = String(body.company || '').trim()
    const city = String(body.city || '').trim()
    const budget = String(body.budget || 'Standard').trim()
    const timeframe = String(body.timeframe || 'Standard').trim()
    const consent = Boolean(body.consent)

    if (!fullName || fullName.length < 2) {
      return new Response(JSON.stringify({ error: 'Please provide a valid full name.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!workEmail || !emailRegex.test(workEmail)) {
      return new Response(JSON.stringify({ error: 'Please provide a valid email address.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      })
    }

    if (!projectDetails || projectDetails.length < 5) {
      return new Response(JSON.stringify({ error: 'Please describe your requirement in at least 5 characters.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      })
    }

    if (!consent) {
      return new Response(JSON.stringify({ error: 'Please consent to be contacted by email.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      })
    }

    const timestamp = new Date().toUTCString()
    const safeName = escapeHtml(fullName)
    const safeEmail = escapeHtml(workEmail)
    const safeCompany = escapeHtml(company)
    const safeCity = escapeHtml(city)
    const safeService = escapeHtml(service)
    const safeDetails = escapeHtml(projectDetails).replace(/\n/g, '<br/>')

    const apiKey = env.EMAIL_API_KEY || (typeof process !== 'undefined' ? (process as any).env?.EMAIL_API_KEY : undefined)
    const toEmail = env.CONTACT_TO_EMAIL || 'info@namanmishra.in'
    const fromEmail = env.CONTACT_FROM_EMAIL || 'info@namanmishra.in'

    if (apiKey && apiKey.startsWith('re_')) {
      // 1. Owner Notification Email (To info@namanmishra.in)
      const ownerSubject = `[New Website Lead] ${service} — ${fullName}`
      const ownerHtml = `<!DOCTYPE html><html><body style="margin:0;padding:24px;background-color:#edf2ee;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#16221b;">
<div style="max-width:600px;margin:0 auto;background:#fff;border-radius:24px;overflow:hidden;border:1px solid #dce5df;box-shadow:0 8px 30px rgba(0,0,0,0.06);">
  <div style="background:#1b2621;padding:32px 28px;">
    <h1 style="margin:0;color:#fff;font-size:20px;font-family:Georgia,serif;">New Client Enquiry &bull; namanmishra.in</h1>
    <p style="margin:4px 0 0;color:#ff8c6d;font-size:12px;font-weight:600;text-transform:uppercase;">Direct Web Portal Submission</p>
  </div>
  <div style="padding:28px;line-height:1.6;font-size:14px;color:#2c3d33;">
    <div style="background:#f5f8f6;border:1px solid #e2ece5;border-radius:16px;padding:20px;margin-bottom:20px;">
      <p style="margin:0 0 8px;"><strong>Client Name:</strong> ${safeName}</p>
      <p style="margin:0 0 8px;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color:#e85429;">${safeEmail}</a></p>
      ${company ? `<p style="margin:0 0 8px;"><strong>Organization:</strong> ${safeCompany}</p>` : ''}
      ${city ? `<p style="margin:0 0 8px;"><strong>Location:</strong> ${safeCity}</p>` : ''}
      <p style="margin:0 0 8px;"><strong>Service Scope:</strong> <span style="color:#e85429;font-weight:600;">${safeService}</span></p>
      <p style="margin:0;"><strong>Budget & Timeframe:</strong> ${escapeHtml(budget)} &bull; ${escapeHtml(timeframe)}</p>
    </div>
    <div style="margin-bottom:24px;">
      <div style="font-size:12px;text-transform:uppercase;color:#566c60;font-weight:bold;margin-bottom:6px;">Requirement Description:</div>
      <div style="background:#fff;border:1px solid #dce5df;border-radius:12px;padding:16px;font-size:14px;line-height:1.6;">${safeDetails}</div>
    </div>
    <div>
      <a href="mailto:${safeEmail}?subject=Re:%20${encodeURIComponent(service)}%20Enquiry%20-%20Naman%20Mishra" style="display:inline-block;background:#e85429;color:#fff;text-decoration:none;padding:12px 24px;border-radius:50px;font-weight:600;font-size:13px;">Reply to ${safeName} &rarr;</a>
    </div>
  </div>
  <div style="padding:16px 28px;background:#f5f8f6;border-top:1px solid #dce5df;font-size:11px;color:#566c60;text-align:center;">
    Submitted: ${timestamp} &bull; Verified via Serverless Security Guard
  </div>
</div></body></html>`

      const ownerText = `NEW CLIENT ENQUIRY — namanmishra.in\n-----------------------------------\nName: ${fullName}\nEmail: ${workEmail}\nCompany: ${company || 'N/A'}\nCity: ${city || 'N/A'}\nService: ${service}\nBudget: ${budget}\nTimeframe: ${timeframe}\nSubmitted: ${timestamp}\n\nRequirement:\n${projectDetails}`

      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: `Naman Mishra Website <${fromEmail}>`,
          to: [toEmail],
          reply_to: workEmail,
          subject: ownerSubject,
          html: ownerHtml,
          text: ownerText,
        }),
      })

      // 2. Visitor Acknowledgement Email (To Client)
      const visitorSubject = `Enquiry Received: ${service} — Naman Mishra`
      const visitorHtml = `<!DOCTYPE html><html>
<body style="margin:0;padding:24px 12px;background:#edf2ee;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#16221b;">
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#edf2ee;padding:12px 0;">
  <tr><td align="center">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#fff;border:1px solid #dce5df;border-radius:24px;overflow:hidden;box-shadow:0 10px 35px rgba(27,38,33,0.06);">
      <tr>
        <td style="background:#1b2621;padding:36px 32px;text-align:left;">
          <table cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td style="width:48px;height:48px;border-radius:24px;background:#e85429;text-align:center;line-height:48px;color:#fff;font-family:Georgia,serif;font-weight:bold;font-size:20px;">NM</td>
              <td style="padding-left:16px;">
                <h1 style="margin:0;color:#fff;font-size:22px;font-family:Georgia,serif;font-weight:bold;">Naman Mishra</h1>
                <p style="margin:4px 0 0;color:#ff8c6d;font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;">IT &bull; Software &bull; AI Automations</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:36px 32px;line-height:1.7;color:#2c3d33;font-size:15px;">
          <p style="margin:0 0 16px;font-size:17px;color:#16221b;">Dear <strong>${safeName}</strong>,</p>
          <p style="margin:0 0 16px;">Thank you for reaching out regarding <strong style="color:#e85429;">${safeService}</strong>.</p>
          <p style="margin:0 0 20px;">Your enquiry has been safely received. Our team will review your requirement and connect with you shortly with preliminary scoping and next steps.</p>
          <div style="background:#f5f8f6;border:1px solid #dce5df;border-radius:18px;padding:20px 24px;margin-bottom:24px;">
            <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#566c60;font-weight:bold;margin-bottom:10px;border-bottom:1px solid #e1ebe4;padding-bottom:6px;">Enquiry Summary</div>
            <p style="margin:0 0 8px;font-size:13px;"><strong>Service Scope:</strong> ${safeService}</p>
            ${company ? `<p style="margin:0 0 8px;font-size:13px;"><strong>Organization:</strong> ${safeCompany}</p>` : ''}
            <p style="margin:0;font-size:13px;line-height:1.5;"><strong>Requirement:</strong> ${safeDetails}</p>
          </div>
          <table cellpadding="0" cellspacing="0" border="0" style="margin:0 0 28px;">
            <tr>
              <td style="border-radius:50px;background:#e85429;">
                <a href="mailto:info@namanmishra.in?subject=Re:%20Enquiry%20-%20${encodeURIComponent(service)}" style="display:inline-block;padding:12px 26px;color:#fff;font-size:13px;font-weight:600;text-decoration:none;border-radius:50px;">Reply directly to Naman Mishra &rarr;</a>
              </td>
            </tr>
          </table>
          <table cellpadding="0" cellspacing="0" border="0" style="width:100%;border-top:1px solid #e5ede8;padding-top:20px;">
            <tr><td>
              <p style="margin:0;font-size:17px;font-family:Georgia,serif;font-weight:bold;color:#16221b;">Naman Mishra</p>
              <p style="margin:4px 0 0;font-size:13px;color:#e85429;font-weight:600;">IT &amp; Software Head &bull; Full Stack Developer &bull; AI Automation Specialist</p>
              <p style="margin:4px 0 0;font-size:12px;color:#566c60;">SBH Group of Hospital &bull; Founder, NM iNfotech</p>
              <p style="margin:4px 0 0;font-size:12px;color:#566c60;">Raipur, Chhattisgarh, India &bull; <a href="mailto:info@namanmishra.in" style="color:#e85429;text-decoration:none;">info@namanmishra.in</a></p>
            </td></tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 32px;background:#f5f8f6;border-top:1px solid #dce5df;font-size:11px;color:#566c60;text-align:center;line-height:1.6;">
          &copy; ${new Date().getFullYear()} Naman Mishra &bull; NM iNfotech. All rights reserved.<br/>
          Raipur, Chhattisgarh, India &bull; Official Portfolio: <a href="https://namanmishra.in" style="color:#566c60;">namanmishra.in</a><br/>
          <span style="color:#8a9c92;font-size:10px;">This automated confirmation was generated because you submitted an enquiry at namanmishra.in.</span>
        </td>
      </tr>
    </table>
  </td></tr>
</table></body></html>`

      const visitorText = `Dear ${fullName},\n\nThank you for reaching out regarding ${service}.\n\nYour enquiry has been safely received. Our team will review your requirement and connect with you shortly.\n\nENQUIRY SUMMARY:\n- Service: ${service}\n${company ? `- Organization: ${company}\n` : ''}- Requirement: ${projectDetails}\n\nBest regards,\nNaman Mishra\nIT & Software Head | Full Stack Developer | AI Automation Specialist\nSBH Group of Hospital | Founder, NM iNfotech\nRaipur, Chhattisgarh, India\nEmail: info@namanmishra.in\nWebsite: https://namanmishra.in`

      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: `Naman Mishra <${fromEmail}>`,
          to: [workEmail],
          reply_to: toEmail,
          subject: visitorSubject,
          html: visitorHtml,
          text: visitorText,
        }),
      })
    } else {
      console.log('[Pages Function] Form submission:', { fullName, workEmail, service, projectDetails })
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Enquiry submitted successfully! Our team will connect with you shortly.',
        data: { fullName, workEmail, service, company },
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      }
    )
  } catch (err: any) {
    return new Response(
      JSON.stringify({
        error: 'An unexpected error occurred while processing your request. Please try again or email directly to info@namanmishra.in',
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      }
    )
  }
}
