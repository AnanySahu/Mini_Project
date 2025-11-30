import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

console.log("=== Stripe API loaded ===");

export default async function handler(req, res) {
  console.log("Stripe handler called, method:", req.method);

  if (req.method === "POST") {
    try {
      console.log("Cart body:", req.body);

      const params = {
        submit_type: 'pay',
        mode: 'payment',
        payment_method_types: ['card'],
        billing_address_collection: 'auto',
        line_items: req.body.map((item) => {
          return {
            price_data: {
              currency: 'usd',
              product_data: {
                name: item.name,
              },
              unit_amount: item.price * 100,
            },
            quantity: item.quantity
          }
        }),
        success_url: `${req.headers.origin}/success`,
        cancel_url: `${req.headers.origin}/canceled`,
      };

      const session = await stripe.checkout.sessions.create(params);

      console.log("Stripe Session Created:", session.id);
      res.status(200).json(session);

    } catch (err) {
      console.error("Stripe Checkout Error:", err);
      res.status(500).json({ error: "Stripe checkout failed" });
    }
  } else {
    res.setHeader("Allow", "POST");
    res.status(405).end("Method Not Allowed");
  }
}
console.log("SECRET KEY:", process.env.STRIPE_SECRET_KEY ? "Loaded" : "Missing");