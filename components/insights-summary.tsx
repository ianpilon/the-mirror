import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Brain, TrendingUp, Target, ArrowRight } from "lucide-react"

export function InsightsSummary() {
  const insights = [
    {
      title: "Active Listening",
      score: 78,
      trend: "up",
      description: "You're improving at giving others space to speak",
    },
    {
      title: "Decision Making",
      score: 65,
      trend: "stable",
      description: "Consider involving team members in more decisions",
    },
    {
      title: "Energy Management",
      score: 82,
      trend: "up",
      description: "Great job maintaining positive energy in meetings",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5" />
          Leadership Insights
        </CardTitle>
        <CardDescription>Your behavioral patterns and growth areas</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {insights.map((insight, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-sm">{insight.title}</h4>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{insight.score}%</span>
                  {insight.trend === "up" ? (
                    <Badge variant="secondary" className="bg-green-100 text-green-700 border-green-200">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      Improving
                    </Badge>
                  ) : (
                    <Badge variant="outline">
                      <Target className="h-3 w-3 mr-1" />
                      Stable
                    </Badge>
                  )}
                </div>
              </div>
              <Progress value={insight.score} className="h-2" />
              <p className="text-xs text-muted-foreground">{insight.description}</p>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-6 bg-transparent">
          View Detailed Analysis
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  )
}
