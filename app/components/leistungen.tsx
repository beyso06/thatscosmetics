import Link from "next/link";
import Image from "next/image";
import React from "react";
import { FiMail, FiPhone } from "react-icons/fi";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";

const services = [
  {
    title: "Wimpernlifting",
    subtitle: "Liften · Fixieren · Färben",
    description:
      "Bezaubernder Augenaufschlag ohne künstliche Wimpern. Das Lashlifting verleiht den Naturwimpern einen dauerhaften starken Schwung nach oben. Durch den Lifting-Effekt wirken die Wimpern optisch verlängert und verdichtet. Anschließend wird eine Keratinlotion als Pflegekur aufgetragen.",
    details: ["Behandlungsdauer: ca. 1 Stunde", "Haltbarkeit: ca. 6–8 Wochen"],
    prices: ["49 €", "55 € inkl. Färben"],
    note: "Auch als Kombi-Behandlung mit Browlifting möglich. Kombipreis Lash- & Browlifting: 89 € / 99 € inkl. Färben.",
    category: "Lashes & Brows",
  },
  {
    title: "Browlifting",
    subtitle: "Formen · Fixieren · Stylen",
    description:
      "Beim Browlifting werden die eigenen Augenbrauen in Form gebracht und fixiert. Dadurch wirken sie voluminöser, ordentlicher und gepflegter. Nach der Behandlung lassen sich die Augenbrauen je nach Wunsch buschig oder dezent stylen, ohne direkt in ihre natürliche Form zurückzufallen.",
    details: ["Behandlungsdauer: ca. 1 Stunde", "Haltbarkeit: ca. 4–6 Wochen"],
    prices: ["49 €", "55 € inkl. Färben"],
    note: "Auch als Kombi-Behandlung mit Lashlifting möglich. Kombipreis Lash- & Browlifting: 89 € / 99 € inkl. Färben.",
    category: "Lashes & Brows",
  },
  {
    title: "Powderbrows",
    subtitle: "Sanfte Vollschattierung mit Pudereffekt",
    description:
      "PowderBrows ist eine sanfte Vollschattierung der Haut mit Pudereffekt. Anders als beim Microblading wird mit einer Maschine gearbeitet. Das Pigment wird sanft in die oberste Hautschicht eingebracht. Die Farbintensität kann vom natürlichen Look bis zum Make-up-Look angepasst werden.",
    details: [
      "Behandlungsdauer: ca. 1,5–2 Stunden",
      "Haltbarkeit: ca. 2–4 Jahre, abhängig vom Hauttyp",
    ],
    prices: [
      "Erstbehandlung: 299 €",
      "Nachbehandlung: 99 €",
      "Auffrischung nach 1 Jahr: 99 €",
      "Auffrischung nach 2 Jahren: 149 €",
    ],
    note: "Der Nachbehandlungspreis gilt nur innerhalb von 6 Wochen nach der Erstbehandlung. Die Form der Augenbrauen muss noch vorhanden sein; bei stark verblasster Form handelt es sich um eine Neubehandlung.",
    category: "Permanent Make-up",
  },
  {
    title: "Aquarelle Lips",
    subtitle: "Natürliche Lippenpigmentierung",
    description:
      "Eine Lippenpigmentierung hebt die natürliche Farbe hervor und akzentuiert die Lippenform. Das Ergebnis wirkt wie eine leichte Lippenfarbe oder getönte Lippenpflege und unterstreicht die natürliche Schönheit.",
    details: ["Dauer: ca. 1,5–2 Stunden"],
    prices: [
      "Erstbehandlung: 299 €",
      "Nachbehandlung: 99 €",
      "Nachbehandlung nach 1 Jahr: 99 €",
      "Nachbehandlung nach 2 Jahren: 149 €",
    ],
    note: " Nachbehandlungspreis gilt nur innerhalb von 6 Wochen nach der Erstbehandlung.",
    category: "Permanent Make-up",
  },
  {
    title: "Kosmetisches Zahnbleaching",
    subtitle: "Für ein strahlend schönes Lächeln",
    description:
      "Kosmetisches Zahnbleaching ohne aggressive chemische Substanzen. Die Behandlung erfolgt in Kombination mit LED-Kaltlicht und einem kosmetischen Gel mit einem Wasserstoffperoxid-Anteil von unter 0,1 %. Verfärbungen durch Kaffee, Nikotin, Rotwein oder Tee werden schonend reduziert.",
    details: ["Dauer: ca. 60–80 Minuten"],
    prices: ["129 €", "Nachbehandlung: 99 €"],
    note: " Nachbehandlungspreis gilt nur innerhalb von 6 Wochen nach der Erstbehandlung.",
    category: "Zahnbleaching",
  },
  // {
  //   title: "SHR dauerhafte Haarentfernung",
  //   subtitle: "Super Hair Removal",
  //   description:
  //     "SHR ist eine Technologie zur dauerhaften Haarentfernung. Sie arbeitet mit rotwelligem Licht, das im Gewebe Wärme erzeugt. Dadurch kann die Haarwurzel thermisch behandelt werden. Da nur Haare in der Wachstumsphase erfolgreich behandelt werden können, sind mehrere Sitzungen notwendig.",
  //   details: [
  //     "Pro Behandlung werden ca. 15–25 % der Haare in der Wachstumsphase erfasst",
  //     "Die Haare fallen nach ca. 3–20 Tagen aus",
  //     "Empfohlen: ca. 6–10 Behandlungen",
  //   ],
  //   prices: ["Preise für Damen und Herren: auf Anfrage"],
  //   note: "In den gelieferten Daten waren keine konkreten Preise für Damen oder Herren angegeben.",
  //   category: "Haarentfernung",
  // },
  {
    title: "Aqua Pure",
    subtitle: "Tiefenreinigung & Feuchtigkeit",
    description:
      "AQUAPURE steht für jugendliche und reine Haut. Die Behandlung ist für verschiedene Hauttypen geeignet. Mittels kontrollierter Sprühtechnologie wird die Haut tiefengereinigt und mit Feuchtigkeit versorgt. Unreinheiten, Mitesser und kleine feine Falten können verbessert werden.",
    details: [
      "Dauer: ca. 60–80 Minuten",
      "Elektroporation: nadellose Mesotherapie",
      "Ionen-Lifting zur Stimulation des Hautgewebes",
      "Cooling/Heating zur Anregung des Blutkreislaufs",
    ],
    prices: ["129 €", "LED-Lichttherapie optional: 10 € für 15 Minuten"],
    note: "LED-Lichttherapie kann gezielt bei Akne, Rötungen, Schwellungen, Pigmentstörungen und sensibler Haut unterstützen.",
    category: "Gesichtspflege",
  },
  {
    title: "Microneedling",
    subtitle: "Regeneration für glattere Haut",
    description:
      "Microneedling ist eine moderne, minimal-invasive Behandlung, bei der feine Nadeln die natürliche Heilung und Regeneration der Haut anregen. Die Behandlung stimuliert die Kollagen- und Elastinproduktion und eignet sich unter anderem bei Falten, Aknenarben und Hautunregelmäßigkeiten.",
    details: [
      "Fördert die Kollagenproduktion",
      "Reduziert feine Linien und Falten",
      "Kann Aknenarben und Pigmentstörungen mindern",
      "Verfeinert Poren",
      "Ausfallzeit: empfohlen 3 Tage ungeschminkt bleiben",
    ],
    prices: ["99 €"],
    note: "Nach der Behandlung sollte die Haut geschont werden.",
    category: "Gesichtspflege",
  },
  {
    title: "Phi Plasma Pen",
    subtitle: "Straffung & Hautbildverbesserung",
    description:
      "Ein Plasma-Generator ionisiert die Luft. Durch die entstehende Plasmawolke ist eine kontrollierte Abtragung überschüssiger Haut möglich. Unerwünschte Hautpartien werden durch Hitzeeinwirkung entfernt und gestrafft.",
    details: [
      "Eine Behandlung ist häufig ausreichend",
      "Nach ca. 1 Monat kann über eine weitere Behandlung entschieden werden",
      "Leichte Schwellungen, Rötungen und Krustenbildung sind möglich",
      "Krusten fallen meist nach 5–7 Tagen von selbst ab",
    ],
    prices: [
      "Ober-/Unterlidstraffung: 249 €",
      "Zornesfalte: 99 €",
      "Nasolabialfalte: 99 €",
      "Krähenfüße: 99 €",
      "Stirnfalten: 149 €",
      "Hautanhängsel: ab 19 €",
      "Andere Zonen: nach Absprache",
    ],
    note: "Anwendungsbereiche: Oberlidstraffung, Faltenminderung, Dekolleté- und Halsstraffung, Narben, Dehnungsstreifen, Milien und Hautanhängsel.",
    category: "Gesichtspflege",
  },
];

const categories = Array.from(
  new Set(services.map((service) => service.category)),
);
const contactCategory = "Kontakt";

const toCategoryId = (category: string) =>
  `category-${category
    .toLowerCase()
    .replace(/&/g, "und")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")}`;

export default function Leistungen() {
  return (
    <section className="px-2 py-1 text-stone-900 sm:px-4 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-center">
          <Link href="/" className="block leading-none">
            <Image src="/logo.png" alt="Logo" width={400} height={400} />
          </Link>
        </div>
        <div className="-mt-8 mx-auto max-w-xl text-center">
          <p className="mt-0 text-base leading-7 text-stone-600 sm:text-lg">
            Deine Schönheit. Deine Auszeit. Dein Moment.
            <br />
            <span className="font-semibold">Willkommen in meinem Studio</span>
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {[...categories, contactCategory].map((category) => (
            <Link
              key={category}
              href={`#${toCategoryId(category)}`}
              className="rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 shadow-sm transition hover:border-stone-300 hover:text-stone-900"
            >
              {category}
            </Link>
          ))}
        </div>

        <div className="mt-14 space-y-12">
          {categories.map((category) => {
            const groupedServices = services.filter(
              (service) => service.category === category,
            );

            return (
              <section
                key={category}
                id={toCategoryId(category)}
                className="scroll-mt-0"
              >
                <h2 className="mb-5 text-center text-xl font-semibold tracking-tight text-[#EFE3D3] sm:text-2xl">
                  {category}
                </h2>

                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {groupedServices.map((service) => (
                    <article
                      key={service.title}
                      className="flex h-full flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className="border-b border-stone-100 p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">
                              {service.category}
                            </p>
                            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-stone-950">
                              {service.title}
                            </h3>
                          </div>
                        </div>
                        <p className="mt-3 text-sm font-medium text-stone-500">
                          {service.subtitle}
                        </p>
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                        <p className="text-sm leading-6 text-stone-600">
                          {service.description}
                        </p>

                        <div className="mt-6 space-y-5">
                          <div>
                            <h4 className="text-sm font-semibold text-stone-950">
                              Details
                            </h4>
                            <ul className="mt-3 space-y-2 text-sm text-stone-600">
                              {service.details.map((detail) => (
                                <li key={detail} className="flex gap-2">
                                  <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-stone-400" />
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="text-sm font-semibold text-stone-950">
                              Preise
                            </h4>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {service.prices.map((price) => (
                                <span
                                  key={price}
                                  className="rounded-full bg-[#EFE3D3] px-3 py-1.5 text-sm font-medium text-stone-800"
                                >
                                  {price}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {service.note ? (
                          <div className="mt-6 rounded-2xl bg-[#EFE3D3]/50 p-4 text-sm leading-6 text-stone-600">
                            <span className="font-semibold text-stone-900">
                              Hinweis:{" "}
                            </span>
                            {service.note}
                          </div>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <div
          id={toCategoryId(contactCategory)}
          className="mt-16 mb-8 scroll-mt-28 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">
                Kontakt
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                Termin nach Vereinbarung
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
                Du hast Fragen zu einer Behandlung oder möchtest direkt einen
                Termin vereinbaren? Melde dich gerne telefonisch, per WhatsApp
                oder per E-Mail. Ich freue mich auf dich.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <a
                  href="tel:+4917681036510"
                  aria-label="Telefon"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#EFE3D3] text-stone-800 transition hover:bg-[#e7d8c2]"
                >
                  <FiPhone className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">Telefon</span>
                </a>
                <a
                  href="mailto:info@thatsbeauty.de"
                  aria-label="E-Mail"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#EFE3D3] text-stone-800 transition hover:bg-[#e7d8c2]"
                >
                  <FiMail className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">E-Mail</span>
                </a>
                <a
                  href="https://wa.me/4917681036510"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#EFE3D3] text-stone-800 transition hover:bg-[#e7d8c2]"
                >
                  <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-[#EFE3D3]/50 p-5 sm:p-6">
              <h3 className="text-base font-semibold text-stone-950">
                Studio-Infos
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-stone-700 sm:text-base">
                <li>Adresse: Hauptstraße 59, 65719 Hofheim am Taunus</li>
                <li>Öffnungszeiten: Nach Vereinbarung</li>
                <li>Parkmöglichkeiten: Kostenpflichtige Parkplätze vor Ort</li>
              </ul>

              <div className="mt-5">
                <a
                  href="https://instagram.com/thats.cosmetics"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 transition hover:bg-stone-50"
                >
                  <FaInstagram className="h-5 w-5" aria-hidden="true" />
                  <span className="sr-only">Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
