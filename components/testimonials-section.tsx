import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "VP of Engineering",
    company: "TechFlow",
    content:
      "The Mirror helped me realize I was dominating conversations. The real-time feedback transformed how I lead meetings.",
    rating: 5,
  },
  {
    name: "Marcus Rodriguez",
    role: "Team Lead",
    company: "InnovateCorp",
    content:
      "The privacy-first approach gave me confidence to be authentic. My team engagement scores improved by 40%.",
    rating: 5,
  },
  {
    name: "Dr. Emily Watson",
    role: "Research Director",
    company: "BioTech Labs",
    content:
      "Finally, a coaching tool that respects privacy while delivering actionable insights. Game-changing for remote leadership.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Trusted by Leaders Everywhere
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            See how The Mirror is helping professionals transform their leadership approach.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-border/50">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="text-sm text-muted-foreground leading-relaxed mb-4">
                  "{testimonial.content}"
                </blockquote>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
