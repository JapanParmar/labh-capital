import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 bg-paper-white text-ink">
      <div className="max-w-md w-full card-cloud p-8 md:p-10 text-center space-y-5">
        <span className="text-[12px] font-semibold text-metric-blue uppercase tracking-wider">
          Error 404
        </span>
        <h1 className="text-card-bevel text-[32px]">
          Page Not Found
        </h1>
        <p className="text-[16px] text-body-gray leading-relaxed">
          The requested page does not exist or has been moved inside our updated Motilal Oswal franchise portal.
        </p>
        <div className="pt-2 flex flex-wrap gap-3 justify-center">
          <Link href="/" className="btn-charcoal text-[14px]">
            Return Home
          </Link>
          <Link href="/open-account" className="btn-cloud bg-paper-white text-[14px]">
            Open Demat
          </Link>
        </div>
      </div>
    </div>
  );
}
