import { createClient } from '@blinkdotnew/sdk'

export const blink = createClient({
  projectId: import.meta.env.VITE_BLINK_PROJECT_ID || 'eagler-pvp-client-ofubjakg',
  publishableKey: import.meta.env.VITE_BLINK_PUBLISHABLE_KEY || 'blnk_pk_vj3hlTp9wZUqrxBuTH9l9NhEBcgBE1hj',
  authRequired: false,
  auth: { mode: 'managed' },
})
