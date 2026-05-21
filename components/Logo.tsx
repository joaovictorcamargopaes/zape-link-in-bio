import Image from "next/image";

export function Logo() {
  return (
    <Image
      src="/logo-zape.svg"
      alt="Zape"
      width={1237}
      height={339}
      priority
      className="h-auto w-[220px] sm:w-[280px]"
    />
  );
}
