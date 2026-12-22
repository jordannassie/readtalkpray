import { permanentRedirect } from "next/navigation";

/** Hub removed — Christianity is the public library; keep /blog/[slug] posts. */
export default function BlogIndexPage() {
  permanentRedirect("/christianity");
}
