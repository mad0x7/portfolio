import { Placeholder } from "../ui/Placeholder";

/**
 * Blog subsection. Blogs are in scope as a future item and live inside About,
 * so there is no navigation entry for them.
 */
export function Blog() {
  return (
    <div>
      <h3 className="mb-4 text-sm tracking-[0.16em] text-muted">BLOGS</h3>
      <Placeholder
        label="Coming soon"
        // note="A short list of posts with links. No posts exist yet, so nothing is linked."
      />
    </div>
  );
}
