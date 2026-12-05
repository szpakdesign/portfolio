# Portfolio — AtlasLabs: przekazanie projektu do Claude Code

Dokument zbiera ustalenia z całego czatu oraz stan lokalnych plików sprawdzony 5 grudnia 2026 r. To kontekst do dalszej pracy, a nie polecenie wykonania nowych zmian.

## 1. Cel projektu i zasady współpracy

Budujemy stronę portfolio na podstawie projektu Figma. Użytkownik chce wiernego odwzorowania wskazanego ekranu i sam określa kolejne kroki.

Najważniejsze, wyraźne instrukcje użytkownika:

- Nie robić niczego ponad to, co zostało zlecone.
- Nie dodawać samodzielnie animacji, hoverów, przejść, ruchu ikon ani innych efektów.
- Nie dodawać treści, sekcji, funkcjonalności ani menu mobilnego, których nie ma we wskazanym projekcie i których użytkownik nie zamówił.
- Pierwszą implementację opartą na wcześniejszym kodzie repozytorium użytkownik odrzucił. Polecił napisać stronę od zera.
- Biblioteka Coverflow została zapisana wyłącznie jako referencja do ewentualnego późniejszego użycia. Nie jest zgodą na wdrożenie animacji.
- Komunikacja z użytkownikiem odbywa się po polsku.

## 2. Repozytorium i aktualna implementacja

Lokalna ścieżka projektu:

```text
/Users/marcinszpak/GitHub/quiet-maple-orbit
```

Nazwa pakietu i projektu Vercel: `quiet-maple-orbit`.

Stack:

- Next.js, App Router.
- React i TypeScript.
- Zwykły globalny CSS.
- Obrazy SVG przez `next/image`.
- Brak biblioteki Motion, Tailwind CSS i shadcn/ui w aktualnym projekcie.
- Strona główna jest komponentem serwerowym, bez `use client`, hooków i obsługi animacji.

Wersje deklarowane w `package.json`:

| Pakiet | Zakres |
| --- | --- |
| next | ^15.5.6 |
| react | ^19.1.1 |
| react-dom | ^19.1.1 |
| typescript | ^5.9.3 |
| eslint | ^9.39.1 |
| eslint-config-next | ^15.5.6 |
| @types/node | ^22.19.0 |
| @types/react | ^19.2.2 |
| @types/react-dom | ^19.2.2 |

W aktualnym `package-lock.json` odczytano: Next.js `15.5.28`, React i React DOM `19.3.1`, TypeScript `5.9.3`. Są to wersje odczytane z pliku, bez ponownego sprawdzania rejestru pakietów.

Najważniejsze pliki:

```text
src/app/page.tsx         — cały ekran główny
src/app/globals.css      — style ekranu
src/app/layout.tsx       — język en i tytuł Portfolio — AtlasLabs
public/assets/logo.svg
public/assets/arrow.svg
public/assets/scroll.svg
public/assets/globe.svg
package.json
package-lock.json
next.config.ts
vercel.json
README.md
```

`next.config.ts` zawiera obecnie pusty obiekt konfiguracji. TypeScript działa w trybie `strict`, z aliasem `@/*` do `./src/*`.

## 3. Źródło projektu w Figmie

Link podany przez użytkownika:

https://www.figma.com/design/dNiSO9hZlaRPZtEEa9t1Lb/Portfolio----AtlasLabs?node-id=1-2&t=oFawzFt5mrVskSqZ-1

- File key: `dNiSO9hZlaRPZtEEa9t1Lb`.
- Wskazana ramka: `1:2`.
- Nazwa ramki: `01 - home`.
- Wymiary projektu: `1728 × 814 px`.
- Dostęp do pliku przez Figma MCP był potwierdzony odczytem metadanych i kontekstu projektu. Dostęp w nowym środowisku Claude Code należy sprawdzić osobno.
- Odczyt dotyczył wskazanej ramki, a nie audytu całego pliku Figma.

Struktura odczytana z Figmy:

| Element | Node ID | Pozycja / wymiary |
| --- | --- | --- |
| Ekran 01 - home | 1:2 | 1728 × 814 |
| top-rail | 2:413 | x 0, y 0; 1728 × 120 |
| Grupa menu | 1:10 | x 32, y 46.5; 517 × 27 |
| About | 1:199 | instancja Menu item |
| Services | 1:205 | instancja Menu item |
| Work | 1:211 | instancja Menu item |
| Playground | 1:217 | instancja Menu item |
| Przycisk kontaktu | 2:394 | x 1552, y 32; 144 × 56 |
| Say hi! | 2:22 | tekst przycisku |
| Strzałka kontaktu | 2:324 | 24 × 24 |
| Logo | 2:19 | x 844, y 47; 40 × 27 |
| hero | 2:500 | x 0, y 120; 1728 × 582 |
| bottom | 2:459 | x 0, y 702; 1728 × 112 |
| Grupa scroll | 2:458 | x 32, y 32 wewnątrz bottom; 54 × 48 |
| Strzałka scroll | 2:415 | 20 × 20 |
| Tekst scroll | 2:414 | [   scroll   ] |
| Grupa lokalizacji | 2:457 | x 1533, y 32 wewnątrz bottom; 163 × 48 |
| Globus | 2:454 | 20 × 20 |
| Współrzędne | 2:419 | [   52°24′30″N — 16°56′03″E   ] |

Sekcja hero była pusta. To stan projektu, nie brakująca treść do samodzielnego uzupełnienia.

## 4. Parametry wizualne i zachowanie strony

- Tło: `#dfdfdf`.
- Główny tekst i ciemny przycisk: `#1a1a1a`.
- Wyszarzony licznik `(8)`: `#9a9a9a`.
- Tekst i strzałka w przycisku kontaktu: białe.
- Font w Figmie: Aeonik Pro, Regular i Medium.
- Pliki fontu Aeonik Pro nie zostały dostarczone. CSS ma fallback: `"Aeonik Pro", "Helvetica Neue", Helvetica, Arial, sans-serif`. Nie ma lokalnego `@font-face`.
- Górny pasek: wysokość 120 px, padding 32 px.
- Menu: About, Services, Work z licznikiem `(8)`, Playground.
- Odstęp pomiędzy pozycjami menu: 64 px.
- Menu: tekst 22 px; licznik 14 px; stałe podkreślenie etykiet.
- Logo: 40 × 27 px, wyśrodkowane poziomo; górna pozycja 47 px.
- Przycisk Say hi!: wysokość 56 px, padding 16 px / 32 px, gap 8 px, radius 2 px, tekst 16 px, ikona 24 × 24 px.
- Dolny pasek: padding 32 px, oznaczenie scroll po lewej i współrzędne po prawej.
- Ikony dolnego paska: 20 × 20 px; odstęp do tekstu 14 px; tekst 12 px / line-height 14 px.
- Układ główny: flex w kolumnie, `min-height: 100svh`; puste hero wypełnia dostępne miejsce.
- Brak efektów hover, animacji, transition, transform i smooth scroll w aktualnym kodzie strony.
- Brak osobnego wariantu mobilnego i breakpointów w obecnym CSS. Nie zakładać, że responsywność mobilna została zaprojektowana lub sprawdzona.
- Elementy menu i Say hi! są przyciskami bez przypisanych działań. Scroll jest statycznym oznaczeniem. Nie ma podstron, docelowych sekcji, formularza ani aktywnego mailto.

## 5. Zasoby graficzne

Cztery oryginalne SVG pobrano z kontekstu projektu Figma i zapisano lokalnie:

- `public/assets/logo.svg` — logo.
- `public/assets/arrow.svg` — biała strzałka ukośna w przycisku kontaktu.
- `public/assets/scroll.svg` — strzałka w dół.
- `public/assets/globe.svg` — globus.

Kod nie odwołuje się do tymczasowych adresów assetów Figma. Nie zastępować tych plików przypadkowymi ikonami ani nie używać screenshotu całego ekranu jako strony.

## 6. Historia zmian i wycofane pomysły

1. Użytkownik zapytał o dostęp do Figmy. Dostęp potwierdzono odczytem ramki `01 - home`.
2. Użytkownik zlecił zakodowanie ekranu, z zamiarem późniejszej publikacji na Vercel.
3. W repozytorium istniała wcześniejsza implementacja z dodatkowymi treściami hero, menu mobilnym, efektami hover i biblioteką Motion. Asystent początkowo ją wykorzystał.
4. Wcześniejszy tekst hero brzmiał: „Hi, I’m Marcin”, „an AI Product Designer”, „and a Digital Artist. I design intuitive digital experiences that look and work great.” Była też lista AI, UI/UX Design, Product Design, Design Systems, Websites, Branding, Graphic Design. Te treści nie pochodziły z pustego hero wskazanej ramki i zostały usunięte. Nie przywracać ich bez zlecenia.
5. Wcześniejszy kod miał link `mailto:marcin@szpak.io` i kotwice `#about`, `#services`, `#work`, `#playground`. Nie zostały potwierdzone jako wymagania użytkownika i nie występują w aktualnej implementacji.
6. Użytkownik zakwestionował animacje i polecił usunąć wcześniejszą implementację oraz napisać ekran od nowa, bez dodatków.
7. Napisano od nowa `page.tsx`, `globals.css`, `layout.tsx`; usunięto Motion, Tailwind CSS, `@tailwindcss/postcss`, `postcss.config.mjs` i stary `preview.html`.
8. Użytkownik zauważył ruszającą się na hover strzałkę scroll. W nowym kodzie efektu już nie było, ale otwarty podgląd pokazywał starą wersję. Uruchomiono aktualny build i odświeżono przeglądarkę.
9. Użytkownik zlecił publikację na Vercel. Wdrożenie wykonano i sprawdzono HTTP 200 oraz tytuł strony.
10. Użytkownik podał Coverflow jako referencję do zapamiętania na przyszłość. Link zapisano w README, bez wdrażania czegokolwiek.
11. Użytkownik poprosił o przypomnienie bibliotek. Wymieniono Coverflow oraz Motion; zaznaczono, że React, Tailwind CSS i shadcn/ui nie są odrębnymi bibliotekami animacji.

## 7. Biblioteki i referencje do animacji

### Shadcnblocks Coverflow

https://www.shadcnblocks.com/blocks/coverflow

To podana przez użytkownika baza gotowych karuzel i animacji 3D do ewentualnego wykorzystania później. Odczyt strony 3 listopada 2026 r. wskazywał ponad 41 sekcji, m.in. klasyczny coverflow, pierścienie 3D, łuki, helisy, koła oraz warianty sterowane przeciąganiem, scrollem i autoplay.

Technologie wymienione przez źródło: React, Tailwind CSS, shadcn/ui i Motion. Strona deklarowała kompatybilność z projektami React, w tym Next.js, oraz instalację przez kopiowanie komponentów lub shadcn CLI.

Przykłady nazw zapisanych w odczycie: Draggable 3D Image Ring, Arc Card Carousel, Elastic Drag Cover Flow, Scroll Pinned Cover Flow, Filterable Project Cover Flow, Orbit Cover Flow. Nie wybrano konkretnego wariantu. Nie pobrano ani nie wdrożono kodu tych komponentów. Dostępność kodu i warunki korzystania należy sprawdzić dopiero przy wyborze konkretnego bloku.

### Motion

W poprzednim kodzie był pakiet `motion` w zakresie `^12.23.24`, importy z `motion/react`, `AnimatePresence` oraz animowane otwieranie menu. W rozmowie nazwano go również biblioteką dawniej znaną jako Framer Motion. Pakiet usunięto. Nie ma zgody na jego ponowną instalację w ramach dotychczasowego zakresu.

## 8. Vercel — publikacja i konfiguracja

Potwierdzony działający adres produkcyjny przy zakończeniu wdrożenia:

https://project-5mivt.vercel.app

Nazwa projektu: `quiet-maple-orbit`.

Właściciel / scope CLI: `szpaks-projects`.

Identyfikatory zapisane w lokalnym `.vercel/project.json`:

```json
{
  "projectId": "prj_Gn8Gsoo4rVgS5nDKFn8Z3rvVO1yS",
  "orgId": "team_T7ruU3Gl6aQanu5Db26J75i1",
  "projectName": "quiet-maple-orbit"
}
```

Publikacja odbyła się bezpośrednio przez Vercel CLI, bez commita i pushu do Git:

```sh
npx --yes vercel@latest deploy --prod --yes --name quiet-maple-orbit
```

Pierwsze wdrożenie miało status READY, ale adres produkcyjny zwracał 404. Przyczyną był preset projektu Vercel ustawiony na `Other`; Vercel traktował katalog `public` jako wynik strony zamiast obsłużyć aplikację Next.js.

Dodano `vercel.json`:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "nextjs"
}
```

Następnie wykonano:

```sh
npx --yes vercel@latest deploy --prod --yes
```

Końcowe wdrożenie:

- Deployment ID: `dpl_7mbcUXZigWa4xTRUccszRVKaV3hd`.
- URL konkretnego wdrożenia: https://quiet-maple-orbit-f45exm7pk-szpaks-projects.vercel.app
- Panel wdrożenia: https://vercel.com/szpaks-projects/quiet-maple-orbit/7mbcUXZigWa4xTRUccszRVKaV3hd
- Produkcyjny alias: https://project-5mivt.vercel.app
- CLI: Vercel `65.9.0`.
- Odczyt ustawień projektu wskazywał Node.js `26.x` i katalog główny `.`.
- CLI zgłaszał `vercel_authentication` w polu deploymentProtection. Alternatywny adres `quiet-maple-orbit-szpaks-projects.vercel.app` prowadził do logowania Vercel. Produkcyjny alias `project-5mivt.vercel.app` po poprawce zwracał publiczną stronę HTTP 200, tytuł „Portfolio — AtlasLabs” i tekst „Say hi!”.

Powyższe potwierdzenia pochodzą z wdrożenia wykonanego w tym czacie 2 listopada 2026 r. Na potrzeby tego dokumentu nie wykonywano nowej publikacji ani ponownego testu dostępności online.

## 9. Uruchamianie i weryfikacja

```sh
cd /Users/marcinszpak/GitHub/quiet-maple-orbit
npm install
npm run dev
```

Typowy adres lokalny: http://127.0.0.1:3000/

Build i uruchomienie produkcyjne:

```sh
npm run build
npm start -- --hostname 127.0.0.1
```

Ostatni sprawdzony build po przepisaniu ekranu przeszedł kompilację, sprawdzanie typów i generowanie statycznej strony. Nie dodano testów jednostkowych. Nie wykonano pełnej weryfikacji mobilnej.

Wcześniejszy podgląd desktopowy został sprawdzony wizualnie. Po końcowym przepisaniu potwierdzono załadowanie nowej wersji przez odświeżenie przeglądarki i odczyt nowego tytułu / elementów strony.

Ważna obserwacja z pracy: otwarta karta może pokazywać starą wersję. Przed wnioskowaniem o aktualnych hoverach i animacjach upewnić się, że działa aktualny serwer i karta została odświeżona.

Next.js zgłaszał ostrzeżenie o wielu lockfile’ach: dodatkowy `/Users/marcinszpak/package-lock.json` powodował rozpoznanie katalogu nadrzędnego jako workspace root. Nie blokowało to builda; nie zmieniano tego ustawienia.

Przy pierwszej instalacji npm raportował 16 podatności (15 moderate, 1 high). Później usunięto część pakietów. Nie wykonano skutecznego końcowego audytu, więc nie traktować tamtej liczby jako aktualnego wyniku audytu.

## 10. Stan Git na moment przygotowania dokumentu

- Ostatni commit: `1ce5438 Initial portfolio implementation`.
- `git remote -v` nie zwrócił żadnego skonfigurowanego zdalnego repozytorium.
- Wykonane w tym czacie zmiany pozostają lokalne i niezatwierdzone w Git.
- Publikacja na Vercel nie oznacza, że kod został zapisany w nowym commicie albo wysłany na GitHub.
- Zmodyfikowane pliki obejmują `.gitignore`, README, `next-env.d.ts`, `package.json`, cztery SVG, `page.tsx`, `layout.tsx`, `globals.css`.
- `postcss.config.mjs` i `preview.html` są oznaczone jako usunięte.
- `package-lock.json` i `vercel.json` były nieśledzone.
- W katalogu jest również nieśledzony plik `Atlas Studio_ Industrial Designer’s Retreat.png`. Nie był omawiany ani używany w tym czacie; jego przeznaczenie nie zostało ustalone. Nie usuwać go ani nie włączać do strony bez polecenia.
- Niniejszy dokument jest kolejnym nowym plikiem lokalnym.

## 11. Informacje o połączeniach Figma przekazane przez użytkownika

Użytkownik przekazał konfigurację AGENTS.md opisującą trzy serwery:

| Serwer | Prefiks z instrukcji użytkownika | Zastosowanie |
| --- | --- | --- |
| figma-console | mcp__figma-console__* | wykonywanie JS, tworzenie i modyfikowanie węzłów |
| figma-developer-mcp | mcp__figma-developer-mcp__* | odczyt pliku i pobieranie obrazów przez REST |
| figma-desktop-bridge | mcp__figma-desktop-bridge__* | screenshoty, metadane, Code Connect |

Według przekazanych instrukcji:

- Skille Figma znajdują się w `~/.Codex/figma-skills/`.
- Opisane w nich `use_figma` należy w tym zestawie narzędzi mapować na `figma-console` / `figma_execute`, z JavaScriptem w parametrze `code`.
- Reguły `figma-use` obowiązują również przy `figma_execute`.
- Kod: zwykły JS z top-level `await` i `return`, bez opakowania w async IIFE.
- Wyniki przez `return`, nie `console.log` ani `figma.notify`.
- Zwracać ID wszystkich utworzonych / zmodyfikowanych węzłów.
- Kolory w zakresie 0–1.
- Ładować font przed edycją tekstu przez `figma.loadFontAsync`.
- Zmiana strony przez `await figma.setCurrentPageAsync(page)`.
- `layoutSizingHorizontal/Vertical = 'FILL'` ustawiać po `parent.appendChild(child)`.
- Po błędzie zatrzymać się, odczytać komunikat, poprawić kod i dopiero ponowić.
- Desktop bridge i wykonywanie JS wymagają działającej aplikacji Figma Desktop oraz otwartego pluginu Codex.
- Wskazane skille: figma-use, figma-generate-design, figma-implement-design, figma-code-connect, figma-create-new-file, figma-generate-library, figma-align-table-columns.

To konfiguracja przekazana w czacie, a nie potwierdzenie, że te same narzędzia są dostępne w Claude Code. W praktyce odczyt ekranu wykonano tu oficjalnymi narzędziami Figma MCP: create_session, get_metadata i get_design_context. Nie edytowano projektu Figma.

## 12. Co nie zostało jeszcze ustalone

- Zawartość hero i kolejnych sekcji.
- Docelowe działania menu, przycisku kontaktu i oznaczenia scroll.
- Wersja mobilna.
- Dostarczenie plików Aeonik Pro.
- Wybór konkretnego Coverflow lub jakichkolwiek innych animacji.
- Zdalne repozytorium GitHub i proces automatycznej publikacji po pushu.

Nie uzupełniać tych punktów samodzielnie. Następny zakres prac ma wynikać z kolejnego polecenia użytkownika.
