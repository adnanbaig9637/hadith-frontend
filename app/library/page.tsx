import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { BookOpen, TrendingUp, Clock, Target } from 'lucide-react'

const progressData = [
  { day: 'Mon', hours: 2 },
  { day: 'Tue', hours: 3 },
  { day: 'Wed', hours: 1.5 },
  { day: 'Thu', hours: 4 },
  { day: 'Fri', hours: 2.5 },
  { day: 'Sat', hours: 3.5 },
  { day: 'Sun', hours: 2 },
]

export default function LibraryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-primary/5 to-accent/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">
              My Islamic Library
            </h1>
            <p className="text-lg text-muted-foreground">
              Track your learning progress, save hadiths, and manage your study plans.
            </p>
          </div>
        </section>

        {/* Stats Cards */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Saved Hadiths</p>
                    <p className="text-2xl font-bold text-primary">24</p>
                  </div>
                  <BookOpen className="w-8 h-8 text-primary/20" />
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Learning Streak</p>
                    <p className="text-2xl font-bold text-primary">7 days</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-primary/20" />
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Hours Studied</p>
                    <p className="text-2xl font-bold text-primary">18.5</p>
                  </div>
                  <Clock className="w-8 h-8 text-primary/20" />
                </div>
              </Card>
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Progress Goal</p>
                    <p className="text-2xl font-bold text-primary">68%</p>
                  </div>
                  <Target className="w-8 h-8 text-primary/20" />
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full max-w-2xl grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="saved">Saved</TabsTrigger>
                <TabsTrigger value="plans">Plans</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6 mt-6">
                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-4">Weekly Study Activity</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={progressData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="hours" stroke="hsl(var(--primary))" />
                    </LineChart>
                  </ResponsiveContainer>
                </Card>
              </TabsContent>

              <TabsContent value="saved" className="space-y-4 mt-6">
                <Card className="p-6">
                  <h4 className="font-semibold text-foreground mb-2">The Virtue of Knowledge</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Saved on Mar 15, 2024 • Character & Ethics
                  </p>
                  <Button variant="outline" size="sm">
                    View Hadith
                  </Button>
                </Card>
                <Card className="p-6">
                  <h4 className="font-semibold text-foreground mb-2">On Kindness and Mercy</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Saved on Mar 14, 2024 • Character & Ethics
                  </p>
                  <Button variant="outline" size="sm">
                    View Hadith
                  </Button>
                </Card>
              </TabsContent>

              <TabsContent value="plans" className="space-y-4 mt-6">
                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-2">Character Development</h3>
                  <p className="text-sm text-muted-foreground mb-4">12 hadiths • 45% complete</p>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '45%' }} />
                  </div>
                  <Button variant="outline" size="sm" className="mt-4 bg-transparent">
                    Continue Plan
                  </Button>
                </Card>
                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-2">Islamic Spirituality</h3>
                  <p className="text-sm text-muted-foreground mb-4">8 hadiths • 62% complete</p>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '62%' }} />
                  </div>
                  <Button variant="outline" size="sm" className="mt-4 bg-transparent">
                    Continue Plan
                  </Button>
                </Card>
              </TabsContent>

              <TabsContent value="notes" className="space-y-4 mt-6">
                <Card className="p-6">
                  <p className="text-xs text-muted-foreground mb-2">Mar 15, 2024</p>
                  <h4 className="font-semibold text-foreground mb-2">My Learning Notes</h4>
                  <p className="text-sm text-muted-foreground">
                    "This hadith beautifully illustrates the connection between earthly kindness and
                    divine mercy, emphasizing the universal principle of compassion in Islam."
                  </p>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
