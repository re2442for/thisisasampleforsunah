'use client'

import { useMemo, useState } from 'react'
import { BookOpen, Bookmark, BookmarkCheck, Minus, Plus, Search } from 'lucide-react'
import { EightStar } from '@/components/eight-star'
import { chapters } from '@/lib/data/chapters'
import { stages, type SiraEvent } from '@/lib/data/stages'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

type Group = {
  id: string
  title: string
  period: string
  intro: string
  events: SiraEvent[]
  isStage: boolean
}

const groups: Group[] = [
  {
    id: 'intro',
    title: 'تمهيد',
    period: 'مدخل الكتاب',
    intro: 'يمهّد الكتاب للسيرة بوصف جزيرة العرب وأقوامها، وأديانها وأحوال مجتمعها قبل الإسلام.',
    events: [],
    isStage: false,
  },
  ...stages.map((s) => ({ ...s, isStage: true })),
  {
    id: 'closing',
    title: 'الختام',
    period: 'خاتمة الكتاب',
    intro: 'يختم الكتاب بالحديث عن البيت النبوي، وصفاته ﷺ وأخلاقه.',
    events: [],
    isStage: false,
  },
]

const fontSizes = ['text-[17px]', 'text-[19px]', 'text-[21px]', 'text-[23px]']

export function SiraBook() {
  const [chapterIndex, setChapterIndex] = useState(() => chapters.findIndex((c) => c.stageId === stages[0].id))
  const [openEvent, setOpenEvent] = useState(0)
  const [fontStep, setFontStep] = useState(1)
  const [query, setQuery] = useState('')
  const [bookmarks, setBookmarks] = useState<string[]>([])
  const [read, setRead] = useState<string[]>([chapters[chapterIndex].id])

  const chapter = chapters[chapterIndex]
  const groupIndex = groups.findIndex((g) => g.id === chapter.stageId)
  const group = groups[groupIndex]
  const groupChapters = chapters.filter((c) => c.stageId === group.id)
  const progress = Math.round((read.length / chapters.length) * 100)
  const stageNumber = (id: string) => stages.findIndex((s) => s.id === id) + 1

  const filtered = useMemo(() => {
    const q = query.trim()
    if (!q) return chapters
    return chapters.filter(
      (c) =>
        c.title.includes(q) ||
        c.part.includes(q) ||
        c.sections.some((s) => s.heading?.includes(q) || s.paragraphs.some((p) => p.includes(q))),
    )
  }, [query])

  function goToChapter(i: number) {
    const target = chapters[i]
    if (target.stageId !== chapter.stageId) setOpenEvent(0)
    setChapterIndex(i)
    setRead((prev) => (prev.includes(target.id) ? prev : [...prev, target.id]))
  }

  function selectGroup(id: string) {
    goToChapter(chapters.findIndex((c) => c.stageId === id))
  }

  function toggleBookmark(id: string) {
    setBookmarks((prev) => (prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]))
  }

  const isBookmarked = bookmarks.includes(chapter.id)

  return (
    <section id="sira" className="scroll-mt-20 px-4 py-20">
      <span id="stages" className="block scroll-mt-20" aria-hidden />
      <span id="book" className="block scroll-mt-20" aria-hidden />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="الخط الزمني وفصول الكتاب"
          title="السيرة والكتاب"
          description="اختر مرحلة لتعرض أبرز أحداثها، ثم اقرأ فصول الرحيق المختوم الخاصة بها، مع فهرس وبحث وعلامات مرجعية ومتابعة لتقدمك."
        />

        <div role="tablist" aria-label="مراحل السيرة" className="relative mb-10">
          <div aria-hidden className="absolute inset-x-6 top-7 hidden h-0.5 bg-border md:block" />
          <ol className="relative grid grid-cols-4 gap-2 md:grid-cols-8">
            {groups.map((g, i) => {
              const isActive = g.id === group.id
              return (
                <li key={g.id}>
                  <button
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="sira-panel"
                    onClick={() => selectGroup(g.id)}
                    className="group flex w-full flex-col items-center gap-2 rounded-xl p-2 text-center"
                  >
                    <span
                      className={cn(
                        'flex size-10 items-center justify-center rounded-full border-2 font-heading text-lg font-bold transition',
                        isActive
                          ? 'border-primary bg-primary text-primary-foreground'
                          : i < groupIndex
                            ? 'border-primary bg-card text-primary'
                            : 'border-border bg-card text-muted-foreground group-hover:border-accent',
                      )}
                    >
                      {g.isStage ? stageNumber(g.id).toLocaleString('ar-EG') : <EightStar className="size-4" />}
                    </span>
                    <span
                      className={cn('text-xs leading-snug font-medium md:text-sm', isActive ? 'text-primary' : 'text-foreground/70')}
                    >
                      {g.title}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>

        <div id="sira-panel" role="tabpanel" aria-label={group.title} className="flex flex-col gap-6">
          <div className="brand-card grid gap-6 bg-card p-6 md:grid-cols-5 md:p-8">
            <div className="flex flex-col gap-3 md:col-span-2">
              <span className="text-sm font-medium text-primary/75">{group.period}</span>
              <h3 className="font-heading text-3xl font-bold text-primary">{group.title}</h3>
              <p className="font-serif text-[19px] leading-loose text-foreground/80">{group.intro}</p>
              <div className="mt-auto flex gap-2 pt-4">
                <button
                  disabled={groupIndex === 0}
                  onClick={() => selectGroup(groups[groupIndex - 1].id)}
                  className="rounded-[6px] border border-border px-4 py-2 text-sm transition hover:bg-secondary disabled:opacity-40"
                >
                  المرحلة السابقة
                </button>
                <button
                  disabled={groupIndex === groups.length - 1}
                  onClick={() => selectGroup(groups[groupIndex + 1].id)}
                  className="rounded-[6px] bg-primary px-4 py-2 text-sm text-primary-foreground transition hover:bg-primary/90 disabled:opacity-40"
                >
                  المرحلة التالية
                </button>
              </div>
            </div>

            <div className="md:col-span-3">
              {group.events.length > 0 ? (
                <ol className="relative flex flex-col gap-3 border-r-2 border-border pr-5">
                  {group.events.map((event, i) => {
                    const isOpen = openEvent === i
                    return (
                      <li key={event.title} className="relative">
                        <span
                          aria-hidden
                          className={cn(
                            'absolute top-4 -right-[27px] size-3 rounded-full border-2 border-card',
                            isOpen ? 'bg-accent' : 'bg-border',
                          )}
                        />
                        <button
                          aria-expanded={isOpen}
                          onClick={() => setOpenEvent(isOpen ? -1 : i)}
                          className={cn(
                            'w-full rounded-[6px] border p-4 text-right transition',
                            isOpen ? 'border-accent/60 bg-secondary/60' : 'border-transparent hover:bg-secondary/40',
                          )}
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="font-semibold text-foreground">{event.title}</span>
                            <span className="font-sans text-sm font-normal text-muted-foreground">{event.date}</span>
                          </div>
                          {isOpen && <p className="mt-2 font-serif text-[19px] leading-loose text-foreground/80">{event.summary}</p>}
                        </button>
                      </li>
                    )
                  })}
                </ol>
              ) : (
                <div className="flex h-full flex-col justify-center gap-3 rounded-xl bg-secondary/50 p-5">
                  <span className="text-sm text-muted-foreground">فصول هذا الجزء من الكتاب</span>
                  <ul className="flex flex-col gap-2">
                    {groupChapters.map((c) => (
                      <li key={c.id} className="flex items-center gap-2 font-medium text-foreground">
                        <span aria-hidden className="size-1.5 shrink-0 rotate-45 bg-accent" />
                        {c.title}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
            <aside className="brand-card flex flex-col gap-4 bg-card p-4 lg:sticky lg:top-24 lg:self-start">
              <div>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">تقدم القراءة</span>
                  <span className="font-semibold text-primary">{progress.toLocaleString('ar-EG')}٪</span>
                </div>
                <div
                  className="h-2 overflow-hidden rounded-full bg-secondary"
                  role="progressbar"
                  aria-valuenow={progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="تقدم القراءة"
                >
                  <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${progress}%` }} />
                </div>
              </div>

              <label className="relative block">
                <span className="sr-only">ابحث في الفصول</span>
                <Search aria-hidden className="absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="ابحث في الكتاب..."
                  className="w-full rounded-[6px] border border-input bg-background py-2 pr-9 pl-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
                />
              </label>

              <nav aria-label="فهرس الفصول حسب المراحل" className="max-h-[460px] overflow-y-auto">
                <div className="flex flex-col gap-3">
                  {groups.map((g) => {
                    const items = filtered.filter((c) => c.stageId === g.id)
                    if (items.length === 0) return null
                    return (
                      <div key={g.id}>
                        <h4
                          className={cn(
                            'mb-1 px-3 text-xs font-semibold',
                            g.id === group.id ? 'text-primary' : 'text-muted-foreground',
                          )}
                        >
                          {g.isStage ? `المرحلة ${stageNumber(g.id).toLocaleString('ar-EG')} · ` : ''}
                          {g.title}
                        </h4>
                        <ol className="flex flex-col gap-1">
                          {items.map((c) => {
                            const i = chapters.indexOf(c)
                            const isActive = i === chapterIndex
                            return (
                              <li key={c.id}>
                                <button
                                  onClick={() => goToChapter(i)}
                                  aria-current={isActive ? 'true' : undefined}
                                  className={cn(
                                    'flex w-full items-center gap-3 rounded-[6px] px-3 py-2 text-right text-sm transition',
                                    isActive ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary',
                                  )}
                                >
                                  <span
                                    className={cn(
                                      'flex size-6 shrink-0 items-center justify-center rounded-full text-xs',
                                      isActive
                                        ? 'bg-primary-foreground/20'
                                        : read.includes(c.id)
                                          ? 'bg-accent/25 text-foreground'
                                          : 'bg-secondary text-muted-foreground',
                                    )}
                                  >
                                    {(i + 1).toLocaleString('ar-EG')}
                                  </span>
                                  <span className="flex-1 leading-snug">{c.title}</span>
                                  {bookmarks.includes(c.id) && (
                                    <BookmarkCheck aria-label="محفوظ" className="size-4 shrink-0" />
                                  )}
                                </button>
                              </li>
                            )
                          })}
                        </ol>
                      </div>
                    )
                  })}
                  {filtered.length === 0 && (
                    <p className="px-3 py-4 text-center text-sm text-muted-foreground">لا توجد نتائج</p>
                  )}
                </div>
              </nav>
            </aside>

            <article className="brand-card bg-card p-6 shadow-sm md:p-10">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <BookOpen aria-hidden className="size-4 text-accent" />
                  <span>{group.title}</span>
                  <span aria-hidden>·</span>
                  <span>
                    الفصل {(chapterIndex + 1).toLocaleString('ar-EG')} من {chapters.length.toLocaleString('ar-EG')}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setFontStep((s) => Math.max(0, s - 1))}
                    aria-label="تصغير الخط"
                    className="rounded-[6px] p-2 hover:bg-secondary disabled:opacity-40"
                    disabled={fontStep === 0}
                  >
                    <Minus className="size-4" />
                  </button>
                  <span className="px-1 text-sm text-muted-foreground">حجم الخط</span>
                  <button
                    onClick={() => setFontStep((s) => Math.min(fontSizes.length - 1, s + 1))}
                    aria-label="تكبير الخط"
                    className="rounded-[6px] p-2 hover:bg-secondary disabled:opacity-40"
                    disabled={fontStep === fontSizes.length - 1}
                  >
                    <Plus className="size-4" />
                  </button>
                  <button
                    onClick={() => toggleBookmark(chapter.id)}
                    aria-pressed={isBookmarked}
                    className={cn(
                      'mr-2 flex items-center gap-1.5 rounded-[6px] border px-3 py-1.5 text-sm transition',
                      isBookmarked ? 'border-accent bg-accent/15 text-foreground' : 'border-border hover:bg-secondary',
                    )}
                  >
                    {isBookmarked ? <BookmarkCheck className="size-4" /> : <Bookmark className="size-4" />}
                    {isBookmarked ? 'محفوظ' : 'حفظ علامة'}
                  </button>
                </div>
              </div>

              <h3 className="mb-6 font-heading text-2xl font-bold text-primary md:text-3xl">{chapter.title}</h3>
              <div className={cn('flex flex-col gap-5 font-serif leading-loose text-foreground/90', fontSizes[fontStep])}>
                {chapter.sections.map((section, si) => (
                  <section key={si} className="flex flex-col gap-5">
                    {section.heading && (
                      <h4 className="font-heading text-lg font-bold text-primary md:text-xl">{section.heading}</h4>
                    )}
                    {section.paragraphs.map((p, pi) => (
                      <p key={pi}>{p}</p>
                    ))}
                  </section>
                ))}
              </div>

              {chapter.keyPoints && chapter.keyPoints.length > 0 && (
                <div className="mt-8 rounded-xl border border-accent/40 bg-accent/10 p-5">
                  <h4 className="mb-3 font-heading font-bold text-foreground">أبرز النقاط</h4>
                  <ul className="flex flex-col gap-2">
                    {chapter.keyPoints.map((point) => (
                      <li key={point} className="flex gap-2 font-serif text-[19px] leading-relaxed text-foreground/85">
                        <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-8 flex items-center justify-between gap-3">
                <button
                  onClick={() => goToChapter(chapterIndex - 1)}
                  disabled={chapterIndex === 0}
                  className="rounded-[6px] border border-border px-5 py-2 text-sm transition hover:bg-secondary disabled:opacity-40"
                >
                  الفصل السابق
                </button>
                <button
                  onClick={() => goToChapter(chapterIndex + 1)}
                  disabled={chapterIndex === chapters.length - 1}
                  className="rounded-[6px] bg-primary px-5 py-2 text-sm text-primary-foreground transition hover:bg-primary/90 disabled:opacity-40"
                >
                  الفصل التالي
                </button>
              </div>
              <p className="mt-6 font-sans text-sm font-normal leading-relaxed text-muted-foreground">
                هذه ملخصات تعليمية مستندة إلى كتاب «الرحيق المختوم» للشيخ صفي الرحمن المباركفوري رحمه الله، وننصح بالرجوع إلى الكتاب الأصلي للتفصيل.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
