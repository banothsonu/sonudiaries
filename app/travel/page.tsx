import Link from "next/link";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Travel & collaborations",
  description:
    "Plan a trip with Sonu (@sonudiaries): itineraries, consultation calls, follower deals on flights and hotels, and UGC, hotel and destination collaborations for brands.",
  path: "/travel",
});

const forTravellers = [
  {
    title: "Itinerary planning",
    body: "A day-by-day plan built around how you like to travel: routes, stays, timings and the places worth the detour.",
  },
  {
    title: "Consultation call",
    body: "A one-to-one call to talk through your trip, budget and questions before you book.",
  },
  {
    title: "Follower deals",
    body: "Exclusive offers for followers, including discounts on flights and hotels, and coupons on trips and activities.",
  },
  {
    title: "Destination guides",
    body: "Guides to places I've been: Varanasi, Rishikesh, Haridwar, Manali, Delhi, Hyderabad, Gokarna, Mathura and more.",
  },
];

const forBrands = [
  {
    title: "UGC: photos & reels",
    body: "Story-led travel photographs and short-form reels made for your channels, ads and listings.",
  },
  {
    title: "Hotel & homestay stays",
    body: "Honest stay experiences captured in photos and reels, shared with an audience that plans trips.",
  },
  {
    title: "Experiences & tours",
    body: "Treks, food walks, river activities, aartis and cultural experiences, documented as they really feel.",
  },
  {
    title: "Destination campaigns",
    body: "Collaborations with tourism boards and travel brands to tell the story of a place.",
  },
];

const places = ["Varanasi", "Rishikesh", "Haridwar", "Medaram", "Karnataka", "Harishchandragad", "Hyderabad", "Delhi"];

function OfferList({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="mt-6 grid gap-8 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.title} className="border-t border-ink pt-4">
          <h3 className="font-serif text-2xl">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-stone">{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

export default function TravelPage() {
  const instagram = site.socials.find((s) => s.label === "Instagram");
  return (
    <>
      <PageHeader eyebrow="Travel" title="Plan a trip, or tell a story with me.">
        <p>
          I travel India with a camera: ghats at dusk, mountain trails, temple stone and monsoon treks. If you&apos;re
          planning a trip, I can help you plan it. If you&apos;re a brand, hotel or tourism board, let&apos;s create
          something together.
        </p>
      </PageHeader>

      <Container className="space-y-20">
        <section aria-labelledby="travellers">
          <p className="eyebrow">For travellers</p>
          <h2 id="travellers" className="mt-2 font-serif text-4xl">
            Itineraries, deals and hotel plans
          </h2>
          <OfferList items={forTravellers} />
          <a
            href={site.travelStore}
            target="_blank"
            rel="noopener"
            className="mt-10 inline-block bg-ink px-6 py-3 text-paper transition-opacity hover:opacity-80"
          >
            Plan your trip &amp; see follower deals ↗<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </section>

        <section aria-labelledby="brands" className="border-t border-line pt-16">
          <p className="eyebrow">For brands, hotels &amp; tourism boards</p>
          <h2 id="brands" className="mt-2 font-serif text-4xl">
            UGC and travel collaborations
          </h2>
          <OfferList items={forBrands} />
          <p className="mt-10 max-w-2xl leading-relaxed">
            Places I&apos;ve covered include {places.join(", ")}. See the work on{" "}
            <Link href="/photography" className="link-underline">
              the photography page
            </Link>
            {instagram && (
              <>
                {" "}
                or on{" "}
                <a href={instagram.href} target="_blank" rel="me noopener" className="link-underline">
                  Instagram ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </>
            )}
            .
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-block bg-ink px-6 py-3 text-paper transition-opacity hover:opacity-80"
            >
              Start a collaboration →
            </Link>
            <a
              href={`mailto:${site.email}?subject=Travel%20collaboration`}
              className="inline-block border border-ink px-6 py-3 transition-colors hover:bg-beige"
            >
              Email {site.email}
            </a>
          </div>
        </section>
      </Container>
    </>
  );
}
