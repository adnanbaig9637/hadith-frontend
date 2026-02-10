import Header from '@/components/header'
import Footer from '@/components/footer'
import HadithCard from '@/components/hadith-card'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { hadiths } from '@/data/hadiths'
import { topics } from '@/data/topics'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export default function TopicDetailPage({ params }: { params: { id: string } }) {
  const topic = topics.find((t) => t.id === params.id)
  const topicHadiths = topic ? hadiths.filter((h) => h.topic === topic.title) : []

  if (!topic) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card className="p-12 text-center">
            <p className="text-muted-foreground mb-4">Topic not found.</p>
            <Link href="/topics">
              <Button variant="outline">Back to Topics</Button>
            </Link>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="bg-muted/30 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/topics" className="hover:text-primary transition-colors">
                Topics
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground">{topic.title}</span>
            </div>
          </div>
        </div>

        {/* Topic Header */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-primary/5 to-accent/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-start gap-6">
              <div className="hidden md:flex p-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg">
                {/* Icon placeholder */}
                <div className="w-16 h-16 rounded-lg bg-primary/20 flex items-center justify-center" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-2">{topic.arabicTitle}</p>
                <h1 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">
                  {topic.title}
                </h1>
                <p className="text-lg text-muted-foreground mb-4 max-w-2xl">
                  {topic.description}
                </p>
                <p className="text-sm font-semibold text-primary">
                  {topic.hadithCount} Hadiths in this topic
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Subtopics */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-semibold text-foreground mb-4">Subtopics</h2>
            <div className="flex flex-wrap gap-2">
              {topic.subtopics.map((subtopic) => (
                <Button key={subtopic} variant="outline" size="sm">
                  {subtopic}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Hadiths */}
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-playfair text-2xl font-bold text-foreground mb-8">Hadiths on {topic.title}</h2>

            {topicHadiths.length > 0 ? (
              <div className="space-y-6">
                {topicHadiths.map((hadith) => (
                  <HadithCard key={hadith.id} hadith={hadith} isCompact />
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground mb-4">No hadiths found for this topic yet.</p>
                <Link href="/search">
                  <Button variant="outline">Search All Hadiths</Button>
                </Link>
              </Card>
            )}
          </div>
        </section>

        {/* Related Topics */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-playfair text-2xl font-bold text-foreground mb-8">Related Topics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {topics
                .filter((t) => t.id !== topic.id)
                .slice(0, 3)
                .map((relatedTopic) => (
                  <Link key={relatedTopic.id} href={`/topics/${relatedTopic.id}`}>
                    <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer h-full">
                      <h3 className="font-semibold text-foreground mb-2">{relatedTopic.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{relatedTopic.description}</p>
                      <p className="text-xs text-primary font-semibold">{relatedTopic.hadithCount} Hadiths</p>
                    </Card>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
