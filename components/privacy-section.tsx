import { Shield, Lock, Server, Eye } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Local Processing",
    description: "All analysis happens on your device. Your conversations never leave your control.",
  },
  {
    icon: Lock,
    title: "End-to-End Encryption",
    description: "When data sync is needed, everything is encrypted with keys only you possess.",
  },
  {
    icon: Server,
    title: "No Cloud Storage",
    description: "We don't store your meeting data on our servers. Your privacy is guaranteed.",
  },
  {
    icon: Eye,
    title: "Transparent AI",
    description: "Understand exactly how insights are generated with clear, explainable AI.",
  },
]

export function PrivacySection() {
  return (
    <section className="bg-muted/30 px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Privacy-First by Design
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Your leadership journey is personal. That's why we built The Mirror with uncompromising privacy standards
            from day one.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>

        <div className="mx-auto mt-16 max-w-2xl text-center">
          <div className="rounded-lg bg-card border border-border p-8">
            <h3 className="text-lg font-semibold text-foreground mb-4">Your Data, Your Control</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Unlike other coaching platforms, The Mirror processes everything locally on your device. We believe that
              personal growth data should remain personal—always.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
