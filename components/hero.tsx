import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const benefits = [
  "No credit card required",
  "14-day free trial",
  "Cancel anytime",
]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
          <div className="size-[600px] rounded-full bg-primary/5 blur-3xl" />
        </div>
        <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4">
          <div className="size-[400px] rounded-full bg-accent/10 blur-3xl" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center rounded-full border border-border bg-muted/50 px-4 py-1.5 text-sm font-medium text-muted-foreground">
            Trusted by 10,000+ teams worldwide
          </div>

          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Streamline your workflow,{" "}
            <span className="text-primary">amplify your results</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Automate repetitive tasks, collaborate seamlessly, and focus on what matters most. StreamLine brings your team together with intelligent workflow automation.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="h-12 px-8 text-base">
              Start Free Trial
              <ArrowRight className="ml-2 size-4" />
            </Button>
            <Button variant="outline" size="lg" className="h-12 px-8 text-base bg-transparent">
              Watch Demo
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="size-4 text-primary" />
                {benefit}
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-5xl sm:mt-20">
          <div className="relative rounded-xl border border-border bg-card p-2 shadow-2xl shadow-primary/5">
            <div className="absolute -inset-px -z-10 rounded-xl bg-gradient-to-b from-primary/10 to-transparent" />
            <div className="aspect-video w-full rounded-lg bg-muted" />
          </div>
        </div>
      </div>
    </section>
  )
}
