// Content is intentionally server-rendered from the same JSON-driven renderer used by the static preview.
import { renderHome } from "../lib/site.mjs";
export default function Home() {
  return <div dangerouslySetInnerHTML={{ __html: renderHome() }} />;
}
