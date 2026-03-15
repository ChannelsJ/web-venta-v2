import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount, donorName, donorEmail, message } = body;

    if (!amount || typeof amount !== "number" || amount < 1000) {
      return NextResponse.json(
        { error: "El monto mínimo de donación es $1.000 CLP" },
        { status: 400 }
      );
    }

    if (amount > 10000000) {
      return NextResponse.json(
        { error: "El monto máximo por transacción es $10.000.000 CLP" },
        { status: 400 }
      );
    }

    if (donorEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail)) {
      return NextResponse.json(
        { error: "Email inválido" },
        { status: 400 }
      );
    }

    // If Stripe is configured, create a checkout session
    if (process.env.STRIPE_SECRET_KEY) {
      const { getStripe } = await import("@/lib/stripe");
      const stripe = getStripe();

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "clp",
              product_data: {
                name: "Apoyo al Atleta - TriAthlete Pro",
                description: message
                  ? `Mensaje: ${message.substring(0, 200)}`
                  : "Donación para apoyar al triatleta",
              },
              unit_amount: amount, // CLP doesn't use decimals
            },
            quantity: 1,
          },
        ],
        mode: "payment",
        success_url: `${request.nextUrl.origin}/apoyo?success=true&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${request.nextUrl.origin}/apoyo?canceled=true`,
        customer_email: donorEmail || undefined,
        metadata: {
          donorName: donorName || "Anónimo",
          message: message || "",
        },
      });

      return NextResponse.json({ url: session.url });
    }

    // Demo mode: simulate successful processing
    return NextResponse.json({
      success: true,
      demo: true,
      message: "Donación registrada (modo demo — configura Stripe para pagos reales)",
    });
  } catch (error) {
    console.error("Donation error:", error);
    return NextResponse.json(
      { error: "Error al procesar la donación. Intenta nuevamente." },
      { status: 500 }
    );
  }
}
