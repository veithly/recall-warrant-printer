import Image from "next/image";
import Link from "next/link";

export function Wordmark() {
  return (
    <Link href="/" className="inline-flex items-center" aria-label="Recall Warrant Printer home">
      <Image src="/brand/wordmark.svg" alt="Recall Warrant Printer" width={180} height={48} priority />
    </Link>
  );
}
