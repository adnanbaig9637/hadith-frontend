import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Hadith } from '@/data/hadiths'

interface HadithCardProps {
  hadith: Hadith;
  isCompact?: boolean;
}

const authenticityColors = {
  sahih: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  hasan: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  daif: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
}

export default function HadithCard({ hadith, isCompact = false }: HadithCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        {/* Header with Topic Badge */}
        <div className="flex items-start justify-between mb-4">
          <Badge variant="secondary" className="text-xs">
            {hadith.topic}
          </Badge>
          <Badge className={authenticityColors[hadith.authenticity]}>
            {hadith.authenticity.toUpperCase()}
          </Badge>
        </div>

        {/* Arabic Text */}
        <div className="mb-4 p-4 bg-muted rounded-lg">
          <p className="font-arabic text-lg leading-relaxed text-right" dir="rtl">
            {hadith.arabicText}
          </p>
        </div>

        {/* English Translation */}
        <div className="mb-4">
          <p className="text-sm text-foreground leading-relaxed italic">
            "{hadith.translation}"
          </p>
        </div>

        {!isCompact && (
          <>
            {/* Source Info */}
            <div className="text-xs text-muted-foreground space-y-1">
              <p>
                <span className="font-semibold">Source:</span> {hadith.source}
              </p>
              <p>
                <span className="font-semibold">Reference:</span> {hadith.reference}
              </p>
              <p>
                <span className="font-semibold">Narrator:</span> {hadith.narrator}
              </p>
            </div>
          </>
        )}

        {/* Learn More Link */}
        {isCompact && (
          <div className="mt-4">
            <a href={`/results/${hadith.id}`} className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors">
              View Full Analysis →
            </a>
          </div>
        )}
      </div>
    </Card>
  )
}
