"use client";

import React from "react";
import Image from "next/image";
import { SectionTitle } from "../components/SectionTitle";

const SITE = {
  parish: "San Francisco de Asís",
  tagline: "Parroquia Católica",
  phoneDisplay: "+54 9 3764 000000",
  phoneHref: "+5493764000000",
  whatsappHref: "https://wa.me/5493764000000",
  email: "parroquia@example.com",
  address: "Calle 123, Puerto Piray, Misiones",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3835.000000!2d-54.666!3d-26.466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x0!2sParroquia%20San%20Francisco%20de%20Asis!5e0!3m2!1ses-419!2sar!4v1700000000000",
  social: { facebook: "#", instagram: "#", youtube: "#" },
};

const SCHEDULE = [
  { tag: "Diarias", title: "Lun a Vie", detail: "19:00 hs" },
  { tag: "Sábado", title: "Vigilia", detail: "19:00 hs" },
  { tag: "Domingo", title: "Santa Misa", detail: "08:00 hs y 19:00 hs" },
];

const NOTICES = [
  { tag: "Retiros", title: "Retiro de Jóvenes", text: "Sábado 21 – 9:00 a 18:00 hs." },
  { tag: "Catequesis", title: "Inicio 1ª Comunión", text: "Lunes y miércoles 17:30 hs." },
  { tag: "Colecta", title: "Alimentos", text: "De 9:00 a 12:00 hs en Cáritas." },
];

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block text-[10px] md:text-xs uppercase tracking-wide font-semibold px-2 py-1 rounded-full bg-amber-100 text-amber-800">
      {children}
    </span>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl shadow p-5 bg-white ${className}`}>{children}</div>;
}

export default function Page() {
  return (
    <main className="min-h-screen bg-amber-50 text-stone-900">
      {/* NAV */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b">
        <div className="mx-auto max-w-6xl px-4">
          <nav className="flex items-center justify-between py-3" aria-label="Principal">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Logo San Francisco de Asís"
                width={44}
                height={44}
                className="rounded-full ring-2 ring-amber-300"
              />
              <div>
                <p className="text-lg font-extrabold text-amber-800">{SITE.parish}</p>
                <p className="text-xs text-stone-500">{SITE.tagline}</p>
              </div>
            </div>
            <ul className="hidden md:flex items-center gap-6 text-sm font-semibold text-stone-700">
              <li><a href="#inicio" className="hover:text-amber-800">Inicio</a></li>
              <li><a href="#horarios" className="hover:text-amber-800">Horarios</a></li>
              <li><a href="#avisos" className="hover:text-amber-800">Avisos</a></li>
              <li><a href="#contacto" className="hover:text-amber-800">Contacto</a></li>
            </ul>
            <div className="flex items-center gap-2">
              <a href="#contacto" className="hidden md:inline-flex px-4 py-2 rounded-xl font-semibold shadow bg-amber-700 text-white hover:bg-amber-800">
                Escribir
              </a>
              <button
                className="md:hidden px-3 py-2 rounded-xl bg-amber-100 text-amber-800 font-semibold"
                aria-controls="mobile-menu"
                aria-expanded="false"
                onClick={() => document.getElementById("mobile-menu")?.classList.toggle("hidden")}
              >
                Menú
              </button>
            </div>
          </nav>
          {/* Menú móvil */}
          <div id="mobile-menu" className="md:hidden border-t hidden">
            <ul className="px-4 py-3 space-y-2 text-sm font-semibold text-stone-700">
              <li><a href="#inicio" className="block">Inicio</a></li>
              <li><a href="#horarios" className="block">Horarios</a></li>
              <li><a href="#avisos" className="block">Avisos</a></li>
              <li><a href="#contacto" className="block">Contacto</a></li>
            </ul>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="inicio" className="mx-auto max-w-6xl px-4 pt-14 pb-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <Tag>Bienvenido</Tag>
            <h1 className="mt-3 text-4xl md:text-5xl font-extrabold leading-tight text-stone-900">
              Parroquia {SITE.parish}
            </h1>
            <p className="mt-3 text-stone-600">
              Una casa abierta para encontrarnos con Cristo y con los hermanos. Horarios, avisos y contacto en un solo lugar.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#horarios" className="inline-flex items-center justify-center px-4 py-2 rounded-xl font-semibold shadow bg-stone-900 text-white hover:bg-black">
                Ver horarios
              </a>
              <a href="#contacto" className="inline-flex items-center justify-center px-4 py-2 rounded-xl font-semibold shadow bg-amber-700 text-white hover:bg-amber-800">
                Contacto
              </a>
            </div>
          </div>
          <Card>
            <h3 className="font-bold text-lg text-amber-800">Próximas celebraciones</h3>
            <p className="text-stone-600 text-sm">Actualizá semanalmente.</p>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 bg-amber-50 rounded-xl">
                <p className="font-semibold">Sábado</p>
                <p>19:00 hs – Vigilia</p>
              </div>
              <div className="p-3 bg-amber-50 rounded-xl">
                <p className="font-semibold">Domingo</p>
                <p>08:00 hs / 19:00 hs</p>
              </div>
              <div className="p-3 bg-amber-50 rounded-xl">
                <p className="font-semibold">Confesiones</p>
                <p>30 min antes</p>
              </div>
              <div className="p-3 bg-amber-50 rounded-xl">
                <p className="font-semibold">Adoración</p>
                <p>Jue 18:00 hs</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* HORARIOS */}
      <section id="horarios" className="border-t bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <SectionTitle title="Horarios de Misa" subtitle="Semana, fines de semana y celebraciones." />
          <div className="mt-6 grid md:grid-cols-3 gap-5">
            {SCHEDULE.map((item) => (
              <Card key={item.title}>
                <Tag>{item.tag}</Tag>
                <h3 className="font-bold mt-2 text-stone-900">{item.title}</h3>
                <p className="text-stone-700">{item.detail}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AVISOS */}
      <section id="avisos" className="border-t bg-amber-50">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <SectionTitle title="Avisos" subtitle="Retiros, catequesis y actividades." />
          <div className="mt-6 grid md:grid-cols-3 gap-5">
            {NOTICES.map((n) => (
              <Card key={n.title}>
                <Tag>{n.tag}</Tag>
                <h3 className="font-bold mt-2 text-stone-900">{n.title}</h3>
                <p className="text-stone-700 text-sm">{n.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="border-t bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 grid md:grid-cols-2 gap-8">
          <div>
            <SectionTitle title="Contacto" subtitle="Secretaría parroquial – Consultas e intenciones." />
            <div className="mt-4 space-y-2 text-sm">
              <p><span className="font-semibold">Teléfono:</span> <a className="text-amber-800" href={`tel:${SITE.phoneHref}`}>{SITE.phoneDisplay}</a></p>
              <p><span className="font-semibold">WhatsApp:</span> <a className="text-amber-800" href={SITE.whatsappHref} target="_blank" rel="noreferrer">Escribir ahora</a></p>
              <p><span className="font-semibold">Email:</span> <a className="text-amber-800" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
              <p><span className="font-semibold">Dirección:</span> {SITE.address}</p>
            </div>
          </div>
          <Card>
            <h3 className="font-bold text-stone-900">¿Cómo llegar?</h3>
            <div className="mt-3 overflow-hidden rounded-xl border">
              <iframe
                title="Mapa"
                src={SITE.mapEmbed}
                width="100%"
                height="320"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Card>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-stone-900 text-amber-100">
        <div className="mx-auto max-w-6xl px-4 py-8 grid md:grid-cols-4 gap-6">
          <div>
            <p className="font-extrabold text-lg">{SITE.parish}</p>
            <p className="text-sm/6 opacity-80">Comunidad de fe en misión.</p>
          </div>
          <div>
            <p className="font-semibold">Rápidos</p>
            <ul className="mt-2 text-sm space-y-1">
              <li><a href="#horarios" className="hover:underline">Horarios</a></li>
              <li><a href="#avisos" className="hover:underline">Avisos</a></li>
              <li><a href="#contacto" className="hover:underline">Contacto</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Redes</p>
            <ul className="mt-2 text-sm space-y-1">
              <li><a href={SITE.social.facebook} className="hover:underline">Facebook</a></li>
              <li><a href={SITE.social.instagram} className="hover:underline">Instagram</a></li>
              <li><a href={SITE.social.youtube} className="hover:underline">YouTube</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Créditos</p>
            <p className="mt-2 text-sm/6 opacity-80">Sitio solidario creado para la comunidad parroquial.</p>
          </div>
        </div>
        <div className="border-t border-white/20">
          <div className="mx-auto max-w-6xl px-4 py-4 text-xs opacity-80 flex justify-between">
            <p>© {new Date().getFullYear()} Parroquia {SITE.parish}</p>
            <a href="#" className="hover:underline">Política de privacidad</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
