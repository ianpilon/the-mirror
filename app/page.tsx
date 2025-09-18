import { AppHeader } from "@/components/app-header"
import { ModeDashboard } from "@/components/mode-dashboard"
import { RecentSessions } from "@/components/recent-sessions"
import { InsightsSummary } from "@/components/insights-summary"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <AppHeader />
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back</h1>
          <p className="text-muted-foreground">Choose how you'd like to develop your leadership today</p>
        </div>

        <ModeDashboard />

        <div className="grid lg:grid-cols-2 gap-8 mt-12">
          <RecentSessions />
          <InsightsSummary />
        </div>
      </div>
    </main>
  )
}
