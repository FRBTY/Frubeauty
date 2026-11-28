# Kategóriateszt, 4 hetes döntés (2026-11-28)

**Javaslat:** az elsődleges kategória maradjon "Lézeres szőrtelenítés". A 11-16-i döntésed ez volt, és a 4 hetes rács nem ad okot a felülírására. A döntési szabály formálisan visszaállítást jelez, de a nullpontot (10-31) más IP-helyről mértük, mint a 11-16-i és a mai rácsot, így a szabály számai nem vethetők össze. A helytől független jel a GSC: a szempilla- és szemöldök-kifejezéseken a kezdőlap megjelenése októberről novemberre csökkent, a lézeren kicsit nőtt. Ezt neked kell mérlegelned. Mérőfeladatként a profilhoz nem nyúltam.

## 1. Ellenőrzés a Térkép-adatlapon

- Headless Chrome, Google Térkép, 2026-11-28: a FRU adatlapján a kategória **"Lézeres szőrtelenítés"**. A név "FRUBEAUTY – Pecze-Kovács Fruzsina Kozmetikus", 5,0 (85 vélemény), cím Egressy út 16, 1149.
- A mérőgép helye: a google.com láblécén ma nem jelent meg az "Az Ön IP-címe alapján" sor. Helyette a koordináta nélkül megnyitott Térkép kiinduló középpontját rögzítettem: `@47.5136,19.1365` (Örs vezér tere / 1141 környéke, kb. 3,3 km-re keletre a szalontól). A 11-16-i mérésnél a Google 1141-et írt ki, 10-31-én a Thököly út / Egressy út környékét. **A 11-16-i és a mai rács tehát azonos helyről készült, a nullpont nem.**
- Ezt a rács vezetői is mutatják: ma is az 1141 körüli helyek viszik a top 3-at (Sencha Beauty, Sitara, XDR clinics, Laser Clinic Europe SUGÁR), ahogy 11-16-án. 10-31-én a vezető Farkas Erika (Thököly út) volt.

## 2. Rács: nullpont / 2 hét / 4 hét

26 pont, szponzorált helyek nélkül, `tools/terkep-grid2.mjs`. Formátum: 1. hely / top 3 / listán (az első kb. 20 találat között), mindegyik a 26 pontból.

| Kulcsszó | 10-31 nullpont | 11-16 (2 hét) | 11-28 (4 hét) | Küszöb (top 3) | Formálisan |
|---|---|---|---|---|---|
| lézeres szőrtelenítés | 1 / 6 / 19 | 0 / 1 / 6 | 0 / 0 / 8 | | |
| lézeres szőrtelenítés budapest | 1 / 11 / 22 | 0 / 1 / 2 | 0 / 1 / 2 | | |
| intim lézeres szőrtelenítés | 4 / 12 / 25 | 0 / 4 / 17 | 0 / 4 / 22 | | |
| **lézeres top 3-összeg** | **29** | **6** | **5** | nőjön 29 fölé | sérül |
| szempilla lifting | 2 / 5 / 16 | 0 / 0 / 0 | 0 / 0 / 1 | ≥ 4 | sérül |
| szemöldök laminálás | 5 / 15 / 23 | 0 / 0 / 1 | 0 / 0 / 4 | ≥ 12 | sérül |
| kozmetikus zugló | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | | |
| Natural Beauty Kft. a top 5-ben (kozmetikus zugló) | 15 | 0 | 0 | | |
| FRU és Natural Beauty együtt a top 5-ben (mind a 6 kulcsszó) | 0 | 0 | 0 | | |

Mit mond és mit nem:

- A nullponthoz mért csökkenés zöme mérőhely-eltolódás. Ezt már a 11-16-i riport is kimutatta (`FRUBEAUTY-LEZER-TERKEP-TOP3-2026-11-16.md`): a kijelentkezett Térkép a mérőgép IP-helyéhez húzza a listát, a `@lat,lng` nézettől függetlenül.
- Az azonos helyű összevetés (11-16 és 11-28) stabil vagy enyhén javuló: lézer "listán" 6 → 8, intim 17 → 22, szemöldök 1 → 4, szempilla 0 → 1, a top 3-ak lényegében változatlanok (lézer 6 → 5).
- A szalon saját környékén (Egressy, r2c2, r2c3, r3c2, r3c3 pont) FRU lézerre 4-8., intimre 2-6., szemöldök laminálásra 6-12. Szempilla liftingre egyetlen pont (r2c2, 14.) hozza a listán.
- A Natural Beauty 10-31-én 15 ponton volt a "kozmetikus zugló" top 5-ben, most sehol. Ez is a mérőhely eltolódásának tűnik (1141 körül Silva, Beauty Studio Zugló by Alexa és Sencha vezet), nem a FRU-profil hatásának.

## 3. GSC: a kezdőlap megjelenései (helytől független)

Szolgáltatásfiók, `sc-domain:frubeauty.com`, `query,page` dimenzió. 10-03 → 10-30 (28 nap) és 11-01 → 11-25 (25 nap). A Cégprofil a kezdőlapra mutat, ezért a térképcsomagos megjelenés itt látszik. A Google Ads 09-25 óta áll, így ez az összevetés a hirdetés miatt sem torz.

| Téma | Kezdőlap megj. okt. | Kezdőlap megj. nov. | Per nap | Kattintás | Teljes domain per nap |
|---|---|---|---|---|---|
| szempilla | 147 | 32 | 5,3 → 1,3 | 2 → 0 | 26,8 → 23,8 |
| szemöldök | 134 | 51 | 4,8 → 2,0 | 1 → 0 | 17,9 → 24,2 |
| lézer / szőrtelenítés | 37 | 47 | 1,3 → 1,9 | 2 → 1 | 4,3 → 7,0 |

Fej-kifejezések a kezdőlapon (megjelenés / átlagos pozíció):

- "szemöldök laminálás": 76 / 4,8 → 23 / 3,9. Ugyanerre a domainen a `/blog/szemoldok-laminalas-vs-microblading/` 1 → 75 megjelenést kapott (poz 9,9), tehát a megjelenés részben átkerült egy organikus blogtalálatra.
- "szempilla lifting": 13 / 2,0 → 6 / 2,5.
- "koreai szempilla lifting": 95 → 20. Ezt nem írnám a kategória számlájára: a kifejezés fő oldala a blogcikk (382 → 332), az egész kifejezés csökkent.
- "lézeres szőrtelenítés": 16 / 2,8 → 27 / 3,1.

Kiolvasás: a kezdőlap szempilla/szemöldök-megjelenése kb. 200-zal kevesebb lett, a lézeres kb. 10-zel több. A kattintások minden soron 0-2, ezért ez a minta kicsi; forgalomban vagy foglalásban nem látszik a különbség. A szemöldök-megjelenés a domain egészén nőtt, csak nem a kezdőlapon.

## 4. A két irány indokai

Maradás mellett:
- A te döntésed 11-16-án: a cél a lézeres térképes top hely.
- Az azonos helyről mért rács négy hét alatt nem romlott, lézerre és intimre kicsit javult.
- A lézeres kezdőlap-megjelenés GSC-ben 1,3 → 1,9 / nap.
- Négy hét kevés egy elsődleges kategória hatásához, a lézer-profilnak még nincsenek lézert említő véleményei (0/82 a 11-16-i számlálásnál).

Visszaállítás mellett:
- A GSC-ben a szempilla/szemöldök kezdőlap-megjelenés 60-75%-kal esett, és ez nem függ a mérőgép helyétől. A térképes kifejezések közül ez a legerősebb helyfüggetlen jel.
- A pénzt ma a szempilla és a szemöldök hozza; a lézeres nyereség megjelenésben ennek kb. a huszada.

A mostani adatból nem dönthető el tisztán, mennyi a GSC-esésből a kategória hatása és mennyi az évszakos ingadozás vagy a blog-átrendeződés. Egy kontroll a Cégprofil Teljesítmény lapja (október vs. teljes november), ezt 12-02 után érdemes kiolvasni.

## 5. Visszaállítás lépései (csak ha mégis így döntesz)

1. Google-fiókban: Cégprofil (keresőben "FRUBEAUTY" → saját profil kezelése, vagy `https://www.google.com/local/business/2238072439623499075/editprofile?hl=hu`).
2. Profil szerkesztése → Vállalkozás adatai → Üzleti kategória → ceruza ikon.
3. Az elsődleges kategória mezőbe: "Szépségszalon".
4. A további kategóriák között maradjon a "Lézeres szőrtelenítés", mellette Kozmetikus, Szemöldökszalon, Szempillaszalon, Sminkmester.
5. Mentés. A 13 lézeres szolgáltatás-tétel a kategóriához tartozik; mentés után nézd meg a Szolgáltatások lapon, hogy megmaradtak-e.
6. Utómérés 2 hét múlva ugyanezzel a ráccsal, **ugyanarról az IP-helyről** (a kiinduló Térkép-középpontot jegyezd fel), és a GSC kezdőlap-összevetéssel.

## Nyers adat

- Rács: `.seo-tracker/grid-2026-11-28-kategoriateszt.json` (156 mérés, 0 hiba).
- Összevető szkriptek: `.seo-tracker/raw-2026-11-28/cmp.mjs`, `gsc.mjs`; GSC nyers: `gsc_qp_1003_1030.json`, `gsc_qp_1101_1125.json`.
