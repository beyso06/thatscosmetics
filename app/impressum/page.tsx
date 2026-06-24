import React from "react";

export default function Impressum() {
  return (
    <section className="mb-4">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-center mt-8 uppercase underline">
          Impressum
        </h1>
        <div className="mt-4 space-y-4 px-4">
          <p className="leading-relaxed text-justify">Angaben gemäß § 5 TMG:</p>
          <p className="leading-relaxed text-justify">
            Gorbat Yildiz
            <br />
            THATS.
            <br />
            Hauptstraße 59
            <br />
            65719 Hofheim am Taunus
            <br />
            Deutschland
          </p>
          <p className="leading-relaxed text-justify">
            Kontakt:
            <br /> E-Mail: info@thatsbeauty.de
          </p>
          <p className="leading-relaxed text-justify">
            Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV:
            <br />
            Gorbat Yildiz
            <br />
            Hauptstraße 59
            <br />
            65719 Hofheim am Taunus
            <br />
            Deutschland
          </p>
          <h2 className="text-2xl font-bold mt-8">
            Haftungsausschluss (Disclaimer)
          </h2>
          <h3 className="text-xl font-bold mt-4">Haftung für Inhalte</h3>
          <p className="leading-relaxed text-justify">
            Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte
            auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach
            §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht
            verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
            überwachen oder nach Umständen zu forschen, die auf eine
            rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung
            oder Sperrung der Nutzung von Informationen nach den allgemeinen
            Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist
            jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten
            Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden
            Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
          </p>
          <h3 className="text-xl font-bold mt-4">Urheberrecht</h3>
          <p className="leading-relaxed text-justify">
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
            diesen Seiten unterliegen dem deutschen Urheberrecht. Die
            Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
            Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
            schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            Downloads und Kopien dieser Seite sind nur für den privaten, nicht
            kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser
            Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte
            Dritter beachtet. Insbesondere werden Inhalte Dritter als solche
            gekennzeichnet. Sollten Sie trotzdem auf eine
            Urheberrechtsverletzung aufmerksam werden, bitten wir um einen
            entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen
            werden wir derartige Inhalte umgehend entfernen.
          </p>
        </div>
      </div>
    </section>
  );
}
