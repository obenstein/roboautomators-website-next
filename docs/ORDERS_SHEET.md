# Website orders → "Orders" tab of the registration sheet

Product orders and registrations go to the same Google Sheet, but orders get
their own **Orders** tab, so they never mix with registrations.

How it flows: the cart posts to `/api/orders` on the website. That route checks the
details, prices the order from `src/app/data/products.ts` (so prices can't be changed
in the browser), and sends it to the registration Apps Script with
`program: 'Product Order'`. The script hands it to `handleOrder` (in
`google-apps-script/orders-tab.gs`), which writes one row on the Orders tab and replies
`{"ok": true}`. The customer only sees "Order Placed" after that reply. A retry never
creates a duplicate row.

## One-time setup (about 3 minutes)

1. Open the **registration** Google Sheet, then **Extensions → Apps Script**.
2. Click **+ → Script** next to "Files" and name it `orders-tab`. Paste the whole of
   `google-apps-script/orders-tab.gs` into it. Save.
3. Open the existing script file that has `function doPost(e)`. Add these two lines as
   the first lines inside `doPost`:

   ```js
   var data = JSON.parse(e.postData.contents)
   if (data.program === 'Product Order') return handleOrder(data)
   ```

   Save.
4. **Deploy → Manage deployments**, click the pencil on the current deployment, set
   **Version: New version**, and click **Deploy**. Approve permissions if asked.
   Keep the same deployment: a *new deployment* would give a new URL.

Nothing changes on the website: it already uses this script's URL
(`REGISTRATION_SCRIPT_URL` in `src/app/config/links.ts`).

Until step 4 is done, orders still reach the script but land wherever its registration
code puts them, and the site logs a warning in Vercel ("is orders-tab.gs set up?").

If the script is not opened from the sheet (a standalone script), set
`ORDERS_SPREADSHEET_ID` at the top of `orders-tab.gs` to the sheet's ID.

## The Orders tab

Columns: Order ID, Placed At (PKT), Status, Full Name, Mobile Number, Email, Country,
City, Full Address, Postal Code, Items, Total Quantity, Subtotal, Delivery Fee, Total,
Notes. The tab and header row are created on the first order.

**Status** starts as `New` and has a dropdown (Payment details sent, Paid, Shipped,
Delivered, Cancelled) for tracking each order by hand. **Notes** is free for your own use.
