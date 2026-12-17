# Website orders → separate orders spreadsheet

Orders are kept in their own spreadsheet ("Product customers website"), on the
**Orders** tab, apart from registrations.

How it flows: the cart posts to `/api/orders` on the website. That route checks the
details, prices the order from `src/app/data/products.ts` (so prices can't be changed
in the browser), and sends it to the Apps Script web app on the orders spreadsheet
(`google-apps-script/orders-sheet.gs`). The script writes one row and replies
`{"ok": true}`. The customer only sees "Order Placed" after that reply; if the sheet
can't be reached they see an error and can try again. A retry never creates a duplicate
row.

## One-time setup (about 3 minutes, done by the sheet's owner)

1. Open the orders spreadsheet, then **Extensions → Apps Script**.
2. Replace everything in `Code.gs` with the whole of `google-apps-script/orders-sheet.gs`. Save.
3. **Deploy → New deployment** → gear → **Web app**. Execute as **Me**, Who has access
   **Anyone**. Click **Deploy** and approve the permissions (Advanced → Go to project).
4. Copy the **Web app URL** (ends in `/exec`) and set it as `ORDERS_SCRIPT_URL` in
   `src/app/config/links.ts` (or as the `ORDERS_SCRIPT_URL` env var in Vercel).
5. Opening the URL in a browser should show `{"ok":true,"service":"roboautomators-orders"}`.

While `ORDERS_SCRIPT_URL` is empty, orders fall back to the registration script, which
keeps only part of each order.

To change the script later: **Deploy → Manage deployments → pencil → Version: New
version → Deploy**. That keeps the same URL.

## The Orders tab

Columns: Order ID, Placed At (PKT), Status, Full Name, Mobile Number, Email, Country,
City, Full Address, Postal Code, Items, Total Quantity, Subtotal, Delivery Fee, Total,
Notes. **Status** has a dropdown (New, Payment details sent, Paid, Shipped, Delivered,
Cancelled) for tracking each order by hand.
