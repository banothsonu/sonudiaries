import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Sonu Banoth: data engineer turning product manager in Hyderabad, India. Product discovery, strategy, UX and AI, built on four years of enterprise data engineering.",
  path: "/about",
});

const now = [
  "Growing from data engineering into product management",
  "Exploring how AI is changing the way products are discovered, built and used",
  "Writing product case studies and sharing them here and on LinkedIn",
  "Building this site and the first issues of Letters from Sonu",
];

const experience = [
  {
    role: "Software Developer II, Data Engineering",
    org: "UST Global · Client: Dell Technologies",
    period: "Oct 2022 – Present",
    points: [
      "Enterprise Business Intelligence & Analytics (EBIA) team, Hyderabad",
      "Partner with business stakeholders and analysts across global regions to turn requirements into clear specifications",
      "Lead root-cause analysis of recurring data pipeline issues and drive process improvements adopted across the team",
      "Build and run ETL pipelines (Oracle → Kafka → Greenplum / Teradata) with Informatica, StreamSets, Airflow and Control-M",
    ],
  },
  {
    role: "Product Management Intern",
    org: "EJY Health",
    period: "Sep 2022 – Dec 2022",
    points: [
      "Market research and data analysis to inform product strategy",
      "Analysed user feedback to find product and operational improvements",
      "Worked across product, engineering, design, data and operations",
    ],
  },
];

const skills = [
  {
    title: "Product",
    items:
      "Product discovery, product strategy, PRDs, user & market research, product analytics, funnel analysis, RICE prioritisation, UX audits, journey mapping, roadmapping",
  },
  {
    title: "Data & engineering",
    items:
      "Teradata, Greenplum, Oracle, SQL Server, SQL, Python, shell, Informatica PowerCenter, StreamSets, Kafka, Hadoop, Spark, Airflow, Control-M, GitLab CI/CD, Splunk",
  },
  {
    title: "Tools",
    items: "Figma, UX Pilot, Miro, Notion, Trello, Whimsical, Canva, Google Workspace",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title="A product thinker with an engineer's toolkit.">
        <p>
          I&apos;m Sonu Banoth, based in Hyderabad, India. By day I build data pipelines for enterprise analytics. The
          rest of the time I study how great products are discovered, designed and grown, with a growing focus on AI.
        </p>
      </PageHeader>

      <Container className="grid gap-16 md:grid-cols-[1fr_2fr]">
        <div className="md:sticky md:top-28 md:self-start">
          <Image
            src="/images/sonu-portrait.jpg"
            alt="Portrait of Sonu Banoth, with curly hair, wearing a red and black checked shirt over a black t-shirt"
            width={1086}
            height={1448}
            preload
            sizes="(min-width: 768px) 33vw, 100vw"
            className="h-auto w-full bg-beige"
          />
          <p className="mt-3 text-sm text-stone">Sonu Banoth · Hyderabad, India</p>
        </div>

        <div className="prose prose-lg prose-editorial max-w-none">
          <h2>The short version</h2>
          <p>
            For four years I&apos;ve worked in data engineering at UST Global, supporting Dell Technologies&apos;
            enterprise analytics. The part of the job I enjoy most isn&apos;t the pipelines themselves. It&apos;s
            sitting with stakeholders, understanding what they actually need, finding the root cause of a problem and
            turning it into something clear enough to build.
          </p>
          <p>
            That pull towards <em>why</em> and <em>for whom</em> led me to product management: a PM internship at
            EJY Health, the NextLeap product cohort, The Product Folks programme, and a growing{" "}
            <Link href="/projects">portfolio of product case studies</Link> on companies like Zepto, Uber, Netflix and
            IRCTC.
          </p>
          <p>
            Now I&apos;m especially curious about AI: how it changes what products can do, and how product teams
            decide what is worth building with it. Sonu Diaries is where I write about all of it.
          </p>

          <h2>Off the clock</h2>
          <p>
            I&apos;m also a travel and lifestyle creator. As{" "}
            <a href="https://www.instagram.com/sonudiaries/">@sonudiaries</a> I share frames from across India: the
            ghats of Varanasi, aartis in Rishikesh, mountain light and monsoon treks. You can see a selection on the{" "}
            <Link href="/photography">photography page</Link>, plan a trip or collaborate with me on{" "}
            <Link href="/travel">travel</Link>, and read longer notes on{" "}
            <a href="https://substack.com/@sonudiaries">Substack</a>.
          </p>

          <h2>Now</h2>
          <ul>
            {now.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>Experience</h2>
          <div className="not-prose mt-6 space-y-10">
            {experience.map((job) => (
              <div key={job.role} className="border-t border-ink pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="font-serif text-2xl">{job.role}</h3>
                  <p className="text-sm text-stone tabular-nums">{job.period}</p>
                </div>
                <p className="mt-1 text-sm text-stone">{job.org}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed marker:text-sand">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h2>What I work with</h2>
          <div className="not-prose mt-6 grid gap-8 sm:grid-cols-3">
            {skills.map((group) => (
              <div key={group.title} className="border-t border-ink pt-4">
                <h3 className="font-serif text-2xl">{group.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">{group.items}</p>
              </div>
            ))}
          </div>

          <h2>Education</h2>
          <p>
            <strong>B.Tech, Computer Science and Engineering</strong>, Gokaraju Rangaraju Institute of Engineering
            and Technology, Hyderabad (2018–2022).
            <br />
            Product Management Cohort, NextLeap · Product Management Programme, The Product Folks.
          </p>

          <h2>Say hello</h2>
          <p>
            I&apos;m always happy to talk products, data or AI. Reach me through the{" "}
            <Link href="/contact">contact page</Link>, connect on{" "}
            <a href="https://www.linkedin.com/in/banothsonu">LinkedIn</a>, or subscribe to{" "}
            <Link href="/newsletter">Letters from Sonu</Link> to follow along.
          </p>
        </div>
      </Container>
    </>
  );
}
