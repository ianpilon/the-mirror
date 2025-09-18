"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  ArrowLeft,
  Calendar,
  Clock,
  Users,
  TrendingUp,
  MessageSquare,
  Target,
  Lightbulb,
  Play,
  Quote,
  CheckCircle,
  AlertCircle,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function SessionDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [selectedMoment, setSelectedMoment] = useState<any>(null)

  // Mock data - in real app this would come from API based on params.id
  const session = {
    id: params.id,
    title: "Weekly Team Standup",
    date: "Today, 2:00 PM",
    duration: "45 min",
    participants: 6,
    type: "Live",
    status: "Completed",
    insights: [
      {
        category: "Communication Style",
        observation:
          "You demonstrated strong active listening skills, allowing team members to fully express their thoughts before responding.",
        impact: "Positive",
        suggestion: "Continue this approach - it builds trust and encourages open dialogue.",
      },
      {
        category: "Meeting Flow",
        observation:
          "The meeting ran 15 minutes over the scheduled time due to extended discussions on technical details.",
        impact: "Neutral",
        suggestion: "Consider timeboxing technical discussions or scheduling follow-up sessions for deep dives.",
      },
      {
        category: "Team Engagement",
        observation: "Two team members contributed less than 10% of the conversation time.",
        impact: "Opportunity",
        suggestion: "Try directly inviting quieter members to share their perspectives on key topics.",
      },
    ],
    keyMoments: [
      {
        time: "5:30",
        description: "Strong facilitation when redirecting off-topic discussion back to agenda",
        type: "strength",
        context:
          "During a discussion about the new feature rollout, the conversation began to drift toward unrelated technical debt issues.",
        yourAction:
          "You politely acknowledged the technical debt concerns and suggested scheduling a separate session to address them, then smoothly guided the team back to discussing the feature timeline.",
        impact:
          "This kept the meeting focused and productive while validating team concerns. The team stayed on track and completed the agenda on time.",
        coachingTip:
          "This demonstrates excellent meeting facilitation skills. Continue using this 'acknowledge and redirect' technique to maintain focus while showing respect for all input.",
        transcript:
          "I hear your concerns about the technical debt, and those are definitely valid points we should address. Let's schedule a dedicated session for that discussion. For now, let's focus on the feature rollout timeline so we can make sure everyone's aligned on the next steps.",
      },
      {
        time: "23:15",
        description: "Opportunity to acknowledge Sarah's concern about timeline before moving on",
        type: "opportunity",
        context:
          "Sarah expressed concern about the aggressive timeline for the project deliverables, mentioning potential quality risks.",
        yourAction:
          "You moved on to the next agenda item without fully addressing or acknowledging Sarah's concern about the timeline.",
        impact:
          "Sarah appeared disengaged for the remainder of the meeting, and her concern wasn't resolved, potentially affecting team morale and project success.",
        coachingTip:
          "When team members raise concerns, especially about project risks, take time to acknowledge their input and explore solutions together. This builds trust and often surfaces important issues early.",
        transcript:
          "Sarah: 'I'm worried this timeline is too aggressive and might compromise quality...' You: 'Okay, let's move on to the next item - marketing updates.'",
      },
      {
        time: "38:45",
        description: "Excellent use of summarization to ensure alignment on next steps",
        type: "strength",
        context:
          "Near the end of the meeting, multiple action items and decisions had been discussed throughout the session.",
        yourAction:
          "You provided a clear, comprehensive summary of all decisions made and action items assigned, asking for confirmation from each team member.",
        impact:
          "Everyone left the meeting with clear understanding of their responsibilities and next steps. This prevented confusion and ensured accountability.",
        coachingTip:
          "Excellent leadership practice! Summarizing and confirming understanding is crucial for effective meetings. This approach significantly improves follow-through on commitments.",
        transcript:
          "Before we wrap up, let me summarize what we've decided: Mike will handle the API integration by Friday, Sarah will review the design mockups by Wednesday, and I'll follow up with the client on requirements. Does everyone feel clear on their action items?",
      },
    ],
    metrics: {
      speakingTime: 35,
      questionsAsked: 12,
      interruptionRate: 2,
      engagementScore: 8.2,
    },
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.back()}
                className="text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-semibold text-foreground">{session.title}</h1>
                  <Badge variant={session.type === "Live" ? "default" : "secondary"}>{session.type}</Badge>
                  <Badge variant="outline" className="text-emerald-600 border-emerald-200">
                    {session.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-6 mt-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {session.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {session.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {session.participants} participants
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Session Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Session Metrics
                </CardTitle>
                <CardDescription>Your leadership patterns during this meeting</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Speaking Time</span>
                      <span className="font-medium">{session.metrics.speakingTime}%</span>
                    </div>
                    <Progress value={session.metrics.speakingTime} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Engagement Score</span>
                      <span className="font-medium">{session.metrics.engagementScore}/10</span>
                    </div>
                    <Progress value={session.metrics.engagementScore * 10} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Questions Asked</span>
                      <span className="font-medium">{session.metrics.questionsAsked}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Interruption Rate</span>
                      <span className="font-medium">{session.metrics.interruptionRate}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Key Moments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Key Moments
                </CardTitle>
                <CardDescription>Notable leadership moments during the session</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {session.keyMoments.map((moment, index) => (
                    <div
                      key={index}
                      className="flex gap-4 p-4 rounded-lg border border-border cursor-pointer hover:bg-muted/50 transition-colors"
                      onClick={() => setSelectedMoment(moment)}
                    >
                      <div className="flex-shrink-0">
                        <div
                          className={`w-2 h-2 rounded-full mt-2 ${
                            moment.type === "strength" ? "bg-emerald-500" : "bg-amber-500"
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-muted-foreground">{moment.time}</span>
                          <Badge variant={moment.type === "strength" ? "default" : "secondary"} className="text-xs">
                            {moment.type === "strength" ? "Strength" : "Opportunity"}
                          </Badge>
                        </div>
                        <p className="text-sm text-foreground">{moment.description}</p>
                        <p className="text-xs text-muted-foreground mt-2">Click to view details</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Behavioral Insights */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5" />
                  Behavioral Insights
                </CardTitle>
                <CardDescription>AI-powered analysis of your leadership patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {session.insights.map((insight, index) => (
                    <div key={index}>
                      <div className="flex items-center gap-2 mb-3">
                        <h4 className="font-medium text-foreground">{insight.category}</h4>
                        <Badge
                          variant="outline"
                          className={
                            insight.impact === "Positive"
                              ? "text-emerald-600 border-emerald-200"
                              : insight.impact === "Opportunity"
                                ? "text-amber-600 border-amber-200"
                                : "text-slate-600 border-slate-200"
                          }
                        >
                          {insight.impact}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{insight.observation}</p>
                      <div className="bg-muted/50 p-3 rounded-lg">
                        <p className="text-sm text-foreground font-medium">Coaching Suggestion:</p>
                        <p className="text-sm text-muted-foreground mt-1">{insight.suggestion}</p>
                      </div>
                      {index < session.insights.length - 1 && <Separator className="mt-6" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Session Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Session Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-6 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-emerald-600 mb-1">8.2</div>
                  <div className="text-sm text-muted-foreground">Overall Leadership Score</div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Strengths Identified</span>
                    <span className="font-medium">2</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Growth Opportunities</span>
                    <span className="font-medium">1</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Action Items</span>
                    <span className="font-medium">3</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Privacy Notice */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                  Privacy Protected
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  This analysis was processed locally on your device. No audio or conversation data was transmitted to
                  external servers.
                </p>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="space-y-3">
              <Button className="w-full">
                <MessageSquare className="h-4 w-4 mr-2" />
                Export Summary
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                Schedule Follow-up
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={!!selectedMoment} onOpenChange={() => setSelectedMoment(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          {selectedMoment && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                    {selectedMoment.time}
                  </span>
                  <Badge variant={selectedMoment.type === "strength" ? "default" : "secondary"}>
                    {selectedMoment.type === "strength" ? "Strength" : "Opportunity"}
                  </Badge>
                </div>
                <DialogTitle className="text-left">{selectedMoment.description}</DialogTitle>
                <DialogDescription className="text-left">Detailed analysis of this leadership moment</DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                {/* Context */}
                <div>
                  <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Context
                  </h4>
                  <p className="text-sm text-muted-foreground">{selectedMoment.context}</p>
                </div>

                {/* Your Action */}
                <div>
                  <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Your Action
                  </h4>
                  <p className="text-sm text-muted-foreground">{selectedMoment.yourAction}</p>
                </div>

                {/* Impact */}
                <div>
                  <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    Impact
                  </h4>
                  <p className="text-sm text-muted-foreground">{selectedMoment.impact}</p>
                </div>

                {/* Coaching Tip */}
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                    <Lightbulb className="h-4 w-4" />
                    Coaching Tip
                  </h4>
                  <p className="text-sm text-muted-foreground">{selectedMoment.coachingTip}</p>
                </div>

                {/* Transcript */}
                <div>
                  <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                    <Quote className="h-4 w-4" />
                    Transcript Excerpt
                  </h4>
                  <div className="bg-card border border-border p-3 rounded-lg">
                    <p className="text-sm text-foreground italic">"{selectedMoment.transcript}"</p>
                  </div>
                </div>

                {/* Action Button */}
                <div className="flex gap-3 pt-4">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <Play className="h-4 w-4 mr-2" />
                    Play Audio Clip
                  </Button>
                  <Button className="flex-1">Add to Action Plan</Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
