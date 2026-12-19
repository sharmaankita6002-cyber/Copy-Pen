# Copy Pen website + admin starter

This is a responsive starter project for Copy Pen. It includes the customer website, order form, tracking page, admin dashboard UI, logo slot, pricing, and Supabase database schema.

## 1. Add your logo
- Replace `logo.png` in this folder with your own logo image (PNG or JPG).
- Open `config.js` and set `LOGO_PATH: "logo.png"`.
- The current `logo-placeholder.svg` is only a temporary placeholder.

## 2. Configure contact
In `config.js`, set `WHATSAPP_NUMBER` to your full number with country code and digits only, e.g. `91XXXXXXXXXX`.

## 3. Connect Supabase (required for real orders/admin)
1. Create a project at https://supabase.com/.
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Authentication > Users, create your own admin user. Disable public sign-ups in Authentication settings.
4. Copy Project URL and anon/public key into `config.js`.
5. Do NOT put the Supabase service-role key in this website.
6. Deploy a server-side order endpoint (Supabase Edge Function) that validates input and inserts the order using server-side credentials. Set its URL as `ORDER_FUNCTION_URL` in `config.js`.
7. For production, add stricter admin authorization using a dedicated admin role/claim and policies. The example authenticated-user policy is a starter and should be restricted to your own admin account before going live.

## 4. Payment setup (Razorpay)
Payment is intentionally NOT activated by putting a key in the browser. To enable payments:
1. Create/verify your Razorpay merchant account.
2. Put the Razorpay Key ID and Key Secret only in server-side environment secrets.
3. Create a backend function to create a Razorpay order using the server secret.
4. On payment success, verify the Razorpay signature on the server and then update `payment_status` and `payment_id` in the database.
5. Never trust a browser-only "paid" flag. Never publish your Razorpay Key Secret or Supabase service-role key.
6. Add the verified checkout flow only after the backend endpoint is deployed.

The current customer flow submits an order request and tells the customer that payment is confirmed separately. This avoids falsely marking an order as paid.

## 5. File uploads
The form currently includes a reference-file picker in the interface. For production, connect it to a private Supabase Storage bucket and upload the file through a secured endpoint. Do not make customer documents publicly readable.

## 6. Deploy the website
You can deploy the static frontend on Netlify, Vercel, or GitHub Pages. For GitHub Pages:
1. Create a new GitHub repository.
2. Upload the files and folders from this project.
3. Open Settings > Pages.
4. Select Deploy from a branch, choose `main` and `/root`, then Save.
5. Your public site URL will appear in Pages settings.

The admin page is at `/admin.html`. Keep the URL private, but remember that a private URL alone is not security; authentication and database policies provide security.

## 7. Important before accepting real orders
This package is a starter, not a fully deployed production service. The frontend, admin UI and SQL schema are provided. Real order submission, private file uploads, public tracking with rate limits, and Razorpay payment verification require the server-side functions described above. Test with dummy data and test-mode payments first.
