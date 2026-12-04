import Link from "next/link";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description: "About Sonu: builder, explorer and creator. What I do, what I care about and what I'm working on now.",
  path: "/about",
});

// TODO: replace the placeholder copy below with your own story.
const now = [
  "Building this website and the first issues of Letters from Sonu",
  "Learning more about product design and typography",
  "Planning a photo trip somewhere with mountains",
];

const values = [
  { title: "Build in public", text: "Share the work while it's still rough. Feedback beats perfection." },
  { title: "Stay curious", text: "Follow interesting questions, even when they lead somewhere unexpected." },
  { title: "Make it beautiful", text: "Care about the details people feel even when they can't name them." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title="A builder with a notebook and a camera.">
        <p>
          I&apos;m Sonu. This is a placeholder introduction: replace it with a few sentences about who you are,
          where you&apos;re based and what you spend your days making.
        </p>
      </PageHeader>

      <Container className="grid gap-16 md:grid-cols-[1fr_2fr]">
        <div aria-hidden className="aspect-[4/5] w-full bg-beige md:sticky md:top-28">
          {/* TODO: replace with a portrait, e.g. <Image src="/portrait.jpg" alt="Portrait of Sonu" fill /> */}
          <div className="flex h-full items-end p-6 font-serif text-2xl italic text-stone">Portrait</div>
        </div>

        <div className="prose prose-lg prose-editorial max-w-none">
          <h2>The short version</h2>
          <p>
            I like turning ideas into things people can use. Sometimes that&apos;s software, sometimes it&apos;s a
            photo series, sometimes it&apos;s an essay. Sonu Diaries is where all of it lives together.
          </p>
          <p>
            Placeholder paragraph. Talk about your background, the kind of work you do, and what you&apos;re
            excited to explore next. Keep it personal; this is your diary, after all.
          </p>

          <h2>Now</h2>
          <ul>
            {now.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>What I believe</h2>
          <div className="not-prose mt-6 grid gap-8 sm:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="border-t border-ink pt-4">
                <h3 className="font-serif text-2xl">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">{value.text}</p>
              </div>
            ))}
          </div>

          <h2>Say hello</h2>
          <p>
            The best way to reach me is through the <Link href="/contact">contact page</Link>, or subscribe to{" "}
            <Link href="/newsletter">Letters from Sonu</Link> to follow along.
          </p>
        </div>
      </Container>
    </>
  );
}
