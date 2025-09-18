"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Target, Flame, CheckCircle, Calendar, Clock, Users } from "lucide-react"
import { useRouter } from "next/navigation"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine } from "recharts"
import { useState } from "react"
import { PageHeader } from "@/components/page-header"

export default function ReflectPage() {
  const router = useRouter()
  const [timeframe, setTimeframe] = useState("Weekly")

  const behaviorData = [
    { day: "Mon", value: 2.1, label: "Monday" },
    { day: "Tue", value: 4.2, label: "Tuesday" },
    { day: "Wed", value: -1.8, label: "Wednesday" },
    { day: "Thu", value: 3.1, label: "Thursday" },
    { day: "Fri", value: 0.8, label: "Friday" },
    { day: "Sat", value: -0.3, label: "Saturday" },
    { day: "Sun", value: -0.1, label: "Sunday" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <PageHeader 
        title="Reflect" 
        description="Analyze your leadership patterns and behavioral insights"
      />

      <div className="container mx-auto px-6 py-8 space-y-8">
        {/* Key Metrics Cards */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Behavioral Trend</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-foreground">+18%</span>
                    <span className="text-sm font-medium text-green-600">+5.2%</span>
                  </div>
                  <p className="text-xs text-muted-foreground">vs. last month</p>
                </div>
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Current Week Score</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-foreground">8.4</span>
                    <span className="text-sm font-medium text-blue-600">+1.2</span>
                  </div>
                  <p className="text-xs text-muted-foreground">out of 10</p>
                </div>
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Target className="h-5 w-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Improvement Streak</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-foreground">12 days</span>
                    <span className="text-sm font-medium text-orange-600">+3 days</span>
                  </div>
                  <p className="text-xs text-muted-foreground">consecutive growth</p>
                </div>
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Flame className="h-5 w-5 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Goal Progress</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-foreground">67%</span>
                    <span className="text-sm font-medium text-green-600">+12%</span>
                  </div>
                  <p className="text-xs text-muted-foreground">monthly targets</p>
                </div>
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Leadership Behavior Timeline */}
        <Card className="bg-card border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-semibold">Leadership Behavior Timeline</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Track positive and negative behavioral signals over time
                </CardDescription>
              </div>
              <div className="flex gap-2">
                {["Weekly", "Monthly", "Yearly"].map((period) => (
                  <Button
                    key={period}
                    variant={timeframe === period ? "default" : "outline"}
                    size="sm"
                    onClick={() => setTimeframe(period)}
                    className={timeframe === period ? "bg-primary text-primary-foreground" : ""}
                  >
                    {period}
                  </Button>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={behaviorData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                  <YAxis domain={[-5, 5]} axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                  <ReferenceLine
                    y={0}
                    stroke="#94a3b8"
                    strokeDasharray="5 5"
                    label={{ value: "Neutral Baseline", position: "right", fill: "#94a3b8" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: "#3b82f6", strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8, stroke: "#3b82f6", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-8 mt-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-muted-foreground">Positive Behaviors</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-muted-foreground">Areas for Growth</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-0.5 bg-gray-400 border-dashed"></div>
                <span className="text-muted-foreground">Neutral Baseline</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Sessions */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>Recent Sessions</CardTitle>
            <CardDescription>Your latest meeting analysis and behavioral insights</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  title: "Weekly Team Standup",
                  date: "Today, 2:30 PM",
                  duration: "45 min",
                  participants: 8,
                  score: 85,
                  type: "Team Meeting",
                },
                {
                  title: "Product Strategy Review",
                  date: "Yesterday, 10:00 AM",
                  duration: "90 min",
                  participants: 6,
                  score: 78,
                  type: "Strategy Session",
                },
                {
                  title: "1:1 with Sarah",
                  date: "Dec 12, 3:00 PM",
                  duration: "30 min",
                  participants: 2,
                  score: 92,
                  type: "One-on-One",
                },
              ].map((session, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => router.push(`/session/${index + 1}`)}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium">{session.title}</h4>
                      <Badge variant="secondary" className="text-xs">
                        {session.type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {session.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {session.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {session.participants} people
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold">{session.score}</div>
                    <div className="text-xs text-muted-foreground">Leadership Score</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
