import { GitBranch, Zap, Users, Briefcase } from "lucide-react"

const features = [
  {
    icon: GitBranch,
    title: "Contribute to Open Source",
    description: "Make meaningful contributions to Apidog's open source projects and see your code in production",
    color: "text-primary",
  },
  {
    icon: Zap,
    title: "Feature Adoption Rewards",
    description: "Get your pull requests merged and features adopted by Apidog to win prizes and recognition",
    color: "text-accent",
  },
  {
    icon: Users,
    title: "Work with Core Team",
    description: "Collaborate directly with Apidog's core development team and learn from experienced developers",
    color: "text-secondary",
  },
  {
    icon: Briefcase,
    title: "Career Opportunities",
    description: "Stand out contributors get the chance to join Apidog team and work on cutting-edge API tools",
    color: "text-chart-4",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Why Contribute?</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto leading-relaxed">
            More than contributions, it's your pathway to the team
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-2xl p-8 hover:border-primary/50 transition-all hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl bg-muted group-hover:bg-primary/10 transition-colors`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
