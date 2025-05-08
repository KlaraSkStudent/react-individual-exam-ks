# Val av bibliotek

Utöver detta så beskriver du i din README.md-fil, hur dessa hookar/bibliotek fungerar, samt varför du tycker att de passar just din applikation.

Inom projektet har följande bibliotek använts: Google Materials, Uuid, Motion, Swiper och React-barcode. Nedan följer en redogörelse för urval och för den grundläggande funktionaliteten.

## UUID

UUID står för Universally Unique IDentifiers. Ett UUID består av en unik kombination av 28 tecken. Detta gör dem lämpliga att användas för keys, id:n eller annat i koden som behöver vara specifikt för ett visst element eller liknande.

I projektet har UUID använts för att skapa biljett-id:n. Eftersom varje biljett-id ska bestå av fem tecken där bokstäver visas i versaler har vissa justeringar av UUID:t genomförts. I mappen utils ligger funktionen convertUuidTo5 som genererar ett UUID. Det genererade id:t innehåller ett antal bindestreck, men genom att kapa ned id:t till de 5 första tecknen syns detta aldrig i koden. För att uppnå önskad formatering används därefter toUpperCase().

## React-barcode

Namnet beskriver ganska exakt vad det här biblioteket gör. Det skapar upp streckkoder till React-applikationer. React-barcode är baserat på JsBarcode som har stöd för flera olika typer av streckkoder. Anledningen till att valet föll på det här biblioteket var dess enkelhet. React-barcode genererar en streckkod till varje biljett utan att behöva djupdyka i olika typer av streckkoder eller format.

Biblioteket används alltså i komponenten Ticket. Där skapas en <Barcode /> som kräver ett value för att renderas. Min tolkning är att value ligger till grund för att skapa själva streckkoden och om value är unikt blir streckkoden unik. För att skapa unika streckkoder för varje biljett används biljettens UUID. Som standard är value synligt i UI:t. Genom att sätta displayValue till false och istället lägga till ett eget span-element kunde kunde streckkodens text stylas friare än om value har visats i defaultversion.

## Swiper

Swiper är ett bibliotek som ger möjlighet till att med hjälp av touch byta mellan olika vyer. Biblioteket är byggt för att fungera med moderna webbläsare och fungerar, enligt caniuse.com, sämre i till exempel Internet Explorer och liknande . För det här projektet fanns inget krav om ett brett stöd för samtliga webbläsare. Det är dessutom ett bibliotek med många olika funktioner utan alltför svår dokumentation. Under gruppprojektet använde vår grupp Swiper, men i det projektet jobbade jag främst med andra delar än videon. Därför blev det här projektet ett bra tillfälle att få testa hur biblioteket fungerade och vilka olika tillägg som finns.

Till en början testade jag att använda Swiper för navigationen, men jag hade svårt att få det att fungera tillsammans med routingen. Under introduktionen till uppgiften fick vi tips om att den svåraste delen kunde bli att arbeta med stores och att få till order och tickets med sittplatser i rätt följd osv. Därför valde jag tidigt under arbetets gång att göra en enklare lösning kring navigationen och istället fokusera på flödet från order till färdig biljett. När köpflödet väl var på plats och navigationen hade en annan lösning (återkommer till den längre ned) fanns tid över för att implementera Swiper på TicketsPage. Figmaskissen antydde dessutom att biljetterna skulle kunna swipas, även om det var godkänt att lägga biljetterna en efter en istället.

### Såhär fungerar Swiper på TicketsPage:

Från useTicketsStore kommer en array av objekt. Varje objekt är ett event som i sin tur kan bestå av en eller flera biljetter. För varje event skapas en lista som innehåller en rubrik med orderdatum och bokningsnummer samt en Swiper. Swipern är själva behållaren för alla vyer som ska kunna swipas, alltså alla swiperSlides.

Själva Swipern kan ges olika inställningar. Till exempel finns möjlighet att lägga till visualisering för vilken sida användaren befinner sig på med hjälp av Pagination. Navigation kan användas för att lägga till pilar etc. Dessa funktioner kallas moduler. I det här projektet har modulen EffectCards använts ihop med effekten cards som gör att vyerna staplas ovanpå varandra i en trave. grabCursor="true" gör att muspekaren blir till en hand när användaren hovrar över Swipern.

Swipern består sedan av en swiperSlide för varje biljett i eventet. Eftersom cards-modulen kom med snygga defaultinställningar har jag inte behövt göra några ändringar. Möjlighet finns annars att till exempel justera mellanrum mellan swiperSlides, ställa in storlekar osv. I det här projektet har jag endast lagt till en key för varje swiperSlide, eftersom de representerar listinnehåll.
