import Link from "next/link";

export default function Footer() {
  return (
    <footer className="px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-6 border-t pt-6">
        <div>
          <h2 className="text-lg font-semibold">Lumina</h2>
          <p className="text-sm text-muted-foreground">Live presentation resource sharing.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-4 text-sm">
          <Link href="/">Home</Link>
          <Link href="/#features">Features</Link>
          <Link href="/sign-in">Sign in</Link>
          <Link href="/sign-up">Get started</Link>
        </nav>
      </div>
    </footer>
  );
}
