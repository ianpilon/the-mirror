"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, BarChart3, TrendingUp, Clock, Users, Brain } from "lucide-react"
import { useRouter } from "next/navigation"

export function ModeDashboard() {
  const router = useRouter()

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {/* Live Mode */}
      <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <CardHeader className="relative">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Play className="h-6 w-6 text-primary" />
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-700 border-green-200">
              Ready
            </Badge>
          </div>
          <CardTitle className="text-xl">Live</CardTitle>
          <CardDescription>Real-time coaching during your meetings with instant behavioral insights</CardDescription>
        </CardHeader>
        <CardContent className="relative">
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Real-time analysis</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>Meeting integration</span>
            </div>
          </div>
          <Button className="w-full" size="lg" onClick={() => router.push("/live")}>
            Start Live Session
          </Button>
        </CardContent>
      </Card>

      {/* Reflect Mode */}
      <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <CardHeader className="relative">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <BarChart3 className="h-6 w-6 text-primary" />
            </div>
            <Badge variant="outline">3 new insights</Badge>
          </div>
          <CardTitle className="text-xl">Reflect</CardTitle>
          <CardDescription>Analyze past meetings and discover patterns in your leadership behavior</CardDescription>
        </CardHeader>
        <CardContent className="relative">
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <BarChart3 className="h-4 w-4" />
              <span>Pattern analysis</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Brain className="h-4 w-4" />
              <span>Behavioral insights</span>
            </div>
          </div>
          <Button variant="outline" className="w-full bg-transparent" size="lg" onClick={() => router.push("/reflect")}>
            View Insights
          </Button>
        </CardContent>
      </Card>

      {/* Evolve Mode */}
      <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <CardHeader className="relative">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <Badge variant="outline">2 active goals</Badge>
          </div>
          <CardTitle className="text-xl">Evolve</CardTitle>
          <CardDescription>Set leadership goals and track your progress with personalized coaching</CardDescription>
        </CardHeader>
        <CardContent className="relative">
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <TrendingUp className="h-4 w-4" />
              <span>Goal tracking</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Brain className="h-4 w-4" />
              <span>Personalized coaching</span>
            </div>
          </div>
          <Button variant="outline" className="w-full bg-transparent" size="lg" onClick={() => router.push("/evolve")}>
            View Progress
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
