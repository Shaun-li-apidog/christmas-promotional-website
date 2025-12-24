import { Trophy, Medal, Award } from "lucide-react"
import { Card } from "@/components/ui/card"

const prizes = [
  {
    icon: Trophy,
    place: "Top Contributor",
    prize: "Team Offer",
    benefits: ["Full-time or Internship Position", "Exclusive Merchandise", "Apidog Enterprise Access"],
    color: "border-primary bg-primary/5",
    iconColor: "text-primary",
  },
  {
    icon: Medal,
    place: "Major Feature",
    prize: "Premium Rewards",
    benefits: ["Apidog Pro Annual Membership", "Cash Bonus", "Official Recognition"],
    color: "border-secondary bg-secondary/5",
    iconColor: "text-secondary",
  },
  {
    icon: Award,
    place: "Quality PR",
    prize: "Contributor Perks",
    benefits: ["Apidog Pro 6-Month Membership", "Exclusive Swag", "Community Recognition"],
    color: "border-accent bg-accent/5",
    iconColor: "text-accent",
  },
]

export function PrizesSection() {
  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Rewards for Contributors</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto leading-relaxed">
            From prizes to career opportunities - your contributions matter
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {prizes.map((prize, index) => (
            <Card key={index} className={`p-8 ${prize.color} border-2 hover:shadow-xl transition-all`}>
              <div className="text-center">
                <div className="inline-flex p-4 rounded-full bg-background mb-4">
                  <prize.icon className={`w-8 h-8 ${prize.iconColor}`} />
                </div>
                <h3 className="text-2xl font-bold mb-2">{prize.place}</h3>
                <div className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {prize.prize}
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {prize.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center justify-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <p className="text-muted-foreground">
            All adopted features receive recognition and rewards based on impact and quality
          </p>
        </div>
      </div>
    </section>
  )
}
