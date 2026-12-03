// The scene and its question stay together so that each answer has an explicit context.
const source = 'https://wetten.overheid.nl/BWBR0004825/2026-07-01/#HoofdstukII_Paragraaf24_Artikel';
export const MANEUVER_SOURCES = Object.fromEntries([54, 55].map(article => [
  'm' + article, {
    title: 'RVV 1990 · artikel ' + article, url: source + article, publisher: 'Overheid.nl',
    reviewed: '2026-12-03', effective: '2026-07-01',
    note: article === 54 ? 'Het overige verkeer laten voorgaan tijdens een bijzondere manoeuvre.' : 'Richting aangeven met een personenauto, onder meer bij wegrijden en wisselen van rijstrook.'
  }
]));

const cases = [
  ['vak', 'Parkeervak', 'Je staat langs de stoep en wilt wegrijden. Naast je rijdt een fietser.', 'Wie gaat eerst?', 'De fietser naast je', 'Jij, als je richting aangeeft', 'Wie het eerst beweegt', 'Wacht tot de fietser voorbij is. Bij wegrijden laat je het overige verkeer voorgaan.', 54],
  ['sein', 'Parkeerstrook', 'Je wilt met je auto vanaf de rechterkant de rijbaan oprijden. Je hebt gekeken en de weg is vrij.', 'Hoe laat je zien wat je gaat doen?', 'Met je linker richtingaanwijzer', 'Met beide alarmlichten', 'Met een kort remsignaal', 'Bij het wegrijden geef je richting aan. Hier verplaats je je naar links.', 55],
  ['wacht', 'Langs de stoep', 'Je hebt je richtingaanwijzer aangezet. Een naderende bestelbus zou voor jou moeten remmen.', 'Kun je nu wegrijden?', 'Wacht tot de bus voorbij is', 'Rijd zodra je lampje tweemaal knippert', 'Rijd omdat de bus je kan zien', 'Het teken vertelt wat je van plan bent. De bus moet ongehinderd kunnen doorrijden.', 54],
  ['vrij', 'Na de fietser', 'De fietser is voorbij. Je geeft richting aan, kijkt opnieuw en hebt alle ruimte om veilig weg te rijden.', 'Wat past bij dit moment?', 'Gecontroleerd wegrijden', 'Wachten op een gebaar van de fietser', 'Eerst beide alarmlichten aanzetten', 'Je hebt het andere verkeer laten voorgaan. Nu het vrij is kun je de manoeuvre uitvoeren.', 54],
  ['uitrit', 'Vanaf de oprit', 'Je rijdt vanaf een herkenbare uitrit naar de straat. Op de stoep loopt iemand voor je uitrit langs.', 'Wie laat je voorgaan?', 'De voetganger op de stoep', 'Alleen bestuurders op de straat', 'Alleen verkeer van rechts', 'Bij het verlaten van een uitrit geldt de regel ook voor voetgangers die jouw pad kruisen.', 54],
  ['inrit', 'Naar de garage', 'Je wilt vanaf de straat een inrit inrijden. Een fietser kruist de ingang op een fietspad.', 'Wat doe je?', 'De fietser laten passeren', 'Over het fietspad alvast de inrit inrijden', 'Doorgaan omdat je de weg verlaat', 'Ook bij het inrijden van een inrit laat je het overige verkeer voorgaan.', 54],
  ['links', 'Einde van de uitrit', 'Je komt uit een uitrit. Van links nadert een auto op de weg die je wilt oprijden.', 'Welke regel bepaalt de volgorde?', 'Uit de uitrit laat je de auto voorgaan', 'De auto moet wachten omdat jij van rechts komt', 'De breedste weg gaat altijd voor', 'De uitrit bepaalt hier wat je doet. De naderende auto komt wel van links, maar jij voert de bijzondere manoeuvre uit.', 54],
  ['twee', 'Stoep en fietspad', 'Bij je uitrit is de voetganger net voorbij. Daarachter nadert nog een fietser die rechtdoor rijdt.', 'Wanneer kun je de uitrit verlaten?', 'Als ook de fietser vrij kan passeren', 'Direct nadat de voetganger voorbij is', 'Zodra je voorwielen op het fietspad staan', 'Kijk naar het hele traject. De doorgang op de stoep zegt nog niets over de ruimte op het fietspad.', 54],
  ['achter', 'Uit een parkeervak', 'Terwijl je achteruit uit een vak rijdt, loopt er iemand achter je auto langs.', 'Wat doe je nu?', 'Stoppen en de voetganger laten passeren', 'Doorrollen met alarmlichten aan', 'Claxonneren en verder rijden', 'Bij achteruitrijden laat je ook voetgangers voorgaan. Hervat pas wanneer je ruimte hebt.', 54],
  ['zicht', 'Naast een bestelbus', 'Een geparkeerde bus belemmert je zicht. Je wilt achteruitrijden en kunt nog niet vaststellen of de ruimte achter je vrij is.', 'Wat is een veilige keuze?', 'Blijven staan en eerst zicht krijgen', 'Vertrouwen op het uitblijven van een claxon', 'Direct achteruitrijden met de ramen open', 'Zorg dat je kunt beoordelen of iemand achter je langs komt voordat je de manoeuvre uitvoert.', 54],
  ['keren', 'Keerpunt', 'Op een weg waar keren is toegestaan wil je omdraaien. Een motorrijder nadert van achteren.', 'Wie gaat eerst?', 'De motorrijder', 'Jij zodra je naar links stuurt', 'Wie het langzaamst rijdt', 'Ook verkeer achter je telt mee wanneer je keert. Begin pas als de motorrijder ongehinderd kan passeren.', 54],
  ['tegen', 'Tegenligger bij het keren', 'Je wilt keren op een plek waar dat mag. Een tegenligger kan alleen langs als jij nog even wacht.', 'Wat doe je?', 'De tegenligger laten passeren', 'Beginnen omdat je al richting aangeeft', 'Dwars gaan staan zodat de ander stopt', 'Keren is een bijzondere manoeuvre. Kies een moment waarop je ook tegemoetkomend verkeer vrij laat.', 54],
  ['invoeg', 'Invoegstrook', 'Je wilt de doorgaande rijbaan op. Een vrachtwagen rijdt precies naast je.', 'Wie mag zijn weg vervolgen?', 'De vrachtwagen op de doorgaande rijbaan', 'Jij omdat je strook ophoudt', 'Wie het eerst richting aangeeft', 'Bij invoegen laat je verkeer op de doorgaande rijbaan voorgaan. Zoek een passende opening.', 54],
  ['gat', 'Een opening in het verkeer', 'Je rijdt op een invoegstrook. Je geeft richting aan en hebt na controle voldoende ruimte om zonder hinder in te voegen.', 'Wat kun je doen?', 'Invoegen terwijl je de ruimte blijft controleren', 'Alleen invoegen na een lichtsignaal van achteren', 'Verplicht wachten tot het einde van de invoegstrook', 'Je kunt de beschikbare opening gebruiken wanneer je het overige verkeer laat voorgaan.', 54],
  ['uitvoeg', 'Naar de afrit', 'Naast je rijdt een auto op de uitrijstrook. Je wilt vanaf de doorgaande rijbaan die strook op.', 'Wat doe je?', 'De auto op de uitrijstrook laten voorgaan', 'Direct voor de auto uitvoegen', 'Eerst half over de streep gaan rijden', 'Ook de verplaatsing naar de uitrijstrook is een bijzondere manoeuvre.', 54],
  ['afritsein', 'Rechts uitvoegen', 'De uitrijstrook rechts is vrij. Je wilt de doorgaande rijbaan verlaten.', 'Welk teken geef je?', 'Richting naar rechts', 'Een kort lichtsignaal', 'Geen teken bij een vrije strook', 'Bij het verlaten van de doorgaande rijbaan maak je jouw bedoeling met de richtingaanwijzer duidelijk.', 55],
  ['wissel', 'Naast een motor', 'Je wilt naar de linkerrijstrook. Net naast je rijdt een motor op die strook.', 'Wat is je eerstvolgende keuze?', 'Op je strook blijven en de motor laten passeren', 'Direct wisselen omdat je sneller wilt', 'De motor met je richtingaanwijzer laten wijken', 'Je wisselt pas wanneer het verkeer op de andere strook vrij kan doorgaan.', 54],
  ['rechts', 'Terug naar rechts', 'Na het inhalen wil je terug naar rechts. De bestuurder rechts zou meteen moeten remmen als je nu teruggaat.', 'Is er genoeg ruimte?', 'Nee, wacht op voldoende ruimte', 'Ja, want rechts rijden heeft voorrang', 'Ja, als je maar richting aangeeft', 'Teruggaan naar rechts is opnieuw een rijstrookwissel. Laat voldoende ruimte voor het voertuig rechts.', 54],
  ['spiegel', 'Bij de rijstrookstreep', 'Je wilt naar links. Na het kijken zie je dat een auto op die strook snel dichterbij komt.', 'Waar let je op voordat je wisselt?', 'Of die auto ongehinderd kan doorrijden', 'Alleen of de strook naast je nu leeg is', 'Alleen of de ander jouw knipperlicht ziet', 'Beoordeel ook hoe snel de ruimte verandert. De strook moet vrij genoeg blijven voor de hele beweging.', 54],
  ['wisselsein', 'Vrije linkerstrook', 'Je rijdt in een personenauto en wilt op een lege weg naar de linkerrijstrook wisselen.', 'Hoe kondig je de wissel aan?', 'Met je linker richtingaanwijzer', 'Alleen met een teken als er iemand achter je rijdt', 'Door even de alarmlichten aan te zetten', 'Richting aangeven hoort bij de rijstrookwissel, ook wanneer de rijstrook vrij is.', 55],
  ['achterin', 'Achteruit inparkeren', 'Je wilt achteruit een parkeervak in. Een fietser rijdt langs de ruimte die je nodig hebt.', 'Wat doe je met het inparkeren?', 'Wachten tot de fietser vrij is', 'Beginnen zodra je achteruitrijlicht brandt', 'Direct sturen en de fietser laten uitwijken', 'Achteruit inparkeren vraagt ruimte voor de hele auto. Laat de fietser eerst passeren.', 54],
  ['vrijekeer', 'Vrij keerpunt', 'Keren is hier toegestaan. Je hebt in beide richtingen gekeken en kunt volledig keren zonder ander verkeer te hinderen.', 'Kun je beginnen?', 'Ja, blijf tijdens het keren rondom kijken', 'Alleen na toestemming van een andere bestuurder', 'Alleen door eerst alarmlichten te gebruiken', 'De weg is vrij voor de manoeuvre. Blijf tijdens het keren controleren of dat zo blijft.', 54],
  ['seinop', 'De snelweg op', 'De doorgaande rijbaan ligt links van je invoegstrook. Je wilt naar die rijbaan.', 'Welk teken hoort hierbij?', 'Richting aangeven naar links', 'Rechts aangeven omdat je van rechts komt', 'Alleen remlichten gebruiken', 'Je geeft met je richtingaanwijzer aan dat je de doorgaande rijbaan wilt oprijden.', 55],
  ['blijven', 'Op de doorgaande rijbaan', 'Jij rijdt rechtdoor op dezelfde strook. Een auto op de invoegstrook wil jouw strook op.', 'Wie voert de bijzondere manoeuvre uit?', 'De invoegende bestuurder', 'Jij omdat je de invoegstrook passeert', 'Jullie allebei door naast elkaar te rijden', 'De andere bestuurder verplaatst zich naar de doorgaande rijbaan en moet het overige verkeer laten voorgaan.', 54]
];
export const MANEUVER_QUESTIONS = Object.fromEntries(cases.map(([id, location, context, prompt, answer, wrong1, wrong2, explanation, article]) =>
  [id, { location, context, prompt, answer, wrong: [wrong1, wrong2], explanation, sourceIds: ['m' + article] }]
));

export const MANEUVER_CHAPTERS = [
  ['Vanaf de stoeprand', 'Wegrijden en uitritten herkennen.', 'blue'],
  ['Kijk rondom', 'Achteruitrijden, parkeren en keren.', 'mint'],
  ['Tussen de stroken', 'Ruimte kiezen bij invoegen en wisselen.', 'violet'],
  ['Alles komt samen', 'Herken het juiste moment voor elke manoeuvre.', 'gold']
].map(([name, description, color]) => ({ name, description, color }));

const stages = [
 ['Vanuit het vak','vak sein wacht vrij uitrit'], ['Wie kruist je pad?','uitrit inrit twee links vak'],
 ['Teken en ruimte','sein wacht vrij links inrit'], ['De vrije doorgang','inrit twee uitrit vrij achter'],
 ['Vlotte start','links vak sein wacht twee'], ['Een stap achteruit','achter zicht achterin tegen keren'],
 ['Draaien op straat','keren tegen vrijekeer zicht wacht'], ['Rond het parkeervak','achterin achter uitrit inrit vrij'],
 ['Wanneer kan het wel?','vrij vrijekeer zicht achter twee'], ['De Parkeermeester','achter zicht vak sein twee achterin tegen vrijekeer'],
 ['De rijbaan op','invoeg gat seinop blijven wissel'], ['Naar de afrit','uitvoeg afritsein rechts spiegel invoeg'],
 ['Naast je auto','wissel rechts spiegel wisselsein gat'], ['Tijd voor een teken','seinop wisselsein afritsein wacht wissel'],
 ['De strokenproef','blijven uitvoeg gat spiegel rechts'], ['Van oprit tot afrit','links sein invoeg afritsein uitvoeg'],
 ['Kies het moment','vrijekeer gat achterin inrit rechts'], ['Lees de beweging','blijven keren spiegel tegen twee'],
 ['Laatste rit','uitrit seinop achter gat wisselsein wacht'], ['De Manoeuvremeester','vak achterin inrit vrijekeer invoeg afritsein uitvoeg spiegel rechts blijven']
];
export const MANEUVER_LEVELS = stages.map(([name, sequence], index) => {
 const number = index + 1, codes = sequence.split(' ');
 const mode = number === 20 ? 'boss' : number === 10 ? 'miniboss' : [5,15].includes(number) ? 'timed' : 'maneuver';
 const boss = mode === 'boss' || mode === 'miniboss';
 return { id: 80 + number, number, worldId: 'maneuvers', chapter: Math.floor(index / 5), name, codes, count: codes.length, mode, boss, pass: boss ? .8 : .6, seconds: mode === 'timed' ? 25 : null };
});
