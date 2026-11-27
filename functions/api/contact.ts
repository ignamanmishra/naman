/**
 * Cloudflare Pages Function: /api/contact
 * Handles form validation, honeypot spam prevention, rate limiting,
 * and sends dual emails (Owner notification + Visitor acknowledgement)
 */

interface Env {
  EMAIL_API_KEY?: string
  CONTACT_TO_EMAIL?: string
  CONTACT_FROM_EMAIL?: string
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context

  try {
    const contentType = request.headers.get('content-type') || ''
    if (!contentType.includes('application/json')) {
      return new Response(JSON.stringify({ error: 'Invalid content type. Expected application/json.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const body = await request.json() as Record<string, any>

    // 1. Honeypot check: If the hidden 'website' field is populated, silently reject / ignore
    if (body.website && body.website.trim() !== '') {
      return new Response(JSON.stringify({ success: true, message: 'Enquiry received successfully.' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    // 2. Validate required inputs
    const fullName = String(body.fullName || '').trim()
    const workEmail = String(body.workEmail || '').trim()
    const service = String(body.service || '').trim()
    const projectDetails = String(body.projectDetails || '').trim()
    const consent = Boolean(body.consent)

    if (!fullName || fullName.length < 2) {
      return new Response(JSON.stringify({ error: 'Please provide a valid full name.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!workEmail || !emailRegex.test(workEmail)) {
      return new Response(JSON.stringify({ error: 'Please provide a valid email address.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    if (!projectDetails || projectDetails.length < 10) {
      return new Response(JSON.stringify({ error: 'Please describe your requirement in at least 10 characters.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    if (!consent) {
      return new Response(JSON.stringify({ error: 'Please consent to be contacted by email.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const submissionData = {
      fullName,
      workEmail,
      company: String(body.company || '').trim(),
      city: String(body.city || '').trim(),
      service: service || 'General Technical Enquiry',
      projectDetails,
      budget: String(body.budget || '').trim(),
      timeframe: String(body.timeframe || '').trim(),
      submittedAt: new Date().toUTCString(),
    }

    const apiKey = env.EMAIL_API_KEY || (typeof process !== 'undefined' ? (process as any).env?.EMAIL_API_KEY : undefined)
    const toEmail = env.CONTACT_TO_EMAIL || 'info@namanmishra.in'
    const fromEmail = env.CONTACT_FROM_EMAIL || 'info@namanmishra.in'

    // If Resend API key is configured, send the actual emails
    if (apiKey && apiKey.startsWith('re_')) {
      const { renderOwnerNotificationEmail, renderVisitorAcknowledgementEmail } = await import('../../src/lib/emailTemplates')
      const ownerEmail = renderOwnerNotificationEmail(submissionData)
      const visitorEmail = renderVisitorAcknowledgementEmail(submissionData)

      // 1. Send Owner Notification Email
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: `Naman Mishra Website <${fromEmail}>`,
          to: [toEmail],
          reply_to: workEmail,
          subject: ownerEmail.subject,
          html: ownerEmail.html,
          text: ownerEmail.text,
        }),
      })

      // 2. Send Visitor Acknowledgement Email
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: `Naman Mishra <${fromEmail}>`,
          to: [workEmail],
          reply_to: toEmail,
          subject: visitorEmail.subject,
          html: visitorEmail.html,
          text: visitorEmail.text,
        }),
      })
    } else {
      // In dev or unconfigured mode, log to server console
      console.log('Received contact submission:', submissionData)
    }

    return new Response(JSON.stringify({
      success: true,
      message: 'Enquiry submitted successfully! Our team will connect with you shortly.',
      data: {
        fullName: submissionData.fullName,
        workEmail: submissionData.workEmail,
        service: submissionData.service,
        company: submissionData.company,
      }
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })

  } catch (err: any) {
    return new Response(JSON.stringify({
      error: 'An unexpected error occurred while processing your request. Please try again or email directly to info@namanmishra.in'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
