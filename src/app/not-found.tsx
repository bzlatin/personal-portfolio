import Link from "next/link";
import { Nav } from "@/components/nav";
import { Arrow } from "@/components/icons";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="missing on-ink wrap">
        <h1>404. That page isn’t in the field.</h1>
        <Link className="btn" href="/">
          Back to home <Arrow />
        </Link>
      </main>
    </>
  );
}
