import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-white text-obsidian font-sans">
      <div className="max-w-md w-full bg-linen border border-obsidian rounded-[32px] p-8 md:p-10 text-center space-y-6">
        <span className="text-label text-graphite uppercase tracking-wider">ERROR 404</span>
        <h1 className="text-heading-sm uppercase font-medium text-obsidian">
          Dossier Not Found
        </h1>
        <p className="font-sans text-body text-graphite leading-relaxed">
          The requested document does not exist or has been compiled into another volume.
        </p>
        <div className="pt-4">
          <Link href="/" className="btn-primary w-full text-center">
            Return Home →
          </Link>
        </div>
      </div>
    </div>
  );
}
