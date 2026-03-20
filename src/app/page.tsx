import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { Work } from "@/components/Work";
import { ShaderAvatar } from "@/components/ui/shader-avatar";

export default function Home() {
  return (
    <main className="pt-[96px] pb-[96px]">
      <Section aria-label="Introduction">
        <Container>
          <div className="flex items-center gap-4">
            <ShaderAvatar />
            <div className="min-w-0">
              <h1 className="font-medium text-foreground">Tazo Lomtadze</h1>
              <p className="text-muted">
                Product Designer
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3 leading-relaxed text-muted">
            <p>
              I work at Credo Bank, where we&apos;re building MyCredo app and web
              products used by over 260,000 people daily. I like turning
              complex things into experiences that feel simple and clear.
            </p>
            <p>
              Previously, I worked on CRM platforms, marketing websites, and
              design systems across different products. You can reach me on{" "}
              <a
                className="text-foreground/70 underline decoration-muted/50 underline-offset-2 transition-colors hover:text-foreground hover:decoration-foreground"
                href="https://www.linkedin.com/"
              >
                Linkedin
              </a>
              , via{" "}
              <span className="inline-flex items-baseline gap-1">
                <span
                  className="icon-mask icon-mail w-4 h-4 relative top-[3px] text-foreground"
                  aria-hidden
                />
                <a
                  className="text-foreground/70 underline decoration-muted/50 underline-offset-2 transition-colors hover:text-foreground hover:decoration-foreground"
                  href="mailto:hello@tazo.design"
                >
                  email
                </a>
              </span>
              , or see more on{" "}
              <span className="inline-flex items-baseline gap-1">
                <span
                  className="icon-mask icon-github w-4 h-4 relative top-[2px] text-foreground"
                  aria-hidden
                />
                <a
                  className="text-foreground/70 underline decoration-muted/50 underline-offset-2 transition-colors hover:text-foreground hover:decoration-foreground"
                  href="https://github.com/"
                >
                  GitHub
                </a>
              </span>
              .
            </p>
          </div>
        </Container>
      </Section>

      <Work />
    </main>
  );
}
