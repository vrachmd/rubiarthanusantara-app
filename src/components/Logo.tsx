import Image from "next/image";

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <Image
      src="/assets/logo.svg"
      alt="Logo RUBI ARTHA NUSANTARA"
      width={size}
      height={size}
      priority
    />
  );
}
