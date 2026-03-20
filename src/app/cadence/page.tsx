import Image from "next/image"
import { Container } from "@/components/Container"
import { TaskCaptureAnimation } from "@/components/cadence/task-capture-animation"
import { BoardAttachAnimation } from "@/components/cadence/board-attach-animation"
import { Carousel, CarouselContent, CarouselDots, CarouselItem } from "@/components/ui/carousel"
import { DemoLink } from "@/components/ui/demo-link"

export default function CadenceCaseStudyPage() {
  return (
    <main className="pt-[96px] pb-[96px]">
      <div className="space-y-[48px]">
        {/* 1. HERO */}
        <section>
          <Container>
            <div>
              <h1 className="font-medium text-foreground">
                Cadence
              </h1>
              <p className="mt-1 text-muted">
                Planning and visual thinking in one workspace
              </p>
              <DemoLink
                href="https://cadence-app-indol.vercel.app/"
                className="mt-6"
              />
            </div>

            <p className="mt-6 text-muted">
              Cadence began as a personal project to explore product design and
              early design-engineering workflows. It combines task planning with
              a flexible canvas for visual thinking in one workspace.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
              <div>
                <p className="text-muted">Role</p>
                <p className="mt-1 text-foreground">Product Designer</p>
              </div>
              <div>
                <p className="text-muted">Year</p>
                <p className="mt-1 text-foreground">2025</p>
              </div>
            </div>
          </Container>

          <Container className="mt-8">
            <div className="border-shadow overflow-hidden">
              <Image
                src="/temp-1.png"
                alt="Cadence calendar view showing scheduled tasks on a weekly timeline"
                width={1024}
                height={581}
                className="h-auto w-full"
                priority
              />
            </div>
          </Container>
        </section>

        {/* 2. OPPORTUNITY */}
        <section>
          <Container>
            <h2 className="font-medium text-foreground">Opportunity</h2>
            <p className="mt-2 text-muted">
              Most productivity tools separate structured task management from
              freeform thinking. Cadence explores a workspace where planning and
              visual thinking can exist in the same system.
            </p>
          </Container>

          <Container className="mt-8">
            <div className="border-shadow overflow-hidden">
              <Image
                src="/cadence/diagram.svg"
                alt="Cadence system model showing tasks, calendar and canvas working together"
                width={1200}
                height={800}
                className="h-auto w-full"
              />
            </div>
            <p className="mt-2 text-center text-xs text-muted/50">
              System model
            </p>
          </Container>
        </section>

        {/* 3. INTERACTION MODEL */}
        <section>
          <Container>
            <h2 className="font-medium text-foreground">Interaction model</h2>
            <p className="mt-2 text-muted">
              Cadence combines structured task planning with a flexible canvas
              for visual thinking, allowing users to move between planning and
              exploration in one workspace.
            </p>
          </Container>

          <Container className="mt-8">
            <div className="border-shadow overflow-hidden">
              <Image
                src="/temp-2.png"
                alt="Cadence interaction model demonstration"
                width={1200}
                height={675}
                className="h-auto w-full"
              />
            </div>
          </Container>
        </section>

        {/* 4. WORKFLOWS */}
        <section className="space-y-[48px]">
          <Container>
            <h2 className="font-medium text-foreground">Workflows</h2>
            <p className="mt-2 text-muted">
              Cadence focuses on workflows that keep planning fast and flexible,
              reducing friction between capturing an idea, organizing it, and
              shaping a plan.
            </p>
          </Container>

          {/* Task creation flow */}
          <Container>
            <div className="group border-shadow relative w-full aspect-[4/3] bg-[#F8F8F8] flex items-center justify-center p-8">
              <TaskCaptureAnimation className="h-auto w-full max-w-[220px]" />
            </div>
            <div className="mt-4">
              <p className="text-sm text-muted">Workflow</p>
              <h3 className="font-medium text-foreground">Task creation flow</h3>
              <p className="mt-2 text-muted">
                Task creation focuses on quick capture so ideas can turn into
                tasks without interrupting momentum.
              </p>
            </div>
          </Container>

          {/* Calendar manipulation */}
          <Container>
            <div className="group border-shadow relative aspect-[4/3] w-full bg-[#F8F8F8] flex items-center justify-center p-8">
              <BoardAttachAnimation className="h-auto w-full max-w-[260px]" />
            </div>
            <div className="mt-4">
              <p className="text-sm text-muted">Workflow</p>
              <h3 className="font-medium text-foreground">Calendar manipulation</h3>
              <p className="mt-2 text-muted">
                Tasks can be dragged, resized, and repositioned to shape plans
                directly on the timeline.
              </p>
            </div>
          </Container>

          {/* Power workflows */}
          <div>
            <Container>
              <p className="text-sm text-muted">Workflow</p>
              <h3 className="font-medium text-foreground">Power workflows</h3>
              <p className="mt-2 text-muted">
                Additional workflows explore faster interactions and clearer
                organization for heavier planning use.
              </p>
            </Container>

            <div className="mx-auto mt-8 w-full max-w-[640px]">
              <Carousel className="w-full">
                <CarouselContent>
                  <CarouselItem className="basis-[85%]">
                    <div className="border-shadow aspect-[4/3] w-full bg-[#F8F8F8]" />
                  </CarouselItem>
                  <CarouselItem className="basis-[85%]">
                    <div className="border-shadow aspect-[4/3] w-full bg-[#F8F8F8]" />
                  </CarouselItem>
                  <CarouselItem className="basis-[85%]">
                    <div className="border-shadow aspect-[4/3] w-full bg-[#F8F8F8]" />
                  </CarouselItem>
                </CarouselContent>
                <CarouselDots />
              </Carousel>
            </div>
          </div>
        </section>

        {/* 5. SYSTEM LOGIC */}
        <section>
          <Container>
            <h2 className="font-medium text-foreground">System logic</h2>
            <p className="mt-2 text-muted">
              Tasks, schedules, and canvas elements are designed as parts of the
              same system rather than separate tools.
            </p>
          </Container>

          <Container className="mt-8">
            <div className="border-shadow overflow-hidden bg-[#F8F8F8] px-12 py-10">
              <Image
                src="/cadence/system.svg"
                alt="System logic diagram showing how tasks, schedules, and canvas elements connect within Cadence"
                width={497}
                height={401}
                className="h-auto w-full"
              />
            </div>
            <p className="mt-2 text-center text-xs text-muted/50">
              System logic
            </p>
          </Container>
        </section>

        {/* 6. INTERFACE */}
        <section>
          <Container>
            <h2 className="font-medium text-foreground">Interface</h2>
            <p className="mt-2 text-muted">
              The interface focuses on clarity through hierarchy, spacing, and
              restrained visual styling.
            </p>
          </Container>

          <Container className="mt-6">
            <div className="border-shadow aspect-[21/9] w-full bg-[#F8F8F8]" />
          </Container>
        </section>

        {/* 7. REFLECTION */}
        <section>
          <Container>
            <h2 className="font-medium text-foreground">Reflection</h2>
            <p className="mt-2 text-muted">
              This project became an exploration of interaction design and early
              design-engineering thinking.
            </p>

            <div className="mt-6">
              <h3 className="font-medium text-foreground">Next steps</h3>
              <p className="mt-2 text-muted">
                Next steps include expanding canvas capabilities, refining
                workflows, and implementing more product logic directly in code.
              </p>
            </div>
          </Container>
        </section>
      </div>
    </main>
  )
}
