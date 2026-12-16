/**
 * RoboAutomators website orders → "Orders" tab of the registration spreadsheet.
 *
 * Add this as a NEW file in the registration form's Apps Script project
 * (the script the website's registration forms already post to), then add one
 * line at the top of that script's doPost. Full steps: docs/ORDERS_SHEET.md.
 *
 * Each website order becomes one row on the "Orders" tab, kept apart from the
 * registrations. The tab and header row are created on the first order.
 * The same Order ID is never written twice, so a retried request is safe.
 */

var ORDERS_TAB_NAME = 'Orders'
// Leave empty when this script is opened from the registration sheet
// (Extensions → Apps Script). If it is a standalone script, put the
// registration spreadsheet's ID here (the long code in its URL).
var ORDERS_SPREADSHEET_ID = ''
var ORDERS_TIME_ZONE = 'Asia/Karachi'

var ORDERS_HEADERS = [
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

/**
 * Call from the registration script's doPost, before anything else:
 *   var data = JSON.parse(e.postData.contents)
 *   if (data.program === 'Product Order') return handleOrder(data)
 */
function handleOrder(order) {
  try {
    if (!order.orderId) return ordersReply_({ ok: false, error: 'missing orderId' })

    var lock = LockService.getScriptLock()
    lock.waitLock(20000)
    try {
      var sheet = ordersSheet_()
      var existing = sheet
        .getRange('A:A')
        .createTextFinder(String(order.orderId))
        .matchEntireCell(true)
        .findNext()
      if (existing) return ordersReply_({ ok: true, orderId: order.orderId, row: existing.getRow(), duplicate: true })

      var placedAt = order.placedAt ? new Date(order.placedAt) : new Date()
      var row = [
        ordersText_(order.orderId),
        Utilities.formatDate(placedAt, ORDERS_TIME_ZONE, 'yyyy-MM-dd HH:mm'),
        'New',
        ordersText_(order.fullName),
        ordersText_(order.phone),
        ordersText_(order.email),
        ordersText_(order.country),
        ordersText_(order.city),
        ordersText_(order.address),
        ordersText_(order.postalCode),
        ordersText_(order.items),
        Number(order.totalQuantity) || 0,
        Number(order.subtotal) || 0,
        Number(order.deliveryFee) || 0,
        Number(order.total) || 0,
        '',
      ]
      sheet.appendRow(row)
      return ordersReply_({ ok: true, orderId: order.orderId, row: sheet.getLastRow() })
    } finally {
      lock.releaseLock()
    }
  } catch (err) {
    return ordersReply_({ ok: false, error: String(err) })
  }
}

function ordersSheet_() {
  var ss = ORDERS_SPREADSHEET_ID
    ? SpreadsheetApp.openById(ORDERS_SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet()
  if (!ss) throw new Error('Set ORDERS_SPREADSHEET_ID in orders-tab.gs')
  var sheet = ss.getSheetByName(ORDERS_TAB_NAME) || ss.insertSheet(ORDERS_TAB_NAME)
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(ORDERS_HEADERS)
    sheet.getRange(1, 1, 1, ORDERS_HEADERS.length).setFontWeight('bold').setBackground('#eef2ff')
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
function ordersText_(value) {
  var s = value == null ? '' : String(value).trim()
  if (/^[=+\-@]/.test(s) || /^[\d\s]+$/.test(s)) return "'" + s
  return s
}

function ordersReply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
