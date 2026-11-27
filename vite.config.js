import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Dev middleware to process /api/contact locally and send real emails via Resend
function contactApiDevPlugin(env) {
  return {
    name: 'contact-api-dev-plugin',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        // Handle CORS preflight
        if (req.method === 'OPTIONS') {
          res.statusCode = 204
          res.setHeader('Access-Control-Allow-Origin', '*')
          res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
          res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
          res.end()
          return
        }

        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.setHeader('Access-Control-Allow-Origin', '*')
          res.end(JSON.stringify({ error: 'Method Not Allowed. Only POST is accepted.' }))
          return
        }

        let body = ''
        req.on('data', (chunk) => {
          body += chunk
        })

        req.on('end', async () => {
          try {
            const data = JSON.parse(body || '{}')

            // Honeypot check
            if (data.website && data.website.trim() !== '') {
              res.statusCode = 200
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ success: true, message: 'Enquiry received.' }))
              return
            }

            if (!data.fullName || !data.workEmail || !data.projectDetails || !data.consent) {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: 'Missing required fields or consent.' }))
              return
            }

            const apiKey = env.EMAIL_API_KEY || process.env.EMAIL_API_KEY
            const toEmail = env.CONTACT_TO_EMAIL || process.env.CONTACT_TO_EMAIL || 'info@namanmishra.in'
            const fromEmail = env.CONTACT_FROM_EMAIL || process.env.CONTACT_FROM_EMAIL || 'info@namanmishra.in'

            if (apiKey && apiKey.startsWith('re_')) {
              try {
                // Dynamically import the email templates to send rich HTML
                const { renderOwnerNotificationEmail, renderVisitorAcknowledgementEmail } = await import('./src/lib/emailTemplates.ts')
                
                const submissionData = {
                  fullName: data.fullName,
                  workEmail: data.workEmail,
                  company: data.company || '',
                  city: data.city || '',
                  service: data.service || 'General Technical Enquiry',
                  projectDetails: data.projectDetails || '',
                  budget: data.budget || '',
                  timeframe: data.timeframe || '',
                  submittedAt: new Date().toUTCString(),
                }

                const ownerEmail = renderOwnerNotificationEmail(submissionData)
                const visitorEmail = renderVisitorAcknowledgementEmail(submissionData)

                // 1. Send Rich HTML Notification to Owner (info@namanmishra.in)
                const ownerRes = await fetch('https://api.resend.com/emails', {
                  method: 'POST',
                  headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify({
                    from: `Naman Mishra Website <${fromEmail}>`,
                    to: [toEmail],
                    reply_to: data.workEmail,
                    subject: ownerEmail.subject,
                    html: ownerEmail.html,
                    text: ownerEmail.text,
                  }),
                })
                const ownerResult = await ownerRes.json()
                console.log('[Resend] Owner notification sent:', ownerResult)

                // 2. Send Rich Editorial Styled Acknowledgment to Visitor / Client
                const visitorRes = await fetch('https://api.resend.com/emails', {
                  method: 'POST',
                  headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify({
                    from: `Naman Mishra <${fromEmail}>`,
                    to: [data.workEmail],
                    reply_to: toEmail,
                    subject: visitorEmail.subject,
                    html: visitorEmail.html,
                    text: visitorEmail.text,
                  }),
                })
                const visitorResult = await visitorRes.json()
                console.log('[Resend] Visitor acknowledgement sent:', visitorResult)
              } catch (sendErr) {
                console.error('[Resend Send Error]', sendErr)
              }
            } else {
              console.log('[Dev Contact API] Successfully processed enquiry from:', data.fullName, `<${data.workEmail}>`)
            }

            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({
              success: true,
              message: 'Enquiry submitted successfully! Our team will connect with you shortly.',
              data: {
                fullName: data.fullName,
                workEmail: data.workEmail,
                service: data.service,
                company: data.company,
              }
            }))
          } catch (e) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: 'Failed to process enquiry.' }))
          }
        })
      })
    }
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), contactApiDevPlugin(env)],
    base: '/',
    build: {
      outDir: 'dist',
      sourcemap: true,
      minify: 'esbuild',
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router-dom')) {
              return 'vendor'
            }
            if (id.includes('node_modules/framer-motion')) {
              return 'framer'
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'lucide'
            }
          },
        },
      },
    },
    server: {
      port: 5173,
      open: false,
    },
  }
})
