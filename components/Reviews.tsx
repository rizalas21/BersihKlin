import { Quote, Star } from "lucide-react";
import type { Review } from "@/data/services";
import { site } from "@/lib/site";

export default function Reviews({ items }: { items: Review[] }) {
  return (
    <div>
      {!site.isLive && (
        <p className="mb-6 text-center text-sm font-semibold text-slate-500">
          Contoh ulasan untuk keperluan demo. Nama dan cerita bersifat fiktif.
        </p>
      )}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((review) => (
          <figure key={review.name} className="card flex flex-col">
            <Quote className="h-6 w-6 text-sky-brand" aria-hidden />
            <div className="mt-3 flex gap-1" role="img" aria-label="Bintang 5 dari 5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />
              ))}
            </div>
            <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">“{review.story}”</blockquote>
            <figcaption className="mt-4 border-t border-slate-100 pt-4">
              <p className="font-extrabold">{review.name}</p>
              <p className="text-xs text-slate-500">{review.area} · {review.service}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
