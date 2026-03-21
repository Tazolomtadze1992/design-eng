import { Container } from "@/components/Container";
import { LowBatteryNotification } from "@/components/experiments/low-battery/LowBatteryNotification";

export default function LowBatteryNotificationPage() {
  return (
    <main className="pt-[96px] pb-[96px]">
      <div className="space-y-[48px]">
        <section>
          <Container>
            <div>
              <h1 className="font-medium text-foreground">Low Battery Notification</h1>
              <p className="mt-1 text-sm text-muted">Experiment / Mar 2026</p>
            </div>

            <p className="mt-6 text-muted">
              Interaction study for a low-battery notification pattern. Tap the island to expand
              and collapse—layout spring and blur crossfade follow the approach from Raphael
              Salaja&apos;s write-up.
            </p>
          </Container>
        </section>

        <section>
          <Container>
            <div className="overflow-hidden border-shadow bg-transparent">
              <LowBatteryNotification />
            </div>
          </Container>
        </section>

        <section>
          <Container>
            <p className="text-muted">
              Current build: idle (compact pill) and expanded (copy + battery). Low Power Mode
              state will come next.
            </p>
          </Container>
        </section>
      </div>
    </main>
  );
}
