import { BRAND_NAME } from "@/app/brand";

export default function DemoBanner() {
  return (
    <div role="note" className="w-full bg-amber-200 text-black text-center text-xs sm:text-sm px-3 py-1.5">
      <strong>{BRAND_NAME} is a portfolio demo, not a real store.</strong> Not affiliated with Amazon.
      Don&apos;t enter a real password or personal details.
    </div>
  );
}
