import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-8">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">Open to All Skill Levels</span>
        </div>

        <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
          Ready to Contribute?
          <br />
          <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Your Code Could Shape Apidog's Future
          </span>
        </h2>

        <p className="text-xl text-muted-foreground mb-12 text-pretty max-w-2xl mx-auto leading-relaxed">
          Join us this Christmas to contribute, collaborate, and potentially join the Apidog team
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="text-lg px-10 py-7 bg-primary hover:bg-primary/90 text-primary-foreground group">
            Register Now
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button size="lg" variant="outline" className="text-lg px-10 py-7 border-2 bg-transparent">
            Contact Us
          </Button>
        </div>

        <p className="mt-8 text-sm text-muted-foreground">
          <span className="text-primary font-bold">200+</span> contributors already signed up
        </p>
      </div>
    </section>
  )
}
