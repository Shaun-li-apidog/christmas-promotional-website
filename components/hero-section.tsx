"use client"

import { Button } from "@/components/ui/button"
import { Sparkles, Calendar, Trophy } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Background glow effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl glow-animation" />
        <div
          className="absolute -bottom-1/2 -right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl glow-animation"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Christmas Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-8 float-animation">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">Christmas Special Event</span>
        </div>

        {/* Main Title */}
        <h1 className="text-6xl md:text-8xl font-bold mb-6 text-balance leading-tight">
          <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Apidog
          </span>
          <br />
          <span className="text-foreground">Christmas Hackathon</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 text-pretty max-w-3xl mx-auto leading-relaxed">
          Contribute to Apidog's open source projects this Christmas.
          <br />
          Get your features adopted, win prizes, and join our team.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Button size="lg" className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground">
            <Sparkles className="w-5 h-5 mr-2" />
            Register Now
          </Button>
          <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 bg-transparent">
            View Details
          </Button>
        </div>

        {/* Event Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
            <Calendar className="w-8 h-8 text-primary mb-3 mx-auto" />
            <div className="text-2xl font-bold mb-1">Dec 24-26</div>
            <div className="text-sm text-muted-foreground">48-Hour Development Sprint</div>
          </div>

          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-secondary/50 transition-colors">
            <Trophy className="w-8 h-8 text-secondary mb-3 mx-auto" />
            <div className="text-2xl font-bold mb-1">Win Prizes</div>
            <div className="text-sm text-muted-foreground">For Adopted Features</div>
          </div>

          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-accent/50 transition-colors">
            <Sparkles className="w-8 h-8 text-accent mb-3 mx-auto" />
            <div className="text-2xl font-bold mb-1">Join The Team</div>
            <div className="text-sm text-muted-foreground">Career Opportunities</div>
          </div>
        </div>
      </div>
    </section>
  )
}
