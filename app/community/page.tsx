import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, MessageSquare, AlertCircle } from 'lucide-react'

export default function CommunityPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-primary/5 to-accent/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">
              Community
            </h1>
            <p className="text-lg text-muted-foreground">
              Connect with fellow learners, ask questions, and share knowledge.
            </p>
          </div>
        </section>

        {/* Community Guidelines Banner */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="p-6 border-l-4 border-primary bg-primary/5">
              <div className="flex gap-4">
                <AlertCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Community Guidelines</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Our community is built on respect, learning, and Islamic values. Please ensure all
                    discussions are respectful, scholarly, and focused on Islamic knowledge.
                  </p>
                  <Button variant="outline" size="sm">
                    Read Full Guidelines
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Community Sections */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Discussion Forums */}
              <Card className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <MessageSquare className="w-6 h-6 text-primary flex-shrink-0" />
                  <h3 className="font-semibold text-lg text-foreground">Discussion Forums</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Join discussions on Islamic topics, share insights, and learn from peers.
                </p>
                <Button className="w-full">
                  Explore Forums
                </Button>
              </Card>

              {/* Study Groups */}
              <Card className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <Users className="w-6 h-6 text-primary flex-shrink-0" />
                  <h3 className="font-semibold text-lg text-foreground">Study Groups</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Join or create study groups to learn hadiths with others and track progress together.
                </p>
                <Button className="w-full">
                  Browse Groups
                </Button>
              </Card>
            </div>
          </div>
        </section>

        {/* Recent Discussions Preview */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-playfair text-2xl font-bold text-foreground mb-6">
              Recent Discussions
            </h2>

            <div className="space-y-4">
              {[
                {
                  title: 'Understanding the Hadith on Mercy and Kindness',
                  replies: 12,
                  users: 8,
                },
                {
                  title: 'How to Interpret Classical Hadith Narrations?',
                  replies: 24,
                  users: 15,
                },
                {
                  title: 'Islamic Ethics in Modern Business',
                  replies: 18,
                  users: 11,
                },
              ].map((discussion, i) => (
                <Card key={i} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <h4 className="font-semibold text-foreground mb-3">{discussion.title}</h4>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{discussion.replies} Replies</span>
                    <span>•</span>
                    <span>{discussion.users} Members</span>
                  </div>
                </Card>
              ))}
            </div>

            <div className="text-center mt-8">
              <Button variant="outline" size="lg">
                View All Discussions
              </Button>
            </div>
          </div>
        </section>

        {/* Moderators */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-playfair text-2xl font-bold text-foreground mb-6">
              Community Moderators
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: 'Dr. Ahmed Al-Aziz', role: 'Lead Moderator' },
                { name: 'Dr. Fatima Al-Rashid', role: 'Moderator' },
                { name: 'Prof. Hassan Al-Kareem', role: 'Senior Advisor' },
              ].map((moderator) => (
                <Card key={moderator.name} className="p-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white font-bold">
                      {moderator.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">{moderator.name}</h4>
                  <p className="text-xs text-muted-foreground">{moderator.role}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
