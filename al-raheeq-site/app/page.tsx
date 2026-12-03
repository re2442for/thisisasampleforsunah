import Image from 'next/image'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { SiraBook } from '@/components/sections/sira-book'
import { Stories } from '@/components/sections/stories'
import { MapsSection } from '@/components/sections/maps-section'
import { MedicineMenu } from '@/components/sections/medicine-menu'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <SiraBook />
        <Stories />
        <MapsSection />
        <MedicineMenu />
      </main>
      <footer className="relative isolate overflow-hidden bg-primary px-4 py-12 text-center text-primary-foreground">
        <div aria-hidden className="star-pattern absolute inset-0 -z-10 opacity-10" />
        <Image
          src="/brand/aswatuna-logo-reversed.svg"
          alt="أسوتنا"
          width={120}
          height={95}
          className="mx-auto mb-6 h-auto w-[120px]"
        />
        <p className="font-quran text-2xl leading-loose">﴿لَقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ﴾</p>
        <p className="mt-3 text-sm text-primary-foreground/70">
          أسوتنا | سراج السيرة النبوية · المحتوى ملخص من كتاب الرحيق المختوم للشيخ صفي الرحمن المباركفوري رحمه الله
        </p>
      </footer>
    </>
  )
}
