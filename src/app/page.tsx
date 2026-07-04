import SectionNav from "@/components/SectionNav";

const PRINCIPY = [
  {
    title: "Vztahy na prvním místě",
    text: "Konflikt se neřeší izolovaně od vztahů, ve kterých vznikl. Cílem je obnovit důvěru mezi lidmi, ne jen \"vyřešit případ\".",
  },
  {
    title: "Odpovědnost místo trestu",
    text: "Místo otázky \"jaký trest si zaslouží\" se ptáme \"co může udělat pro nápravu\". Odpovědnost je aktivní, ne odpykaná.",
  },
  {
    title: "Hlas pro všechny strany",
    text: "Prostor dostávají všichni, kterých se situace týká – nejen ten, kdo pravidlo porušil, ale i ti, kdo byli zasaženi.",
  },
  {
    title: "Aktivní naslouchání",
    text: "Restorativní proces stojí na tom, že si lidé skutečně navzájem naslouchají, ne že čekají na svou obhajobu.",
  },
  {
    title: "Náprava újmy",
    text: "Pozornost směřuje k tomu, co je potřeba napravit a jak, ne k hledání viníka a odpovídajícího postihu.",
  },
  {
    title: "Společné hledání řešení",
    text: "Řešení nevymýšlí autorita shora – vzniká společně, s participací všech zúčastněných stran.",
  },
];

const VYUZITI = [
  {
    title: "Restorativní kruhy",
    text: "Pravidelné setkání skupiny v kruhu, kde má každý prostor promluvit a být vyslechnut – skvělý nástroj pro budování vztahů i řešení běžných témat skupiny.",
  },
  {
    title: "Řešení konfliktů v kolektivu",
    text: "Když se pohádají účastníci tábora, kroužku nebo klubu, restorativní přístup pomáhá dostat na povrch, co se skutečně stalo a co strany potřebují k nápravě.",
  },
  {
    title: "Prevence a řešení šikany",
    text: "Restorativní postupy dávají prostor obětem i těm, kdo ubližovali, a pomáhají obnovit bezpečí ve skupině místo pouhého potrestání viníka.",
  },
  {
    title: "Budování bezpečného klimatu skupiny",
    text: "Pravidelné restorativní praktiky (kruhy, sdílení, společně nastavená pravidla) pomáhají vytvářet prostředí, kde se konflikty řeší dřív, než eskalují.",
  },
  {
    title: "Rozvoj sociálních a emočních kompetencí",
    text: "Mladí lidé se učí pojmenovat pocity, naslouchat, přebírat odpovědnost a hledat řešení – dovednosti použitelné daleko za hranicemi jedné situace.",
  },
];

const BENEFITY = [
  "Buduje důvěru mezi účastníky i mezi účastníky a vedoucími.",
  "Posiluje vlastní zodpovědnost mladých lidí za jejich chování.",
  "Snižuje pravděpodobnost, že se stejný konflikt bude opakovat.",
  "Dává hlas i těm, kdo bývají v kolektivu přehlíženi.",
  "Rozvíjí dovednosti pro celý život, ne jen řešení jedné situace.",
  "Nevyžaduje žádnou autoritu \"shora\" – funguje i v neformálních skupinách.",
];

export default function Home() {
  return (
    <div className="h-screen snap-y snap-mandatory overflow-y-scroll scroll-smooth bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50">
      <SectionNav />

      {/* HERO */}
      <section
        id="hero"
        className="relative flex min-h-screen snap-start flex-col items-center justify-center px-6 text-center"
      >
        <p className="text-sm font-medium uppercase tracking-widest text-teal-600 dark:text-teal-400">
          Neformální vzdělávání × restorativní přístup
        </p>
        <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
          Restorativní justice v práci s mládeží
        </h1>
        <p className="mt-6 max-w-xl text-lg text-neutral-600 dark:text-neutral-400">
          Přístup ke konfliktu, který místo trestu hledá nápravu vztahů – a
          hodí se přesně tam, kde pracujeme se skupinami dětí a mládeže.
        </p>
        <a
          href="#co-je"
          className="mt-12 flex flex-col items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-teal-600 dark:text-neutral-500 dark:hover:text-teal-400"
        >
          Zjistit více
          <span className="animate-bounce text-xl">↓</span>
        </a>
      </section>

      {/* CO JE RESTORATIVNÍ JUSTICE */}
      <section
        id="co-je"
        className="flex min-h-screen snap-start flex-col justify-center px-6 py-24 sm:px-12"
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Co je restorativní justice?
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
            Restorativní justice je přístup ke konfliktu a újmě, který se
            neptá primárně po vině a trestu, ale po tom, co se stalo, koho to
            zasáhlo a co je potřeba k nápravě. Místo{" "}
            <span className="font-medium">
              &bdquo;kdo porušil pravidlo a jaký trest si zaslouží&ldquo;
            </span>{" "}
            se ptá{" "}
            <span className="font-medium">
              &bdquo;kdo byl poškozen a jak obnovit vztahy&ldquo;
            </span>
            .
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {[
              "Co se stalo?",
              "Kdo byl ovlivněn a jak?",
              "Co je potřeba k nápravě?",
            ].map((question) => (
              <div
                key={question}
                className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900"
              >
                <p className="text-lg font-medium">{question}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-neutral-500 dark:text-neutral-500">
            Tyto tři otázky tvoří jádro restorativního rozhovoru – ať už mezi
            dvěma lidmi, nebo v celé skupině.
          </p>
        </div>
      </section>

      {/* PRINCIPY */}
      <section
        id="principy"
        className="flex min-h-screen snap-start flex-col justify-center px-6 py-24 sm:px-12"
      >
        <div className="mx-auto w-full max-w-5xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Na čem restorativní přístup stojí
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPY.map((item, index) => (
              <div key={item.title} className="flex flex-col gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-teal-600 text-sm font-medium text-teal-600 dark:border-teal-400 dark:text-teal-400">
                  {index + 1}
                </span>
                <h3 className="text-lg font-medium">{item.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VYUŽITÍ V PRÁCI S MLÁDEŽÍ */}
      <section
        id="vyuziti"
        className="flex min-h-screen snap-start flex-col justify-center px-6 py-24 sm:px-12"
      >
        <div className="mx-auto w-full max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Jak to funguje v práci s mládeží a skupinami
          </h2>
          <p className="mt-4 text-neutral-600 dark:text-neutral-400">
            Restorativní přístup se dá uplatnit prakticky kdekoliv, kde
            pracujete s dětmi, mládeží nebo jakoukoliv skupinou lidí.
          </p>
          <div className="mt-10 flex flex-col divide-y divide-neutral-200 dark:divide-neutral-800">
            {VYUZITI.map((item) => (
              <div key={item.title} className="grid gap-2 py-6 sm:grid-cols-3 sm:gap-8">
                <h3 className="text-lg font-medium sm:col-span-1">
                  {item.title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 sm:col-span-2">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROČ TO FUNGUJE */}
      <section
        id="proc"
        className="flex min-h-screen snap-start flex-col justify-center px-6 py-24 sm:px-12"
      >
        <div className="mx-auto w-full max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Proč to má smysl
          </h2>
          <ul className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {BENEFITY.map((benefit) => (
              <li key={benefit} className="flex gap-3">
                <span className="mt-1 h-2 w-2 flex-none rounded-full bg-teal-600 dark:bg-teal-400" />
                <span className="text-neutral-700 dark:text-neutral-300">
                  {benefit}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ZÁVĚR */}
      <section
        id="zaver"
        className="flex min-h-screen snap-start flex-col items-center justify-center px-6 text-center"
      >
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Restorativní přístup není soubor pravidel, ale způsob, jak být
          spolu.
        </h2>
        <p className="mt-6 max-w-xl text-neutral-600 dark:text-neutral-400">
          Zkuste ho v malém – jeden kruh na začátku setkání, jedna otázka
          navíc při řešení konfliktu. Zbytek přijde s praxí.
        </p>
        <a
          href="#hero"
          className="mt-12 text-sm font-medium text-teal-600 transition-colors hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300"
        >
          ↑ Zpět na začátek
        </a>
      </section>
    </div>
  );
}
