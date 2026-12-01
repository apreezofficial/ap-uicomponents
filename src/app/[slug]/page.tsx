import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGES, getPage } from "@/content/pages";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { PillForm } from "@/components/pill-form";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return {};
  return { title: `${page.title} · AP UI`, description: page.intro };
}

export default async function SubPage({ params }: Props) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();

  return (
    <div className="dk-page">
      <SiteNav />
      <main id="main" className="pg">
        <header className="pg-hero">
          <p className="pg-eyebrow">{page.eyebrow}</p>
          <h1>{page.title}</h1>
          <p className="pg-intro">{page.intro}</p>
        </header>

        {page.sections.map((section) => (
          <section key={section.heading} className="pg-section">
            <h2>{section.heading}</h2>
            {section.body.map((text) => (
              <p key={text}>{text}</p>
            ))}
            {section.items && (
              <ul className="pg-items">
                {section.items.map(([name, desc]) => (
                  <li key={name}>
                    <b>{name}</b>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            )}
            {section.code && (
              <pre className="pg-code">
                <code>{section.code}</code>
              </pre>
            )}
          </section>
        ))}

        {page.cta && (
          <section className="pg-cta">
            <h2>{page.cta}</h2>
            <PillForm command="npx ap-ui init" label="Copy command" />
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
