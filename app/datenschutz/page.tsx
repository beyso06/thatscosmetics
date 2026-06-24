import React from "react";

export default function Datenschutz() {
  return (
    <section className=" mb-4">
      <div className=" flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-center mt-8 uppercase underline">
          Datenschutzerklärung
        </h1>
        <div className="mt-4 space-y-4 px-4">
          <p className="leading-relaxed text-justify">
            Vielen Dank für Ihr Interesse an unseren Dienstleistungen. Der
            Schutz Ihrer personenbezogenen Daten ist uns ein wichtiges Anliegen.
            Nachfolgend möchten wir Sie über die Erhebung, Verarbeitung und
            Nutzung Ihrer Daten im Rahmen der Nutzung unseres Kontaktformulars
            informieren.
          </p>
          <h2 className="text-2xl font-bold mt-8">1. Verantwortlicher</h2>
          <p className="leading-relaxed text-justify">
            Verantwortlicher für die Datenverarbeitung im Sinne der
            Datenschutz-Grundverordnung (DSGVO) ist:
          </p>
          <p className="leading-relaxed text-justify">
            Gorbat Yildiz
            <br />
            Hauptstraße 59
            <br />
            65719 Hofheim am Taunus
            <br />
            E-Mail: info@thatsbeauty.de
          </p>
          <h2 className="text-2xl font-bold mt-8">
            2. Erhebung und Verarbeitung personenbezogener Daten
          </h2>
          <p className="leading-relaxedq text-justify">
            Wir erheben und verarbeiten Ihre personenbezogenen Daten, wenn Sie
            uns kontaktieren. Dies betrifft insbesondere Ihre E-Mail-Adresse
            sowie gegebenenfalls weitere von Ihnen im Kontakt angegebene
            Informationen (z.B. Name, Telefonnummer, Nachrichtentext).
          </p>
          <h2 className="text-2xl font-bold mt-8">
            3. Zweck der Datenverarbeitung
          </h2>
          <p className="leading-relaxed text-justify">
            Die von Ihnen zur Verfügung gestellten personenbezogenen Daten
            werden ausschließlich zum Zweck der Kontaktaufnahme und zur
            Bearbeitung Ihrer Anfragen verwendet.
          </p>
          <h2 className="text-2xl font-bold mt-8">
            4. Rechtsgrundlage der Verarbeitung
          </h2>
          <p className="leading-relaxed text-justify">
            Die Verarbeitung Ihrer personenbezogenen Daten erfolgt auf der
            Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern die Kontaktaufnahme
            im Zusammenhang mit der Anbahnung oder Erfüllung eines
            Vertragsverhältnisses erfolgt. Darüber hinaus kann die Verarbeitung
            auf der Grundlage von Art. 6 Abs. 1 lit. f DSGVO erfolgen, sofern
            unser berechtigtes Interesse in der effektiven Bearbeitung Ihrer
            Anfrage liegt.
          </p>
          <h2 className="text-2xl font-bold mt-8">5. Speicherdauer</h2>
          <p className="leading-relaxed text-justify">
            Ihre personenbezogenen Daten werden gelöscht, sobald der Zweck der
            Speicherung entfällt, es sei denn, gesetzliche
            Aufbewahrungspflichten stehen einer Löschung entgegen. Dies
            bedeutet, dass die Daten, die Sie übermitteln, für die Dauer der
            Bearbeitung Ihrer Anfrage sowie darüber hinaus gemäß den
            gesetzlichen Aufbewahrungsfristen gespeichert werden.
          </p>
          <h2 className="text-2xl font-bold mt-8">6. Weitergabe der Daten</h2>
          <p className="leading-relaxed text-justify">
            Ihre personenbezogenen Daten werden nicht an Dritte weitergegeben,
            es sei denn, Sie haben ausdrücklich eingewilligt oder es besteht
            eine gesetzliche Verpflichtung zur Weitergabe.
          </p>
          <h2 className="text-2xl font-bold mt-8">7. Datensicherheit</h2>
          <p className="leading-relaxed text-justify">
            Wir treffen technische und organisatorische Sicherheitsmaßnahmen, um
            Ihre personenbezogenen Daten vor Verlust, Zerstörung, Zugriff,
            Veränderung oder Verbreitung durch unbefugte Personen zu schützen.
          </p>
          <h2 className="text-2xl font-bold mt-8">8. Ihre Rechte</h2>
          <ul className="list-disc list-inside leading-relaxed text-justify">
            <li>
              Auskunft über die von uns verarbeiteten personenbezogenen Daten zu
              verlangen (Art. 15 DSGVO)
            </li>
            <li>
              Unverzüglich die Berichtigung unrichtiger oder Vervollständigung
              Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen
              (Art. 16 DSGVO)
            </li>
            <li>
              Die Löschung Ihrer bei uns gespeicherten personenbezogenen Daten
              zu verlangen, sofern nicht die Verarbeitung zur Erfüllung einer
              rechtlichen Verpflichtung erforderlich ist (Art. 17 DSGVO)
            </li>
            <li>
              Die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten
              zu verlangen (Art. 18 DSGVO)
            </li>
            <li>
              Ihre personenbezogenen Daten in einem strukturierten, gängigen und
              maschinenlesbaren Format zu erhalten oder die Übermittlung an
              einen anderen Verantwortlichen zu verlangen (Art. 20 DSGVO)
            </li>
            <li>
              Widerspruch gegen die Verarbeitung Ihrer personenbezogenen Daten
              einzulegen (Art. 21 DSGVO)
            </li>
            <li>
              Ihre Einwilligung zur Verarbeitung Ihrer personenbezogenen Daten
              jederzeit zu widerrufen (Art. 7 Abs. 3 DSGVO)
            </li>
            <li>
              Sich bei einer Aufsichtsbehörde zu beschweren (Art. 77 DSGVO)
            </li>
          </ul>
          <h2 className="text-2xl font-bold mt-8">9. Kontakt</h2>
          <p className="leading-relaxed text-justify">
            Bei Fragen zur Erhebung, Verarbeitung oder Nutzung Ihrer
            personenbezogenen Daten, bei Auskünften, Berichtigung, Sperrung oder
            Löschung von Daten sowie Widerruf erteilter Einwilligungen wenden
            Sie sich bitte an:
          </p>
          <p className="leading-relaxed text-justify">
            Die oben stehenden Kontaktdaten.
          </p>
        </div>
      </div>
    </section>
  );
}
