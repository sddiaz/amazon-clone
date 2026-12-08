"use client";

import Link from "next/link";
import BrandLogo from "../../Shared/BrandLogo";
import { BRAND_NAME } from "@/app/brand";

const Logo = () => {
  return (
    <>
      <div className="flex-shrink-0 h-[90%] p-[10px] flex items-center hover-border">
        <Link href={"/"} aria-label={`${BRAND_NAME} home`}>
          <BrandLogo />
        </Link>
      </div>
    </>
  );
};

export default Logo;
