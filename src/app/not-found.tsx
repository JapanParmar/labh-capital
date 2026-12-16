import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 bg-canvas text-forest font-sans">
      <div className="max-w-md w-full bg-white border border-forest/15 rounded-3xl p-8 md:p-10 text-center space-y-5 shadow-sm">
        <span className="text-[11px] font-heading font-bold text-gold uppercase tracking-widest">
          ERROR 404
        </span>
        <h1 className="font-display text-3xl font-medium text-forest">
          Page Not Found
        </h1>
        <p className="text-sm text-sage leading-relaxed">
          The requested page does not exist or has been moved inside our updated Wealth &amp; Broking portal.
        </p>
        <div className="pt-2 flex flex-wrap gap-3 justify-center">
          <Link href="/" className="btn-primary text-xs">
            Return Home →
          </Link>
          <Link href="/open-account" className="btn-secondary text-xs">
            Open Demat
          </Link>
        </div>
      </div>
    </div>
  );
}
