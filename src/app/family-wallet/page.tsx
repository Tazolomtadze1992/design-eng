import { Container } from "@/components/Container";
import { FamilyWallet } from "@/components/experiments/family-wallet/FamilyWallet";

export default function FamilyWalletPage() {
  return (
    <main className="pt-[96px] pb-[96px]">
      <div className="space-y-[48px]">
        <section>
          <Container>
            <div>
              <h1 className="font-medium text-foreground">Family Wallet</h1>
              <p className="mt-1 text-sm text-muted">Experiment / Mar 2026</p>
            </div>

            <p className="mt-6 text-muted">
              This experiment explores a multi-state wallet card with a simple,
              predictable structure before layering in motion and interaction
              polish.
            </p>
          </Container>
        </section>

        <section>
          <Container>
            <div className="overflow-hidden border-shadow bg-transparent">
              <FamilyWallet />
            </div>
          </Container>
        </section>

        <section>
          <Container>
            <p className="text-muted">
              The current build focuses on layout and state flow only: opening
              the card, entering customize mode, and switching palette options
              without advanced transitions yet.
            </p>
          </Container>
        </section>
      </div>
    </main>
  );
}
