/**
 * Copy this file to:
 *   - micro-inventory-app-v2/js/supabase-config.js
 *   - hisably-admin/js/supabase-config.js
 *
 * Paste values from: Supabase Dashboard → Project Settings → API
 */
window.HISABLY_SUPABASE = {
  // Through our Cloudflare Worker: some Pakistani providers block *.supabase.co directly.
  url: 'https://billaura-api.faisalchaudhary411.workers.dev',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9tcHNrc21ja3h1dWRzaHVreGJnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI4NTU0OTAsImV4cCI6MjEwODQzMTQ5MH0.Zxm-t3zCLylpmGfWOYEw035UYrX01AlNrPB1EDZpqOw',
  // Leave enabled false until keys are set
  enabled: true
};
