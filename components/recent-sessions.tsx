"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Users, ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"

export function RecentSessions() {
  const router = useRouter()

  const sessions = [
    {
      id: "1",
      title: "Weekly Team Standup",
      date: "Today, 2:00 PM",
      duration: "45 min",
      participants: 6,
      insights: 3,
      type: "Live",
    },
    {
      id: "2",
      title: "Product Strategy Review",
      date: "Yesterday, 10:00 AM",
      duration: "90 min",
      participants: 8,
      insights: 5,
      type: "Reflect",
    },
    {
      id: "3",
      title: "1:1 with Sarah",
      date: "Dec 12, 3:30 PM",
      duration: "30 min",
      participants: 2,
      insights: 2,
      type: "Live",
    },
  ]

  const handleSessionClick = (sessionId: string) => {
    console.log("[v0] Session card clicked, ID:", sessionId)
    console.log("[v0] Navigating to:", `/session/${sessionId}`)
    router.push(`/session/${sessionId}`)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Recent Sessions
        </CardTitle>
        <CardDescription>Your latest meetings and coaching sessions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sessions.map((session, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
              onClick={() => handleSessionClick(session.id)}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-medium text-sm">{session.title}</h4>
                  <Badge variant={session.type === "Live" ? "default" : "secondary"} className="text-xs">
                    {session.type}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {session.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {session.participants}
                  </span>
                  <span>{session.insights} insights</span>
                </div>
                <p className="text-xs text-muted-foreground">{session.date}</p>
              </div>
              <Button variant="ghost" size="sm">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-4 bg-transparent">
          View All Sessions
        </Button>
      </CardContent>
    </Card>
  )
}
