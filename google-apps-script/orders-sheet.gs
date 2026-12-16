/**
 * RoboAutomators website → Google Sheet order log.
 *
 * Paste this whole file into the order sheet's Apps Script editor
 * (Extensions → Apps Script), then Deploy → New deployment → Web app,
 * "Execute as: Me", "Who has access: Anyone". Full steps: docs/ORDERS_SHEET.md.
 *
 * Each order placed on the website becomes one row on the "Orders" tab.
 * The tab and its header row are created on the first order if missing.
 * The same Order ID is never written twice, so a retried request is safe.
 */

var SHEET_NAME = 'Orders'
var TIME_ZONE = 'Asia/Karachi'

var HEADERS = [
  'Order ID',
  'Placed At (PKT)',
  'Status',
  'Full Name',
  'Mobile Number',
  'Email',
  'Country',
  'City',
  'Full Address',
  'Postal Code',
  'Items',
  'Total Quantity',
  'Subtotal (PKR)',
  'Delivery Fee (PKR)',
  'Total (PKR)',
  'Notes',
]

function doPost(e) {
  try {
    var order = JSON.parse((e && e.postData && e.postData.contents) || '{}')

    // Optional shared secret: set ORDER_SECRET in Project Settings → Script
    // properties, and the same value as ORDER_SHEET_SECRET on Vercel.
    var secret = PropertiesService.getScriptProperties().getProperty('ORDER_SECRET')
    if (secret && order.secret !== secret) return reply_({ ok: false, error: 'unauthorized' })

    if (!order.orderId) return reply_({ ok: false, error: 'missing orderId' })

    var lock = LockService.getScriptLock()
    lock.waitLock(20000)
    try {
      var sheet = getSheet_()
      var existing = sheet
        .getRange('A:A')
        .createTextFinder(String(order.orderId))
        .matchEntireCell(true)
        .findNext()
      if (existing) return reply_({ ok: true, orderId: order.orderId, row: existing.getRow(), duplicate: true })

      var placedAt = order.placedAt ? new Date(order.placedAt) : new Date()
      var row = [
        text_(order.orderId),
        Utilities.formatDate(placedAt, TIME_ZONE, 'yyyy-MM-dd HH:mm'),
        'New',
        text_(order.fullName),
        text_(order.phone),
        text_(order.email),
        text_(order.country),
        text_(order.city),
        text_(order.address),
        text_(order.postalCode),
        text_(order.items),
        Number(order.totalQuantity) || 0,
        Number(order.subtotal) || 0,
        Number(order.deliveryFee) || 0,
        Number(order.total) || 0,
        '',
      ]
      sheet.appendRow(row)
      return reply_({ ok: true, orderId: order.orderId, row: sheet.getLastRow() })
    } finally {
      lock.releaseLock()
    }
  } catch (err) {
    return reply_({ ok: false, error: String(err) })
  }
}

// Lets you open the web app URL in a browser to check the deployment works.
function doGet() {
  return reply_({ ok: true, service: 'roboautomators-orders', sheet: SHEET_NAME })
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet()
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME)
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS)
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#eef2ff')
    sheet.setFrozenRows(1)
    // Status dropdown so each order can be tracked by hand.
    var rule = SpreadsheetApp.newDataValidation()
      .requireValueInList(['New', 'Payment details sent', 'Paid', 'Shipped', 'Delivered', 'Cancelled'], true)
      .setAllowInvalid(true)
      .build()
    sheet.getRange(2, 3, sheet.getMaxRows() - 1, 1).setDataValidation(rule)
  }
  return sheet
}

// Keeps customer text as plain text: stops "=..." or "+92..." being read as a
// formula and keeps the leading 0 on numbers like 03001234567.
function text_(value) {
  var s = value == null ? '' : String(value).trim()
  if (/^[=+\-@]/.test(s) || /^[\d\s]+$/.test(s)) return "'" + s
  return s
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
