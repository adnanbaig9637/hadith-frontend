'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { scholars } from '@/data/scholars'
import { CheckCircle2, MapPin, Globe } from 'lucide-react'
import { useState } from 'react'

export default function ScholarsPage() {
  const [selectedScholar, setSelectedScholar] = useState<string | null>(null)

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-primary/5 to-accent/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Scholars
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Connect with renowned Islamic scholars for expert guidance and detailed hadith analysis.
            </p>
          </div>
        </section>

        {/* Scholars Grid */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {scholars.map((scholar) => (
                <Card
                  key={scholar.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => setSelectedScholar(scholar.id)}
                >
                  <div className="p-6">
                    {/* Avatar */}
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent mb-4 flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {scholar.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </span>
                    </div>

                    {/* Scholar Info */}
                    <h3 className="font-semibold text-lg text-foreground mb-1">{scholar.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{scholar.arabicName}</p>

                    {/* Verification Badge */}
                    {scholar.verified && (
                      <div className="flex items-center gap-2 mb-3">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        <span className="text-xs text-primary font-semibold">Verified Scholar</span>
                      </div>
                    )}

                    {/* Specialization */}
                    <p className="text-xs text-muted-foreground mb-4 pb-4 border-b border-border">
                      <span className="font-semibold">Specialization:</span> {scholar.specialization}
                    </p>

                    {/* Response Time */}
                    <div className="mb-4">
                      <p className="text-xs text-muted-foreground mb-2">Response Time</p>
                      <Badge variant="secondary" className="text-xs">
                        {scholar.responseTime}
                      </Badge>
                    </div>

                    {/* Expertise Tags */}
                    <div className="mb-4">
                      <p className="text-xs text-muted-foreground mb-2">Expertise</p>
                      <div className="flex flex-wrap gap-1">
                        {scholar.expertise.slice(0, 2).map((exp) => (
                          <Badge key={exp} variant="outline" className="text-xs">
                            {exp}
                          </Badge>
                        ))}
                        {scholar.expertise.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{scholar.expertise.length - 2}
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Languages */}
                    <div className="flex items-center gap-2 mb-4 text-xs text-muted-foreground">
                      <Globe className="w-4 h-4" />
                      {scholar.languages.join(', ')}
                    </div>

                    {/* Action Button */}
                    <Button size="sm" className="w-full">
                      Ask Question
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Ask Question Section */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="p-8">
              <h2 className="font-playfair text-2xl font-bold text-foreground mb-6">
                Ask a Scholar
              </h2>

              <form className="space-y-6">
                {/* Question */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Your Question
                  </label>
                  <Textarea
                    placeholder="Ask your question about Islamic knowledge, hadiths, or teachings..."
                    className="min-h-32"
                  />
                </div>

                {/* Select Scholar */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Preferred Scholar (Optional)
                  </label>
                  <select className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground">
                    <option>Any Available Scholar</option>
                    {scholars.map((scholar) => (
                      <option key={scholar.id} value={scholar.id}>
                        {scholar.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Topic */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Topic Area
                  </label>
                  <select className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground">
                    <option>Select a topic...</option>
                    <option>Islamic Law (Fiqh)</option>
                    <option>Hadith Sciences</option>
                    <option>Islamic Ethics</option>
                    <option>Quranic Studies</option>
                    <option>Islamic History</option>
                  </select>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Your Email
                  </label>
                  <Input type="email" placeholder="your@email.com" />
                </div>

                {/* Submit */}
                <Button size="lg" className="w-full">
                  Submit Question
                </Button>
              </form>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
