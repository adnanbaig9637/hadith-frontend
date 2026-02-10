import Header from '@/components/header'
import Footer from '@/components/footer'
import TopicCard from '@/components/topic-card'
import { topics } from '@/data/topics'
import { Card } from '@/components/ui/card'

export default function TopicsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-primary/5 to-accent/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">
              Explore Topics
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Browse our comprehensive collection of Islamic hadith topics, organized by subject matter
              and guided by the teachings of the Quran and Sunnah.
            </p>
          </div>
        </section>

        {/* Topics Grid */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topics.map((topic) => (
                <TopicCard key={topic.id} topic={topic} />
              ))}
            </div>
          </div>
        </section>

        {/* Additional Info Section */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-playfair text-2xl font-bold text-foreground mb-6">About These Topics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Comprehensive Coverage</h3>
                <p className="text-sm text-muted-foreground">
                  Our topics span the breadth of Islamic knowledge, from core beliefs to practical daily guidance,
                  ensuring learners can find hadiths relevant to their questions.
                </p>
              </Card>
              <Card className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Scholar Verified</h3>
                <p className="text-sm text-muted-foreground">
                  Each topic and its associated hadiths have been reviewed by renowned Islamic scholars
                  to ensure authenticity and accurate categorization.
                </p>
              </Card>
              <Card className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Interconnected Learning</h3>
                <p className="text-sm text-muted-foreground">
                  Hadiths within topics are related and connected, helping you build a comprehensive
                  understanding of Islamic teachings on each subject.
                </p>
              </Card>
              <Card className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Regular Updates</h3>
                <p className="text-sm text-muted-foreground">
                  We continuously expand our collection with newly verified hadiths and updated
                  translations to improve the learning experience.
                </p>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
