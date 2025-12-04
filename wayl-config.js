
export const WAYL_API_KEY = "";

export const WAYL_API_BASE = "https://api.thewayl.com";
export const WEBHOOK_SECRET = "my-webhook-secret-key-12345";
// For local development, use localhost. For production, use your public URL
export const WEBHOOK_URL = "http://localhost:3001/webhook";
export const REDIRECT_URL = typeof window !== 'undefined'
    ? window.location.origin + window.location.pathname
    : "http://localhost:8080/index.html";
