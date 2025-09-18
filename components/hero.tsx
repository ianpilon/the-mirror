import { Button } from "@/components/ui/button"
import { ArrowRight, Brain, Users } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-8 flex justify-center">
          <div className="flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Brain className="h-4 w-4" />
            Privacy-First Leadership Coaching
          </div>
        </div>

        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Transform Your Leadership with <span className="text-primary">AI-Powered</span> Insights
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground sm:text-xl">
          The Mirror analyzes your meeting behavior to provide personalized coaching insights. Grow as a leader with
          real-time feedback, reflection tools, and actionable guidance—all while keeping your data completely private.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button size="lg" className="group">
            Start Your Leadership Journey
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button variant="outline" size="lg">
            <Users className="mr-2 h-4 w-4" />
            Watch Demo
          </Button>
        </div>

        <div className="mt-16 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 blur-3xl" />
            <img
              src="/modern-dashboard-interface-showing-meeting-analyti.jpg"
              alt="The Mirror Dashboard Preview"
              className="relative rounded-xl border border-border bg-card shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
