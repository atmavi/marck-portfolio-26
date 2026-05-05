import { footerData } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-warm-sand pt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-12 items-start">
      {/* Brand Kicker */}
      <div>
        <h2 className="font-serif font-medium text-4xl lg:text-6xl leading-[1.05] tracking-[-0.6px] text-near-black mb-3.5">
          Marck <span className="text-brand">Atanante.</span>
        </h2>
      </div>

      {/* Footer Columns */}
      <FooterColumn title="Contact" links={footerData.contact} />
      <FooterColumn title="Portfolio" links={footerData.links} />
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: any[] }) {
  return (
    <div className="flex flex-col gap-4">
      <h4 className="font-sans text-[12px] font-medium tracking-[1.2px] uppercase text-stone">
        {title}
      </h4>
      <ul className="flex flex-col gap-2">
        {links.map((link, i) => (
          <li key={i} className="font-serif font-medium text-[13px] text-[#3d3d3a]">
            <a href={link.href} className="hover:text-brand transition-colors">
              {link.label}
              {link.sub && (
                <small className="block font-sans text-[11px] font-medium text-stone tracking-[0.4px] mt-0.5">
                  {link.sub}
                </small>
              )}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}