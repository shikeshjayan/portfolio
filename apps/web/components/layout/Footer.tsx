export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border mt-auto">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <p>© {currentYear} All rights reserved.</p>
        <p className="font-mono text-xs">Built with Next.js & Tailwind CSS</p>
      </div>
    </footer>
  );
}
