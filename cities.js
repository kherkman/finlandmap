// cities.js
// Tämä tiedosto määrittelee kaupungit globaaliin muuttujaan.
// Sisältää nyt myös info-kentän popup-ikkunaa varten.

const CITIES_GEO = [
    
    { 
        name: "Turku", 
        lat: 60.4518, lon: 22.2666, 
        info: "Suomen vanhin kaupunki ja entinen pääkaupunki. Aurajoen varrella sijaitseva Turku on tunnettu Turun linnasta, tuomiokirkosta ja saaristostaan." 
    },
    { 
        name: "Tampere", 
        lat: 61.4978, lon: 23.7610, 
        info: "Pohjoismaiden suurin sisämaakaupunki. Sijaitsee Näsijärven ja Pyhäjärven välisellä kannaksella. Tunnetaan teollisuushistoriastaan, Särkänniemestä ja mustasta makkarasta." 
    },
    { 
        name: "Oulu", 
        lat: 65.0121, lon: 25.4651, 
        info: "Pohjois-Suomen vanhin ja väkiluvultaan suurin kaupunki. Oulu tunnetaan teknologiakaupunkina sekä Rotuaarin kävelykadusta ja Toripolliisi-patsaasta." 
    },
    { 
        name: "Rovaniemi", 
        lat: 66.5039, lon: 25.7294, 
        info: "Lapin maakuntakeskus ja Joulupukin virallinen kotikaupunki. Sijaitsee napapiirin tuntumassa Kemijoen ja Ounasjoen yhtymäkohdassa." 
    },
    { 
        name: "Kuopio", 
        lat: 62.8926, lon: 27.6782, 
        info: "Pohjois-Savon keskus, joka sijaitsee Kallaveden rannalla. Kuuluisia maamerkkejä ovat Puijon torni ja tori, josta saa kalakukkoja." 
    },
    { 
        name: "Jyväskylä", 
        lat: 62.2426, lon: 25.7473, 
        info: "Keski-Suomen maakuntakeskus ja merkittävä opiskelijakaupunki. Tunnetaan Alvar Aallon arkkitehtuurista ja Suomen MM-rallista." 
    },
    { 
        name: "Lahti", 
        lat: 60.9827, lon: 25.6615, 
        info: "Päijät-Hämeen maakuntakeskus Vesijärven etelärannalla. Tunnetaan talviurheilukaupunkina ja Salpausselän kisoista." 
    },
    { 
        name: "Pori", 
        lat: 61.4851, lon: 21.7974, 
        info: "Satakunnan maakuntakeskus Kokemäenjoen suulla. Pori Jazz -festivaali ja Yyterin hiekkarannat ovat kaupungin tunnetuimpia vetonauloja." 
    },
    { 
        name: "Vaasa", 
        lat: 63.0951, lon: 21.6165, 
        info: "Pohjanmaan maakuntakeskus ja merkittävä energiateknologian keskittymä. Kaksikielinen kaupunki, jolla on vahvat yhteydet mereen ja Ruotsiin." 
    },
    { 
        name: "Joensuu", 
        lat: 62.6010, lon: 29.7636, 
        info: "Pohjois-Karjalan maakuntakeskus Pielisjoen suulla. Eloisa opiskelijakaupunki, joka tunnetaan Ilosaarirockista." 
    },
    { 
        name: "Lappeenranta", 
        lat: 61.0587, lon: 28.1887, 
        info: "Etelä-Karjalan keskus Saimaan rannalla. Tunnetaan linnoituksesta, satamasta ja kesäisistä hiekkalinnoistaan." 
    },
    { 
        name: "Hämeenlinna", 
        lat: 60.9959, lon: 24.4643, 
        info: "Kanta-Hämeen keskus ja Suomen vanhin sisämaakaupunki. Kuuluisa keskiaikaisesta Hämeen linnasta ja Jean Sibeliuksen syntymäkaupunkina." 
    },
    { 
        name: "Seinäjoki", 
        lat: 62.7877, lon: 22.8434, 
        info: "Etelä-Pohjanmaan keskus, joka tunnetaan yrittäjähenkisyydestään. Kesätapahtumia ovat Tangomarkkinat, Provinssi ja Vauhtiajot." 
    },
    { 
        name: "Mikkeli", 
        lat: 61.6886, lon: 27.2723, 
        info: "Etelä-Savon maakuntakeskus Saimaan rannalla. Mikkeli tunnetaan sotahistoriastaan päämajakaupunkina." 
    },
    { 
        name: "Kokkola", 
        lat: 63.8385, lon: 23.1307, 
        info: "Keski-Pohjanmaan maakuntakeskus. Vanha kaupunki Neristan puutaloineen on yksi Suomen laajimmista historiallisista puukaupunkialueista." 
    },
    { 
        name: "Kajaani", 
        lat: 64.2273, lon: 27.7285, 
        info: "Kainuun maakuntakeskus Oulujärven itäpuolella. Kaupungin historiaan liittyy vahvasti Kajaanin linna ja tervanpoltto." 
    },
    { 
        name: "Maarianhamina", 
        lat: 60.0970, lon: 19.9348, 
        info: "Ahvenanmaan ainoa kaupunki ja itsehallintoalueen keskus. Merenkulkukaupunki, joka tunnetaan purjelaiva Pommernista." 
    },
    { 
        name: "Kouvola", 
        lat: 60.8679, lon: 26.7042, 
        info: "Kymenlaakson keskus ja merkittävä rautatiekaupunki. Tunnetaan Tykkimäen huvipuistosta ja Repoveden kansallispuiston läheisyydestä." 
    },
    {
        name: "Vantaa",
        lat: 60.2934, lon: 25.0378,
        info: "Osa pääkaupunkiseutua ja Helsinki-Vantaan lentoaseman kotikaupunki. Tiedekeskus Heureka ja Vantaanjoen ulkoilureitit ovat suosittuja."
    },
    {
        name: "Porvoo",
        lat: 60.3930, lon: 25.6650,
        info: "Yksi Suomen kuudesta keskiaikaisesta kaupungista. Tunnettu Vanhasta Porvoosta, punaisista rinta-aitoista ja tuomiokirkosta."
    },
    {
        name: "Sipoo",
        lat: 60.3778, lon: 25.2691,
        info: "Helsingin itäpuolella sijaitseva nopeasti kasvava kunta. Yhdistelmä saaristoa ja maalaismaisemaa, tunnettu myös Sipoonkorven kansallispuistosta."
    },
    {
        name: "Kemi",
        lat: 65.7356, lon: 24.5661,
        info: "Meri-Lapin teollisuuskaupunki Perämeren rannalla. Matkailijoiden suosiossa ovat maailmankuulu Lumilinna ja jäänmurtaja Sampo."
    },
    { 
        name: "Helsinki", 
        lat: 60.1699, lon: 24.9384, 
        info: "Suomen pääkaupunki ja väkiluvultaan suurin kaupunki. Sijaitsee Uudenmaan maakunnassa Suomenlahden rannalla. Tunnetaan Tuomiokirkosta, Suomenlinnasta ja vilkkaasta merellisestä tunnelmasta." 
    },
    {
        name: "Espoo",
        lat: 60.2055, lon: 24.6559,
        info: "Suomen toiseksi suurin kaupunki ja osa pääkaupunkiseutua. Espoo tunnetaan Aalto-yliopistosta, Nuuksion kansallispuistosta ja monikeskuksisesta rakenteestaan."
    },
    {
        name: "Kotka",
        lat: 60.4666, lon: 26.9458,
        info: "Merikaupunki Kymijoen suulla Kymenlaaksossa. Kotka on tunnettu upeista puistoistaan, kuten Sapokasta, Meripäivistä sekä merikeskus Vellamosta."
    },
    {
        name: "Kerava",
        lat: 60.4034, lon: 25.1065,
        info: "Uudellamaalla sijaitseva tiivis radanvarsikaupunki. Kerava tunnetaan yhteisöllisistä tapahtumistaan, kuten Sirkusmarkkinoista ja Valkosipulifestivaaleista."
    },
    {
        name: "Kemijärvi",
        lat: 66.7146, lon: 27.4307,
        info: "Suomen pohjoisin kaupunki, joka sijaitsee vesistöjen ja tunturien äärellä. Alue tarjoaa upeat puitteet luontomatkailulle ja kalastukselle."
    }
];