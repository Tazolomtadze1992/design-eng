import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Divider } from "@/components/Divider";
import { Section } from "@/components/Section";

const COVER_COUNT = 6;
const COVER_ASSETS = ["/svgs/1.svg", "/svgs/2.svg", "/svgs/3.svg", "/svgs/prof.png"];

const WORK_LINKS: Record<number, { href: string; label: string }> = {
  0: { href: "/cadence", label: "Open Cadence case study" },
  4: { href: "/family-wallet", label: "Open family wallet experiment" },
  5: { href: "/low-battery-notification", label: "Open low battery notification experiment" },
};

export function Work() {
  return (
    <Section className="mt-[48px]" aria-labelledby="work-heading">
      <Container>
        <h2 id="work-heading" className="font-medium text-foreground">
          Work
        </h2>
        <Divider />
        <ul className="work-grid grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {Array.from({ length: COVER_COUNT }, (_, i) => (
            <li key={i}>
              {WORK_LINKS[i] ? (
                <Link
                  href={WORK_LINKS[i].href}
                  aria-label={WORK_LINKS[i].label}
                  className="block cursor-pointer no-underline text-inherit"
                >
                  <div className="work-card relative h-[132px] w-full no-radius border-shadow bg-transparent">
                    {COVER_ASSETS[i] ? (
                      <Image
                        src={COVER_ASSETS[i]}
                        alt=""
                        fill
                        className="object-contain p-2"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    ) : null}
                  </div>
                </Link>
              ) : (
                <div
                  className="work-card relative h-[132px] w-full no-radius border-shadow bg-transparent"
                  aria-hidden
                >
                  {COVER_ASSETS[i] ? (
                    <Image
                      src={COVER_ASSETS[i]}
                      alt=""
                      fill
                      className="object-contain p-2"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  ) : null}
                </div>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
