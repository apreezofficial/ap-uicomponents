import { Reveal } from "./reveal";

export function Statement() {
  return (
    <section id="why" className="dk-statement">
      <Reveal>
        <p className="dk-gray">
          Every new project needs the same button, dialog, and table. You
          shouldn&rsquo;t have to rebuild them each time.
        </p>
        <p className="dk-white">Copy them once. Own them forever.</p>
      </Reveal>
    </section>
  );
}
