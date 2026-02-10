import Header from '@/components/header'
import Footer from '@/components/footer'

export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-12 sm:py-16 lg:py-20">
        <div className="text-center">
          <div className="mb-8">
            <div className="h-12 bg-muted rounded-lg w-3/4 mx-auto mb-4 animate-pulse"></div>
            <div className="h-6 bg-muted rounded-lg w-full mx-auto mb-2 animate-pulse"></div>
            <div className="h-6 bg-muted rounded-lg w-5/6 mx-auto animate-pulse"></div>
          </div>

          <div className="mb-8">
            <div className="h-14 bg-muted rounded-xl w-full animate-pulse"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-muted rounded-lg animate-pulse"></div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
