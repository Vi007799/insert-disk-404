import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ padding: 24, fontFamily: "monospace" }}>
      <h1>ERROR 404: FILE NOT FOUND</h1>
      <p>This page does not exist on this site.</p>
      <Link href="/">Go to the home page</Link>
    </main>
  );
}