import Image from 'next/image'

const stats = [
  { value: '6', label: 'مراحل' },
  { value: '12', label: 'فصلًا' },
  { value: '22', label: 'موقعًا على الخريطة' },
  { value: '9', label: 'من الطب النبوي' },
]

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-primary">
      <Image
        src="/hero-desert.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover opacity-30 mix-blend-luminosity"
      />
      <div aria-hidden className="star-pattern absolute inset-0 -z-10 opacity-15" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-background" />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 pt-16 pb-16 text-center md:pt-20">
        <Image
          src="/brand/aswatuna-logo-reversed.svg"
          alt="أسوتنا"
          width={180}
          height={143}
          priority
          className="h-auto w-36 md:w-44"
        />
        <p className="rounded-full border border-gold-light/40 bg-primary-foreground/5 px-4 py-1 text-sm text-primary-foreground/90">
          مستند إلى كتاب الرحيق المختوم للشيخ صفي الرحمن المباركفوري
        </p>
        <h1 className="font-heading text-4xl leading-tight font-extrabold text-balance text-primary-foreground md:text-6xl">
          السيرة النبوية
          <span className="block text-gold-light">رحلة تفاعلية</span>
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-pretty text-primary-foreground/85">
          تنقّل بين مراحل حياة النبي ﷺ، واقرأ فصول الكتاب في مرحلتها، وتأمل القصص والعبر، واستكشف الأماكن على الخريطة، وتعرّف على الطب النبوي.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="#sira"
            className="rounded-full bg-primary-foreground px-6 py-3 font-medium text-primary transition hover:bg-primary-foreground/90"
          >
            ابدأ الرحلة
          </a>
          <a
            href="#maps"
            className="rounded-full border border-primary-foreground/40 px-6 py-3 font-medium text-primary-foreground transition hover:bg-primary-foreground/10"
          >
            استكشف الخرائط
          </a>
        </div>
        <dl className="mt-8 grid w-full max-w-3xl grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border border-border bg-card p-4">
              <dt className="text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="font-heading text-3xl font-extrabold text-primary">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
