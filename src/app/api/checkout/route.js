import Stripe from 'stripe';
import { client } from '@/sanity/client'; // To verify prices if needed, or we trust client for now (prototype)

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(req) {
    try {
        const { cartItems } = await req.json();

        if (!cartItems || cartItems.length === 0) {
            return new Response(JSON.stringify({ error: 'Cart is empty' }), { status: 400 });
        }

        // Advanced: Fetch real prices from Sanity to prevent tampering
        // For now, we use the passed price but ideally we verify.

        const line_items = cartItems.map((item) => {
            return {
                price_data: {
                    currency: 'usd',
                    product_data: {
                        name: item.name,
                        images: item.image && typeof item.image === 'string'
                            ? [`${req.headers.get('origin')}${item.image}`] // Local image
                            : undefined, // Sanity image URL logic triggers if needed
                    },
                    unit_amount: Math.round(item.price * 100), // Stripe expects cents
                },
                quantity: item.quantity,
            };
        });

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items,
            mode: 'payment',
            success_url: `${req.headers.get('origin')}/success`,
            cancel_url: `${req.headers.get('origin')}/?canceled=true`,
        });

        return new Response(JSON.stringify({ url: session.url }), { status: 200 });
    } catch (err) {
        console.error(err);
        return new Response(JSON.stringify({ error: err.message }), { status: 500 });
    }
}
