interface Props {
  eyebrow: string;
  title: string;
  text?: string;
}

export default function SectionHeading({ eyebrow, title, text }: Props) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-xs font-extrabold uppercase tracking-widest text-brand">{eyebrow}</p>
      <h2 className="mt-2 text-balance text-3xl font-extrabold sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 leading-relaxed text-slate-600">{text}</p>}
    </div>
  );
}
