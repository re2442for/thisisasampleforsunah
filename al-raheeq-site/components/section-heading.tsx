export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div className="mb-10 flex flex-col items-center gap-3 text-center">
      <span className="font-serif text-base font-bold text-accent">{eyebrow}</span>
      <h2 className="font-heading text-3xl font-extrabold text-balance text-primary md:text-4xl">{title}</h2>
      <div aria-hidden className="flex items-center gap-2 text-accent">
        <span className="h-px w-10 bg-accent/60" />
        <svg viewBox="0 0 24 24" className="size-2.5">
          <path
            fill="#b48a3c"
            d="M12.0,1.0 L13.7,7.9 L19.8,4.2 L16.1,10.3 L23.0,12.0 L16.1,13.7 L19.8,19.8 L13.7,16.1 L12.0,23.0 L10.3,16.1 L4.2,19.8 L7.9,13.7 L1.0,12.0 L7.9,10.3 L4.2,4.2 L10.3,7.9Z"
          />
        </svg>
        <span className="h-px w-10 bg-accent/60" />
      </div>
      <p className="max-w-2xl leading-relaxed text-pretty text-muted-foreground">{description}</p>
    </div>
  )
}
