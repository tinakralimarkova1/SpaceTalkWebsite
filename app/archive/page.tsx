import { createPageMetadata } from "../site-metadata";
import ArchiveContent from "./ArchiveContent";

export const metadata = createPageMetadata({
  title: "Archive",
  description: "Explore past seasons and talks from the NYU Space Talks archive.",
  path: "/archive",
});

export default function ArchivePage() {
  return <ArchiveContent />;
}
