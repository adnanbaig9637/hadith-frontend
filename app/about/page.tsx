import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-primary/5 to-accent/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">
              About AI Hadiths
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Empowering Islamic learning through intelligent technology and scholarly expertise.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="font-playfair text-3xl font-bold text-foreground mb-4">Our Mission</h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  AI Hadiths is dedicated to making authentic Islamic knowledge accessible to everyone.
                  We combine cutting-edge AI technology with scholarly expertise to provide accurate,
                  contextual, and inspirational hadith content.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Our platform serves students, scholars, and seekers of Islamic knowledge worldwide,
                  fostering a community of learning and spiritual growth.
                </p>
              </div>
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5">
                <h3 className="font-semibold text-foreground mb-4">Our Core Values</h3>
                <div className="space-y-3">
                  {['Authenticity', 'Accessibility', 'Scholarship', 'Community', 'Innovation'].map(
                    (value) => (
                      <div key={value} className="flex items-center gap-3">
                        <Check className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-foreground">{value}</span>
                      </div>
                    )
                  )}
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* How AI Works */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-playfair text-3xl font-bold text-foreground mb-12 text-center">
              How Our AI Works
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Hadith Verification',
                  description:
                    'Our AI system analyzes chains of narration and authenticates hadiths based on established Islamic scholarly criteria.',
                },
                {
                  title: 'Contextual Understanding',
                  description:
                    'Advanced NLP technology helps understand context, historical background, and proper interpretation of hadiths.',
                },
                {
                  title: 'Intelligent Search',
                  description:
                    'Our search engine understands Islamic terminology and concepts, delivering relevant results from our authenticated database.',
                },
              ].map((item) => (
                <Card key={item.title} className="p-6">
                  <h3 className="font-semibold text-lg text-foreground mb-3">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Data Sources */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-playfair text-3xl font-bold text-foreground mb-8">Data Sources</h2>
            <p className="text-muted-foreground mb-8">
              Our hadith database is compiled from the most authoritative Islamic sources:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Sahih Bukhari',
                  description: 'One of the most trusted collections with 7,563 authentic hadiths',
                },
                {
                  title: 'Sahih Muslim',
                  description: 'Comprehensive collection of 5,043 authenticated hadiths',
                },
                {
                  title: 'Sunan At-Tirmidhi',
                  description: 'Collection including 3,956 hadiths with detailed classifications',
                },
                {
                  title: 'Sunan Ibn Majah',
                  description: 'Collection featuring 4,341 hadiths covering diverse topics',
                },
              ].map((source) => (
                <Card key={source.title} className="p-6">
                  <h3 className="font-semibold text-foreground mb-2">{source.title}</h3>
                  <p className="text-sm text-muted-foreground">{source.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Advisory Board */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-playfair text-3xl font-bold text-foreground mb-12 text-center">
              Scholar Advisory Board
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: 'Dr. Ahmed Al-Aziz', title: 'Chairman' },
                { name: 'Dr. Fatima Al-Rashid', title: 'Vice Chairman' },
                { name: 'Prof. Hassan Al-Kareem', title: 'Lead Advisor' },
              ].map((member) => (
                <Card key={member.name} className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white font-bold">
                      {member.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground">{member.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{member.title}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Certifications */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-playfair text-3xl font-bold text-foreground mb-8 text-center">
              Trust & Certifications
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              {[
                'Scholar Verified',
                'Authentically Sourced',
                'Academic Integrity',
                'Community Trusted',
              ].map((cert) => (
                <Card key={cert} className="p-6 text-center">
                  <Check className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="font-semibold text-sm text-foreground">{cert}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 bg-gradient-to-r from-primary to-accent/30 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">
              Join Our Community of Scholars and Learners
            </h2>
            <p className="text-lg mb-8 text-white/90">
              Start your journey of Islamic knowledge today.
            </p>
            <Button size="lg" variant="secondary">
              Get Started
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
