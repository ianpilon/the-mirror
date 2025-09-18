import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Radio, RotateCcw, TrendingUp, ArrowRight } from "lucide-react"

const modes = [
  {
    icon: Radio,
    title: "Live",
    description: "Real-time coaching during meetings",
    details:
      "Get instant feedback on your communication patterns, speaking time, and engagement levels as your meetings unfold.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: RotateCcw,
    title: "Reflect",
    description: "Post-meeting analysis and insights",
    details:
      "Review detailed breakdowns of your leadership behaviors, identify patterns, and discover areas for improvement.",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
  },
  {
    icon: TrendingUp,
    title: "Evolve",
    description: "Long-term growth tracking",
    details:
      "Track your leadership development over time with personalized recommendations and milestone celebrations.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
]

export function ThreeModes() {
  return (
    <section className="px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Three Modes of Leadership Growth
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            The Mirror adapts to your learning style with three complementary approaches to leadership development.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-3">
          {modes.map((mode) => {
            const Icon = mode.icon
            return (
              <Card
                key={mode.title}
                className="group relative overflow-hidden border-border/50 transition-all hover:border-primary/50 hover:shadow-lg"
              >
                <CardHeader className="pb-4">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${mode.bgColor}`}>
                    <Icon className={`h-6 w-6 ${mode.color}`} />
                  </div>
                  <CardTitle className="text-xl">{mode.title}</CardTitle>
                  <CardDescription className="text-base">{mode.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground leading-relaxed">{mode.details}</p>
                  <Button variant="ghost" className="mt-4 p-0 h-auto font-medium group-hover:text-primary">
                    Learn more
                    <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
