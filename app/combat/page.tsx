import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Users, Calendar, Clock, MapPin } from "lucide-react"
import Link from "next/link"

const CLASSES = [
  {
    name: "Viking Combat Fundamentals",
    level: "Beginner",
    duration: "90 minutes",
    price: "$45",
    schedule: "Tuesdays & Thursdays, 7:00 PM",
    description:
      "Learn the basics of Viking-era fighting techniques including axe work, shield tactics, and historical combat stances.",
    image: "/viking-combat-beginner-class-shield-training.jpg",
  },
  {
    name: "HEMA Longsword",
    level: "Intermediate",
    duration: "2 hours",
    price: "$55",
    schedule: "Wednesdays & Saturdays, 6:00 PM",
    description:
      "Historical European Martial Arts longsword techniques based on medieval fighting manuals and treatises.",
    image: "/hema-longsword-sparring-training.jpg",
  },
  {
    name: "Axe & Shield Warfare",
    level: "Intermediate",
    duration: "90 minutes",
    price: "$50",
    schedule: "Mondays & Fridays, 7:30 PM",
    description:
      "Master the iconic Viking fighting style combining bearded axe and round shield in authentic combat scenarios.",
    image: "/viking-axe-shield-combat-training.jpg",
  },
  {
    name: "Medieval Swordsmanship",
    level: "All Levels",
    duration: "2 hours",
    price: "$55",
    schedule: "Saturdays, 10:00 AM",
    description:
      "Comprehensive sword training covering arming sword, messer, and saber techniques from various medieval traditions.",
    image: "/medieval-sword-combat-class.jpg",
  },
]

const INSTRUCTORS = [
  {
    name: "Erik Thorsson",
    title: "Head Instructor - Viking Combat",
    bio: "20+ years of historical combat experience with certifications in HEMA and Viking-era martial arts. Former competitive fighter in international tournaments.",
    image: "/instructor-erik-viking-warrior.jpg",
  },
  {
    name: "Astrid Halvorsen",
    title: "HEMA Specialist",
    bio: "Master instructor in Historical European Martial Arts. PhD in medieval history with focus on combat treatises. 15 years teaching experience.",
    image: "/instructor-astrid-female-warrior.jpg",
  },
  {
    name: "Magnus Andersen",
    title: "Weapons Master",
    bio: "Expert blacksmith and combat instructor. Specializes in historically accurate weapons training and traditional forging techniques.",
    image: "/instructor-magnus-blacksmith.jpg",
  },
]

const WORKSHOPS = [
  {
    name: "Blacksmithing: Forge a Knife",
    duration: "Full Day (8 hours)",
    price: "$350",
    description:
      "Learn traditional blacksmithing and forge your own Viking-style seax knife from raw steel under expert guidance.",
    image: "/blacksmith-workshop-forging-knife.jpg",
  },
  {
    name: "Leatherworking: Craft a Belt",
    duration: "4 hours",
    price: "$125",
    description: "Create your own medieval-style leather belt with hand-tooled designs and custom bronze buckle.",
    image: "/leatherworking-workshop-crafting-belt.jpg",
  },
  {
    name: "Rune Carving & Norse Mythology",
    duration: "3 hours",
    price: "$85",
    description: "Learn the Elder Futhark runic alphabet, carve your own rune set, and explore Norse cosmology.",
    image: "/rune-carving-workshop-elder-futhark.jpg",
  },
  {
    name: "Shield Painting & Decoration",
    duration: "4 hours",
    price: "$115",
    description: "Design and paint your own Viking round shield with authentic patterns and historical techniques.",
    image: "/shield-painting-workshop-viking-designs.jpg",
  },
]

export default function CombatPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/viking-warriors-training-combat-in-forest.jpg"
              alt="Combat training"
              className="w-full h-full object-cover opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/70 to-background" />
          </div>

          <div className="container relative z-10 px-4 text-center">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-balance mb-6">Train Like a Warrior</h1>
            <p className="text-xl md:text-2xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
              Master historical combat techniques through HEMA, Viking warfare, and medieval martial arts
            </p>
            <Button asChild size="lg" className="text-base">
              <Link href="#classes">View Class Schedule</Link>
            </Button>
          </div>
        </section>

        {/* Classes */}
        <section id="classes" className="py-20 bg-card">
          <div className="container px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Combat Classes</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                From beginner to advanced, learn authentic historical fighting techniques in a safe, structured
                environment
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
              {CLASSES.map((cls, idx) => (
                <Card key={idx} className="overflow-hidden hover:border-primary/50 transition-all duration-300">
                  <div className="aspect-[16/9] relative overflow-hidden">
                    <img src={cls.image || "/placeholder.svg"} alt={cls.name} className="w-full h-full object-cover" />
                    <div className="absolute top-3 left-3 px-3 py-1 bg-primary text-primary-foreground text-sm rounded">
                      {cls.level}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-serif font-semibold mb-2">{cls.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{cls.description}</p>

                    <div className="space-y-2 mb-4 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{cls.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{cls.schedule}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-semibold text-primary">{cls.price}</span>
                      <Button>Book Class</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Instructors */}
        <section className="py-20">
          <div className="container px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Meet Your Instructors</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Learn from experienced masters who have dedicated their lives to historical martial arts
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {INSTRUCTORS.map((instructor, idx) => (
                <Card key={idx} className="overflow-hidden">
                  <div className="aspect-[3/4] relative overflow-hidden">
                    <img
                      src={instructor.image || "/placeholder.svg"}
                      alt={instructor.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-1">{instructor.name}</h3>
                    <p className="text-sm text-primary mb-3">{instructor.title}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{instructor.bio}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Workshops */}
        <section id="workshops" className="py-20 bg-card">
          <div className="container px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Workshops & Experiences</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Immersive hands-on workshops where you create authentic Viking-era crafts and artifacts
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
              {WORKSHOPS.map((workshop, idx) => (
                <Card key={idx} className="overflow-hidden hover:border-primary/50 transition-all duration-300">
                  <div className="aspect-[16/9] relative overflow-hidden">
                    <img
                      src={workshop.image || "/placeholder.svg"}
                      alt={workshop.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-serif font-semibold mb-2">{workshop.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{workshop.description}</p>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <Clock className="h-4 w-4" />
                      <span>{workshop.duration}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-semibold text-primary">{workshop.price}</span>
                      <Button>Reserve Spot</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="py-20">
          <div className="container px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <MapPin className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-semibold">Location</h3>
                    </div>
                    <p className="text-muted-foreground mb-2">Viking Heritage Training Hall</p>
                    <p className="text-muted-foreground">1234 Norse Way</p>
                    <p className="text-muted-foreground mb-4">Uppsala, Sweden</p>
                    <Button variant="outline" asChild>
                      <Link href="/contact">Get Directions</Link>
                    </Button>
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <Users className="h-6 w-6 text-primary" />
                      <h3 className="text-xl font-semibold">What to Bring</h3>
                    </div>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Comfortable athletic clothing</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Water bottle and towel</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>All training weapons provided</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>First class is free for new students</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
