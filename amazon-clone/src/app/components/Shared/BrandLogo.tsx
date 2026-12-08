import { ShoppingBasket } from "lucide-react";
import { BRAND_NAME } from "@/app/brand";

// Inherits the text color, so it works on both dark and light backgrounds.
export default function BrandLogo() {
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap text-[17px] font-bold tracking-tight">
      <ShoppingBasket size={22} className="text-[var(--amazonOrange)]" aria-hidden />
      {BRAND_NAME}
    </span>
  );
}
