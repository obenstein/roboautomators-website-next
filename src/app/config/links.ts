// Single place for the LMS address so every button stays in sync.
export const LMS_URL = 'https://lms.roboautomators.com/'

// Registration Google Apps Script (registration forms post here).
export const REGISTRATION_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzbrxfg7Qu_MQn7TcnfPgB9j5d-cIUiLMCIsvp5mJMBZ9ZoMzTyEpVML81GB61ZQMf6/exec'

// Apps Script web app on the separate orders spreadsheet
// (google-apps-script/orders-sheet.gs). /api/orders sends every order here.
// The ORDERS_SCRIPT_URL environment variable on Vercel overrides it.
// If emptied, orders fall back to the registration script. Setup: docs/ORDERS_SHEET.md.
export const ORDERS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbw7h6vdcuh0TKSl6JBLifUXYGoY1ENDyoXKA9Os4L4tQIy-pLyi2JhpZmQT3zFM635X/exec'
