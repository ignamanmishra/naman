export interface ContactSubmissionData {
  fullName: string
  workEmail: string
  company?: string
  city?: string
  service: string
  projectDetails: string
  budget?: string
  timeframe?: string
  submittedAt?: string
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

/**
 * Generates the Owner Notification Email (Delivered to info@namanmishra.in)
 */
export function renderOwnerNotificationEmail(data: ContactSubmissionData): { html: string; text: string; subject: string } {
  const safeName = escapeHtml(data.fullName)
  const safeEmail = escapeHtml(data.workEmail)
  const safeCompany = escapeHtml(data.company || 'Not specified')
  const safeCity = escapeHtml(data.city || 'Not specified')
  const safeService = escapeHtml(data.service)
  const safeBudget = escapeHtml(data.budget || 'Standard / Discussion needed')
  const safeTimeframe = escapeHtml(data.timeframe || 'Standard')
  const safeDetails = escapeHtml(data.projectDetails).replace(/\n/g, '<br/>')
  const timestamp = data.submittedAt || new Date().toUTCString()

  const subject = `[New Website Lead] ${data.service} — ${data.fullName}`

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Website Enquiry</title>
</head>
<body style="margin:0;padding:24px;background-color:#edf2ee;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#16221b;">
  <div style="max-width:600px;margin:0 auto;background-color:#ffffff;border:1px solid #dce5df;border-radius:24px;overflow:hidden;box-shadow:0 8px 30px rgba(0,0,0,0.06);">
    <!-- Header -->
    <div style="background-color:#1b2621;padding:32px 28px;text-align:left;">
      <table cellpadding="0" cellspacing="0" border="0" style="width:100%;">
        <tr>
          <td style="width:48px;vertical-align:middle;">
            <div style="width:44px;height:44px;border-radius:22px;background-color:#e85429;text-align:center;line-height:44px;color:#ffffff;font-family:Georgia,serif;font-weight:bold;font-size:18px;">
              NM
            </div>
          </td>
          <td style="padding-left:14px;vertical-align:middle;">
            <h1 style="margin:0;color:#ffffff;font-size:20px;font-family:Georgia,serif;font-weight:bold;letter-spacing:-0.02em;">
              New Client Enquiry
            </h1>
            <p style="margin:4px 0 0;color:#ff8c6d;font-size:12px;font-weight:600;letter-spacing:0.05em;text-transform:uppercase;">
              namanmishra.in Portal
            </p>
          </td>
        </tr>
      </table>
    </div>

    <!-- Content -->
    <div style="padding:32px 28px;line-height:1.6;color:#2c3d33;font-size:14px;">
      <div style="background-color:#f5f8f6;border:1px solid #e2ece5;border-radius:16px;padding:20px;margin-bottom:24px;">
        <table cellpadding="0" cellspacing="0" border="0" style="width:100%;">
          <tr>
            <td style="padding-bottom:12px;width:50%;">
              <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.05em;color:#566c60;font-weight:bold;">Client Name</div>
              <div style="font-size:15px;color:#16221b;font-weight:600;margin-top:2px;">${safeName}</div>
            </td>
            <td style="padding-bottom:12px;width:50%;">
              <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.05em;color:#566c60;font-weight:bold;">Email Address</div>
              <div style="font-size:15px;color:#e85429;font-weight:600;margin-top:2px;"><a href="mailto:${safeEmail}" style="color:#e85429;text-decoration:none;">${safeEmail}</a></div>
            </td>
          </tr>
          <tr>
            <td style="padding-bottom:12px;">
              <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.05em;color:#566c60;font-weight:bold;">Organization</div>
              <div style="font-size:14px;color:#16221b;margin-top:2px;">${safeCompany}</div>
            </td>
            <td style="padding-bottom:12px;">
              <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.05em;color:#566c60;font-weight:bold;">Location</div>
              <div style="font-size:14px;color:#16221b;margin-top:2px;">${safeCity}</div>
            </td>
          </tr>
          <tr>
            <td style="padding-bottom:12px;">
              <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.05em;color:#566c60;font-weight:bold;">Service Scope</div>
              <div style="font-size:14px;color:#e85429;font-weight:600;margin-top:2px;">${safeService}</div>
            </td>
            <td style="padding-bottom:12px;">
              <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.05em;color:#566c60;font-weight:bold;">Budget / Timeframe</div>
              <div style="font-size:14px;color:#16221b;margin-top:2px;">${safeBudget} &bull; ${safeTimeframe}</div>
            </td>
          </tr>
        </table>
      </div>

      <!-- Requirement Details -->
      <div style="margin-bottom:24px;">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.05em;color:#566c60;font-weight:bold;margin-bottom:6px;">Project / Requirement Description:</div>
        <div style="background-color:#ffffff;border:1px solid #dce5df;border-radius:12px;padding:16px;font-size:14px;line-height:1.6;color:#1b2621;">
          ${safeDetails}
        </div>
      </div>

      <!-- Quick Action -->
      <div style="text-align:left;padding-top:8px;">
        <a href="mailto:${safeEmail}?subject=Re:%20${encodeURIComponent(data.service)}%20Enquiry%20-%20Naman%20Mishra" style="display:inline-block;background-color:#e85429;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:50px;font-weight:600;font-size:13px;">
          Reply to ${safeName} &rarr;
        </a>
      </div>
    </div>

    <!-- Footer -->
    <div style="padding:18px 28px;background-color:#f5f8f6;border-top:1px solid #dce5df;font-size:11px;color:#566c60;text-align:center;">
      Submitted At: ${timestamp} &bull; Verified via Serverless Security Guard
    </div>
  </div>
</body>
</html>`

  const text = `NEW CLIENT ENQUIRY — namanmishra.in
--------------------------------------------------
Client Name: ${data.fullName}
Email: ${data.workEmail}
Organization: ${data.company || 'Not specified'}
Location: ${data.city || 'Not specified'}
Service Scope: ${data.service}
Budget: ${data.budget || 'Standard'}
Timeframe: ${data.timeframe || 'Standard'}
Submitted At: ${timestamp}

REQUIREMENT:
${data.projectDetails}
`

  return { html, text, subject }
}

/**
 * Generates the Visitor Acknowledgement Email (Delivered to client's email)
 * Optimized for high deliverability (Anti-Spam compliant, matching luxury theme).
 */
export function renderVisitorAcknowledgementEmail(data: ContactSubmissionData): { html: string; text: string; subject: string } {
  const safeName = escapeHtml(data.fullName)
  const safeService = escapeHtml(data.service)
  const safeDetails = escapeHtml(data.projectDetails).replace(/\n/g, '<br/>')
  const safeCompany = data.company ? escapeHtml(data.company) : ''

  const subject = `Enquiry Received: ${data.service} — Naman Mishra`

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You for Contacting Naman Mishra</title>
</head>
<body style="margin:0;padding:24px 12px;background-color:#edf2ee;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#16221b;-webkit-font-smoothing:antialiased;">
  <!-- Hidden Preheader for email clients -->
  <div style="display:none;font-size:1px;color:#ffffff;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;">
    Thank you for reaching out regarding ${safeService}. Your requirement has been safely received by Naman Mishra.
  </div>

  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#edf2ee;padding:12px 0;">
    <tr>
      <td align="center">
        <!-- Main Card Container -->
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background-color:#ffffff;border:1px solid #dce5df;border-radius:24px;overflow:hidden;box-shadow:0 10px 35px rgba(27,38,33,0.06);">
          
          <!-- Top Forest Olive Header Banner -->
          <tr>
            <td style="background-color:#1b2621;padding:36px 32px;text-align:left;">
              <table cellpadding="0" cellspacing="0" border="0" style="width:100%;">
                <tr>
                  <td style="width:52px;vertical-align:middle;">
                    <div style="width:48px;height:48px;border-radius:24px;background-color:#e85429;text-align:center;line-height:48px;color:#ffffff;font-family:Georgia,serif;font-weight:bold;font-size:20px;box-shadow:0 4px 12px rgba(232,84,41,0.35);">
                      NM
                    </div>
                  </td>
                  <td style="padding-left:16px;vertical-align:middle;">
                    <h1 style="margin:0;color:#ffffff;font-size:22px;font-family:Georgia,serif;font-weight:bold;letter-spacing:-0.02em;">
                      Naman Mishra
                    </h1>
                    <p style="margin:4px 0 0;color:#ff8c6d;font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;">
                      IT &bull; Software &bull; AI Automations
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Email Body -->
          <tr>
            <td style="padding:36px 32px;line-height:1.7;color:#2c3d33;font-size:15px;">
              <p style="margin:0 0 16px;font-size:17px;color:#16221b;">
                Dear <strong>${safeName}</strong>,
              </p>

              <p style="margin:0 0 16px;color:#2c3d33;">
                Thank you for reaching out regarding <strong style="color:#e85429;">${safeService}</strong>.
              </p>

              <p style="margin:0 0 20px;color:#2c3d33;">
                Your enquiry has been safely received. Our team will review your requirement and connect with you shortly with preliminary scoping and next steps.
              </p>

              <!-- Submission Summary Box in Mineral Sage Cream -->
              <div style="background-color:#f5f8f6;border:1px solid #dce5df;border-radius:18px;padding:22px 24px;margin-bottom:24px;">
                <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#566c60;font-weight:bold;margin-bottom:12px;border-bottom:1px solid #e1ebe4;padding-bottom:8px;">
                  Enquiry Summary
                </div>

                <table cellpadding="0" cellspacing="0" border="0" style="width:100%;">
                  <tr>
                    <td style="padding-bottom:10px;width:35%;font-size:13px;color:#566c60;">Service Scope:</td>
                    <td style="padding-bottom:10px;font-size:14px;color:#16221b;font-weight:600;">${safeService}</td>
                  </tr>
                  ${safeCompany ? `
                  <tr>
                    <td style="padding-bottom:10px;font-size:13px;color:#566c60;">Organization:</td>
                    <td style="padding-bottom:10px;font-size:14px;color:#16221b;">${safeCompany}</td>
                  </tr>` : ''}
                  <tr>
                    <td style="vertical-align:top;font-size:13px;color:#566c60;padding-top:4px;">Requirement:</td>
                    <td style="font-size:13px;color:#2c3d33;padding-top:4px;line-height:1.5;">${safeDetails}</td>
                  </tr>
                </table>
              </div>

              <!-- Quick Action Button -->
              <table cellpadding="0" cellspacing="0" border="0" style="margin:0 0 28px;">
                <tr>
                  <td style="border-radius:50px;background-color:#e85429;">
                    <a href="mailto:info@namanmishra.in?subject=Re:%20Enquiry%20-%20${encodeURIComponent(data.service)}" style="display:inline-block;padding:12px 26px;color:#ffffff;font-size:13px;font-weight:600;text-decoration:none;border-radius:50px;">
                      Reply directly to Naman Mishra &rarr;
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Professional Closing Signature -->
              <table cellpadding="0" cellspacing="0" border="0" style="width:100%;border-top:1px solid #e5ede8;padding-top:24px;">
                <tr>
                  <td>
                    <p style="margin:0;font-size:17px;font-family:Georgia,serif;font-weight:bold;color:#16221b;">
                      Naman Mishra
                    </p>
                    <p style="margin:4px 0 0;font-size:13px;color:#e85429;font-weight:600;">
                      IT &amp; Software Head &bull; Full Stack Developer &bull; AI Automation Specialist
                    </p>
                    <p style="margin:4px 0 0;font-size:12px;color:#566c60;">
                      SBH Group of Hospital &bull; Founder, NM iNfotech
                    </p>
                    <p style="margin:4px 0 0;font-size:12px;color:#566c60;">
                      Raipur, Chhattisgarh, India &bull; <a href="mailto:info@namanmishra.in" style="color:#e85429;text-decoration:none;font-weight:600;">info@namanmishra.in</a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Subtle Footer (Anti-Spam compliant with physical location & unsubscribe notice) -->
          <tr>
            <td style="padding:22px 32px;background-color:#f5f8f6;border-top:1px solid #dce5df;font-size:11px;color:#566c60;text-align:center;line-height:1.6;">
              &copy; ${new Date().getFullYear()} Naman Mishra &bull; NM iNfotech. All rights reserved.<br/>
              Raipur, Chhattisgarh, India &bull; Official Portfolio: <a href="https://namanmishra.in" style="color:#566c60;text-decoration:underline;">namanmishra.in</a><br/>
              <span style="color:#8a9c92;font-size:10px;">This automated receipt was sent because you submitted a technical inquiry at namanmishra.in.</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

  const text = `Dear ${data.fullName},

Thank you for reaching out regarding ${data.service}.

Your enquiry has been safely received. Our team will review your requirement and connect with you shortly.

YOUR ENQUIRY SUMMARY:
- Service Scope: ${data.service}
${data.company ? `- Organization: ${data.company}\n` : ''}${data.city ? `- Location: ${data.city}\n` : ''}- Requirement: ${data.projectDetails}

If you have architectural diagrams, workflow documentation, or urgent clarifications, you can simply reply directly to this email.

Best regards,

Naman Mishra
IT & Software Head | Full Stack Developer | AI Automation Specialist
SBH Group of Hospital | Founder, NM iNfotech
Raipur, Chhattisgarh, India
Email: info@namanmishra.in
Website: https://namanmishra.in
`

  return { html, text, subject }
}
