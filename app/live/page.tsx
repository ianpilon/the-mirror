"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mic, Pause, Square, Shield, Users, Clock } from "lucide-react"
import { PageHeader } from "@/components/page-header"

type RecordingState = "idle" | "recording" | "paused"

export default function LiveSessionPage() {
  const [recordingState, setRecordingState] = useState<RecordingState>("idle")
  const [sessionTime, setSessionTime] = useState(0)
  const [audioData, setAudioData] = useState<number[]>(new Array(50).fill(0))
  const [microphoneActive, setMicrophoneActive] = useState(false)

  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const dataArrayRef = useRef<Uint8Array | null>(null)
  const animationFrameRef = useRef<number | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    startMicrophoneForVisualization()
    return () => stopAudioCapture()
  }, [])

  useEffect(() => {
    if (recordingState === "recording") {
      const timer = setInterval(() => {
        setSessionTime((prev) => prev + 1)
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [recordingState])

  const startMicrophoneForVisualization = async () => {
    try {
      console.log("[v0] Starting microphone for visualization...")
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      audioContextRef.current = new AudioContext()
      const source = audioContextRef.current.createMediaStreamSource(stream)
      analyserRef.current = audioContextRef.current.createAnalyser()

      analyserRef.current.fftSize = 512
      analyserRef.current.smoothingTimeConstant = 0.3
      const bufferLength = analyserRef.current.frequencyBinCount
      dataArrayRef.current = new Uint8Array(bufferLength)

      source.connect(analyserRef.current)
      setMicrophoneActive(true)

      const updateWaveform = () => {
        if (analyserRef.current && dataArrayRef.current) {
          analyserRef.current.getByteTimeDomainData(dataArrayRef.current)

          const waveformData = []
          const step = Math.floor(dataArrayRef.current.length / 50)

          for (let i = 0; i < 50; i++) {
            const index = i * step
            const value = Math.abs((dataArrayRef.current[index] - 128) / 128)
            waveformData.push(value)
          }

          console.log("[v0] Audio data max value:", Math.max(...waveformData))
          setAudioData(waveformData)
          drawWaveform(waveformData)
        }

        if (audioContextRef.current && audioContextRef.current.state !== "closed") {
          animationFrameRef.current = requestAnimationFrame(updateWaveform)
        }
      }

      updateWaveform()
    } catch (error) {
      console.log("[v0] Microphone access denied:", error)
      setMicrophoneActive(false)
    }
  }

  const drawWaveform = (data: number[]) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height
    const centerY = height / 2

    ctx.fillStyle = "#A89D92"
    ctx.fillRect(0, 0, width, height)

    ctx.strokeStyle = recordingState === "recording" ? "#4C392D" : "#8B7355"
    ctx.lineWidth = 2
    ctx.lineCap = "round"
    ctx.lineJoin = "round"

    for (let layer = 0; layer < 3; layer++) {
      ctx.beginPath()
      ctx.globalAlpha = 0.8 - layer * 0.2

      const amplitude = (30 + layer * 15) * (recordingState === "recording" ? 1.5 : 1)
      const frequency = 0.02 + layer * 0.005
      const phase = Date.now() * 0.001 + (layer * Math.PI) / 3

      for (let x = 0; x < width; x++) {
        const dataIndex = Math.floor((x / width) * data.length)
        const audioValue = data[dataIndex] || 0

        const baseWave = Math.sin(x * frequency + phase) * amplitude * 0.2
        const audioWave = audioValue * amplitude * Math.sin(x * 0.01 + phase)
        const y = centerY + baseWave + audioWave

        if (x === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }

      ctx.stroke()
    }

    ctx.globalAlpha = 1
  }

  const stopAudioCapture = () => {
    console.log("[v0] Stopping audio capture...")
    setMicrophoneActive(false)
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }
    if (audioContextRef.current && audioContextRef.current.state !== "closed") {
      audioContextRef.current.close()
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handlePrimaryAction = () => {
    if (recordingState === "idle") {
      setRecordingState("recording")
    } else if (recordingState === "recording") {
      setRecordingState("paused")
    } else if (recordingState === "paused") {
      setRecordingState("recording")
    }
  }

  const stopSession = () => {
    setRecordingState("idle")
    setSessionTime(0)
    console.log("Session stopped")
  }

  return (
    <main className="min-h-screen bg-background">
      <PageHeader
        title="Live Session"
        description="Local processing • Your data never leaves your device"
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Shield className="h-4 w-4" />
            <span>Processing locally</span>
          </div>
          <div className="flex items-center gap-2 text-sm font-mono">
            <Clock className="h-4 w-4" />
            {formatTime(sessionTime)}
          </div>
          <div className="flex items-center gap-2">
            <div
              className={`w-3 h-3 rounded-full ${recordingState === "recording" ? "bg-red-500 animate-pulse" : "bg-gray-400"}`}
            />
          </div>
        </div>
      </PageHeader>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mic className="h-5 w-5" />
                  Audio Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Input Level</span>
                    <span className="text-sm font-mono">{Math.round(Math.max(...audioData) * 100)}%</span>
                  </div>

                  <div className="h-32 bg-muted/30 rounded-lg overflow-hidden">
                    <canvas
                      ref={canvasRef}
                      width={800}
                      height={128}
                      className="w-full h-full"
                      style={{ background: "transparent" }}
                    />
                  </div>

                  <div className="flex items-center gap-4 pt-4">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-4">
                        <Button
                          onClick={handlePrimaryAction}
                          variant={recordingState === "recording" ? "secondary" : "default"}
                          size="lg"
                        >
                          {recordingState === "idle" && (
                            <>
                              <Mic className="h-4 w-4 mr-2" />
                              Start Transcribing
                            </>
                          )}
                          {recordingState === "recording" && (
                            <>
                              <Pause className="h-4 w-4 mr-2" />
                              Pause
                            </>
                          )}
                          {recordingState === "paused" && (
                            <>
                              <Mic className="h-4 w-4 mr-2" />
                              Resume
                            </>
                          )}
                        </Button>

                        {recordingState !== "idle" && (
                          <Button onClick={stopSession} variant="destructive" size="lg">
                            <Square className="h-4 w-4 mr-2" />
                            Stop Transcribing
                          </Button>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Local processing • Your data never leaves your device
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Session Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Duration</span>
                  <span className="font-mono">{formatTime(sessionTime)}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Speaking Time</span>
                  <span className="font-mono">65%</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Privacy & Security</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="h-4 w-4 text-emerald-600" />
                  <span>All processing happens locally</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="h-4 w-4 text-emerald-600" />
                  <span>No audio data leaves your device</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Shield className="h-4 w-4 text-emerald-600" />
                  <span>Insights stored securely</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}
