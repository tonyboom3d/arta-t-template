import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/policies")({
  head: () => ({
    meta: [
      { title: "Shipping, returns & policies — ARTA" },
      { name: "description", content: "How ARTA ships, packs and accepts returns, plus product care and contact details." },
    ],
  }),
  component: PoliciesPage,
});

const SECTIONS = [
  {
    id: "shipping",
    title: "Shipping & delivery",
    body: [
      "Orders placed before 2pm on a working day leave the studio the same day. Standard delivery is 2–4 working days; express is next working day for orders placed before midday.",
      "Shipping is free over $75. Below that, standard shipping is $6.50 and express is $12. Paper, blocks and canvases travel boarded and shrink-wrapped so corners arrive square.",
      "Canvas over 60cm and glass items are sent in rigid cases and may ship separately from the rest of your order.",
    ],
  },
  {
    id: "returns",
    title: "Returns & exchanges",
    body: [
      "Unopened stock can be returned within 30 days of delivery for a full refund. Opened paint, ink and mediums cannot be resold and are not returnable unless the product is faulty.",
      "If a tube has split, a block has arrived damaged, or the wrong item was sent, contact us with the order reference and a photograph and we will replace it.",
      "Refunds are issued to the original payment method within five working days of the return arriving.",
    ],
  },
  {
    id: "care",
    title: "Product care",
    body: [
      "Store oil paint and mediums away from direct heat. Skinning in the tube is normal once opened; remove the skin rather than mixing it in.",
      "Rinse natural hair brushes with lukewarm water and a pH-neutral soap, reshape the point and dry them flat or hanging, never upright in a jar.",
      "Keep watercolour blocks wrapped when not in use. Gummed blocks should be opened from the unglued edge with a blunt knife.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy",
    body: [
      "This storefront is a demonstration build. It stores your bag and saved items in your own browser only, and no order, payment or contact details are sent to a server.",
      "No analytics or advertising trackers are loaded on this site.",
    ],
  },
  {
    id: "terms",
    title: "Terms",
    body: [
      "Prices are shown in US dollars and include applicable taxes. Product photography is representative; slight colour variation between screens is unavoidable.",
      "Because this is a demo storefront, no order placed here is binding and nothing will be charged or shipped.",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    body: [
      "Our studio counter is open Monday to Saturday, 9am to 6pm. Bring a swatch book, a failed painting, or both — we would rather see the problem than describe it.",
      "For order questions, quote the reference from your confirmation. For material advice, tell us the medium, the surface and what went wrong.",
    ],
  },
];

function PoliciesPage() {
  return (
    <div className="mx-auto w-full max-w-[1600px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
      <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">Customer service</p>
      <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Shipping, returns &amp; policies</h1>

      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <nav aria-label="Sections" className="lg:col-span-3">
          <ul className="space-y-2.5 lg:sticky lg:top-40">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-sm text-muted-foreground hover:text-accent">
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-12 lg:col-span-7">
          {SECTIONS.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-40">
              <h2 className="font-display text-xl font-bold tracking-tight">{section.title}</h2>
              <div className="mt-3 space-y-3">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-[15px] leading-[1.75] text-foreground/80">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}