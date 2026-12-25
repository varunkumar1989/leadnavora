// The n8n "Broker Lead Qualifier (Test)" webhook. Works only while that workflow is published.
// To move to another n8n account, set VITE_WEBHOOK_URL in Vercel (or change the fallback below). See n8n/IMPORT.md.
export const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL || 'https://airtribe.app.n8n.cloud/webhook/broker-lead-test';
export const BRAND = 'LeadNavora AI';
export const SOURCE = 'LeadNavora AI demo site';
export const PROPERTY = 'LeadNavora AI Residences (demo)';
export const LINKEDIN = 'https://www.linkedin.com/in/varun-pm01';
// LinkedIn links are hidden for now. Set to true to show them again (founder and "Why I built this" sections).
export const SHOW_LINKEDIN = false;
// Your WhatsApp Business number with country code, digits only, e.g. '919876543210'. The chat button stays hidden while this is empty.
export const WHATSAPP = import.meta.env.VITE_WHATSAPP || '919211315006';
// Path to your photo in public/, e.g. '/varun.jpg'. Initials show while this is empty.
export const FOUNDER_PHOTO = 'https://varun-pm-resume.netlify.app/profile.jpg';
