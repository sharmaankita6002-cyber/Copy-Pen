/*
  COPY PEN CONFIGURATION
  1) Put your logo file in this folder and name it logo.png (or change LOGO_PATH).
  2) Add your public WhatsApp number with country code, digits only.
  3) Supabase and Razorpay values are configured only after backend setup.
*/
window.COPY_PEN_CONFIG = {
  LOGO_PATH: "https://photos.app.goo.gl/p8AgPDo2TqsL8wCQ7",                 // <-- YOUR LOGO GOES HERE
  WHATSAPP_NUMBER: "6002193415",                   // <-- e.g. 91XXXXXXXXXX
  SUPABASE_URL: "sb_publishable_nHfQA7qIKH777xMV_9r1FQ_xpDguuJP",                      // <-- Supabase Project URL
  SUPABASE_ANON_KEY: "sb_publishable_nHfQA7qIKH777xMV_9r1FQ_xpDguuJP",                 // <-- Supabase anon/public key only
  ORDER_FUNCTION_URL: "https://lqzcwufqifdnlbelxbyo.supabase.co/functions/v1/dynamic-function"                 // <-- deployed backend order endpoint
};
