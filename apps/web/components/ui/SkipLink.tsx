export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-background focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent rounded-sm text-sm font-medium"
    >
      Skip to main content
    </a>
  );
}
