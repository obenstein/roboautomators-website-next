// Single place for the LMS address so every button stays in sync.
export const LMS_URL = 'https://lms.roboautomators.com/'

// Apps Script web app on the orders Google Sheet (google-apps-script/orders-sheet.gs).
// The cart posts to /api/orders, which forwards each order here. The
// ORDER_SHEET_URL environment variable on Vercel overrides this value.
// Setup steps: docs/ORDERS_SHEET.md.
export const ORDER_SHEET_URL = 'PASTE_ORDERS_WEB_APP_URL_HERE'

// Registration Apps Script. Orders went here before the orders sheet existed,
// and still do while ORDER_SHEET_URL above is not set.
export const LEGACY_ORDER_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbzbrxfg7Qu_MQn7TcnfPgB9j5d-cIUiLMCIsvp5mJMBZ9ZoMzTyEpVML81GB61ZQMf6/exec'
