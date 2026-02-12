import { Star } from "lucide-react"

const testimonials = [
  {
    quote:
      "StreamLine transformed how our team works. We've cut our process time in half and everyone actually enjoys using it.",
    author: "Sarah Chen",
    role: "VP of Operations",
    company: "TechFlow Inc.",
    rating: 5,
  },
  {
    quote:
      "The automation features are incredible. What used to take hours now happens in seconds. Best investment we've made.",
    author: "Michael Torres",
    role: "Director of Engineering",
    company: "Innovate Labs",
    rating: 5,
  },
  {
    quote:
      "Finally, a tool that our entire team actually uses. The learning curve is minimal and the results are immediate.",
    author: "Emily Rodriguez",
    role: "Product Manager",
    company: "Scale Dynamics",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Loved by teams everywhere
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            See what our customers have to say about transforming their workflows with StreamLine.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="flex flex-col rounded-2xl border border-border bg-card p-8"
            >
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="size-5 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="flex-1 text-foreground">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div className="mt-6 border-t border-border pt-6">
                <div className="flex items-center gap-4">
                  <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
