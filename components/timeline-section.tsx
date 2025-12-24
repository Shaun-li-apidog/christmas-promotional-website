const timelineEvents = [
  {
    date: "Dec 24, 10:00 AM",
    title: "Kickoff & Project Overview",
    description: "Event begins, Apidog team introduces open issues and feature requests",
  },
  {
    date: "Dec 24, 12:00 PM",
    title: "Start Contributing",
    description: "Fork repos, pick issues, and start coding - core team available for guidance",
  },
  {
    date: "Dec 25, 6:00 PM",
    title: "PR Review Session",
    description: "Core team reviews pull requests, provides feedback and helps improve contributions",
  },
  {
    date: "Dec 26, 12:00 PM",
    title: "Final Submissions",
    description: "All pull requests must be submitted, prepare for final review and evaluation",
  },
  {
    date: "Dec 26, 2:00 PM",
    title: "Team Evaluation",
    description: "Apidog team evaluates contributions based on code quality, impact and creativity",
  },
  {
    date: "Dec 26, 6:00 PM",
    title: "Winners & Team Offers",
    description: "Announce adopted features, distribute rewards, and extend team offers",
  },
]

export function TimelineSection() {
  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Contribution Timeline</h2>
          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
            48 hours to make your mark on Apidog's open source projects
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-border" />

          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <div
                key={index}
                className={`relative flex items-center ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 -ml-2 rounded-full bg-primary border-4 border-background z-10" />

                {/* Content */}
                <div className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
                    <div className="text-sm font-medium text-primary mb-2">{event.date}</div>
                    <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{event.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
