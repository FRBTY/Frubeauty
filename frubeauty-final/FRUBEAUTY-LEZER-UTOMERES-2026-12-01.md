# Lézeres szőrtelenítés: utómérés (2026-12-01)

Kiindulópont: `FRUBEAUTY-LEZER-VERSENYTARS-2026-10-31.md`, `.seo-tracker/baseline-2026-10-31-lezer.json`.
Nyers adat: `.seo-tracker/snapshot-2026-12-01-lezer.json` (a lekért API-válaszok: `.seo-tracker/raw-2026-12-01/`).
Mérési ablak: GSC 11-01 - 11-28 vs. 10-01 - 10-28; GA4 teljes október vs. teljes november.
Kódot, szöveget, title-t nem módosítottam, deploy nem történt.

## Célok: most és akkor

| Cél (10-31) | Akkor | Most | Teljesült? |
|---|---|---|---|
| „végleges” lekérdezések poz. a money page-en < 30 | 61,2 (3 lekérdezés, 5 megj.) | 31,5 (1 lekérdezés, **2 megj.**) | **Nem értékelhető** (n = 2, nem szignifikáns) |
| Money page megj./hó ≥ 150 | 70 (okt. 1-28) | 124 (nov. 1-28); 127 (nov. 1-29) | **Nem** (+77%, de 150 alatt) |
| Lézeres Google-vélemény ≥ 5 | 0 | **0** (85 véleményből; keresés: „lézer”, „lézeres”, „szőrtelenítés”) | **Nem** |
| Helyi lista top 10: „dióda lézeres szőrtelenítés budapest” | nincs top 10 | **2.** | Igen, de **nem összevethető** (más mérési hely, lásd lent) |
| Helyi lista top 10: „végleges szőrtelenítés budapest” | nincs top 10 | nincs top 10 | **Nem** |
| Lézer-oldali `book_click` egyedi user nő | 4 (okt.) | 4 (nov.) | **Nem** (stagnál; n = 4, nem szignifikáns) |

**Egy mondatban:** a title-csere élesben van, és a Google használja is. A „végleges” teszthalmaz viszont novemberben szinte eltűnt a lekérdezés-szintű adatból (2 megjelenés), ezért a teszt sem sikert, sem bukást nem mutat. A lézeres vélemények száma még mindig 0, ez a legnagyobb nyitott tétel.

## 1. GSC

### Oldal-szint (minden `lezer` URL)

| Oldal | Katt okt | Megj. okt | Poz. okt | Katt nov | Megj. nov | Poz. nov |
|---|---|---|---|---|---|---|
| /lezeres-szortelenites-budapest/ (money page) | 3 | 70 | 25,8 | 5 | 124 | 30,9 |
| /blog/lezeres-szortelenites-hany-alkalom/ | 4 | 329 | 5,0 | 4 | 474 | 4,4 |
| /blog/lezeres-szortelenites-arak-2026/ | 0 | 220 | 6,7 | 4 | 364 | 6,2 |
| /blog/lezeres-szortelenites-vagy-gyantazas/ | 0 | 43 | 7,2 | 0 | 28 | 10,5 |
| /blog/pcos-arcszorzet-lezeres-szortelenites/ (új) | - | - | - | 5 | 44 | 5,9 |
| /blog/lezeres-szortelenites-elott-utan/ (új) | - | - | - | 2 | 39 | 4,9 |
| /blog/ipl-vagy-dioda-lezer/ (új) | - | - | - | 0 | 32 | 5,3 |
| Kezdőlap (összes lekérdezés) | 82 | 1 552 | 4,5 | 60 | 1 213 | 4,9 |

- A money page átlagpozíciójának „romlása” (25,8 > 30,9) **keverék-hatás**: több mély „budapest” megjelenés jött be (a „lézeres szőrtelenítés budapest” 10 > 21 megjelenés a 64-68. helyen), ez lehúzza az átlagot. Nem visszaesés.
- A novemberi money page megjelenéseinek **73%-a anonim** (124 oldal-szintű vs. 34 lekérdezés-szintű). A teszthalmaz nagy része láthatatlan.
- A lézer-domain növekedésének (lézer-URL-ek: 662 > 1 105 megj., 7 > 20 katt) zöme a három új novemberi blogcikkből és a két régi cikk erősödéséből jön, nem a title-ből.

### „Végleges” lekérdezések a money page-en (teszthalmaz)

| Lekérdezés | Okt. megj. | Okt. poz. | Nov. megj. | Nov. poz. |
|---|---|---|---|---|
| végleges szőrtelenítés budapest | 3 | 56,7 | 0 | - |
| végleges lézeres szőrtelenítés árak | 1 | 78 | 0 | - |
| végleges szőrtelenítés árak | 1 | 58 | 0 | - |
| végleges szőrtelenítés | 0 | - | 2 | 31,5 |
| **Súlyozott átlag** | **5** | **61,2** | **2** | **31,5** |

**Nem szignifikáns** (n = 2 megjelenés, 30 alatt). Az iránya jó, de ebből nem vonok le következtetést. Domain-szinten a „végleges” lekérdezések 11 > 11 megjelenés, poz. 34,8 > 32,7; a többi a blog árcikkre megy (36,2 és 32,0).

### Kontroll (a 11-16-i, előre rögzített szabály szerint)

| Kontroll | 08-18 - 10-30 alap | Okt. | Nov. | Romlott 10 helynél többet? |
|---|---|---|---|---|
| „lézeres szőrtelenítés budapest” a money page-en | 61,6 | 64,6 (10 megj.) | 67,6 (21 megj.) | Nem (+6,0 / +3,0) |
| Blog árcikk ár-lekérdezései | 10,2 | 14,4 (35 megj.) | 11,2 (93 megj.) | Nem (javult) |

### Kezdőlap vs. money page a fej-lekérdezéseken

| Lekérdezés | Kezdőlap nov. (megj. / poz.) | Money page nov. (megj. / poz.) |
|---|---|---|
| lézeres szőrtelenítés | 30 / 3,1 (1 katt) | - |
| lézeres szőrtelenítés budapest | 2 / 1,0 | 21 / 67,6 |
| dióda lézeres szőrtelenítés budapest | 1 / 2,0 | - |
| diódalézeres szőrtelenítés budapest | - | 8 / 54,5 (új) |
| dióda lézeres szőrtelenítés | 5 / 3,2 | - |
| intim (lézeres) szőrtelenítés | 7 / 3-4 | - |

A kezdőlap a térképcsomagban jelenik meg (a Cégprofil oda mutat), a money page az organikus listában. Ez két külön felület, a 11-16-i elemzéssel egyezően **nem káros kannibalizáció**.

### Index és title

- `inspect`: PASS, „Submitted and indexed”, utolsó crawl **2026-11-30 13:50 (mobil)**, Google-kanonikus = felhasználói kanonikus.
- Élő HTML title (curl): `Végleges dióda lézeres szőrtelenítés Budapest – 11.000 Ft-tól`.
- A Google `site:` találata: „Végleges dióda lézeres szőrtelenítés Budapest - frubeauty”. **A Google az új title-t használja** (a végét márkanévre cseréli).

## 2. Élő SERP (2026-12-01, beépített böngésző, cookie elutasítva)

**Mérési hely:** a Térkép alap-középpontja `@47.5136,19.1333`, ez ugyanaz, mint a 11-16-i és 11-28-i mérésnél (1141 környéke), **nem a 10-31-i zuglói pont**. A helyi lista ezért a 10-31-i oszloppal nem összevethető, és a szalon közelsége miatt felfelé torzít. A `&num=20` paramétert a Google már nem kezeli: oldalanként 10-12 organikus találat látszott.

| Kulcsszó | Organikus (FRU) | Helyi lista „Kapcsolódó webhelyek” (FRU) | 10-31 helyi |
|---|---|---|---|
| lézeres szőrtelenítés budapest | nincs az 1. oldalon | nincs a 10-ben | 3. |
| lézeres szőrtelenítés | nincs az 1. oldalon | **3.** | 1. |
| lézeres szőrtelenítés árak | nincs az 1. oldalon | nincs helyi blokk a SERP-en | 2. |
| dióda lézeres szőrtelenítés budapest | nincs az 1. oldalon | **2.** | nincs top 10 |
| végleges szőrtelenítés budapest | nincs az 1. oldalon | nincs a 10-ben | nincs top 10 |
| intim lézeres szőrtelenítés | nincs az 1. oldalon | **6.** | nincs top 10 |

A felső 3-as „Vállalkozások” blokkban egyik kulcsszóra sem szerepel a FRU. A helyi listában a FRU alatt ma „Lézeres szőrtelenítés” kategória áll (10-31-én még „Szépségszalon”).

## 3. GA4 (property 533860004)

| Mérőszám | Okt. | Nov. |
|---|---|---|
| Landing user a money page-en | 13 | 9 |
| ebből Organic Search | 4 | 7 |
| `book_click` egyedi user a money page-en | 4 (5 esemény) | 4 (5 esemény) |
| `book_click` egyedi user, akik a money page-en léptek be | 2 | 0 (nincs sor = 0) |
| `book_click` egyedi user, teljes site | 65 | 57 |

Mind nem szignifikáns (n < 30). Az organikus belépés 4 > 7 iránya egyezik a GSC-kattintással (3 > 5). A GA4 teljes hónapot, a GSC 1-28-at mér, ezért a két forrás számai nem egyeznek pontosan.

## 4. Lézeres Google-vélemények

Térkép > FRUBEAUTY > Vélemények > keresés: „lézer” 0, „lézeres” 0, „szőrtelenítés” 0. Összesen 85 vélemény, 5,0. A Cégprofilon látható kategória: „Lézeres szőrtelenítés”.

## Mi hatott, mi nem

**Hatott (vagy legalábbis egybeesik):**
- A **helyi lista** a dióda és intim kulcsszóra bekerült a top 10-be. Ez az elsődleges kategória 10-31-i átállításával és a mérési hely változásával esik egybe, nem a title-lel. A kettő hatása ebből a mérésből nem választható szét.
- A **blogcikkek** viszik a lézer-forgalmat: a „hány alkalom” és az árcikk nőtt, az árcikk először hozott kattintást (0 > 4), a három új cikk együtt 115 megjelenés és 7 katt az első hónapban.

**Nem hatott (vagy nem mérhető):**
- A **title-csere**: indexelve van, a Google használja, de a teszthalmaz 2 megjelenésre zsugorodott. A 11-16-i szabály „nem sikerül” ága így nem teljesül, és a „sikerül” ága sem. **A title marad**, és a zuglói title-csere nem indul automatikusan.
- A „lézeres szőrtelenítés budapest” fej-kulcsszóra a money page organikusan változatlanul a 64-68. helyen van. Ez a 10-31-i diagnózissal egyezik: tekintély-rés, nem on-page rés.
- **Lézeres vélemény** egy sincs, pedig a véleménykérő szöveg 10-15 óta kész. A helyi lista a „végleges” kulcsszón ezért nem kapcsol.

## 3 konkrét következő lépés

1. **Lézeres véleménykérés most** a `FRUBEAUTY-LEZER-VELEMENYKERES-2026-10-15.md` szövegével (és a QR-kártyával), minden lézeres vendégnek a kezelés után, kérve, hogy a kezelt terület és a „lézeres szőrtelenítés” szó benne legyen. Cél: 5 lézeres vélemény 2027-01-15-ig. Ez a „végleges” és a „budapest” helyi lista bekerülésének legközvetlenebb karja.
2. **Előtte-utána fotók gyűjtése hozzájárulással** a szeptemberben kezdett vendégeknél (december-január az első valós pár), és a money page képszámának növelése valós gép/kezelő/terület fotókkal. Ez a tekintély-rés az organikus top 5-höz képest.
3. **A title-teszt ablakának meghosszabbítása 2027-01-26-ig** (8 hét), amíg a „végleges” halmaz eléri a 30 megjelenést. Utána ugyanazzal a szabállyal értékelni. A zuglói title-csere (11-16-i riport 4. pont) csak a tulajdonos döntésével induljon, és csak ha a meghosszabbított ablak után is „nem sikerül”.

Elsődleges kategóriát nem javaslok változtatni egyik irányba sem.
