import { Container } from "@/components/container";
import { JournalList } from "@/components/content-lists";
import { PageHeader } from "@/components/page-header";
import { getJournal } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Journal",
  description: "Notes, essays and reflections from Sonu on building, exploring and creating.",
  path: "/journal",
});

export default function JournalPage() {
  const entries = getJournal().map((entry) => entry.meta);
  return (
    <>
      <PageHeader eyebrow="Journal" title="Notes from the road and the desk.">
        <p>Essays, field notes and half-finished thoughts. Written mostly for myself, shared in case they help you.</p>
      </PageHeader>
      <Container>
        {entries.length > 0 ? (
          <JournalList entries={entries} />
        ) : (
          <p className="text-stone">No entries yet. Check back soon.</p>
        )}
      </Container>
    </>
  );
}
