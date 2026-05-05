export default function Aside({ children }: { children: React.ReactNode }) {
  return (
    <aside className="hidden lg:block w-full max-w-[280px] text-sm text-olive leading-relaxed">
        <div className="bg-ivory border border-warm-sand rounded-lg p-5.5 mt-5 flex flex-col gap-3.5 hover:shadow-sm transition-shadow">
            <div className="font-sans text-[12px] font-medium uppercase text-stone tracking-wider">
                Methodology
            </div>
            <pre className="font-mono text-[12px] bg-parchment border border-[#e5e3d8] rounded-md p-3 leading-relaxed overflow-x-auto">
                <span className="text-brand">Agile</span> · <span className="text-brand">TDD</span> · Clean Architecture
            </pre>
        </div>
    </aside>
  );
}