import Image from "next/image";
import { DirectionalReveal, StepCurtain } from "./reveal";
import { ButtonLink, Container, Eyebrow } from "./ui";

/**
 * Medora Pre-Footer Photo CTA featuring stepped architectural white corner cutouts
 * transitioning cleanly into the white Footer.
 */
export function SteppedCtaBanner({
  label,
  href,
  title = "Care designed around a real clinical evaluation",
  description = "Start a private telehealth evaluation with a California-licensed physician. If you qualify, your letter is issued in line with California's AB 468 requirements.",
  imageSrc = "/images/photos/cta-default.jpg",
  imageAlt = "A person sitting on the beach with their dog at sunset",
}: {
  label: string;
  href: string;
  title?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
}) {
  return (
    <section
      className="curtain-host relative flex min-h-[100svh] items-start justify-center overflow-hidden bg-[#0A0A0A] px-5 pt-[12vh] pb-[42vh] text-white sm:px-8 md:pt-[14vh]"
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="100vw"
        className="object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/45 to-black/55" />

      <Container className="relative z-20 text-center">
        <DirectionalReveal distance={32} duration={0.72} className="mx-auto max-w-3xl">
          <Eyebrow light pill>
            Start clinical care
          </Eyebrow>
          <h2 className="mt-5 text-3xl font-medium leading-[1.15] tracking-[-0.03em] sm:text-[42px]">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
            {description}
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href={href} arrow>
              {label}
            </ButtonLink>
          </div>
        </DirectionalReveal>
      </Container>

      {/* Rises over the bottom of the section as it scrolls out of view. */}
      <StepCurtain heightClass="h-[78vh]" range="cover 85vh cover calc(100% - 8vh)" />
    </section>
  );
}
