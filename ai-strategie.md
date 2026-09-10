# AI podle výběru klienta

Tenhle dokument je o jedné věci: **jak u nás bude fungovat AI a jak si každý klient sám určí, kolik jí pustí k tělu.** Nezabýváme se tu tím, jak bude vypadat svět v roce 2030. Řešíme konkrétně naši aplikaci George, našeho bankéře a to, co se stane, když klient klepne na tlačítko.

Základní myšlenka je jednoduchá. Ne každý chce, aby za něj rozhodoval počítač. A ne každý chce chodit na pobočku. Někdo chce, aby se George o všechno postaral sám. Někdo chce jen radu a rozhodne se sám. A někdo nevěří ani jednomu a chce se podívat člověku do očí. Všechno tohle je v pořádku a my to musíme umět nabídnout **v rámci jedné aplikace, bez toho aby si klient připadal hloupě, ať si vybere cokoli.**

Důležité je, že to není nastavení, které si člověk zvolí jednou a je hotovo. Klient se pohybuje po škále nahoru a dolů podle toho, o co zrovna jde. U placení za oběd nechá George rozhodovat samotného. U hypotéky chce mluvit s člověkem. To je normální a aplikace to musí brát jako samozřejmost.

---

## Škála: od autonomního Georgeho po návštěvu bankéře

Máme čtyři úrovně. Nahoře je nejvíc AI a nejmíň práce pro klienta. Dole je nejmíň AI a nejvíc lidského kontaktu. Klient se mezi nimi pohybuje volně.

### Úroveň 1 (nejvyšší) — George rozhoduje sám

George jedná za klienta bez toho, aby se pokaždé ptal. Klient mu jednou nastaví mantinely a pak už se o věci nestará.

Jak to vypadá v praxi:
- Přijde výplata, George ji rozdělí — část na spoření, část na investice, část nechá na běžném účtu podle toho, kolik klient obvykle utratí.
- Objeví se lepší sazba nebo výhodnější fond, George peníze přesune sám.
- Přijde nečekaná platba, kterou by nezvládl běžný zůstatek, George včas přesune peníze ze spoření, aby nešel klient do minusu.

Klient tohle používá pro věci, které ho nebaví a kde nechce nic řešit. Nechce každý týden klikat „ano, souhlasím". Chce mít klid a vidět, že to funguje.

Aby tohle vůbec mohlo běžet, klient si předem řekne, kam až George smí:
- Do jaké částky smí jednat sám (třeba do 20 tisíc bez ptaní).
- Co smí a co ne (přesouvat peníze mezi vlastními účty ano, brát úvěr ne).
- Jak moc má být opatrný nebo odvážný u investic.

A pořád platí jedna věc: **klient to může kdykoli zastavit.** Jedno klepnutí a George přestane rozhodovat sám. Nikdy ho do ničeho nezamkneme.

### Úroveň 2 — George navrhne, klient klepne

George všechno připraví, ale poslední slovo má klient. Tohle bude pro většinu lidí to hlavní nastavení.

Jak to vypadá:
- „Máš na účtu o 30 tisíc víc, než obvykle. Navrhuju je poslat na spoření. Pošlu?"
- „Tvůj fond dlouhodobě zaostává. Mám ti ukázat tři lepší varianty?"
- „Za tři dny ti přijde platba za pojistku, na účtu ti nebude stačit. Mám přesunout peníze ze spoření?"

Klient vidí návrh, případně si u něj rozklikne, proč to George navrhuje, a jedním klepnutím to buď potvrdí, nebo zamítne. Nemusí nic vymýšlet, jen se rozhodne ano/ne.

Tohle je dobrý začátek pro lidi, kteří AI zkoušejí a ještě jí úplně nevěří. Vidí, co by George udělal, a postupně zjišťují, že jeho návrhy dávají smysl. Časem klidně přejdou na úroveň 1 u věcí, kde se jim už nechce klikat.

### Úroveň 3 — George radí, klient dělá sám

George nic nedělá s penězi. Jenom radí, vysvětluje a upozorňuje. Všechny kroky si klient udělá sám.

Jak to vypadá:
- „Tady je přehled, kolik ti měsíčně zbývá a kam to jde."
- „Kdybys chtěl za pět let na byt, potřebuješ odkládat zhruba tolik. Chceš, ať ti ukážu jak?"
- „Tuhle platbu platíš dvakrát, možná máš dvě předplatná na to samé."

Klient tomu chce rozumět a chce mít věci pod kontrolou. AI bere jako chytrého poradce, ne jako někoho, kdo mu sahá na peníze. Pro tyhle lidi je důležité, aby jim George nic nepodstrčil a nechal rozhodnutí i akci na nich.

### Úroveň 4 (nejnižší) — bankéř po ruce

Někdy klient nechce řešit nic přes appku. Chce člověka. Buď proto, že AI nevěří, nebo proto, že jde o něco velkého a citlivého — hypotéka, dědictví, rozvod, ztráta práce, dluhy. V takové chvíli je počítač málo.

Proto je v aplikaci **vždycky vidět jedno tlačítko, které klienta spojí s bankéřem.** Není schované v nastavení, není potřeba nic hledat. Kdykoli, z jakékoli obrazovky.

Bankéř přitom vidí přesně to samé co George — stejná data, stejný přehled. Klient nemusí nic znovu vysvětlovat od začátku. Naváže tam, kde skončil s aplikací.

Důležité je, jak se na tuhle úroveň díváme. **Není to selhání AI.** Není to „když si neporadíš s appkou". Je to normální, plnohodnotná volba. Někdo chce k důležitým věcem člověka a my mu ho dáme, bez ošklivých pohledů.

---

## Jak se klient mezi úrovněmi pohybuje

Nikoho do žádné úrovně netlačíme a nikoho v ní nedržíme. Pár pravidel, která pro nás platí:

- **Přepnout jde kdykoli.** Nahoru i dolů. Bez čekání, bez papírů, bez telefonátu.
- **Nastavení je pro každou oblast zvlášť.** Klient může mít u běžných plateb George na plný autopilot a u investic si nechat radit. To je běžný stav, ne výjimka.
- **Začínáme opatrně.** Novému klientovi George nezačne sám rozhodovat o penězích. Nejdřív radí a navrhuje. Vyšší úrovně si klient zapne sám, až mu to bude příjemné.
- **Když si nejsme jistí, ptáme se.** I když má klient zapnutý autopilot, u velké nebo neobvyklé věci se George radši zeptá, než aby to udělal sám. Radši jednou navíc, než jednou špatně.

---

## Co musí být splněné, aby tomu klient věřil

Autonomní AI je hezká věc, ale nikdo jí nesvěří peníze, když jí nerozumí. Proto k tomu patří pár věcí, bez kterých to nedává smysl.

**George vždycky řekne, proč něco navrhuje.** U každé rady jde rozkliknout vysvětlení: proč zrovna tohle, co dalšího zvažoval, co za to a jaké to má riziko. Žádné „věř mi". Klient musí vidět, jak George přemýšlel, jinak mu nebude věřit — a má pravdu.

**Nad Georgem dohlíží druhá kontrola.** Máme ještě jednu vrstvu, která hlídá, jestli to, co George chystá, dává smysl a není to zbytečně riskantní. Když něco nesedí, radši to zastaví a pošle za člověkem. Klient o tom nemusí vědět, ale je to tam pro jeho klid.

**Klient má vždycky brzdu.** Ať je nastavený jakkoli, může George zastavit, vrátit rozhodnutí zpátky sobě nebo zavolat bankéře. Volant je pořád po ruce, i když jede autopilot.

**Za autopilot ručíme.** Když George v mezích toho, co mu klient povolil, udělá chybu, nenecháme s tím klienta samotného. Tohle je velký závazek a stojí nás to, ale bez něj lidi plnou autonomii nezapnou. Přesně tohle je věc, kterou u nás dostanou a u fintechu ne.

---

## Proč to takhle děláme

Většina konkurence tlačí lidi buď do plné automatizace, nebo je nechá se vším samotné. My říkáme něco jiného: **rozhoduje klient, ne my.** On si vybere, kolik práce nechá na Georgeovi a kolik si nechá pro sebe. My jen musíme udělat obě krajní polohy — plný autopilot i živého bankéře — stejně dobře a plynule mezi nimi přepínat.

Když to zvládneme, získáme něco, co se těžko dohání. Nejsme jen appka a nejsme jen banka s pobočkami. Jsme obojí a klient si sám řekne, co z toho zrovna chce.
