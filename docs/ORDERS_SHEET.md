# Website orders → Google Sheet

Every order placed on `/cart` becomes one row on the **Orders** tab of the orders sheet.

How it flows: the cart posts to `/api/orders` on the website. That route checks the
details, prices the order from `src/app/data/products.ts` (so prices can't be changed
in the browser), and sends it to an Apps Script web app on the sheet. The customer only
sees "Order Placed" after the sheet confirms the row was written. If the sheet can't be
reached, the customer sees an error and can try again. A retry never creates a duplicate
row.

## One-time setup (about 5 minutes)

1. Open the orders sheet, then **Extensions → Apps Script**.
2. Delete what's in `Code.gs` and paste the whole of `google-apps-script/orders-sheet.gs`. Save.
3. **Deploy → New deployment**. Click the gear next to "Select type" and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, approve the permissions Google asks for, and copy the **Web app URL**
   (it ends in `/exec`).
5. Put that URL in the website, either:
   - in `src/app/config/links.ts` as `ORDER_SHEET_URL`, or
   - as the `ORDER_SHEET_URL` environment variable in Vercel (Project → Settings →
     Environment Variables), then redeploy.
6. Check it: open the Web app URL in a browser. It should show
   `{"ok":true,"service":"roboautomators-orders",...}`.

Until step 5 is done, orders keep going to the registration script, as before.

### Optional: shared secret

To stop anyone who finds the web app URL from adding rows directly, in Apps Script open
**Project Settings → Script properties** and add `ORDER_SECRET` with a long random value.
Add the same value as `ORDER_SHEET_SECRET` in Vercel and redeploy.

## The Orders tab

Columns: Order ID, Placed At (PKT), Status, Full Name, Mobile Number, Email, Country,
City, Full Address, Postal Code, Items, Total Quantity, Subtotal, Delivery Fee, Total,
Notes. The tab and header row are created on the first order.

**Status** starts as `New` and has a dropdown (Payment details sent, Paid, Shipped,
Delivered, Cancelled) for tracking each order by hand. **Notes** is free for your own use.

## Changing the script later

Edit in Apps Script, then **Deploy → Manage deployments → Edit (pencil) → Version: New
version → Deploy**. This keeps the same URL. Creating a *new deployment* instead gives a
new URL, which would then need updating on the website.
