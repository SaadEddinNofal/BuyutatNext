import Image from 'next/image';
export function BrandLogo({ alt, priority = false }: { alt: string; priority?: boolean }) {
  return (
    <>
      <Image
        className="logo-on-dark"
        src="/images/buyutat-logo.png"
        alt={alt}
        width={1000}
        height={240}
        sizes="(max-width: 700px) 155px, 230px"
        priority={priority}
      />
      <Image
        className="logo-on-light"
        src="/images/buyutat-logo-light.png"
        alt={alt}
        width={1000}
        height={240}
        sizes="(max-width: 700px) 155px, 230px"
        priority={priority}
      />
    </>
  );
}
