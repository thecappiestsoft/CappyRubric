# CappyRubric – kryteria i szybkie ocenianie prac

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappyRubric na CappySoft.pl](https://cappysoft.pl/2026/12/25/cappyrubric/)

**Aplikacja: https://app.cappysoft.pl/CappyRubric/**

Narzędzie dla nauczyciela. Wybierasz rubrykę, klikasz poziomy, a punkty, procent i ocena liczą się same. Każda osoba może dostać kartkę z kryteriami i komentarzem.

Otwórz `index.html` w przeglądarce. Nie trzeba niczego instalować ani zakładać konta. Aplikacja działa po polsku i po angielsku.

## Co jest w środku

- **Rubryki:** siedem gotowych (rozprawka, opowiadanie, prezentacja, doświadczenie, projekt programistyczny, plakat, ocena całościowa) i edytor: wagi, poziomy, opisy, komentarze. Rubryki można zapisać do pliku i dać innym.
- **Ocenianie:** lista osób ze stanem pracy, wynik na żywo, komentarz do zmiany przy każdej pracy, dopisek, dodatkowe punkty. Całość da się obsłużyć klawiaturą.
- **Poprawa:** pierwsza wersja zostaje zapamiętana i widać ją obok nowej.
- **Skala:** własne progi, plusy i minusy. Po zmianie wszystkie oceny przeliczają się same.
- **Klasa:** średnia na kryterium, tabela kolorów (niebiesko-pomarańczowa, z liczbami), osoby poniżej połowy punktów, CSV.
- **Kartki:** informacja zwrotna do wydruku albo skopiowania oraz karta samooceny.
- **Rzutnik:** same kryteria, bez prac i ocen.

Klawiatura: cyfra – poziom, strzałki – kryterium, Enter – następna osoba, K – komentarz, Esc – wyjście z komentarza, Ctrl+Z – cofnij.

## Dane uczniów

Prace i oceny zostają w przeglądarce na tym komputerze. Nic nie jest wysyłane. Na inny komputer dane przenosi się plikiem, który można zabezpieczyć hasłem (AES-GCM). „Sesja tymczasowa” nie zostawia niczego po zamknięciu karty.

Lista klasy (format `KapiRoster`) jest wspólna dla narzędzi Kapi otwieranych pod tym samym adresem.

## Testy

    node tools/test.js
    node tools/przegladarka.js

Drugi wymaga Chrome. `node tools/ogladanie.js` zapisuje zrzuty ekranów w `tools/out`.

Licencja MIT. © 2026 [CappySoft.pl](https://cappysoft.pl/)

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappyRubric/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop): podnieś wersję w `desktop/package.json`, scal zmianę i dodaj tag z tym samym numerem, np. `v1.0.1`. Paczki trafią do szkicu wydania.
