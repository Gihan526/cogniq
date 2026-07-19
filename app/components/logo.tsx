import Link from "next/link";
import Image from "next/image";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center ${className}`}>
      <Image
        src="/HeaderFooter/HeaderCompanyLogo.svg"
        alt="Cogniq AI"
        width={140}
        height={30}
        priority
        className="h-[28px] w-auto"
      />
    </Link>
  );
}
