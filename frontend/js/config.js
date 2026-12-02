/*
 * Configure this after deploying the Cloudflare Worker menu API.
 * The browser must call your Worker; it cannot read Cloudflare KV directly.
 * Keep private secrets in Worker environment variables, never in this file.
 */
window.ABU_ASALA_CONFIG = {
  MENU_API_URL: "https://abu-asala.mahmoudsaberebra.workers.dev/api/menu",       // Example: https://abu-asala-api.example.workers.dev/api/menu
  PUBLIC_MENU_TOKEN: "",  // Optional. Leave empty if the menu is public. Never put a private secret here.
  DELIVERY_FEE: 15,
  ORDER_API_URL: "https://breeze-amber-scale.ngrok-free.dev/webhook-test/25210bd7-b5e6-48f7-b01f-a261775eea1f" //"https://breeze-amber-scale.ngrok-free.dev/webhook/25210bd7-b5e6-48f7-b01f-a261775eea1f"
};
