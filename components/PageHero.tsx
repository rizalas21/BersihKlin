interface Props {
  eyebrow: string;
  title: string;
  text: string;
}

export default function PageHero({ eyebrow, title, text }: Props) {
  return (
    <section className="bg-gradient-to-br from-navy to-royal text-white">
      <div className="container-page py-14 sm:py-20">
        <p className="text-xs font-extrabold uppercase tracking-widest text-gold">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-balance text-4xl font-extrabold sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-sky-100">{text}</p>
      </div>
    </section>
  );
}
