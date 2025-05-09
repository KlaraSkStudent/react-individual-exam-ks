# Val av bibliotek

Inom projektet har följande bibliotek använts: Google Materials, Uuid, Motion, Swiper och React-barcode. Nedan följer en redogörelse för urval och för grundläggande funktionalitet.

## UUID

UUID står för Universally Unique IDentifiers. Ett UUID består av en unik kombination av 28 tecken. Detta gör dem lämpliga att användas för keys, id:n eller annat i koden som behöver vara specifikt för ett visst element.

I projektet har UUID använts för att skapa biljett-id:n. Eftersom varje biljett-id ska bestå av fem tecken med bokstäver i versaler har id:t justerats efter generering. I mappen utils ligger funktionen convertUuidTo5 som genererar ett UUID. Det genererade id:t innehåller ett antal bindestreck, men genom att kapa ned id:t till de 5 första tecknen syns detta aldrig i koden. Därefter konverteras bokstäverna till versaler genom toUpperCase().

## React-barcode

Namnet beskriver ganska exakt vad det här biblioteket gör. Det skapar upp streckkoder till React-applikationer. React-barcode är baserat på JsBarcode som har stöd för flera olika typer av streckkoder. Anledningen till att valet föll på det här biblioteket var dess enkelhet. React-barcode genererar en streckkod för varje biljett utan att behöva djupdyka i olika typer av streckkoder eller format.

Biblioteket används alltså i komponenten Ticket. Där skapas en <Barcode /> som kräver ett value för att renderas. Min tolkning är att value ligger till grund för att skapa själva streckkoden och om value är unikt blir streckkoden unik. För att skapa unika streckkoder för varje biljett används biljettens UUID. Som standard är value synligt i UI:t. Genom att sätta displayValue till false och istället lägga till ett eget span-element kunde streckkodens text stylas mer fritt än om value har visats i sin defaultversion.

## Swiper

Swiper är ett bibliotek som ger möjlighet till att med hjälp av touch växla mellan olika vyer. Biblioteket är byggt för att fungera med moderna webbläsare och fungerar, enligt caniuse.com, sämre i till exempel Internet Explorer och liknande . För det här projektet fanns inget krav om ett brett stöd för samtliga webbläsare. Det är dessutom ett bibliotek med många olika funktioner utan alltför svårbegriplig dokumentation. Under gruppprojektet använde vi Swiper, men i det projektet jobbade jag främst med andra delar än trailerfunktionaliteten. Därför blev det här projektet ett bra tillfälle att få testa hur biblioteket fungerade och vilka olika tillägg som finns.

Till en början provade jag att använda Swiper för navigationen, men jag hade svårt att få det att fungera tillsammans med routingen. Under introduktionen till uppgiften fick vi tips om att den svåraste delen kunde bli att arbeta med stores och att få till order och tickets med sittplatser i rätt följd. Därför valde jag tidigt under arbetets gång att göra en enklare lösning kring navigationen och istället fokusera på flödet från order till färdig biljett. När köpflödet väl var på plats och navigationen hade en annan lösning (återkommer till den längre ned) fanns tid över för att implementera Swiper på TicketsPage. Figmaskissen antydde dessutom att biljetterna skulle kunna swipas, även om det var ok att lägga biljetterna en efter en istället.

### Såhär fungerar Swiper på TicketsPage:

Från useTicketsStore kommer en array av objekt. Varje objekt är ett event som i sin tur kan bestå av en eller flera biljetter. För varje event skapas en lista som innehåller en rubrik med orderdatum och bokningsnummer samt en Swiper. Swipern är själva behållaren för alla vyer som ska kunna swipas, alltså alla swiperSlides.

Själva Swipern kan ges olika inställningar. Till exempel finns möjlighet att lägga till visualisering för vilken sida användaren befinner sig på med hjälp av Pagination. Navigation kan användas för att lägga till pilar etc. Dessa funktioner kallas moduler. I det här projektet har modulen EffectCards använts ihop med effekten cards som gör att vyerna staplas ovanpå varandra i en trave. grabCursor="true" gör att muspekaren omvandlas till en hand när användaren hovrar över Swipern.

Swipern består sedan av en swiperSlide för varje biljett i eventet. Eftersom cards-modulen kom med snygga defaultinställningar har jag inte behövt göra några ändringar. Möjlighet finns annars att till exempel justera mellanrum mellan swiperSlides, ställa in storlekar osv. I det här projektet har jag endast lagt till en vanlig key för varje swiperSlide, eftersom de är en del av en lista.

## Material UI

Material UI (MUI) är en stor samling av UI-komponenter, med allt från toggle-knappar till formulär. Jag har endast utforskat en bråkdel av innehållet, men upplever att det finns många komponenter som är enkla att implementera och att de smälter in snyggt i befintlig design. Eftersom komponenterna innehåller viss animering levandegörs innehållet på ett proffsigt sätt.

Som nämnts ovan valde jag att implementera en annan lösning för navigationen än en Swiper. Valet föll på en BottomNavigation från MUI. BottomNavigation rekommenderas för tre till fem menyalternativ, vilket passade för projektet. Figmaskissen innehöll tre menyval att swipa mellan. Jag valde att lägga till biljettsidan i menyn för att användaren snabbt ska kunna komma åt aktuella biljetter.

Liksom för Swipern är BottomNavigation själva behållaren. Varje menyval representeras sedan av en BottomNavigationAction. För att justera färgerna till projektets färgskala omsluts BottomNavigation av en ThemeProvider som sätter en egen färgpalett på menyn. Css:en kan även regleras genom egenskapen sx, vilket här har använts för att styra typsnittet.

När användaren växlar url markeras det kopplade menyvalet med den sekundära färgen. Detta styrs av statevariabeln value som uppdateras i funktionen handleChange. Det första menyvalet har 0, det andra 1 osv. Själva växlingen sker med hjälp av en useNavigate-hook.

Inuti menyn används även en annan MUI-komponent, kallad Badge. Den används för att visa antal produkter i varukorgen samt för att visa att det finns köpta biljetter. En Badge döljs automatiskt när dess värde är noll, vilket gör den passande för aviseringar. Den placeras ihop med dess barn, i det här fallet varukorgen och biljettikonen. Innehållet styrs av badgeContent.

MUI kan även användas för grundläggande funktioner, som till exempel att importera ikoner från Googles bibliotek. När MUI redan var installerat i och med navigationen var det smidigt att fortsätta använda för att lägga till ikoner. Som till exempel förstoringsglaset i sökrutan, papperskorgen i TicketsCounter, eller scrollknappen på TicketsPage. Medveten om att scrollknappen ligger och bråkar utanför layouten om man tittar i "helskärmsläge", men den håller sig i alla fall innanför ramarna mellan 375-500px.

Komponenten Skeleton används på EventsPage och SingleEventsPage. Det är en placeholderkomponent som signalerar till användaren att innehållet laddas. För att kunna testa hur den fungerar har jag lagt in en timer i hooken useFetch. Jag lät timern ligga kvar för visa hur den fungerar. Om appen skulle använts "på riktigt" hade jag tagit bort timern.

Ett Skeleton kan användas separat eller grupperat med hjälp av en Stack. Varje Skeleton kan stylas för att visualisera vilken typ av innehåll som kommer att dyka upp på sidan. I dokumentationen för MUI står det att Skeletons ger användaren känslan av att saker håller på att hända och minskar frustration över laddtider. De länkar till en intressant artikel om hur spinners och liknande klassiska laddvisualiseringar kan ge ökad irritation. Det kan bli som att titta på en klocka som tickar, där tiden tycks gå långsammare. Därför tyckte jag att den här lösningen lät intressant att testa istället. Nu behövs den egentligen inte eftersom det går så snabbt att ladda API:t, men det var kul att testa.

## Motion

Biblioteket Motion levererar animationer av olika slag. I det här projektet används Motion på startsidan samt i sökfältet. En Motion kan slås ihop med en vanlig html-tagg, som till exempel på startsidan där motion läggs på img-taggar som är delar av logotypen. Varje logo-del animeras sedan med egenskapen animate. Initial lägger till ett utgångsläge för animationen. På startsidan innebär det att bilden går från genomskinlig och storlek 0 till att växa fram. Hur de växer styrs av inställningarna i transition. Till exempel att de ska loopa och hur lång varje loop ska vara. För att ge mer liv åt animation har vissa delar en fördröjning, vilket gör att animationen ser mindre statisk ut.

I SearchForm kompletteras motion med AnimatePresence. AnimatePresence håller koll på när dess barn tas bort. Genom att lägga innehåll inuti AnimatePresence kan egenskapen exit användas. Innan barnet tas bort körs exit-animationen. Statevariabeln isVisible blir som en av- och påknapp för att hålla koll på när listan med sökresultat ska visas. För att AnimatePresence ska fungera behövs en key. Med hjälp av key:n håller AnimatePresence koll på och om just det elementet finns med i Reacts komponentträd just nu.
