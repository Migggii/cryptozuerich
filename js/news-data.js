/* News-Berichte.
   Die Liste auf news.html sortiert veröffentlichte Einträge nach Datum, neueste zuerst.
   draft: true erscheint nicht in der Liste.
   Zur Seite: news/_vorlage.html kopieren nach news/YYYY-MM-DD-slug.html
   und Titel, Beschreibung sowie die Open-Graph-Angaben im Kopf setzen.
   Bei jedem neuen Bericht die Version im Script-Tag von news.html erhöhen
   (?v=… bei /js/news-data.js), sonst zeigen Browser bis zu 10 Minuten die alte Liste. */
window.CZ_NEWS = [
  {
    date: "2026-12-08",
    slug: "bitcoin-entwickler-quanten-upgrade",
    title: "Zehn Bitcoin-Entwickler legen Plan für neue Kryptografie vor – was dahintersteckt",
    teaser: "Zehn bekannte Bitcoin-Entwickler haben einen Entwurf veröffentlicht, wie Bitcoin auf robustere Signaturen umsteigen könnte. Was vorgeschlagen ist, was noch fehlt und was das für deine Coins bedeutet. Dazu: Bitcoin vor dem Fed-Entscheid."
  },
  {
    date: "2026-12-05",
    slug: "e-evidence-threema-proton-bitcoin",
    title: "Liefern Threema und Proton jetzt Daten an die EU? Der Faktencheck – dazu Bitcoin unter 41'000",
    teaser: "Auf X heisst es, der Bundesrat zwinge Schweizer Dienste, Chats und E-Mails direkt an EU-Behörden zu liefern. Was der Bundesrat wirklich beschlossen hat, was offen ist und was das für deine Privatsphäre heisst. Dazu: Bitcoin fällt unter 41'000 Dollar."
  },
  {
    date: "2026-12-03",
    slug: "bitcoin-einbruch-quanten-ki-warnung",
    title: "Bitcoin bricht auf 51'000 Dollar ein – was hinter der Quanten- und KI-Warnung steckt",
    teaser: "Bitcoin fiel am Donnerstag auf den tiefsten Stand seit 2024, rund 1,8 Milliarden Dollar Positionen wurden liquidiert. Auslöser waren Warnungen von NSA und Tech-Konzernen vor Verschlüsselungsrisiken. Was bestätigt ist, was nicht, und was du jetzt tun kannst."
  },
  {
    date: "2026-12-01",
    slug: "maerki-baumann-datenleck-ki-krypto",
    title: "Datenleck bei Zürcher Privatbank Maerki Baumann – dazu der KI-Schreck um Verschlüsselung",
    teaser: "Bei der Zürcher Privatbank Maerki Baumann wurden über einen IT-Dienstleister Kunden- und Mitarbeiterdaten gestohlen. Was bestätigt ist, was nur behauptet wird und wie du dich vor Betrügern schützt. Dazu: der KI-Verschlüsselungsschreck, Bitcoin nach dem schwächsten Monat seit 2022 und neue Sicherheitsvorfälle."
  },
  {
    date: "2026-11-28",
    slug: "bankenpleite-united-fidelity-bitcoin-etf",
    title: "US-Bankenpleite United Fidelity: Was dahintersteckt – und was sie für dich bedeutet",
    teaser: "Die US-Bank United Fidelity ist geschlossen, die Kunden sind geschützt. Was passiert ist, warum es keinen Krypto-Bezug gibt und was du daraus lernen kannst. Dazu: erster Schweizer Bitcoin-ETF, Bitcoin unter 60'000 und neue Sicherheitsvorfälle."
  },
  {
    date: "2026-11-23",
    slug: "bitcoin-zweijahrestief-chainflip-binance",
    title: "Bitcoin auf Zweijahrestief – dazu Chainflip-Hack und die Spur der Binance-Beute",
    teaser: "Bitcoin fiel am Samstag bis auf 55'130 Dollar und erholte sich wieder über 61'000. Dazu: 12 Millionen bei Chainflip gestohlen, Gerichtsbeschluss gegen die Binance-Hacker, Neues zum Optimizely-Angriff und eine Betrugsmasche mit der SNB."
  },
  {
    date: "2026-11-19",
    slug: "bitcoin-viermonatstief-optimizely-hack",
    title: "Bitcoin auf Viermonatstief – und Krypto-Diebescode auf 178 Websites",
    teaser: "Bitcoin fällt auf rund 63'000 Dollar, die US-Notenbank denkt laut über eine grosse Zinserhöhung nach. Dazu: Schadcode auf Websites von HSBC bis Ledger, die Binance-Beute wird gewaschen, und die Schweiz debattiert über den Franken-Stablecoin."
  },
  {
    date: "2026-11-14",
    slug: "sonderbericht-cyberangriffe-stoerungen",
    title: "Sonderbericht: Grosse Störungen und Cyberangriffe – was wirklich dahintersteckt",
    teaser: "Microsoft-Ausfall, Flugstopp in den USA und Warnungen auf X: Nicht alles ist ein Hackerangriff. Was bestätigt ist, wo echte Gefahren lauern und wie du dich jetzt schützt."
  },
  {
    date: "2026-11-13",
    slug: "wochenueberblick-nvidia-bitcoin",
    title: "Wochenüberblick: Nvidia-Chef tritt zurück, Bitcoin fällt unter 70'000",
    teaser: "Jensen Huang gibt nach der Spionage-Affäre seinen Posten ab, Bitcoin rutscht unter 70'000 Dollar. Dazu: manipulierte Trezor-Wallets, 1,2 Milliarden aus dem Binance-Hack beschlagnahmt und ein Update für LNbits. Was du diese Woche wissen musst."
  },
  {
    date: "2026-11-09",
    slug: "nvidia-spionage-keplr-lnbits",
    title: "Nvidia-Affäre: Spionageverdacht um Jensen Huang – und Keplr-Wallets geleert",
    teaser: "Nvidia untersucht, ob Chef Jensen Huang Ziel eines chinesischen Geheimdienstes war. Dazu: Lücke beim Keplr-Login, LNbits-Server müssen offline und Binance dementiert ein Datenleck. Was du jetzt wissen musst."
  },
  {
    date: "2026-11-04",
    slug: "nubank-schweiz-digitalbanken",
    title: "Nach Revolut kommt Nubank: Digitalbanken drängen in die Schweiz",
    teaser: "Nubank baut in Zug still sein Europa-Geschäft auf, eine französische Bank verliert über 133 Millionen an Hacker und BTCPay-Server werden geleert. Was du jetzt wissen musst."
  },
  {
    date: "2026-11-01",
    slug: "dns-hijacking-chainalysis-oktober",
    title: "Gefälschte DeFi-Seiten, Leck bei Chainalysis und ein roter Oktober",
    teaser: "Angreifer leiten Besucher echter DeFi-Seiten auf Wallet-Drainer um, sogar Chainalysis wurde gehackt, und Bitcoin schliesst den Oktober mit einem Minus. Was du jetzt wissen musst."
  },
  {
    date: "2026-10-30",
    slug: "binance-hack-6-milliarden",
    title: "Binance-Hack: 6,3 Milliarden Dollar, vermutlich über einen Mitarbeiter-Laptop",
    teaser: "Rund 6,3 Milliarden Dollar flossen aus Binance-Hot-Wallets ab, der bisher grösste Krypto-Diebstahl. Was passiert ist und wie du dich schützt."
  },
  {
    date: "2026-10-29",
    slug: "black-october-hacks-phishing",
    title: "Black October: Bridge-Hack, Wallet-Bug und Phishing – was diese Woche zählt",
    teaser: "Ein Bridge-Exploit, eine gefährliche Lücke in Electrum und täuschend echte Phishing-Seiten: Die letzten Tage zeigen, dass Sicherheit im Krypto-Alltag wichtiger ist denn je. Gleichzeitig rückt die traditionelle Finanzwelt weiter an Krypto heran."
  }
];
