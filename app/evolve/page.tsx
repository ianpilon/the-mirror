"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Target, TrendingUp, Calendar, Award, Plus, CheckCircle2, Clock, ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"
import { PageHeader } from "@/components/page-header"

export default function EvolvePage() {
  const [activeTab, setActiveTab] = useState("current")
  const router = useRouter()

  const currentGoals = [
    {
      id: 1,
      title: "Improve Active Listening",
      description: "Focus on asking more clarifying questions and paraphrasing team member concerns",
      progress: 75,
      target: "90% improvement by end of month",
      category: "Communication",
      dueDate: "Dec 31, 2024",
      milestones: [
        { completed: true, text: "Complete listening assessment" },
        { completed: true, text: "Practice in 5 team meetings" },
        { completed: false, text: "Get feedback from 3 team members" },
        { completed: false, text: "Achieve 90% listening score" },
      ],
    },
    {
      id: 2,
      title: "Delegation Effectiveness",
      description: "Delegate more strategic tasks while providing clear expectations and support",
      progress: 45,
      target: "Delegate 3 major projects successfully",
      category: "Management",
      dueDate: "Jan 15, 2025",
      milestones: [
        { completed: true, text: "Identify delegation opportunities" },
        { completed: false, text: "Delegate first strategic project" },
        { completed: false, text: "Establish check-in cadence" },
        { completed: false, text: "Complete delegation training" },
      ],
    },
  ]

  const completedGoals = [
    {
      id: 3,
      title: "Meeting Facilitation",
      description: "Lead more engaging and productive team meetings",
      completedDate: "Nov 15, 2024",
      category: "Leadership",
      achievement: "Increased meeting satisfaction by 40%",
    },
    {
      id: 4,
      title: "Conflict Resolution",
      description: "Handle team conflicts with empathy and clear resolution",
      completedDate: "Oct 22, 2024",
      category: "Communication",
      achievement: "Successfully resolved 5 team conflicts",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        title="Evolve"
        description="Set leadership goals and track your progress with personalized coaching"
      />

      <main className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Target className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-2xl font-bold text-foreground">2</p>
                  <p className="text-sm text-muted-foreground">Active Goals</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Award className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-2xl font-bold text-foreground">2</p>
                  <p className="text-sm text-muted-foreground">Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-2xl font-bold text-foreground">60%</p>
                  <p className="text-sm text-muted-foreground">Avg Progress</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-orange-600" />
                <div>
                  <p className="text-2xl font-bold text-foreground">45</p>
                  <p className="text-sm text-muted-foreground">Days Active</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-6">
          <Button variant={activeTab === "current" ? "default" : "outline"} onClick={() => setActiveTab("current")}>
            Current Goals
          </Button>
          <Button variant={activeTab === "completed" ? "default" : "outline"} onClick={() => setActiveTab("completed")}>
            Completed Goals
          </Button>
          <Button variant="outline" className="ml-auto bg-transparent">
            <Plus className="h-4 w-4 mr-2" />
            New Goal
          </Button>
        </div>

        {/* Current Goals */}
        {activeTab === "current" && (
          <div className="space-y-6">
            {currentGoals.map((goal) => (
              <Card key={goal.id} className="border-l-4 border-l-primary">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl mb-2">{goal.title}</CardTitle>
                      <CardDescription className="text-base mb-3">{goal.description}</CardDescription>
                      <div className="flex items-center gap-4">
                        <Badge variant="secondary">{goal.category}</Badge>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          Due {goal.dueDate}
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">Progress</span>
                        <span className="text-sm text-muted-foreground">{goal.progress}%</span>
                      </div>
                      <Progress value={goal.progress} className="h-2" />
                      <p className="text-sm text-muted-foreground mt-1">{goal.target}</p>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-3">Milestones</h4>
                      <div className="space-y-2">
                        {goal.milestones.map((milestone, index) => (
                          <div key={index} className="flex items-center gap-3">
                            <CheckCircle2
                              className={`h-4 w-4 ${milestone.completed ? "text-green-600" : "text-muted-foreground"}`}
                            />
                            <span
                              className={`text-sm ${milestone.completed ? "text-foreground" : "text-muted-foreground"}`}
                            >
                              {milestone.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Completed Goals */}
        {activeTab === "completed" && (
          <div className="space-y-6">
            {completedGoals.map((goal) => (
              <Card key={goal.id} className="border-l-4 border-l-green-600">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl mb-2 flex items-center gap-2">
                        {goal.title}
                        <Award className="h-5 w-5 text-green-600" />
                      </CardTitle>
                      <CardDescription className="text-base mb-3">{goal.description}</CardDescription>
                      <div className="flex items-center gap-4">
                        <Badge variant="secondary">{goal.category}</Badge>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                          Completed {goal.completedDate}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-lg">
                    <h4 className="text-sm font-medium text-green-800 dark:text-green-200 mb-1">Achievement</h4>
                    <p className="text-sm text-green-700 dark:text-green-300">{goal.achievement}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
