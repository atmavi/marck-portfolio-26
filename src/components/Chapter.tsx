interface ChapterProps {
  num: string;
  title: string;
  lede: string;
  children: React.ReactNode;
}

export function Chapter({ num, title, lede, children }: ChapterProps) {
  return (
    <article className="grid grid-cols-1 lg:grid-cols-[1fr_2.6fr] gap-14 mb-24 items-start">
      <div className="flex flex-col gap-3.5">
        <p className="font-serif font-medium text-sm text-brand tabular-nums">{num}</p>
        <h2 className="font-serif font-medium text-[28px] tracking-wide">{title}</h2>
        <p className="font-serif font-medium text-sm text-olive leading-relaxed max-w-[30ch]">{lede}</p>
      </div>
      <div className="flex flex-col gap-4 font-serif text-sm text-[#3d3d3a] leading-relaxed">
        {children}
      </div>
    </article>
  );
}