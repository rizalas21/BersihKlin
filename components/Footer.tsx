import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { coverage, services } from "@/data/services";
import { defaultWaMessage, navLinks, site, waLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xl font-extrabold text-white">{site.name}</p>
          <p className="mt-3 text-sm leading-relaxed">
            Usaha kebersihan bernilai kekeluargaan sejak {site.foundedYear}. Kami menjaga rumah dan ruang kerja Anda seperti menjaga milik sendiri.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-gold">{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold text-white">Layanan Kami</p>
          <ul className="mt-3 space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.id}>
                <Link href={`/kontak?layanan=${service.id}`} className="hover:text-gold">{service.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold text-white">Area Cakupan</p>
          <ul className="mt-3 space-y-2 text-sm">
            {coverage.map((area) => (
              <li key={area.city}>{area.city}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold text-white">Kontak Langsung</p>
          <ul className="mt-3 space-y-3 text-sm">
            <li>
              <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer" className="flex gap-2 hover:text-gold">
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-2 break-all hover:text-gold">
                <Mail className="h-4 w-4 shrink-0" aria-hidden /> {site.email}
              </a>
            </li>
            <li className="flex gap-2">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden /> {site.address}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-700">
        <p className="container-page py-5 text-center text-xs">
          © {new Date().getFullYear()} {site.name}. Seluruh hak cipta dilindungi. Dibuat oleh SUDRAJAT.DEV.
        </p>
      </div>
    </footer>
  );
}
