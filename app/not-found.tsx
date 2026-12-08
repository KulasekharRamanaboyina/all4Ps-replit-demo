import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center px-6">
      <p className="text-primary font-medium tracking-widest text-sm uppercase mb-4">404</p>
      <h1 className="font-display text-5xl md:text-8xl font-bold text-white uppercase tracking-tight mb-8">
        Page Not Found
      </h1>
      <p className="text-xl text-muted-foreground mb-12 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="px-8 py-4 bg-white text-black font-semibold uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
      >
        Return Home
      </Link>
    </div>
  );
}
