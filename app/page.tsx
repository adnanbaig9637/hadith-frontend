import Header from '@/components/header'
import Footer from '@/components/footer'
import HadithCard from '@/components/hadith-card'
import TopicCard from '@/components/topic-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Star, Users, BookOpen, Sparkles, ArrowRight } from 'lucide-react'
import { hadithOfTheDay, hadiths } from '@/data/hadiths'
import { topics } from '@/data/topics'
import { testimonials } from '@/data/testimonials'
import Link from 'next/link'
import Search from '@/components/search' // Import Search component

export default function Home() {
  const featuredTopics = topics.slice(0, 6)
  const relatedHadiths = hadiths.slice(1, 4)

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-accent/5 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-8">
              {/* Main Heading */}
              <div className="space-y-4">
                <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance leading-tight">
                  Authentic Islamic Knowledge at Your Fingertips
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
                  Explore verified hadiths with AI-powered research, scholar insights, and authentic Islamic education.
                </p>
              </div>

              {/* AI Agent CTA */}
              <div className="max-w-2xl mx-auto">
                <Link href="/query">
                  <Button size="lg" className="rounded-lg px-8 bg-primary hover:bg-primary/90 group">
                    <Sparkles className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                    Ask AI Agent
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>


            </div>
          </div>

          {/* Decorative Islamic Pattern Background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
        </section>

        {/* Hadith of the Day */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 mb-6">
              <Star className="w-5 h-5 text-accent" fill="currentColor" />
              <h2 className="font-playfair text-2xl font-bold text-foreground">Hadith of the Day</h2>
            </div>
              <HadithCard hadith={hadithOfTheDay} />
          </div>
        </section>

        {/* Featured Topics */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="font-playfair text-3xl font-bold text-foreground mb-2">Explore Topics</h2>
              <p className="text-muted-foreground">
                Browse through our comprehensive collection of Islamic hadith topics and teachings.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredTopics.map((topic) => (
                <TopicCard key={topic.id} topic={topic} />
              ))}
            </div>

            <div className="text-center mt-8">
              <Link href="/topics">
                <Button variant="outline" size="lg">
                  View All Topics
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-playfair text-3xl font-bold text-foreground mb-12 text-center">How It Works</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mx-auto mb-4">
                  <span className="font-bold text-primary">1</span>
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">Search or Browse</h3>
                <p className="text-sm text-muted-foreground">
                  Ask your question or explore topics to find relevant hadiths from our extensive Islamic database.
                </p>
              </Card>

              {/* Step 2 */}
              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mx-auto mb-4">
                  <span className="font-bold text-primary">2</span>
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">Verify Authenticity</h3>
                <p className="text-sm text-muted-foreground">
                  Get detailed authentication grades and chain of narration analysis from Islamic scholars.
                </p>
              </Card>

              {/* Step 3 */}
              <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mx-auto mb-4">
                  <span className="font-bold text-primary">3</span>
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">Learn & Share</h3>
                <p className="text-sm text-muted-foreground">
                  Save hadiths, read scholarly commentary, and share knowledge with the Islamic community.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-playfair text-3xl font-bold text-foreground mb-12 text-center">Trusted by Scholars</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Stat 1 */}
              <Card className="p-6 text-center bg-gradient-to-br from-primary/5 to-accent/5">
                <div className="text-3xl font-bold text-primary mb-2">6,500+</div>
                <p className="text-sm text-muted-foreground">Verified Hadiths</p>
              </Card>

              {/* Stat 2 */}
              <Card className="p-6 text-center bg-gradient-to-br from-primary/5 to-accent/5">
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <p className="text-sm text-muted-foreground">Renowned Scholars</p>
              </Card>

              {/* Stat 3 */}
              <Card className="p-6 text-center bg-gradient-to-br from-primary/5 to-accent/5">
                <div className="text-3xl font-bold text-primary mb-2">10+</div>
                <p className="text-sm text-muted-foreground">Authentic Collections</p>
              </Card>

              {/* Stat 4 */}
              <Card className="p-6 text-center bg-gradient-to-br from-primary/5 to-accent/5">
                <div className="text-3xl font-bold text-primary mb-2">100K+</div>
                <p className="text-sm text-muted-foreground">Active Learners</p>
              </Card>
            </div>
          </div>
        </section>

        {/* Related Hadiths Preview */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-playfair text-3xl font-bold text-foreground mb-8">Featured Hadiths</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedHadiths.map((hadith) => (
                <HadithCard key={hadith.id} hadith={hadith} isCompact />
              ))}
            </div>

            <div className="text-center mt-8">
              <Link href="/search">
                <Button variant="outline" size="lg">
                  Browse All Hadiths
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-playfair text-3xl font-bold text-foreground mb-12 text-center">What Users Say</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.id} className="p-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 italic">"{testimonial.content}"</p>
                  <div className="text-sm">
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-gradient-to-r from-primary to-accent/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">Ask Your First Question</h2>
            <p className="text-lg mb-8 text-white/90">
              Our AI Agent will help you find authentic hadiths and Islamic guidance. Get started with your question now.
            </p>
            <Link href="/query">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 group">
                <Sparkles className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Go to AI Agent
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
