/*
All the questions. History, Right now and Traditions were fact checked December 2026.
The rest is mostly from memory, so fix anything that looks off.

cat     = category, what shows above the question, new ones are fine
id      = short name, dont reuse one
q       = what the player sees
loose   = put this on opinion questions, then "the bus is always late" counts as Bus
answers = points on the left, answers on the right

; goes between answers
= adds another spelling that also counts, first one is what gets shown

Points are the same as krillion: 10, 15, 30, 60, 85, 100
15 is the "too clever" one, the pick everybody thinks is rare but isnt
These are my guesses for how rare each one is, not real player data
*/

const BANK = [

    //////////////////////////// History

    {
        cat: 'History',
        id: 'presidents',
        q: 'Name a president of the University of Michigan.',
        answers: {
            10: 'Santa Ono=ono;Mark Schlissel=schlissel;Cybele Raver=raver=c cybele raver',
            15: 'James Angell=angell=james b angell=james burrill angell',
            30: 'Mary Sue Coleman=coleman;Domenico Grasso=grasso',
            60: 'Lee Bollinger=bollinger;James Duderstadt=duderstadt;Harold Shapiro=shapiro;Henry Tappan=tappan=henry philip tappan',
            85: 'Marion Burton=burton=marion leroy burton;Alexander Ruthven=ruthven;Harlan Hatcher=hatcher;Robben Fleming=fleming',
            100: 'Erastus Haven=haven;Harry Hutchins=hutchins=harry burns hutchins;C. C. Little=little=clarence little=clarence cook little',
        }
    },

    {
        cat: 'History',
        id: 'schools',
        q: 'Name one of the 19 schools and colleges on the Ann Arbor campus.',
        answers: {
            10: 'Ross School of Business=ross=business=ross business;LSA=literature science and the arts=college of lsa;Engineering=college of engineering=coe',
            15: 'Nursing=school of nursing',
            30: 'Law=law school;Medicine=medical school=medical=med school;Information=school of information=umsi;Kinesiology=kines=school of kinesiology',
            60: 'Public Health=school of public health=sph;Music, Theatre & Dance=smtd=music=school of music=music theater and dance;Ford School of Public Policy=ford=ford school=public policy;Stamps School of Art & Design=stamps=art and design=art;Education=marsal=marsal school=school of education;Pharmacy=college of pharmacy;Dentistry=dental=dental school=school of dentistry',
            85: 'Taubman College=taubman=architecture=architecture and urban planning;Social Work=school of social work',
            100: 'Rackham Graduate School=rackham=graduate school;Environment and Sustainability=seas=environment=sustainability',
        }
    },

    {
        cat: 'History',
        id: 'alumni',
        q: 'Name a famous person who studied at U-M, whether or not they graduated.',
        answers: {
            10: 'Tom Brady=brady;Gerald Ford=ford=president ford;Madonna;Michael Phelps=phelps;Charles Woodson=woodson',
            15: 'James Earl Jones;Larry Page=page',
            30: 'Desmond Howard;Jim Harbaugh=harbaugh;Darren Criss=criss;Lucy Liu=liu;Derek Jeter=jeter;Stephen Ross=stephen m ross;Jalen Rose;Chris Webber=webber;Juwan Howard;Sanjay Gupta=gupta;Iggy Pop',
            60: 'Arthur Miller=miller;Gilda Radner=radner;Selma Blair;Barry Larkin;Mike Wallace;Ann Coulter=coulter;Tony Fadell=fadell;Raoul Wallenberg=wallenberg;Claude Shannon=shannon;Charlie Munger=munger;Benj Pasek=pasek;Justin Paul;Tom Hayden;Jim Abbott',
            85: 'Clarence Darrow=darrow;Lawrence Kasdan=kasdan;Robert Hayden;Ed White;Jim McDivitt=mcdivitt;Al Worden=worden=alfred worden;Susan Orlean=orlean;David Alan Grier=grier;Robert Shiller=shiller;Dick Costolo=costolo;Christine Lahti=lahti;Justin Amash=amash',
            100: 'Jessye Norman;Branch Rickey=rickey;Kelly Johnson;Jack Lousma=lousma;Avery Hopwood=hopwood;Marge Piercy=piercy',
        }
    },

    //////////////////////////// Campus

    {
        cat: 'Campus',
        id: 'buildings',
        q: 'Name a building or landmark on the Ann Arbor campus.',
        answers: {
            10: 'Michigan Stadium=big house;Michigan Union=union;The Diag;Hatcher Library=hatcher=hatcher graduate library=grad library;Shapiro Library=ugli=shapiro=undergraduate library;Angell Hall=angell;Mason Hall=mason',
            15: 'Burton Tower=burton memorial tower=bell tower=burton;The Cube=endover',
            30: 'Law Quad=law quadrangle;Hill Auditorium=hill;Nichols Arboretum=arb=arboretum=nichols;Michigan League=league;Crisler Center=crisler=crisler arena;Yost Ice Arena=yost;Rackham=rackham building=rackham auditorium;UMMA=museum of art=university of michigan museum of art;Duderstadt Center=duderstadt=the dude;Chemistry Building=chem building=chemistry',
            60: 'Weiser Hall=weiser;East Hall;Haven Hall=haven;Tisch Hall=tisch;Modern Languages Building=mlb;Pierpont Commons=pierpont;Lurie Tower=lurie bell tower=lurie;Trotter Multicultural Center=trotter;Power Center;Weill Hall=weill;Museum of Natural History=natural history museum=ummnh;Biological Sciences Building=bsb;Beyster Building=beyster;Palmer Commons=palmer;Blau Hall=blau',
            85: 'Kelsey Museum=kelsey=newberry hall;Dana Building=dana;Lorch Hall=lorch;Tappan Hall=tappan;West Hall;Clements Library=clements;Ingalls Mall=ingalls;Walgreen Drama Center=walgreen;Lydia Mendelssohn Theatre=lydia mendelssohn=mendelssohn;FXB Building=fxb=francois xavier bagnoud;The Rock',
            100: 'Kraus Building=kraus;Randall Laboratory=randall;Lane Hall=lane;Detroit Observatory;Wave Field;Cooley Building=cooley',
        }
    },

    {
        cat: 'Campus',
        id: 'halls',
        q: 'Name a U-M residence hall or housing community.',
        answers: {
            10: 'South Quad=south quadrangle=squad;West Quad=west quadrangle;East Quad=east quadrangle;Bursley=bursley hall;Mary Markley=markley=markley hall',
            15: 'North Quad',
            30: 'Mosher-Jordan=mojo=mosher jordan hall;Couzens=couzens hall;Alice Lloyd=lloyd=alice lloyd hall;Stockwell=stockwell hall;Baits=baits ii=baits 2=vera baits;Wolverine Village',
            60: 'Martha Cook=martha cook building;Northwood=northwood apartments=northwood community apartments;Munger=munger graduate residences;Betsy Barbour=barbour;Helen Newberry=newberry;Oxford=oxford houses',
            85: 'Lawyers Club;Harper Hall=royster harper hall=e royster harper hall=harper',
            100: 'Fletcher=fletcher hall;Henderson House=henderson',
        }
    },

    {
        cat: 'Campus',
        id: 'libraries',
        q: 'Name a U-M library or museum in Ann Arbor.',
        answers: {
            10: 'Shapiro Library=ugli=shapiro=undergraduate library=shapiro undergraduate library;Hatcher Library=hatcher=hatcher graduate library=grad library;UMMA=museum of art=university of michigan museum of art',
            15: 'Law Library=smith law library',
            30: 'Duderstadt=dude=duderstadt center=duderstadt library=art architecture and engineering library;Museum of Natural History=natural history museum=ummnh=natural history',
            60: 'Kelsey Museum of Archaeology=kelsey=kelsey museum=archaeology museum;Taubman Health Sciences Library=taubman=health sciences library=taubman library;Gerald R. Ford Library=ford library=ford presidential library=gerald ford library=gerald r ford presidential library;Kresge Library=kresge=business library',
            85: 'Clements Library=clements=william clements library;Bentley Historical Library=bentley=bentley library;Music Library;Fine Arts Library',
            100: 'Clark Library=clark=map library;Askwith Media Library=askwith;Detroit Observatory=observatory;Stearns Collection=stearns',
        }
    },

    {
        cat: 'Campus',
        id: 'nicknames',
        q: 'Name a U-M building known by a nickname.',
        answers: {
            10: 'The UgLi=shapiro;The Big House=michigan stadium;The Dude=duderstadt=duderstadt center',
            15: 'MoJo=mosher jordan',
            30: 'BBB=beyster;Squad=south quad;The Union;The Grad=hatcher',
            60: 'MLB=modern languages building;CCRB=imsb;The League;GGBL=gg brown;The Fishbowl=angell;Bell Tower=burton tower;The Hatch',
            85: 'The B-School=ross;FXB;The MUG;Nat Sci=natural science building;CCCB;USB',
            100: 'WQ=west quad;EQ=east quad;NQ=north quad;The Law Library;Half Ass;Lloyd=alice lloyd;NCRB;BSB',
        }
    },

    {
        cat: 'Campus',
        id: 'campusanimal',
        q: 'Name an animal you can see around campus.',
        loose: true,
        answers: {
            10: 'Squirrel=squirrels=fox squirrel;Dog=dogs',
            15: 'Goose=geese=canada goose;Bird=birds',
            30: 'Rabbit=bunny=rabbits;Deer;Pigeon=pigeons;Duck=ducks',
            60: 'Chipmunk=chipmunks;Crow=crows;Robin=cardinal=blue jay=sparrow;Cat=cats;Raccoon=racoon=raccoons;Black squirrel=albino squirrel',
            85: 'Hawk=red tailed hawk;Skunk;Opossum=possum;Mouse=mice=rat;Bee=butterfly=bug=cicada=ant',
            100: 'Peregrine falcon=falcon;Groundhog=woodchuck;Fox;Owl;Bat=bats;Turkey=wild turkey=turkeys;Coyote;Turtle=frog=fish;Puma=pumas=puma statue;Wolverine;Heron;Mink=muskrat',
        }
    },

    {
        cat: 'Campus',
        id: 'diagactivity',
        q: 'Name something you see people doing on the Diag.',
        loose: true,
        answers: {
            10: 'Tabling=handing out flyers=flyers=flyering;Walking=walking to class;Studying=reading=homework',
            15: 'Protesting=protest=protests',
            30: 'Feeding squirrels=squirrels;Playing frisbee=frisbee;Sitting on the grass=sitting=lying down=laying on grass=tanning',
            60: 'Preaching=preacher=yelling about religion=religious;Taking pictures=graduation photos=photos;Eating=lunch=picnic;Playing Spikeball=spikeball=catch=playing catch;Avoiding the M=stepping around the m;Riding scooters=scooter=biking=skateboarding',
            85: 'Selling food=bake sale=selling donuts=fundraising;Napping=sleeping=hammocking=hammock;Tour groups=tour=campus tour',
            100: 'Performing=playing music=singing=a cappella=dancing;Chalking=chalk=drawing with chalk;Snowball fight=snowman;Walking dogs=dog;Slacklining=slackline;Crying;Smoking=hash bash;Praying=vigil',
        }
    },

    {
        cat: 'Campus',
        id: 'paintrock',
        q: "Name something you'd paint on the Rock.",
        loose: true,
        answers: {
            10: 'Club name=club=organization;Birthday message=happy birthday=birthday;Go Blue',
            15: 'Greek letters=fraternity=sorority=frat letters',
            30: 'Graduation message=graduation=congrats=class of 2027=class year;Block M=m;Your name=name=initials',
            60: 'Proposal=promposal=marry me=will you marry me;Team name=sports team=beat ohio=beat ohio state;Flag=country flag;Political message=politics=protest;Heart=i love you=love=crush',
            85: 'Event ad=event=advertisement=vote;Memorial=rip=in memory',
            100: 'Smiley face=flowers=flower;Squirrel;Rainbow=pride flag=pride;Handprints;High school name=high school;Hail to the Victors=hail;Wolverine;Meme;Solid color=maize and blue=maize',
        }
    },

    {
        cat: 'Campus',
        id: 'museum',
        q: 'Name a U-M museum or collection.',
        answers: {
            10: 'UMMA=museum of art=university of michigan museum of art=art museum;Museum of Natural History=natural history museum=ummnh=natural history',
            15: 'Kelsey Museum=kelsey=kelsey museum of archaeology',
            30: 'Matthaei Botanical Gardens=matthaei=botanical gardens;Ford Presidential Library=ford library=gerald ford library;Planetarium',
            60: 'Sindecuse Museum=sindecuse=museum of dentistry=dentistry museum;Stamps Gallery=stamps;Clements Library=clements;Nichols Arboretum=arb;Bentley Library=bentley=bentley historical library',
            85: 'Detroit Observatory=observatory=judy and stanley frankel detroit observatory;Stearns Collection=stearns;Museum of Zoology=zoology;Museum of Paleontology=paleontology',
            100: 'Museum of Anthropological Archaeology=anthropological archaeology=anthropology;Herbarium;Papyrology Collection=papyrus=papyri=papyrology;Towsley Family Sports Museum=towsley=schembechler hall;Computer and Video Game Archive=video game archive=cvga;Labadie Collection=labadie',
        }
    },

    {
        cat: 'Campus',
        id: 'northbuilding',
        q: 'Name a building on North Campus.',
        answers: {
            10: 'Duderstadt=dude=duderstadt center;Beyster=bbb=beyster building;EECS=eecs building;Bursley',
            15: 'Pierpont Commons=pierpont',
            30: 'GG Brown=ggbl=gg brown laboratory;Robotics Building=ford robotics building=ford robotics=frb;Chrysler Center=chrysler;FXB=francois xavier bagnoud=francois xavier bagnoud building;Baits=vera baits',
            60: 'Lurie Engineering Center=lec=lurie;Lurie Tower=lurie bell tower;Dow=hh dow=herbert h dow building=dow building;Cooley=cooley building;Industrial and Operations Engineering=ioe=ioe building;Art and Architecture Building=art and architecture=stamps=taubman;Leinweber=leinweber computer science=leinweber computer science and information building;Lurie Biomedical Engineering=lbme=biomedical engineering;NCRB=north campus recreation building',
            85: 'Moore Building=moore=earl v moore building=school of music;Walgreen Drama Center=walgreen;Climate and Space Research=srb=space research building;Northwood;Ford Library=gerald r ford library;Bentley Library=bentley;Gorguze=gfl=gorguze family laboratory',
            100: 'Naval Architecture=name building;Wilson Center=wilson;Lay Auto Lab=auto lab=walter e lay;Phoenix=phoenix memorial laboratory=phoenix lab;Brehm=brehm technology suite;Plant=north campus grove;Dance Building=dance',
        }
    },

    {
        cat: 'Campus',
        id: 'buildingabbr',
        q: 'Name a U-M building or place abbreviation.',
        answers: {
            10: 'UMMA;MLB=mlb building;BBB',
            15: 'USB',
            30: 'CCCB;EECS;GGBL;CCTC;CCRB=imsb;DUDE',
            60: 'FXB;NUB;CHEM=chm;NCRB;NQ;SKB;LSA;UGLI=ugl;BSB;IOE;EWRE;ISR;LEC;DOW',
            85: 'SEB;LBME;SSWB;DANA;SPH;AH=angell hall;MH=mason hall;EH=east hall;HH=haven hall;NCRC;ARR',
            100: 'KEC;GFL;SRB;NIB;TAP;LORCH;UMMNH=nhm;FRB;MSRB;BSRB',
        }
    },

    {
        cat: 'Campus',
        id: 'unionsight',
        q: "Name something you'd see at the Michigan Union.",
        loose: true,
        answers: {
            10: 'Students=people=students studying;Panda Express=food=restaurants=subway;Couches=chairs=tables;Study rooms=study room=studying',
            15: 'Pool tables=billiards=pool=billiards room',
            30: 'Club meetings=clubs=meetings=club;Starbucks=sweetwaters=coffee=coffee shop;Bookstore=merch=barnes and noble=m den',
            60: 'The steps=stairs=front steps;Courtyard=glass roof=atrium;Career fair=events=event;Tower=clock;IDEA Hub=student org offices;People napping=napping=sleeping',
            85: 'JFK plaque=jfk=kennedy plaque=peace corps;Ballroom=rogel ballroom=dances;Tour groups=tour group=tours;Piano=person playing piano',
            100: 'Mail=mailboxes=amazon lockers=atm;CAPS=counseling;Willis Ward Lounge=willis ward;Pond Room=pond;Blue Market',
        }
    },

    {
        cat: 'Campus',
        id: 'personbuilding',
        q: 'Name a U-M building named after a person.',
        answers: {
            10: 'Ross=ross school of business;Shapiro=shapiro library;Angell=angell hall;Mason=mason hall',
            15: 'Hatcher=hatcher library',
            30: 'Weiser=weiser hall;Rackham;Duderstadt;Haven=haven hall;Tisch=tisch hall;Crisler=crisler center;Yost=yost ice arena',
            60: 'Lurie=lurie tower;Burton=burton tower;Beyster;Weill=weill hall;Pierpont;Couzens;Alice Lloyd=lloyd;Markley=mary markley;Bursley;Stockwell;Taubman=taubman library;Blau=blau hall;Hill=hill auditorium;Tappan;Trotter',
            85: 'Dana=dana building;Lorch=lorch hall;Kraus;Lane=lane hall;Dennison;Schembechler=schembechler hall;Kelsey;Munger;Chrysler;Hutchins=hutchins hall;Leinweber;Martha Cook;Betsy Barbour=barbour;Helen Newberry=newberry;Palmer;Cooley;Kellogg;Mosher-Jordan=mojo',
            100: 'Randall=randall laboratory;Clements=clements library;Bentley=bentley library;Dow;Vera Baits=baits;Fletcher;Ingalls;Canham;Moore;Walgreen;Lydia Mendelssohn=mendelssohn;Towsley;Lay;Mott=cs mott;Rogel;Kresge;GG Brown=brown;Henderson;Ruthven=alexander ruthven;Power Center=power;FXB=bagnoud;Jeffries=jeffries hall;South Hall;Harper=royster harper;Askwith;Fleming;Glick;Oosterbaan',
        }
    },

    {
        cat: 'Campus',
        id: 'gradpics',
        q: 'Name a place students take graduation pictures.',
        loose: true,
        answers: {
            10: 'The Diag;Law Quad=law library;Big House=michigan stadium=stadium',
            15: 'The Cube',
            30: 'Angell Hall=angell steps=angell;Ross;Burton Tower=bell tower;The Michigan Union=union',
            60: 'The Arb;Hatcher steps=hatcher=hatcher library=grad library;The block M=on the m=the m;Nickels Arcade;Rackham=fountain;Engineering Arch=engin arch=west hall arch=west hall;Michigan Theater=state theater=state theatre',
            85: 'Hill Auditorium=hill;UMMA=art museum;North Campus=dude=lurie tower=wave field;Ingalls Mall=triton fountain=cooley fountain',
            100: "The Rock;Pumas=puma statues=museum;Michigan League=league;Kerrytown;Their dorm=old dorm=dorm;Skeeps=ricks=charleys;Blue Bus=bus stop;Graffiti Alley;Huron River=gallup park;President's House;Yost=crisler;Reflecting pool=ferry field gate",
        }
    },

    {
        cat: 'Campus',
        id: 'dateplace',
        q: 'Name a place students go on a campus date.',
        loose: true,
        answers: {
            10: 'The Arb=nichols arboretum=arboretum;Coffee shop=coffee=cafe=sweetwaters=starbucks;The Diag;Restaurant=dinner=main street',
            15: 'Law Quad',
            30: 'UMMA=art museum=museum;Dining hall=mojo=south quad;Michigan Theater=state theater=movies=movie theater;Blank Slate=ice cream=ben and jerrys',
            60: 'Library=ugli=hatcher=study date;Nickels Arcade;Football game=big house=hockey game=yost;Boba=boba shop=bubble tea;Gallup Park=huron river=gallup=kayaking;Museum of Natural History=natural history museum=planetarium',
            85: 'Matthaei Botanical Gardens=matthaei=botanical gardens;Burton Tower=bell tower;Kerrytown=farmers market;Bowling=pool=billiards=union;Wave Field=north campus',
            100: "Detroit Observatory=observatory;Peony garden=peonies;Angell Hall Observatory=angell hall=stargazing;Pinball Pete's;Literati=bookstore;Hill Auditorium=concert=hill;Ice skating=ice rink;The swings=island park;The Ark;Graffiti Alley",
        }
    },

    {
        cat: 'Campus',
        id: 'silence',
        q: 'Name a place students go when they need total silence.',
        loose: true,
        answers: {
            10: 'Hatcher=hatcher library=grad library=the stacks;Law Library=law=law school;Shapiro=ugli=quiet floors of shapiro=shapiro 4th floor',
            15: 'Reference Room=reading room=hatcher reference room',
            30: 'Dorm room=their room=home=room;Empty classroom=classroom;The Dude=duderstadt',
            60: 'Study room=private study room=study lounge;Ross=kresge=ross study room;The Arb=nature;Music Library=fine arts library=taubman library=health sciences library;North Quad=east quad=benzinger library',
            85: 'Reflection room=meditation room=prayer room=interfaith room;Rackham=rackham reading room;Weiser=tisch=haven hall',
            100: 'Basement=laundry room;Bathroom=bathroom stall;Museum=umma=kelsey;Clements Library=bentley=clements=bentley library;Their car=car;North Campus=wave field;Observatory;Cemetery=forest hill cemetery=church',
        }
    },

    {
        cat: 'Campus',
        id: 'campusevent',
        q: 'Name a campus event Michigan students look forward to.',
        loose: true,
        answers: {
            10: 'Festifall;Football games=football=football game=game day=ohio state game;Graduation=commencement',
            15: 'Welcome Week=welcome events=welcome to michigan',
            30: 'Homecoming;Winterfest;SpringFest;Hash Bash;Art Fair=ann arbor art fair',
            60: "Dance Marathon;Career fair;Halloween=halloween weekend;Escapade=artscapade=maize craze;Hockey games=basketball games=hockey=basketball;St. Patrick's Day=st pattys;MHacks",
            85: 'Holi;Northfest;Midnight breakfast=finals breakfast;A cappella concert=monroe street fair=earthfest;Shakespeare in the Arb;Spring break=fall break',
            100: 'FestiFools=foolmoon;Winter commencement;MLK Symposium=mlk day;Mud Bowl;Diwali=iasa show=iasa;Lunar New Year;Greek Week=rush;Tech Day;Peony bloom=peonies;Pow wow=dance for mother earth;TEDxUofM=tedx',
        }
    },

    {
        cat: 'Campus',
        id: 'hilldorm',
        q: 'Name a residence hall on the Hill.',
        answers: {
            10: 'Markley=mary markley',
            15: 'Mosher-Jordan=mojo',
            30: 'Alice Lloyd=lloyd',
            60: 'Couzens',
            100: 'Stockwell',
        }
    },

    {
        cat: 'Campus',
        id: 'quads',
        q: 'Name a U-M building or complex with “Quad” in its name.',
        answers: {
            10: 'South Quad=squad=south',
            15: 'West Quad=west',
            30: 'East Quad=east',
            85: 'North Quad=north',
            100: 'Law Quad=law=lawyers quad=law quadrangle',
        }
    },

    {
        cat: 'Campus',
        id: 'diagbuilding',
        q: 'Name a building on or right next to the Diag.',
        answers: {
            10: 'Hatcher Library=hatcher=grad library=hatcher graduate library;Shapiro Library=ugli=shapiro;Angell Hall=angell;Mason Hall=mason',
            15: 'Chemistry Building=chemistry=chem',
            30: 'Haven Hall=haven;Natural Science Building=natural science=nat sci=kraus=kraus building;West Hall',
            60: 'Randall Laboratory=randall;East Hall;Tisch Hall=tisch;Dana Building=dana=samuel t dana building;Weiser Hall=weiser=dennison',
            85: 'Willard Henry Dow Laboratory=dow lab;Museum of Natural History=natural history museum=biological sciences building=bsb;The Fishbowl;Clements Library=clements',
            100: "Tappan Hall=tappan;Undergraduate Science Building=usb;Lorch Hall=lorch;President's House;CCTC=c c little building=1100 north university;Alumni Memorial Hall=umma;School of Education=education",
        }
    },

    {
        cat: 'Campus',
        id: 'media',
        q: 'Name a U-M student publication or media group.',
        answers: {
            10: 'The Michigan Daily=daily',
            15: 'The Every Three Weekly=e3w=michigan every three weekly',
            30: 'The Michigan Review;WCBN=wcbn fm=radio station',
            60: 'Michiganensian=yearbook=ensian;Gargoyle=gargoyle magazine;SHEI=shei magazine;WOLV-TV=wolv=wolverine tv',
            85: 'The Michigan Journal;Consider=consider magazine;Fortnight=fortnight literary press;Xylem=xylem literary magazine;The Michigan Engineer',
            100: 'Michigan Law Review=law review;RC Review=residential college review;Technic=michigan technic;Cafe Shapiro;Blueprint=blueprint literary magazine;Writer to Writer;Michigan in Color=statement',
        }
    },

    {
        cat: 'Campus',
        id: 'cities',
        q: 'Name a Michigan city with a U-M campus, hospital or center.',
        answers: {
            10: 'Ann Arbor',
            15: 'Dearborn',
            30: 'Flint',
            60: 'Detroit',
            85: 'Lansing=sparrow;Brighton;Chelsea;Ypsilanti;Wyoming=grand rapids',
            100: 'Pellston=biological station=biostation;Northville;Livonia;Canton;Saline',
        }
    },

    //////////////////////////// Student life

    {
        cat: 'Student life',
        id: 'dining',
        q: 'Name a U-M dining hall.',
        answers: {
            10: 'South Quad=squad=south quad dining hall',
            15: 'Mosher-Jordan=mojo=mosher jordan dining hall',
            30: 'Bursley;East Quad=east quad dining hall',
            60: 'Markley=mary markley;North Quad=north quad dining hall;Wolverine Village',
            85: 'Twigs at Oxford=twigs=oxford',
            100: 'Lawyers Club;Martha Cook',
        }
    },

    {
        cat: 'Student life',
        id: 'acappella',
        q: 'Name a U-M a cappella group, past or present.',
        answers: {
            10: "Amazin' Blue=amazing blue",
            15: 'The G-Men',
            30: 'Compulsive Lyres;Maize Mirchi',
            60: 'The Friars;The Harmonettes;Dicks and Janes;58 Greene=fifty eight greene',
            85: "Midnight Blue;The Sopranos;Men's Glee Club=glee club",
            100: 'Kol HaKavod;Gimble',
        }
    },

    {
        cat: 'Student life',
        id: 'orgs',
        q: 'Name a U-M student organization, project team or publication.',
        answers: {
            10: 'The Michigan Daily=daily;Michigan Marching Band=marching band=mmb;Central Student Government=csg=student government',
            15: 'Solar Car Team=solar car=um solar car',
            30: 'Dance Marathon=dance marathon at the university of michigan=dmum;MHacks;Maize Rage;MUSKET;WCBN=wcbn fm',
            60: 'Gargoyle=gargoyle magazine=gargoyle humor magazine;MRacing=formula sae;K-grams;Wolverine Support Network=wsn;Michigan Review;Rude Mechanicals;MASA=michigan aeronautical science association;V1 Michigan=v1',
            85: 'Basement Arts;The Every Three Weekly=e3w;Steel Bridge=steel bridge team;Baja Racing=baja;Shei Magazine=shei;Michiganensian',
            100: 'UMGASS=gilbert and sullivan society;Concrete Canoe=concrete canoe team;Human-Powered Submarine;Squirrel Club=michigan squirrel club',
        }
    },

    {
        cat: 'Student life',
        id: 'festdiag',
        q: 'Name something you see on the Diag during Festifall.',
        loose: true,
        answers: {
            10: 'Flyers=flyer=handouts;Tables=club tables=booths=tents=clubs;Crowds=people=students=freshmen',
            15: 'Free merch=merch=stickers=t-shirts',
            30: 'Candy=free food=food=snacks;QR codes=club qr codes=qr code;Posters=trifolds=signs=banners',
            60: 'Squirrels;Dance groups=dancers=performances=performance;A cappella singing=acappella=singing=singers;Costumes=mascots=people in costume;Sweaty people=sweat=heat',
            85: 'Religious preachers=preachers=preacher;Race car=solar car=project team car=robot;Upperclassmen avoiding it=people avoiding eye contact',
            100: 'Quidditch players=quidditch;Horse=animals=dogs;Swords=fencing=sword fighting;A boat=canoe=rowing machine;Lost freshmen=lost;Marching band=band;Someone falling for five consulting clubs=consulting clubs',
        }
    },

    {
        cat: 'Student life',
        id: 'freestuff',
        q: 'Name something you can get for free at a campus event.',
        loose: true,
        answers: {
            10: 'Pizza;T-shirts=shirt=tshirt=shirts;Stickers=sticker',
            15: 'Pens=pen',
            30: 'Food=snacks=donuts=cookies;Tote bags=tote=bag;Water bottles=water bottle=cup',
            60: 'Candy=chocolate;Drinks=coffee=boba=soda;Sunglasses=hat=socks;Keychain=lanyard=pin=buttons;Friends=connections=networking',
            85: 'Notebook=folder=planner;Chapstick=hand sanitizer=stress ball;Popcorn=ice cream=cotton candy',
            100: 'Condoms=safe sex kit;Flu shot=vaccine;Plants=succulent=succulents;Books=book;Headshot=photo=photo booth;Tickets=concert ticket;Massage;Frisbee;Phone wallet=popsocket;Blanket=scarf;Advice',
        }
    },

    //////////////////////////// Ann Arbor

    {
        cat: 'Ann Arbor',
        id: 'food',
        q: 'Name an Ann Arbor restaurant or bar, open or closed.',
        answers: {
            10: "Zingerman's=zingermans deli=zingermans delicatessen=zingermans roadhouse;Joe's Pizza=joes;Skeepers=skeeps=scorekeepers;Rick's=ricks american cafe;Pizza House;Chipotle",
            15: 'Frita Batidos=fritas=frita;Blimpy Burger=krazy jims=krazy jims blimpy burger',
            30: "Cottage Inn;New York Pizza Depot=nypd;Good Time Charley's=charleys;Raising Cane's=canes;Sava's;Tios=tios mexican cafe;Ashley's;Condado=condado tacos;Chela's;The Brown Jug;Hopcat;Panda Express;Panera;Five Guys",
            60: "Fleetwood Diner=fleetwood;Angelo's;Jolly Pumpkin;Mani Osteria=mani;Aventura;Tomukun=tomukun noodle bar=tomukun korean bbq;Isalita;Blue Leprechaun=blue lep;Red Hawk;Miss Kim;Sadako;Slurping Turtle;Jerusalem Garden;Bell's Diner=bells;Cantina=cantina taqueria;Garage Bar;Dominick's;Buffalo Wild Wings=bdubs;No Thai;Grizzly Peak;Knight's=knights steakhouse;The Grotto;LIVE",
            85: "Gandy Dancer;Spencer;The Ranch=the ranch honky tonk;Huna;Echelon;Drake's Sandwich Shop=drakes;Old Town Tavern=old town;Zamaan Grill=zamaan;Stubborn Brothers;Madras Masala;Pacific Rim;The Earle;Alley Bar;Eightball Saloon=8 ball=eight ball",
            100: "Casey's Tavern=caseys;Del Rio;Earthen Jar;Ahmo's;Pretzel Bell",
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'cafes',
        q: 'Name a coffee, boba or dessert spot in Ann Arbor, open or closed.',
        answers: {
            10: "Starbucks;Sweetwaters=sweetwaters coffee and tea;Insomnia Cookies=insomnia;Blank Slate=blank slate creamery;Ben & Jerry's",
            15: 'RoosRoast=roos',
            30: 'Espresso Royale;Common Cup;Lab=lab cafe;Comet Coffee=comet;Literati=literati coffee;Washtenaw Dairy;Bubble Island;Kung Fu Tea;Kilwins;Sweeting;Sharetea;CoCo=coco fresh tea and juice;Ding Tea',
            60: "Hyperion=hyperion coffee;M-36=m36 coffee;Socotra=socotra coffee house;Vertex=vertex coffee;Mighty Good=mighty good coffee;Chatime;Argus Farm Stop=argus;Cafe Zola=zola;Shibam=shibam coffee;Coffee Beanery;Biggby=biggby coffee;Zingerman's Coffee=zingermans coffee company;Michigan Creamery;Quickly=quickly boba cafe",
            85: "19 Drips;Espy Cafe=espy;Blue Whale Cafe=blue whale;Cafe Felix;Bev's Bagels=bevs;Möge Tee;Palgong Tea=palgong",
            100: "Cafe Verde;Cafe Ambrosia;TeaHaus;Stucchi's",
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'streets',
        q: 'Name a street in Ann Arbor.',
        answers: {
            10: 'State Street=state=south state;Main Street=main;South University=south u=south university avenue;Liberty=liberty street;Packard=packard street;Washtenaw=washtenaw avenue',
            15: 'Hill Street=hill;Church Street=church',
            30: 'William=william street;Huron=huron street;North University=north u;East University=east u;Stadium Boulevard=stadium;Geddes=geddes avenue;Plymouth=plymouth road;Division=division street;Washington=washington street;Hoover=hoover avenue',
            60: 'Oakland=oakland avenue;Tappan=tappan avenue;Greenwood=greenwood avenue;Forest=forest avenue;Maynard=maynard street;Thompson=thompson street;Arch=arch street;Fuller=fuller road;Observatory=observatory street;Madison=madison street;Catherine=catherine street;Ann=ann street;Fifth=fifth avenue;Fourth=fourth avenue;Miller=miller avenue;Murfin=murfin avenue;Bonisteel=bonisteel boulevard;Jackson=jackson road;Eisenhower=eisenhower parkway;Broadway;Hubbard;Monroe=monroe street;Thayer=thayer street;Kingsley',
            85: 'Dewey=dewey avenue;McKinley=mckinley avenue;Prospect=prospect street;Baldwin=baldwin avenue;Fletcher=fletcher street;Ingalls=ingalls street;Glen=glen avenue;Jefferson=jefferson street;White=white street;Beal=beal avenue;Cambridge=cambridge road;Lincoln=lincoln avenue;Wells=wells street;Pontiac Trail=pontiac;Barton Drive=barton;Seventh=seventh street',
            100: 'Sybil=sybil street;Benjamin=benjamin street;Olivia=olivia avenue;Nickels Arcade;Detroit Street=detroit;Scio Church=scio church road',
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'pizza',
        q: 'Name an Ann Arbor pizza place, open or closed.',
        answers: {
            10: "Joe's Pizza=joes;Pizza House",
            15: 'Cottage Inn=the original cottage inn',
            30: "New York Pizza Depot=nypd;Domino's",
            60: "South U Pizza=south university pizza;Mani Osteria=mani;Marco's;Little Caesars=little caesar;Papa John's;Blaze Pizza=blaze;Jet's Pizza=jets",
            85: "Buddy's=buddys pizza;Anthony's=anthonys gourmet pizza;Neopapalis;Hungry Howie's;MOD Pizza=mod;Pizza Hut",
            100: "Bell's Pizza=bells;Tomatoes Apizza;Wolverine State Brewing=wolverine state;Happy's Pizza=happys;Jolly Pumpkin;Backroom Pizza=back room",
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'bar',
        q: 'Name a bar students go to in Ann Arbor, open or closed.',
        answers: {
            10: "Skeeps=skeepers=scorekeepers;Rick's=ricks american cafe",
            15: "Good Time Charley's=charleys",
            30: 'Blue Leprechaun=blue lep=the lep;The Brown Jug=jug',
            60: "Cantina=cantina taqueria;Ashley's;Garage Bar;LIVE=live nightclub;Dominick's;Hopcat;Buffalo Wild Wings=bdubs",
            85: "Necto=nectarine ballroom;Mash;The Grotto;Old Town Tavern=old town;Heidelberg;Alley Bar;Wolverine State Brewing=wolverine state;Conor O'Neill's=conors",
            100: "Babs' Underground=babs;Eightball Saloon=8 ball=eight ball;Blind Pig;Bar Louie;Aut Bar;Touchdown Cafe=touchdowns;Village Corner;Bill's Beer Garden=bills;The Last Word",
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'lunch',
        q: 'Name a place for a quick lunch near campus, open or closed.',
        answers: {
            10: "Chipotle;Joe's Pizza=joes;Panda Express=panda",
            15: "Jimmy John's",
            30: 'No Thai;Subway;Dining hall=dining halls=mojo=south quad;Potbelly',
            60: "Pancheros;Panera;Raising Cane's=canes;Taco Bell;McDonald's;Michigan Union=union;Qdoba",
            85: "Maize and Blue Deli=maize and blue=maize n blue;Jerusalem Garden;Zingerman's;Which Wich;Cava;Sweetgreen=salads up=salad up",
            100: "Ahmo's;BTB Burrito=btb;Kang's;Rich J.C.;Bearclaw=bearclaw coffee;Food cart=halal cart;Le Dog;University Café",
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'dessert',
        q: 'Name a place to get dessert in Ann Arbor, open or closed.',
        answers: {
            10: "Insomnia Cookies=insomnia;Blank Slate=blank slate creamery;Ben & Jerry's",
            15: 'Michigan Creamery',
            30: 'Washtenaw Dairy;Kilwins;Crumbl=crumbl cookies',
            60: "Stucchi's;Dairy Queen=dq;Sweeting;Cold Stone=cold stone creamery;Dining hall=dining halls=mojo cookies;Iorio's=iorios gelato",
            85: "La Dolce Vita=dolce vita;Zingerman's=zingermans bakehouse;Milk + Honey=milk and honey;Yogurt shop=yola=froyo=frozen yogurt",
            100: "Jefferson Market;Cake Nouveau;Schakolad=schakolad chocolate;Dimo's=dimos donuts",
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'nicedinner',
        q: 'Name a place in Ann Arbor for a nicer dinner.',
        answers: {
            10: "Mani Osteria=mani;Aventura;Sava's;Frita Batidos=frita=fritas",
            15: 'Pacific Rim',
            30: "The Chop House;Ruth's Chris=ruth chris;Knight's=knights steakhouse;Zingerman's Roadhouse=roadhouse=zingermans",
            60: 'The Earle;Gandy Dancer;Isalita;Tomukun=korean bbq;Palio;Paesano=paesanos;Black Pearl;Real Seafood=real seafood company',
            85: "Spencer;Miss Kim;Taste Kitchen;Echelon;Weber's",
            100: 'The Standard Bistro;Logan;Vellum;West End Grill;Of Rice and Men;Peridot;The Dixboro House;Venue;Amadeus',
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'aftergame',
        q: 'Name a place students go after a football game.',
        loose: true,
        answers: {
            10: "Joe's Pizza=joes;Home to sleep=home=bed=sleep;Skeeps=bar=bars=ricks",
            15: "Charley's=good time charleys",
            30: "Pizza House;Someone's house=house party=party=friends house=frat;Dining hall=dorm=south quad",
            60: 'Downtown=main street;Brown Jug=blue lep=cantina;South University=south u;State Street=state;Chipotle=taco bell=mcdonalds=canes',
            85: 'The Diag;Bus stop=bus;Library=ugli=shapiro=dude',
            100: "The M Den;Emergency room=hospital;Parking lot=car=stuck in traffic;Zingerman's=blimpy burger=frita batidos;Church",
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'boba',
        q: 'Name a place students get boba in Ann Arbor, open or closed.',
        answers: {
            10: 'Sharetea;CoCo=coco fresh tea and juice=coco boba',
            15: 'Chatime',
            30: 'Ding Tea;Bubble Island;Kung Fu Tea=kft',
            60: 'Quickly=quickly boba cafe;Sweeting;Möge Tee=moge',
            85: 'Palgong Tea=palgong;TeaHaus;Unitea',
            100: 'Bubble tea at Tea Ninja=tea ninja',
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'chain',
        q: 'Name a restaurant chain in Ann Arbor, open or closed.',
        answers: {
            10: "Chipotle;Starbucks;McDonald's;Panda Express=panda",
            15: "Jimmy John's",
            30: "Raising Cane's=canes;Subway;Taco Bell;Panera=panera bread;Wendy's",
            60: "Five Guys;Potbelly;Buffalo Wild Wings=bdubs;Qdoba;Insomnia Cookies=insomnia;Domino's;Dunkin=dunkin donuts;Chick-fil-A;Pancheros;Hopcat",
            85: "Tropical Smoothie=tropical smoothie cafe;Cava;Burger King;Shake Shack;Popeyes;KFC;Culver's;Olive Garden;Wingstop;Dairy Queen=dq",
            100: "Noodles & Company;Red Robin;Bagger Dave's;Zoup;Biggby=biggby coffee;Outback=outback steakhouse;Condado=condado tacos;Tim Hortons",
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'nothai',
        q: "Name something you'd order at No Thai.",
        answers: {
            10: 'Pad Thai;Fried rice=thai fried rice=chicken fried rice',
            15: 'Drunken noodles=pad kee mao=drunken noodle',
            30: 'Curry=red curry=green curry=yellow curry;Pad See Ew=pad see eew=pad siew;Thai iced tea=thai tea',
            60: 'Spring rolls=egg rolls=spring roll;Crab rangoon=crab rangoons=crab cheese;Basil fried rice=basil chicken=bangkok basil;Tofu;Peanut sauce=peanut curry',
            85: 'Massaman curry=massaman=panang curry=panang;Tom yum=tom yum soup=soup=tom kha;Cashew chicken=cashew',
            100: 'Extra spicy sauce=extra spicy=no thai spicy;Water=soda=drink;Lad na=rad na;Mango sticky rice=sticky rice',
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'pizzahouse',
        q: "Name something you'd order at Pizza House.",
        answers: {
            10: 'Pizza=deep dish=chicago style pizza=cheese pizza=pepperoni pizza;Feta bread',
            15: 'Milkshake=milkshakes=shake=shakes',
            30: 'Breadsticks=cheese bread=garlic bread;Calzone;Salad=chipati=caesar salad',
            60: 'Wings=chicken wings;Pasta=spaghetti=lasagna;Beer=cocktail=drinks;Mozzarella sticks=appetizers;Burger=fries;Sub=sandwich',
            85: 'Nachos=quesadilla;Chicken tenders=chicken fingers;Stromboli',
            100: 'Cookie=dessert=brownie;Soup;Soda=water=pop;Gluten-free pizza=gluten free;Ranch',
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'whyjoes',
        q: "Name a reason students go to Joe's.",
        loose: true,
        answers: {
            10: 'Late-night food=late night=drunk=drunk food=open late;Pizza slice=pizza=slice;Good=taste=best pizza',
            15: 'Quick lunch=lunch=fast=quick',
            30: 'After a game=game day=football;Cheap=price=affordable;After the bars=after going out=bars',
            60: 'Location=close=on south u=near campus;New York style=new york=nyc;Hungry=hunger;With friends=friends',
            85: 'Post-exam treat=after exam=studying;Tourists or parents in town=parents',
            100: 'Smells good walking by=smell;Nothing else is open=only thing open;Celebrity photos=pictures on wall',
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'leaverestaurant',
        q: 'Name something that makes you leave a restaurant before ordering.',
        loose: true,
        answers: {
            10: 'Long line=wait=long wait=line;Prices=expensive=price',
            15: 'No seating=no tables=full=crowded',
            30: 'Bad smell=smell;Rude staff=bad service=slow service=service;Dirty=dirty tables=unclean=bugs=mouse',
            60: 'Closed kitchen=kitchen closed=closing soon;Menu=nothing on menu=no vegetarian options=menu options;Forgot wallet=forgot id=wallet=no money;Bad reviews=reviews=empty',
            85: 'Seeing someone you know=ex=ex there;Too loud=loud=noise=music',
            100: 'Cash only=cash;Reservation only=no reservation=dress code;QR code menu=qr code;Emergency=fire alarm=phone call',
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'parentsvisit',
        q: "Name a place in Ann Arbor you'd take your parents when they visit.",
        loose: true,
        answers: {
            10: "Zingerman's=zingermans deli=zingermans delicatessen=zingermans roadhouse;Big House=michigan stadium=football game=stadium;The Diag=campus",
            15: 'Frita Batidos=frita=fritas',
            30: "Sava's;Law Quad=law library;Main Street=main;The Arb=nichols arboretum",
            60: 'Mani Osteria=mani;UMMA=art museum;Dining hall=south quad=mojo;Pizza House=joes=cottage inn;The M Den;Kerrytown=farmers market;Blank Slate',
            85: "Paesano=paesanos;Knight's=knights steakhouse;Gandy Dancer;Aventura;Angelo's;Museum of Natural History=natural history museum;Matthaei=botanical gardens",
            100: "Michigan Theater;Burton Tower;Weber's;Krazy Jim's=blimpy burger;Target=kroger=grocery store=costco;Literati=literati bookstore;The Earle=chop house",
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'grocery',
        q: 'Name a place students buy groceries in Ann Arbor.',
        answers: {
            10: "Target;Kroger;Trader Joe's",
            15: 'Meijer',
            30: 'Whole Foods;Walmart=walmart supercenter;CVS=walgreens',
            60: "Costco;Aldi;Plum Market=plum;Blue Market;Busch's",
            85: "H Mart;Way 1 Supermarket=way1;Argus Farm Stop=argus;People's Food Co-op=food coop=co-op;Farmers market=ann arbor farmers market=kerrytown market;Fresh Thyme",
            100: 'Hua Xing=hua xing asia market;Bombay Grocers=bombay=indian grocery;Galleria Asian Market=galleria;By the Pound;Produce Station;Instacart=amazon=amazon fresh;Tsai Grocery=tsai;Sparrow Market=sparrow',
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'doordash',
        q: 'Name something Michigan students order through DoorDash.',
        loose: true,
        answers: {
            10: 'Pizza;Burritos=chipotle=burrito=mexican;Burgers=mcdonalds=burger',
            15: 'Thai food=no thai=pad thai=thai',
            30: 'Chicken=canes=wings=chicken tenders=chicken nuggets;Sandwiches=subs=sandwich;Chinese food=panda express=chinese',
            60: 'Boba=bubble tea;Tacos=taco bell;Sushi=poke;Coffee=starbucks;Cookies=insomnia=insomnia cookies;Fries',
            85: 'Groceries=grocery;Indian food=curry=indian;Ramen=noodles=pho;Ice cream=milkshake',
            100: 'Breakfast=bagels=pancakes;Medicine=tylenol;Salad=cava=sweetgreen;Gyro=shawarma=halal;Alcohol=beer',
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'nightout',
        q: "Name something you'd wear on a weekend night out.",
        loose: true,
        answers: {
            10: 'Jeans=pants;Sneakers=shoes=air force ones;Dress=skirt=mini skirt',
            15: 'Jacket=leather jacket=coat',
            30: 'Crop top=top=tank top=shirt=going out top;Boots=heels;Sweater=hoodie=sweatshirt',
            60: 'Button-down=button up=polo=flannel;Jewelry=necklace=earrings=chain;Purse=bag=belt;Leggings=tights=bodysuit;Baseball cap=hat=beanie',
            85: 'Michigan gear=jersey=michigan shirt;Costume=theme outfit=cowboy boots;Shorts=t shirt',
            100: 'Cologne=perfume=makeup;No coat=nothing warm;Watch;Sunglasses;Frat shacket=shacket=pajamas',
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'leaveparty',
        q: 'Name a reason someone leaves a party early.',
        loose: true,
        answers: {
            10: 'Tired=sleepy=sleep;Boring=not fun=lame;Friends left=friends leaving=friends',
            15: 'Awkward=awkward atmosphere=social anxiety',
            30: 'Hungry=food=want pizza;Homework=exam=studying=class tomorrow;Too crowded=crowded=hot=sweaty',
            60: 'Too drunk=drunk=sick=throw up;Saw their ex=ex;Bad music=music=loud;Cops=police=shut down=got shut down;Work in the morning=work=early morning',
            85: 'Last bus=catch bus=bus;Left with someone=hooked up=met someone;Lost something=lost phone=phone died',
            100: "Don't know anyone=no one i know;Too cold=cold;Going to another party=better party=skeeps;Needs a bathroom=bathroom line=bathroom;Roommate locked out",
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'ruinweekend',
        q: 'Name something that ruins a weekend plan.',
        loose: true,
        answers: {
            10: 'Rain=weather=snow=storm;Homework=exam=studying=work;Friend cancels=canceled plans=friends cancel=cancel',
            15: 'Getting sick=sick',
            30: 'Long line=lines=wait;No ride=transportation=no car=bus;No money=money=broke=cost',
            60: 'Football loss=losing=game loss;Too tired=tired=sleeping=overslept;Drama=argument=fight;Sold out=tickets=no tickets',
            85: 'Family visit=parents=family;Fake ID gets taken=id=forgot id=bouncer',
            100: "Car trouble=car breaks down=parking;Bad hair day=nothing to wear=outfit;Group chat can't decide=indecision=group chat;Power outage=closed",
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'freehang',
        q: 'Name a place to hang out in Ann Arbor without spending money.',
        loose: true,
        answers: {
            10: 'The Diag;The Arb=nichols arboretum=arboretum;Michigan Union=union;Library=ugli=hatcher=shapiro',
            15: 'Law Quad',
            30: 'The Dude=duderstadt;Dorm lounge=dorm=friends dorm=friends house;UMMA=art museum',
            60: 'Palmer Field=palmer;Museum of Natural History=natural history museum=museum;Michigan League=league;Ross=winter garden;Gallup Park=gallup;Pierpont Commons=pierpont;Gym=ccrb=imsb=nq',
            85: 'Kerrytown=farmers market;Main Street;Matthaei Botanical Gardens=matthaei=botanical gardens;Wave Field=north campus;Bird Hills=bird hills park=island park=park;Kelsey Museum=kelsey',
            100: 'Graffiti Alley=graffiti;Trotter=trotter multicultural center;Detroit Observatory;Literati=bookstore;Huron River=argo=argo cascades;Elbel Field=elbel;Burton Tower;Nickels Arcade',
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'burgers',
        q: 'Name an Ann Arbor restaurant that sells burgers, open or closed.',
        answers: {
            10: "Frita Batidos=frita=fritas;Five Guys;McDonald's",
            15: 'Blimpy Burger=krazy jims=krazy jims blimpy burger',
            30: "Shake Shack;Wendy's;Hopcat;The Brown Jug;Burger King",
            60: "Zingerman's Roadhouse=roadhouse=zingermans;Buffalo Wild Wings=bdubs;Pizza House;Grizzly Peak;Skeeps=scorekeepers;Good Time Charley's=charleys;Ashley's;Dining hall=mojo=south quad;Culver's",
            85: "Knight's=knights steakhouse;Red Robin;Bagger Dave's;Sava's;Fleetwood Diner=fleetwood;Jolly Pumpkin;Casey's Tavern=caseys;Smashburger",
            100: "Wolverine State Brewing=wolverine state;Red Hawk;Old Town Tavern=old town;Detroit Street Filling Station=filling station;Chop House;Hunter House=hunter house hamburgers;Weber's",
        }
    },

    //////////////////////////// Sports

    {
        cat: 'Sports',
        id: 'varsity',
        q: 'Name a varsity sport played at Michigan.',
        answers: {
            10: 'Football;Basketball=mens basketball=womens basketball;Ice Hockey=hockey',
            15: 'Water Polo',
            30: 'Baseball;Softball;Soccer=mens soccer=womens soccer;Volleyball;Swimming & Diving=swimming=diving=swim;Tennis=mens tennis=womens tennis',
            60: 'Gymnastics=mens gymnastics=womens gymnastics;Track & Field=track;Wrestling;Lacrosse=mens lacrosse=womens lacrosse;Golf=mens golf=womens golf',
            85: 'Field Hockey;Rowing=crew=womens rowing',
            100: 'Cross Country',
        }
    },

    {
        cat: 'Sports',
        id: 'coaches',
        q: 'Name a head football coach at Michigan, from any era.',
        answers: {
            10: 'Jim Harbaugh=harbaugh;Bo Schembechler=schembechler=bo;Sherrone Moore=moore',
            15: 'Fielding Yost=yost=fielding h yost',
            30: 'Lloyd Carr=carr;Rich Rodriguez=rodriguez=rich rod;Brady Hoke=hoke;Kyle Whittingham=whittingham;Jake Dickert=dickert',
            60: 'Fritz Crisler=crisler;Gary Moeller=moeller;Bump Elliott=elliott',
            85: 'Bennie Oosterbaan=oosterbaan;Harry Kipke=kipke;Tad Wieman=wieman=elton wieman;George Little=little',
            100: 'Gustave Ferbert=ferbert;Langdon Lea=lea=biffy lea;William Ward=ward;William McCauley=mccauley;Frank Barbour=barbour;Frank Crawford=crawford;Mike Murphy=murphy',
        }
    },

    {
        cat: 'Sports',
        id: 'athletes',
        q: 'Name an athlete who played for Michigan.',
        answers: {
            10: 'Tom Brady=brady;Charles Woodson=woodson;JJ McCarthy=mccarthy;Blake Corum=corum;Aidan Hutchinson=hutchinson;Michael Phelps=phelps;Desmond Howard=howard',
            15: 'Gerald Ford=ford',
            30: 'Jalen Rose=rose;Chris Webber=webber;Juwan Howard;Denard Robinson=denard=shoelace;Trey Burke=burke;Jordan Poole=poole;Franz Wagner=wagner;Hunter Dickinson=dickinson;Donovan Edwards;Jim Harbaugh=harbaugh;Yaxel Lendeborg=yaxel=lendeborg;Quinn Hughes=hughes;Braylon Edwards',
            60: 'Glen Rice=rice;Tom Harmon=harmon;Barry Larkin;Dylan Larkin;Jake Butt=butt;Chad Henne=henne;Mike Hart=hart;Jake Long=long;Jabrill Peppers=peppers;Tim Hardaway Jr=hardaway=tim hardaway;Mitch McGary=mcgary;Nik Stauskas=stauskas;Moe Wagner=moritz wagner;Anthony Carter;Adam Fantilli=fantilli;Kyle Connor=connor;Naz Hillmon=hillmon;Jamal Crawford;Luke Hughes;Owen Power=power',
            85: 'Cazzie Russell=cazzie;Rudy Tomjanovich=tomjanovich=rudy t;Jim Abbott=abbott;Bennie Oosterbaan=oosterbaan;Dan Dierdorf=dierdorf;Brendan Morrison=morrison;Marty Turco=turco;Rumeal Robinson=rumeal;Zach Hyman=hyman;Max Pacioretty=pacioretty',
            100: 'Willis Ward;Jennie Ritter=ritter;Campy Russell;Terry Mills;Tiffany Ofili=ofili;Bill Freehan=freehan;Elise Ray=ray',
        }
    },

    {
        cat: 'Sports',
        id: 'quarterback',
        q: 'Name a former Michigan quarterback.',
        answers: {
            10: 'Tom Brady=brady;J.J. McCarthy=mccarthy',
            15: 'Denard Robinson=denard=shoelace',
            30: 'Jim Harbaugh=harbaugh;Chad Henne=henne;Cade McNamara=mcnamara;Shea Patterson=patterson',
            60: 'Devin Gardner=gardner;Brian Griese=griese;Elvis Grbac=grbac;Drew Henson=henson;John Navarre=navarre;Jake Rudock=rudock;Wilton Speight=speight;Alex Orji=orji;Davis Warren=warren',
            85: "Rick Leach=leach;Todd Collins=collins;Tate Forcier=forcier;Joe Milton=milton;Jack Tuttle=tuttle;Brandon Peters=peters;John O'Korn=okorn",
            100: 'Steve Smith;Dennis Franklin=franklin;Dennis Brown;Ryan Mallett=mallett;Demetrius Brown;Michael Taylor;Benny Friedman=friedman;Harry Newman=newman;Bob Timberlake=timberlake;Scott Dreisbach=dreisbach;Forest Evashevski=evashevski;Steven Threet=threet;John Wangler=wangler',
        }
    },

    {
        cat: 'Sports',
        id: 'rival',
        q: 'Name a school Michigan fans love to see lose.',
        answers: {
            10: 'Ohio State=ohio state university=osu=ohio=buckeyes;Michigan State=michigan state university=msu=state=spartans',
            15: 'Notre Dame=irish',
            30: 'Penn State=psu;Alabama=bama;USC;Texas',
            60: 'Minnesota=gophers;Iowa;Wisconsin;Washington;Oregon;Georgia;Northwestern=illinois;Indiana=purdue',
            85: 'Duke;Kentucky;Oklahoma;TCU;Nebraska;Clemson;Florida State=florida',
            100: 'Appalachian State=app state;Connecticut=uconn;Tennessee;Texas Tech;Harvard;Toledo;Stanford;Chicago=university of chicago;LSU;Arizona;Villanova;Miami',
        }
    },

    {
        cat: 'Sports',
        id: 'gamesong',
        q: 'Name a song fans hear at Michigan football games.',
        answers: {
            10: 'The Victors=hail to the victors;Mr. Brightside=brightside',
            15: 'Seven Nation Army',
            30: "Let's Go Blue;Pump It Up;Thunderstruck",
            60: "The Yellow and Blue=alma mater;Star-Spangled Banner=national anthem;Sweet Caroline;Don't Stop Believin'=dont stop believing;Jump Around;In the Big House=big house",
            85: 'Varsity;Blues Brothers=cant turn you loose=blues brothers medley=i cant turn you loose;Shout;Welcome to the Jungle;Enter Sandman',
            100: 'Temptation;Hawaiian War Chant=war chant;M Fanfare;Hey! Baby;Lose Yourself=eminem',
        }
    },

    {
        cat: 'Sports',
        id: 'gamewear',
        q: 'Name something you wear to a Michigan football game.',
        loose: true,
        answers: {
            10: 'Jersey=football jersey;Maize shirt=maize=yellow shirt=t shirt=shirt;Hoodie=sweatshirt',
            15: 'Hat=beanie=cap',
            30: 'Overalls=striped overalls=maize overalls;Jeans=pants;Jacket=coat;Sunglasses',
            60: 'Face paint=temporary tattoo=stickers;Gloves=scarf;Shorts=skirt;Sneakers=shoes=boots;Pom-pom=beads=necklace',
            85: 'Poncho=raincoat;Hand warmers=long underwear=layers;Block M earrings=earrings=hair ribbon=bow',
            100: 'Winged helmet=foam helmet=helmet;Body paint=no shirt=shirtless;Wolverine costume=costume;Bucket hat=cowboy hat;Sunscreen',
        }
    },

    {
        cat: 'Sports',
        id: 'tailgate',
        q: 'Name something you see at a Michigan tailgate.',
        loose: true,
        answers: {
            10: 'Beer=alcohol=drinks=cans;Food=burgers=hot dogs=grill;Cornhole=bags',
            15: 'Speakers=music=dj=speaker',
            30: 'Jerseys=maize outfits=maize=jersey;Flags=flag=michigan flag;Cups=red solo cups=beer pong=solo cups',
            60: 'Tents=tent=canopy;Football=people throwing football=throwing football;Alumni=old alumni=parents=families;Chairs=folding chairs=tables=table;Trash=empty cans',
            85: 'Trucks=rvs=rv=cars;Face paint=stickers;Coolers=cooler=ice',
            100: 'School bus=painted bus=painted ambulance;Dogs=dog;Port-a-potties=porta potty;Golf course=golf cart;Opposing fans=other team fans',
        }
    },

    {
        cat: 'Sports',
        id: 'gamedaygripe',
        q: 'Name something students complain about on game day.',
        loose: true,
        answers: {
            10: 'Weather=cold=rain=heat;Early kickoff=noon game=early=noon kickoff;Ticket prices=tickets=ticket',
            15: 'Traffic',
            30: 'Crowds=crowded=people=alumni;Losing=bad plays=playcalling=refs=bad game;Long lines=lines=bathroom lines',
            60: 'No cell service=service=signal=phone;Standing for four hours=standing=feet hurt;Bad seats=seats=seating;Hungover=drinking=headache',
            85: 'Walking to the stadium=walk=long walk;Food prices=water prices=concessions=expensive water;Parking',
            100: 'Clear bag policy=bag policy=clear bag;Commercial breaks=tv timeouts=commercials;Bus detours=bus=buses;Homework=studying;Sunburn',
        }
    },

    {
        cat: 'Sports',
        id: 'champs',
        q: "Name a player on Michigan's 2023 championship football team.",
        answers: {
            10: 'J.J. McCarthy=mccarthy;Blake Corum=corum',
            15: 'Donovan Edwards=edwards',
            30: 'Will Johnson;Mike Sainristil=sainristil;Roman Wilson;Colston Loveland=loveland;Mason Graham=graham',
            60: 'Kris Jenkins=jenkins;Kenneth Grant=grant;Zak Zinter=zinter;Junior Colson=colson;Cornelius Johnson;Rod Moore;Semaj Morgan=semaj;Alex Orji=orji;Kalel Mullings=mullings;Josh Wallace;Makari Paige=paige',
            85: 'Caden Kolesar=kolesar;AJ Barner=barner;Michael Barrett=barrett;Jaylen Harrell=harrell;Braiden McGregor=mcgregor;Drake Nugent=nugent;Karsen Barnhart=barnhart;LaDarius Henderson=henderson;Trevor Keegan=keegan;Derrick Moore;Josaiah Stewart=stewart;Trente Jones;Quinten Johnson;Tyler Morris;James Turner=turner;Tommy Doman=doman',
            100: "Jack Tuttle=tuttle;Davis Warren=warren;Ernest Hausmann=hausmann;Max Bredeson=bredeson;Rayshaun Benny=benny;Keon Sabb=sabb;Peyton O'Leary=oleary;Fredrick Moore;Jake Thaw=thaw;Ja'Den McBurrows=mcburrows;Myles Hinton=hinton;Cam Goode=goode;Greg Crippen=crippen",
        }
    },

    {
        cat: 'Sports',
        id: 'yell',
        q: 'Name something you yell during a Michigan football game.',
        loose: true,
        answers: {
            10: "Go Blue;Let's Go Blue;Defense",
            15: 'Beat Ohio=beat ohio state=ohio sucks',
            30: 'Hail=hail to the victors;Touchdown=score;Boo;Go=run=go go go',
            60: "Let's go;First down=move the chains;Come on ref=ref=refs=bad call;You suck=sucks=swearing;Catch it=throw it=throw the ball=tackle him",
            85: "Michigan=its great to be a michigan wolverine=great to be=wolverines;Hey=o=oh;Interception=fumble=sack;Player's name=corum=bryce",
            100: "Little brother;Sit down=down in front;Key play=keys;Wave;Who's got it better than us? Nobody=nobody=whos got it better than us;Bet",
        }
    },

    {
        cat: 'Sports',
        id: 'leavegame',
        q: 'Name a reason someone leaves a football game early.',
        loose: true,
        answers: {
            10: 'Blowout=winning by a lot=score=losing;Weather=cold=rain=heat=snow',
            15: 'Hungry=hunger=food',
            30: 'Homework=studying=exam;Tired=exhaustion=exhausted;Beat the traffic=traffic=crowds;Too drunk=drunk=sick=throwing up',
            60: 'Bored=boring;Friends leaving=friends;Bathroom=lines;Feet hurt=standing;Going to a party=party=bars',
            85: 'Phone died=phone dead=phone;Dehydrated=thirsty=sunburn=heat stroke',
            100: "Work=shift;Kicked out=ejected=security;Only came for the tailgate=only wanted pictures=already took photos;Lost their group=lost friends;Joe's line=beat line at joes",
        }
    },

    {
        cat: 'Sports',
        id: 'beatohio',
        q: 'Name something that happens when Michigan beats Ohio State.',
        loose: true,
        answers: {
            10: 'Celebrations=party=partying=celebrate;Rushing the field=storm the field=field storm;Singing The Victors=singing=victors',
            15: 'Social media posts=instagram=posts=memes',
            30: 'Cheering=screaming=yelling=chanting;Crying=happy tears=tears;Bars fill up=bars=drinking=skeeps',
            60: 'Crowd on the Diag=diag=streets=south u;Couch burning=burning couches=fire;Skipping class=no class=no studying;Hugging strangers=hugging=high fives;Trash talk=making fun of ohio=trolling',
            85: 'New merch=merch=t-shirts=shirts;Gold pants jokes=gold pants;Big Ten championship=big ten title=playoffs=playoff',
            100: 'Flag planting=planting the flag=fight=pepper spray;Ohio State fires someone=ryan day=fire coach;President emails everyone=email;Climbing light poles=climbing poles;Newspaper sells out=michigan daily',
        }
    },

    {
        cat: 'Sports',
        id: 'bigten',
        q: 'Name a Big Ten school other than Michigan.',
        answers: {
            10: 'Ohio State=ohio state university=osu=ohio;Michigan State=msu;Penn State=psu',
            15: 'Northwestern',
            30: 'Wisconsin;Indiana=iu;Purdue;Illinois=uiuc;UCLA;USC',
            60: 'Iowa;Minnesota;Oregon;Washington=uw',
            85: 'Nebraska;Maryland',
            100: 'Rutgers',
        }
    },

    {
        cat: 'Sports',
        id: 'venue',
        q: 'Name a Michigan athletic venue.',
        answers: {
            10: 'Michigan Stadium=big house;Crisler Center=crisler=crisler arena;Yost Ice Arena=yost',
            15: 'Canham Natatorium=canham',
            30: 'Ray Fisher Stadium=ray fisher=fisher=wilpon=wilpon complex;Schembechler Hall=schembechler;U-M Soccer Stadium=soccer stadium',
            60: 'Cliff Keen Arena=cliff keen=keen;Alumni Field=softball stadium;Al Glick Field House=glick=glick field house;Oosterbaan Field House=oosterbaan;Ocker Field=phyllis ocker field=ocker;Michigan Golf Course=golf course=um golf course',
            85: 'Ferry Field;Varsity Tennis Center=tennis center;Lacrosse Stadium=um lacrosse stadium;William Davidson Player Development Center=davidson=player development center;Stephen M. Ross Athletic Campus=ross athletic campus;Radrick Farms=radrick',
            100: 'Donald R. Shepherd Gymnastics Center=shepherd=gymnastics center;Bahna Wrestling Center=bahna=bahna wrestling;Weidenbach Hall=weidenbach;Indoor Track Building=indoor track;Rowing boathouse=boathouse;Regents Field;Junge Family Champions Center=junge',
        }
    },

    {
        cat: 'Sports',
        id: 'concessions',
        q: 'Name something you can buy at the Big House.',
        loose: true,
        answers: {
            10: 'Hot dog=hot dogs;Popcorn;Water=water bottle;Pretzel=pretzels=soft pretzel',
            15: 'Merch=merchandise=shirt=hoodie=hat',
            30: 'Nachos;Pizza;Soda=pop=coke;Beer=alcohol',
            60: 'Hot chocolate=coffee=cocoa;Peanuts=nuts=candied nuts;Candy=chocolate;Burger=chicken tenders=fries;Pom-pom=foam finger=flag;Ice cream=dippin dots',
            85: 'Program=game program;Walking taco=taco=brisket;Lemonade=gatorade;Donuts=kettle corn',
            100: 'Hand warmers=poncho=blanket;Seat cushion=seat;Winged helmet=helmet;Pickle=turkey leg;Kosher hot dog;Cotton candy',
        }
    },

    {
        cat: 'Sports',
        id: 'ticketcost',
        q: 'Name a reason a student football ticket might be expensive.',
        loose: true,
        answers: {
            10: 'Rivalry game=rivalry=ohio state=michigan state;Ranked matchup=ranked=big game=good opponent',
            15: 'Resale=resale demand=scalpers=resellers',
            30: 'High demand=demand=popular;Limited tickets=limited availability=sold out=supply;Good team=winning season=winning=playoffs',
            60: 'Night game=under the lights;Good weather=weather;Senior day=last game=final home game;Homecoming=family weekend=parents',
            85: 'Buying last minute=last minute;Good seats=front row=seats;Non-student wants it=validation=ticket validation',
            100: 'Famous guest=halftime show=performer;Greedy sophomore=greed;Maize Out;College GameDay=gameday=big noon',
        }
    },

    {
        cat: 'Sports',
        id: 'losetailgate',
        q: 'Name something you lose at a tailgate.',
        loose: true,
        answers: {
            10: 'Friends=your friends=group;Phone;Voice',
            15: 'Hat=cap=beanie',
            30: 'Sunglasses;Wallet=mcard=id=money;Dignity=self respect=pride',
            60: 'Keys=key;Memory=memories=sobriety;Jacket=hoodie=coat;Football ticket=ticket;Beer pong=cornhole=games=game',
            85: 'AirPods=headphones=charger;Shoes=shoe=sock;Appetite=hearing=balance',
            100: 'Track of time=time=kickoff;Speaker;Vape=lighter;Sunscreen;Earring=jewelry=necklace;Football',
        }
    },

    {
        cat: 'Sports',
        id: 'gamepost',
        q: 'Name something students post on Instagram after a game.',
        loose: true,
        answers: {
            10: 'Group photo=friends=friends photo=group picture;Outfit=outfits=game day outfit;Field=stadium=big house',
            15: 'Scoreboard=score',
            30: 'Crowd=student section=crowd video;Selfie=selfies;Tailgate=tailgate photos=drinks',
            60: 'Touchdown video=touchdown=highlight=video;Singing Mr. Brightside=mr brightside=brightside;Go Blue caption=go blue=hail;The band=marching band;Sunset=sky',
            85: 'Photo dump;Flyover=jets=planes;Parents=family=boyfriend=girlfriend',
            100: 'Injured feet=shoes=sunburn;Trash talk=meme=memes;Dog in a jersey=dog;Ticket=wristband;Player photo=player=famous person',
        }
    },

    {
        cat: 'Sports',
        id: 'fabfive',
        q: 'Name a member of the Michigan Fab Five.',
        answers: {
            10: 'Chris Webber=webber=c webb',
            15: 'Jalen Rose=jalen=rose',
            30: 'Juwan Howard=juwan=howard',
            85: 'Jimmy King=king',
            100: 'Ray Jackson=jackson',
        }
    },

    {
        cat: 'Sports',
        id: 'heisman',
        q: 'Name a Michigan player who won the Heisman Trophy.',
        answers: {
            10: 'Charles Woodson=woodson',
            30: 'Desmond Howard=desmond=howard',
            100: 'Tom Harmon=harmon',
        }
    },

    //////////////////////////// Right now

    {
        cat: 'Right now',
        id: 'headlines',
        q: 'Name a person, place or event from U-M news in 2025 or 2026.',
        answers: {
            10: "Men's basketball national title=basketball=national championship=basketball championship=ncaa championship=march madness=mens basketball=basketball won=national champions=natty;Sherrone Moore=moore=sherrone moore fired;Santa Ono=ono=ono leaving=santa ono leaving",
            15: 'Wolverine Village=new dorms=new dorm=new residence halls',
            30: 'Kyle Whittingham=whittingham=whittingham fired;Jake Dickert=dickert=new football coach=football coach;Domenico Grasso=grasso;Cybele Raver=raver=new president=c cybele raver',
            60: 'Early Decision=ed=early decision admissions;Tios closing=tios=tios closed;Record applications=applications=record number of applications;Yaxel Lendeborg=yaxel=lendeborg;Dusty May=may',
            85: 'Sports medicine institute=sports medicine;Blue Leprechaun closing=blue leprechaun=blue lep',
            100: 'Elbel Field=elbel=new elbel field;Harper Hall=royster harper hall',
        }
    },

    {
        cat: 'Right now',
        id: 'apps',
        q: 'Name an app or website U-M students use to get through the semester.',
        answers: {
            10: 'Canvas;Wolverine Access;Google Drive=google docs=google=gmail=google calendar;ChatGPT',
            15: 'Atlas',
            30: 'Gradescope;Piazza;Duo=duo mobile;Zoom;Handshake;iClicker;Quizlet;GroupMe;Instagram;LinkedIn;Reddit=r uofm=uofm reddit;Maizey',
            60: 'Magic Bus=mbus=michigan bus;LSA Course Guide=course guide;U-M GPT;Maize Pages;Yik Yak;Slack;Notion;Claude;Overleaf;GitHub;Rate My Professors=rate my professor=rmp;Michigan app=michigan mobile app=umich app;MDining=dining app=michigan dining;Discord;TheRide=the ride;TikTok',
            85: 'Schedule Builder;Lecture Capture=lecture recordings;Sessions=sessions at michigan;Spin;Autograder=autograder io;MCard=mcard app;MPrint;Ed Discussion=ed;Dropbox;CAEN',
            100: 'eCoach;MCommunity;Problem Roulette;Perusall',
        }
    },

    {
        cat: 'Right now',
        id: 'codes',
        q: 'Name a U-M course subject code, like the letters before a course number.',
        answers: {
            10: 'EECS;MATH;ECON;PSYCH=psychology;STATS=stat;CHEM=chemistry',
            15: 'SI',
            30: 'BIOLOGY=bio;PHYSICS;ENGLISH;ENGR;POLSCI=poli sci=political science;COMM;HISTORY;SPANISH;SOC=sociology;ACC;FIN;STRATEGY;DATASCI',
            60: 'IOE;MECHENG=me;BIOMEDE=bme;AEROSP=aero;CEE;MKT;MO;TO;PHIL=philosophy;LING=linguistics;ANTHRCUL=anthro;ANTHRBIO;ASTRO=astronomy;WGS;MCDB;EEB;FRENCH;GERMAN;PUBPOL;PUBHLTH;MOVESCI;ENVIRON;NEUROSCI;BIOLCHEM;ASIAN;FTVM;ROB;MATSCIE;CHE;BCOM',
            85: 'CLIMATE;EARTH;CLCIV;UROP;AAS;AMCULT;HISTART;MIDEAST;INTLSTD;ORGSTUDY;COGSCI;COMPLIT;RCHUMS;RCCORE;ARTDES;ARCH;SPACE;LATIN;GREEK;SLAVIC;PHYSIOL;ANATOMY;EDUC;NURS;KINESLGY;SPORTMGT=sm',
            100: 'NAVARCH;NERS;LHSP;JUDAIC;RCLANG;MUSICOL;THTREMUS;ALA;TCHNCLCM=tc',
        }
    },

    //////////////////////////// Traditions

    {
        cat: 'Traditions',
        id: 'victors',
        q: 'Give one word from the chorus of “The Victors.”',
        answers: {
            10: 'Hail;Victors=victor',
            15: 'Valiant',
            30: 'Michigan;Champions=champion',
            60: 'Conquering=conquring=conquerin;Heroes=hero;Leaders=leader;Best',
            85: 'West;To;The',
            100: 'And;Of',
        }
    },

    {
        cat: 'Traditions',
        id: 'lingo',
        q: 'Give a piece of U-M slang or a campus nickname.',
        answers: {
            10: 'Go Blue;Big House;UgLi;The Diag;Hail',
            15: 'The Arb',
            30: 'The Dude;MoJo;GSI;Skeeps;The Cube;The Fishbowl;South U;Blue Bus=blue buses',
            60: 'MLB;The League;The Hill;NoCo=north=north campus;Central=central campus;The Union;The Posting Wall;UMMA;NYPD;A2=ace deuce;The Daily;Tree Town;CCTC;Squad;Maize Out;Leaders and Best=leaders and the best;LSA;Umich=u of m=um;Backpacking=backpack',
            85: 'The Rock;B-school;Ulrichs;B-Baits;Blue books=blue book',
            100: 'Res College=rc=residential college;Michigan Time=umich time',
        }
    },

    {
        cat: 'Traditions',
        id: 'events',
        q: 'Name a U-M or Ann Arbor tradition, superstition or yearly event.',
        answers: {
            10: "Don't step on the M=block m=stepping on the m=the m;Game day=football saturday=football game=tailgating=tailgate=football saturdays;Hash Bash;Ohio State game=the game=osu game=beat ohio=ohio state",
            15: 'Painting the Rock=the rock;Naked Mile',
            30: 'Festifall;Welcome Week;Art Fair=ann arbor art fair;Singing The Victors=the victors;Spinning the Cube=the cube;Homecoming;Commencement=graduation;Feeding the squirrels=squirrels',
            60: 'Winterfest;Dance Marathon;Shakespeare in the Arb;Peony garden=peonies=peony bloom=peony garden in the arb;Maize Out;FestiFools=foolmoon;Kissing under the Engin Arch=engineering arch=west engineering arch=engin arch=engine arch',
            85: 'Rubbing the pumas=pumas=puma;Ann Arbor Film Festival=film festival;Dexter-Ann Arbor Run;Top of the Park=summer festival=ann arbor summer festival;Burton Tower bells=carillon=bells;Folk Festival=ann arbor folk festival',
            100: 'Mud Bowl;Messiah at Hill=messiah=handels messiah;Fountain walk=walking through the fountain=triton fountain=cooley fountain;MLK Symposium=mlk day',
        }
    },

    //////////////////////////// Yik Yak

    {
        cat: 'Yik Yak',
        id: 'dailycomplaint',
        q: 'Name something UMich students complain about every day.',
        loose: true,
        answers: {
            10: 'Buses=bus=blue bus;Weather=cold=snow=winter;Homework=workload=exams=classes',
            15: 'Dining halls=food=dining hall food',
            30: 'Tuition=cost;Rent=housing=landlord;Parking',
            60: 'Wi-Fi=internet=mwireless;Walking=long walk=hills;Construction',
            85: 'Registration=backpacking=waitlist;Canvas',
            100: 'Squirrels;Elevators=elevator',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'personality',
        q: 'Name something Michigan students make their entire personality.',
        loose: true,
        answers: {
            10: 'Ross=business school=business;Football=game day',
            15: 'Greek life=frat=fraternity=sorority=rushing;Engineering=cs=computer science',
            30: 'New York=from new york=new jersey=long island=east coast;Consulting=consulting club',
            60: 'Going to Michigan=umich=wolverine;Pre-med;Being busy=busy=no sleep',
            85: 'A cappella=acapella;Marching band=mmb;Coffee=matcha',
            100: 'Rowing=crew;Co-op=living in a coop',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'yakargument',
        q: 'Name something that would start an argument on UMich Yik Yak.',
        loose: true,
        answers: {
            10: 'Best dorm=dorm=dorms;Football=quarterback=coach;Greek life=frat=sorority',
            15: 'Dining hall rankings=dining hall=best dining hall',
            30: 'Ross=business school=ross vs engineering;Politics=election=protest;North Campus=north vs central',
            60: 'Club recruitment=clubs;Parking;Out of state students=out of state=in state;Dating=relationships',
            85: 'Best pizza=pizza=joes;Tipping',
            100: 'Bus etiquette=bus;Squirrels',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'freshman',
        q: 'Name a sign that someone is a freshman.',
        loose: true,
        answers: {
            10: 'Lanyard=wearing lanyard=mcard on lanyard;Traveling in a group=massive group=big group=group',
            15: 'Getting lost=lost=google maps=map',
            30: 'Avoiding the M=stepping on m=block m;Living in a dorm=dorm=markley=bursley',
            60: 'Wearing high school clothes=high school shirt=high school;Taking an 8 AM=8am;Going to every lecture=going to class=sitting in front;Wrong bus=getting on wrong bus',
            85: 'All Michigan gear=michigan gear=umich merch;Asking where a frat party is=frat party=frat',
            100: 'Printed schedule=schedule;Calling it the Shapiro Library=shapiro',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'outofstate',
        q: 'Name something an out-of-state student complains about.',
        loose: true,
        answers: {
            10: 'Tuition=cost=price;Snow=cold=weather=winter',
            15: 'Flights=flight=plane tickets',
            30: 'Lack of sunlight=no sun=gray sky=sunlight=clouds;Michigan drivers=drivers=driving',
            60: 'Being far from home=far=homesick=distance;Airport=dtw=getting to airport;No mountains or ocean=ocean=mountain=beach',
            85: 'Bad food=bagels=pizza=mexican food;Potholes=roads',
            100: 'Saying pop=pop=accent;The hand map=hand',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'overpriced',
        q: 'Name something a Michigan student considers overpriced.',
        loose: true,
        answers: {
            10: 'Rent=housing=apartment;Tuition=college',
            15: 'Parking=parking pass=parking ticket',
            30: 'Textbooks=books;Football tickets=game tickets=tickets;Coffee=latte=matcha=starbucks',
            60: 'Groceries=target;Dorms=dining plan=meal plan;Merch=mden=sweatshirt',
            85: "Joe's Pizza=pizza;Uber=lyft;Zingerman's=sandwich",
            100: 'Printing;Access codes=access code=homework code;Laundry',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'competitive',
        q: 'Name something Michigan students are unnecessarily competitive about.',
        loose: true,
        answers: {
            10: 'Internships=jobs=recruiting;GPA=grades=exam scores',
            15: 'Clubs=club recruitment=consulting clubs',
            30: 'Housing=apartments=leases;LinkedIn=connections;Course registration=registration=backpacking',
            60: 'How little sleep they got=sleep;How busy they are=busy;Dorms=best dorm;Study spots=library seats',
            85: 'Intramurals=im sports=im;Football seats=seats=student section',
            100: 'Trivia;Fantasy football',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'ruinday',
        q: "Name something that instantly ruins a Michigan student's day.",
        loose: true,
        answers: {
            10: 'Missing the bus=bus;Bad exam grade=bad grade=exam=failing',
            15: 'Canvas notification=canvas=grade posted',
            30: 'Rain=snow=weather=cold;Getting waitlisted=waitlist=didnt get class;Losing a football game=football loss=losing=ohio state',
            60: 'Rejection email=rejected=rejection;Parking ticket=ticket;Losing your MCard=mcard;Pop quiz=quiz',
            85: 'Laptop dying=dead laptop=laptop;Wet socks=puddle=slipping on ice=slipping',
            100: 'Stepping on the M=block m;Duo without your phone=duo',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'pretend',
        q: 'Name something Michigan students pretend to enjoy.',
        loose: true,
        answers: {
            10: 'Networking=coffee chats=coffee chat;Group projects=group project',
            15: 'Going to office hours=office hours',
            30: 'Waking up early=8am=morning;The cold=winter=snow=weather;Going out=parties=frat parties=bars',
            60: 'Football=game day=tailgating;Black coffee=coffee;The gym=working out=running;Their major=classes=studying',
            85: 'Consulting=their internship=internship;Dining hall food=dining hall',
            100: 'Improv shows=improv;A cappella concerts=acapella=concert',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'yak2am',
        q: "Name something you'd see someone complain about on Yik Yak at 2 AM.",
        loose: true,
        answers: {
            10: 'Roommates=roommate;Exams=studying=homework=exam',
            15: 'Relationships=their ex=ex=dating=love=situationship',
            30: 'Loud neighbors=noise=loud=music;Loneliness=lonely=no friends;Not sleeping=insomnia=cant sleep=sleep',
            60: 'Being hungry=hungry=food;Being single=single;Fire alarm=alarm',
            85: 'Parking=parking ticket;Roommate snoring=snoring',
            100: 'The heat in their dorm=heat=no ac;Sirens=helicopter=construction',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'neverdo',
        q: "Name something Michigan students say they'll do but never do.",
        loose: true,
        answers: {
            10: 'Go to the gym=gym=work out=exercise;Study earlier=start early=study=stop procrastinating',
            15: 'Sleep more=sleep=sleep earlier',
            30: 'Attend lecture=go to class=lecture=go to office hours;Meal prep=cook=eat healthy',
            60: 'Watch the recordings=lecture recording=catch up on lecture;Do the reading=reading=read;Save money=budget;Get off their phone=less tiktok=delete tiktok',
            85: 'Get lunch with someone=get lunch=catch up=hang out;Wake up early',
            100: 'Visit the Arb=arb;Call their parents=call home=call mom',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'comeback',
        q: 'Name something that causes an “academic comeback” announcement.',
        loose: true,
        answers: {
            10: 'Failed midterm=bad exam=midterm=failed exam;Low GPA=gpa=bad grade',
            15: 'Bad quiz=quiz=failed quiz',
            30: 'Missing assignments=missing assignment=late assignment;New semester=start of semester=second semester',
            60: 'Breakup=getting dumped;Email from an advisor=advisor=academic probation=probation;Finals=finals week',
            85: 'Parents calling=parents=mom;A good study playlist=playlist=new notebook',
            100: "Getting rejected from Ross=ross rejection=rejection;New Year's=new year",
        }
    },

    {
        cat: 'Yik Yak',
        id: 'closecanvas',
        q: 'Name something that makes you immediately close Canvas.',
        loose: true,
        answers: {
            10: 'Exam grade=grade=bad grade=midterm grade;Overdue assignment=missing assignment=late assignment=overdue',
            15: 'Surprise quiz=quiz=pop quiz',
            30: 'Announcement=new announcement;Due tonight=due today=1159=deadline',
            60: 'Class average=average=mean=statistics;Discussion post=discussion board=reply to classmate;Group project=group',
            85: 'Unread messages=inbox=notifications;To-do list=todo',
            100: 'Red missing label=red label;Locked module=locked=module',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'enemy',
        q: "Name a UMich student's biggest enemy.",
        loose: true,
        answers: {
            10: 'Winter=cold=snow=weather;North Campus buses=bus=buses',
            15: 'Alarm clock=alarm=mornings=8am',
            30: 'Wolverine Access;Group projects=group project;Ohio State=ohio=buckeyes',
            60: 'Canvas;Themselves=myself=procrastination;Autograder;Duo=duo push',
            85: 'Wind=ice=hills;Parking enforcement=parking=parking tickets',
            100: 'Geese=goose;Scooters=scooter=bikes',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'feelrich',
        q: 'Name something that makes an Ann Arbor student feel rich.',
        loose: true,
        answers: {
            10: 'Dining Dollars=blue bucks;Refund check=financial aid refund=refund',
            15: 'Free food=free pizza',
            30: 'Summer internship=internship=paycheck;Living in a high-rise=high rise=nice apartment=foundry lofts;Money from parents=parents=venmo from parents',
            60: 'Buying name-brand groceries=groceries=whole foods;Ordering DoorDash=doordash=uber eats;Having a car=car',
            85: 'Parking spot=parking;Selling football tickets=selling tickets',
            100: "In-unit laundry=laundry;Eating at Zingerman's=zingermans=sandwich",
        }
    },

    {
        cat: 'Yik Yak',
        id: 'notstudying',
        q: 'Name something Michigan students do instead of studying.',
        loose: true,
        answers: {
            10: 'TikTok=instagram=scrolling=phone=reels;Napping=nap=sleeping=sleep',
            15: 'Yik Yak',
            30: 'Watching football=watching sports=football;Video games=gaming=games;Hanging out with friends=friends=talking',
            60: 'Cleaning their room=cleaning=clean;Netflix=youtube=tv=movies;Going out=partying=bars;Eating=getting food=snacks',
            85: 'Making a study playlist=playlist;Going to the gym=gym;Online shopping=shopping',
            100: 'Rewriting their to-do list=to do list;Feeding squirrels=squirrels',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'apologyemail',
        q: 'Name something that deserves its own UMich apology email.',
        loose: true,
        answers: {
            10: 'Bus delays=bus=late bus;Wi-Fi outage=wifi=internet',
            15: 'Registration=wolverine access crash=wolverine access=waitlists',
            30: 'Dining hall closures=dining hall=food;Football loss=losing=football;Not canceling class in snow=no snow day=snow day=snow',
            60: 'Construction=noise;Tuition increase=tuition;Canvas outage=canvas down=canvas;Dorm heating=no ac=heat=air conditioning',
            85: 'Fire alarms=fire alarm;Parking',
            100: 'Early Decision=admissions;Broken elevators=elevator',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'redflag',
        q: 'Name something Michigan students call a red flag.',
        loose: true,
        answers: {
            10: 'Ohio State fan=ohio state=buckeye;Never going to class=skipping class=doesnt go to class',
            15: 'LinkedIn obsession=linkedin=networking',
            30: 'Bad roommate etiquette=messy=bad roommate=dirty;Being in a frat=frat=greek life;Being in Ross=ross=business major',
            60: 'Michigan State fan=michigan state=spartan;Not showering=bad hygiene=smells;Never replying=ghosting=leaves on read;Always talking about crypto=crypto=finance bro',
            85: 'Rude to bus drivers=rude=doesnt thank bus driver;Vaping=vape',
            100: 'Stepping on the M on purpose=stepping on m;Hates squirrels=squirrels',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'celebrate',
        q: 'Name something that would make the entire campus celebrate.',
        loose: true,
        answers: {
            10: 'Beating Ohio State=beat ohio=beat osu=osu=beating ohio;Canceled classes=no class=class canceled',
            15: 'Snow day=snow',
            30: 'National championship=natty=winning championship;Free tuition=tuition;Free food=pizza',
            60: 'Canceled finals=no finals=finals;Warm weather=first warm day=spring=sun;Beating Michigan State=beating state=beat msu',
            85: 'Extended spring break=longer break=spring break;New bus line=buses on time=bus',
            100: 'Free parking=parking;Free football tickets=tickets',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'attached',
        q: 'Name something Michigan students are emotionally attached to.',
        loose: true,
        answers: {
            10: 'Football team=football;Squirrels=squirrel',
            15: 'Favorite coffee shop=coffee=coffee shop',
            30: 'Laptop=computer=phone;Their dorm=dorm=dining hall;The Diag',
            60: 'Water bottle=stanley=hydro flask=owala;Big House=stadium;The Arb;Study spot=library=favorite library',
            85: 'Michigan hoodie=hoodie=sweatshirt;Headphones=airpods',
            100: 'The Cube;Burton Tower bells=bell tower=burton tower',
        }
    },

    {
        cat: 'Yik Yak',
        id: 'finalsweek',
        q: 'Name something you hear during finals week.',
        loose: true,
        answers: {
            10: "I'm cooked=cooked=im screwed=im done;I haven't started=havent started",
            15: "What's the curve?=curve=is it curved",
            30: 'Academic comeback=lock in=locking in=locked in;I need sleep=tired=no sleep=all nighter;I need coffee=coffee=energy drink',
            60: "What grade do I need to pass?=what do i need on final=grade need=pass;Is this seat taken?=seat taken=seat;When's your last final?=last final=when are you done",
            85: "Crying=sobbing;I'm dropping out=drop out",
            100: 'Can I see your cheat sheet?=cheat sheet;Free midnight breakfast=midnight breakfast=breakfast',
        }
    },

    //////////////////////////// Academics

    {
        cat: 'Academics',
        id: 'humbled',
        q: 'Name a class that has humbled a Michigan student.',
        answers: {
            10: 'EECS 281=281;MATH 116=116=calc 2=calculus 2;CHEM 210=orgo=orgo 1=organic chemistry',
            15: 'EECS 203=203=discrete math=discrete',
            30: 'MATH 115=115=calc 1=calculus 1;EECS 280=280;ECON 101=101;STATS 250=250;PHYSICS 140=140',
            60: 'EECS 370=370;EECS 376=376;MATH 215=215=calc 3;CHEM 215=orgo 2;PHYSICS 240=240;ECON 401=401;EECS 482=482=operating systems;CHEM 130=130;MATH 217=217',
            85: 'EECS 183=183;MATH 216=216;BIOLOGY 172=bio 172=172;STATS 412=412;EECS 470=470;ENGR 101;ECON 102',
            100: 'MATH 295=295;MATH 296=296;MECHENG 240=me 240;EECS 473;PHYSICS 160;AEROSP 225',
        }
    },

    {
        cat: 'Academics',
        id: 'profscares',
        q: 'Name something a professor says that scares students.',
        loose: true,
        answers: {
            10: 'Pop quiz=quiz;Cumulative final=cumulative;No curve=not curved=curve',
            15: 'Mandatory attendance=attendance',
            30: 'Closed notes=closed book=no cheat sheet=no notes;Participation counts=participation=cold call=ill be calling on people;Look at your neighbor=half of you will fail=fail',
            60: 'The average was low=average=the exam grades are out=grades out;See me after class=see me=come to office hours;Get into groups=group project=partner',
            85: 'This should be review=review=you should know this;No extensions=extension=late work',
            100: "The proof is left to you=left as an exercise=exercise=trivial;We're behind schedule=behind",
        }
    },

    {
        cat: 'Academics',
        id: 'beforereg',
        q: 'Name something students check before registering for a class.',
        loose: true,
        answers: {
            10: 'Rate My Professors=rate my professor=professor=rmp;Atlas',
            15: 'Workload=how hard it is=difficulty',
            30: 'Median grade=grades=grade distribution=average grade;Prerequisites=prereqs=requirements;Time=schedule=class time',
            60: 'Reddit=uofm reddit;Location=north or central=distance;Open seats=seats=waitlist=availability;Credits=number of credits',
            85: 'Final exam date=final=exam;Attendance policy=attendance=lecture recordings=recorded',
            100: 'Syllabus=syllabus archive;Textbook cost=textbook',
        }
    },

    {
        cat: 'Academics',
        id: 'excuse8am',
        q: 'Name an excuse for missing an 8 AM lecture.',
        loose: true,
        answers: {
            10: 'Overslept=slept in=sleeping;Sick=illness=not feeling well=cold',
            15: "Alarm didn't go off=alarm",
            30: 'Bus delay=bus=missed bus;Snow=weather=ice',
            60: "It's recorded=recorded=recording;Up late studying=studying=all nighter=homework;Doctor's appointment=appointment=doctor;Car trouble=traffic=car",
            85: 'Interview=job interview;Hungover=went out=party',
            100: 'Phone died=phone;Family emergency=family',
        }
    },

    {
        cat: 'Academics',
        id: 'examitem',
        q: 'Name something you bring to an exam.',
        loose: true,
        answers: {
            10: 'Pencil=pen=pencils;Calculator',
            15: 'MCard=id=student id',
            30: 'Cheat sheet=note sheet=notes;Eraser;Water=water bottle',
            60: 'Laptop=computer;Backpack=bag;Jacket=hoodie=sweater;Coffee=energy drink=caffeine',
            85: 'Watch;Ruler=highlighter;Snack=gum=mints',
            100: 'Good luck charm=lucky charm=lucky;Blue book;Tissues=tissue',
        }
    },

    {
        cat: 'Academics',
        id: 'examforget',
        q: 'Name something you forget to bring to an exam.',
        loose: true,
        answers: {
            10: 'Pencil=pen;Calculator',
            15: 'MCard=id=student id',
            30: 'Cheat sheet=note sheet=notes;Eraser',
            60: 'Charger=laptop charger;Water=water bottle;Laptop=computer;Everything I studied=knowledge=brain=what i studied',
            85: 'Watch;Calculator batteries=batteries=battery',
            100: 'Jacket=sweater=hoodie;Tissues=tissue;Blue book',
        }
    },

    {
        cat: 'Academics',
        id: 'afterexam',
        q: 'Name something students do immediately after an exam.',
        loose: true,
        answers: {
            10: 'Compare answers=talk about answers=ask friends;Sleep=nap;Complain=rant',
            15: 'Get food=eat=food',
            30: 'Cry=panic;Check Reddit=reddit;Check their phone=phone=text;Go out=party=drink',
            60: 'Calculate their grade=calculate grade=grade calculator;Look up the answers=google answers=check notes;Go home=leave=bus',
            85: 'Call their parents=call mom=call home;Check Yik Yak=yik yak;Study for the next one=study=next exam',
            100: 'Shower;Email the professor=email;Forget everything=forget',
        }
    },

    {
        cat: 'Academics',
        id: 'profemail',
        q: 'Name a reason a professor might email the entire class.',
        loose: true,
        answers: {
            10: 'Exam grades=grades=grade;Lecture cancellation=class canceled=canceled=sick',
            15: 'Deadline extension=extension',
            30: 'Cheating incident=cheating=honor code;Room change=location change=new room;Exam reminder=exam=reminder',
            60: 'Homework mistake=typo=error in homework=correction;Course evaluations=evaluations=evals;Syllabus change=syllabus=schedule change',
            85: 'Weather=snow;Zoom link=zoom=online',
            100: 'Lost item=lost and found=someone left something;Research opportunity=research=job',
        }
    },

    {
        cat: 'Academics',
        id: 'curved',
        q: 'Name something students hope gets curved.',
        loose: true,
        answers: {
            10: 'Midterm=exam=exams;Final=final exam',
            15: 'Quiz=quizzes',
            30: 'Overall grade=class=final grade;Project=projects;Homework=problem set',
            60: 'Lab report=lab=labs;Essay=paper;Orgo=chem=chemistry',
            85: 'Group project;Attendance=participation',
            100: 'Their GPA=gpa;Practical=presentation',
        }
    },

    {
        cat: 'Academics',
        id: 'officehours',
        q: 'Name something you hear during office hours.',
        loose: true,
        answers: {
            10: "I'm confused=confused=i dont get it;I have a question=question=quick question",
            15: 'What have you tried?=have you tried=what did you try',
            30: "Check the syllabus=syllabus;That's a good question=good question;Is this on the exam?=on the exam=exam",
            60: 'Is this right?=can you check this=check my answer;Can you explain that again?=explain=explain again;Join the queue=queue=whos next=line',
            85: "I can't tell you that=cant tell you=cant answer;Look at the slides=slides=lecture=notes",
            100: "Can I get an extension?=extension;We're out of time=out of time=time is up",
        }
    },

    {
        cat: 'Academics',
        id: 'passfail',
        q: 'Name a reason someone takes a class pass/fail.',
        loose: true,
        answers: {
            10: 'GPA protection=gpa=protect gpa=grade;Hard class=difficult=hard',
            15: 'Heavy workload=workload=busy',
            30: 'Difficult professor=bad professor=professor;Elective credit=elective=dont need it for major=not my major',
            60: 'Bad midterm=failing=bad exam;Just for fun=interest=curious=try something new;Less stress=stress=mental health',
            85: 'Lazy=doesnt want to try;Senioritis=senior=already has job',
            100: 'Language requirement=language=requirement;Friend is taking it=friends',
        }
    },

    {
        cat: 'Academics',
        id: 'badgroup',
        q: 'Name something that makes a group project terrible.',
        loose: true,
        answers: {
            10: 'Freeloading=freeloader=one person does everything=no one works;Ghosting=no response=not responding',
            15: 'Procrastination=last minute',
            30: 'Scheduling conflicts=scheduling=meeting times=schedule;Bad communication=communication',
            60: 'Bossy teammate=bossy=controlling=arguing=conflict;Bad work quality=bad work=chatgpt=ai;Random groups=assigned groups=strangers',
            85: 'Presentations=presenting=presentation;Peer reviews=peer evaluation',
            100: 'Someone drops the class=drops=drop;Merge conflicts=git=formatting',
        }
    },

    {
        cat: 'Academics',
        id: 'groupexcuse',
        q: 'Name an excuse for not doing your part of a group project.',
        loose: true,
        answers: {
            10: 'Sick=not feeling well;Forgot=i forgot;Busy=too much work',
            15: 'Other exam=exam=midterm',
            30: 'Internship interview=interview=recruiting;Family emergency=family;Computer broke=laptop=wifi=computer',
            60: 'Thought someone else did it=someone else=didnt know;Overslept=slept=tired;Out of town=traveling=flight',
            85: "Didn't see the message=didnt see=phone died;Confused by it=confused=didnt understand",
            100: "Football game=game day=tailgate;File didn't save=didnt save=deleted",
        }
    },

    {
        cat: 'Academics',
        id: 'lostlecture',
        q: "Name something a student does when they don't understand a lecture.",
        loose: true,
        answers: {
            10: 'ChatGPT=ai=claude=gemini;YouTube=watch video=khan academy;Google=look it up',
            15: 'Stop listening=zone out=give up=phone',
            30: 'Text a friend=ask friend=friend;Office hours=ask professor=ask gsi;Rewatch it=recording=lecture recording',
            60: 'Read the textbook=textbook=slides=notes;Nod along=nod=pretend=smile;Raise their hand=ask question=question',
            85: 'Leave=walk out;Cry=panic',
            100: 'Drop the class=drop=switch major;Play Wordle=wordle=games',
        }
    },

    {
        cat: 'Academics',
        id: 'negotiate',
        q: 'Name something a student might negotiate with a professor.',
        loose: true,
        answers: {
            10: 'Extension=deadline=due date;Grade=regrade=points back',
            15: 'Makeup exam=makeup=exam date',
            30: 'Late penalty=late work;Attendance=absence=participation;Extra credit',
            60: 'Rounding up=round up=rounding;Override=getting in class=waitlist;Recommendation letter=letter of rec=recommendation',
            85: 'Topic=project topic=paper topic;Partial credit',
            100: 'Incomplete;Page limit=word count=length',
        }
    },

    {
        cat: 'Academics',
        id: 'cheatsheet',
        q: 'Name something people put on their cheat sheet.',
        loose: true,
        answers: {
            10: 'Formulas=equations=formula;Practice problems=examples=example problem=past exam',
            15: 'Definitions=vocab=terms',
            30: 'Code=code snippets=syntax;Diagrams=graphs=drawings=pictures',
            60: 'Theorems=proofs=rules;Steps=how to solve=process;Lecture slides=slides=notes=screenshots',
            85: 'Unit conversions=units=constants;Derivatives=integrals=trig identities',
            100: 'Encouraging note=you got this=motivation=doodle;Their name=name',
        }
    },

    {
        cat: 'Academics',
        id: 'dropreason',
        q: 'Name a reason someone drops a class.',
        loose: true,
        answers: {
            10: 'Low grade=bad grade=failing;Bad professor=professor;Too hard=hard=difficult',
            15: 'Workload=too much work',
            30: "Schedule conflict=schedule=time;Lost interest=boring=bored;Don't need it=not required=changed major",
            60: 'Too early=8am;Got off another waitlist=better class=another class=waitlist;Too many credits=credits=overloaded',
            85: 'North Campus commute=far=location=commute;Mandatory attendance=attendance',
            100: 'Textbook cost=textbook=expensive;Presentations=group project',
        }
    },

    {
        cat: 'Academics',
        id: 'feelsillegal',
        q: 'Name something that feels illegal during an exam.',
        loose: true,
        answers: {
            10: 'Looking around=looking up=eye contact;Leaving early=leaving',
            15: 'Finishing before everyone else=finishing first=finishing early',
            30: 'Going to the bathroom=bathroom;Asking a question=question=raising hand;Being confident=confident=knowing the answer',
            60: 'Eating=opening snack=snacks=chewing;Stretching=cracking knuckles;Checking the time=watch=clock=time;Coughing=sneezing=sniffling',
            85: 'Using scratch paper=scratch paper;Dropping your pencil=dropping something=pencil',
            100: 'Smiling=laughing;Sharpening a pencil=sharpen pencil',
        }
    },

    {
        cat: 'Academics',
        id: 'bombexam',
        q: 'Name something a student says before absolutely bombing an exam.',
        loose: true,
        answers: {
            10: "We ball=ball;I'm chilling=chilling=im good;It's light=light work=easy",
            15: "I'll lock in=lock in=locked in",
            30: "I know enough=i know this=i got this=got this;It's curved=curve;I'll study tomorrow=tomorrow",
            60: "I went to every lecture=went to lecture=ive been to class;I'm cooked=cooked=im going to fail;It's only 20 percent=not worth much=percent",
            85: "C's get degrees;It's open note=open note=cheat sheet",
            100: "Trust the process=trust;It's multiple choice=multiple choice",
        }
    },

    {
        cat: 'Academics',
        id: 'regopen',
        q: 'Name something you race to do when your registration opens.',
        loose: true,
        answers: {
            10: 'Add classes=register=enroll=add class;Join the waitlist=waitlist',
            15: 'Open Wolverine Access=wolverine access=log in',
            30: 'Check Atlas=atlas;Refresh the page=refresh;Backpack classes=backpack=backpacking',
            60: 'Email an advisor=advisor=email;Check Rate My Professors=rate my professor=professor;Find a backup class=backup=plan b',
            85: 'Text your friends=friends=take class with friends;Approve Duo=duo',
            100: 'Email for an override=override;Swap sections=section=swap',
        }
    },

    {
        cat: 'Academics',
        id: 'badannounce',
        q: "Name something you'd never want a professor to announce before an exam.",
        loose: true,
        answers: {
            10: "No cheat sheet=no notes=closed notes;No calculators=calculator;It's harder than last year=harder=hard",
            15: 'No curve=not curved=curve',
            30: "It's cumulative=cumulative=everything;New material=material we didnt cover=not covered;Less time=time",
            60: 'All free response=free response=essay=no multiple choice;Negative points for guessing=guessing=negative points;No partial credit=partial credit',
            85: "You'll need your laptop=laptop=lockdown browser;No bathroom breaks=bathroom",
            100: 'We changed the room=room change=room=location;Oral exam=oral',
        }
    },

    //////////////////////////// Dorm life

    {
        cat: 'Dorm life',
        id: 'dormrank',
        q: 'Name something freshmen argue about when ranking dorms.',
        loose: true,
        answers: {
            10: 'Location=distance to class;AC=air conditioning;Dining hall=food',
            15: 'Bathrooms=bathroom=private bathroom',
            30: 'Room size=size=space;Social scene=social=friends=people',
            60: 'Age of the building=new=renovated=old;Cleanliness=clean=bugs=mice;Bus access=bus=north campus',
            85: 'Study spaces=study lounge=lounge;Laundry',
            100: 'View=windows;Elevators=stairs=elevator',
        }
    },

    {
        cat: 'Dorm life',
        id: 'bathroomgone',
        q: 'Name something that disappears from communal bathrooms.',
        loose: true,
        answers: {
            10: 'Toilet paper;Soap=hand soap',
            15: 'Shower products=shampoo=conditioner=body wash',
            30: 'Paper towels=paper towel;Towel=towels',
            60: 'Shower caddy=caddy;Toothbrush=toothpaste;Clothes=underwear=robe',
            85: 'Hair ties=hair tie=hair brush=brush;Razor',
            100: 'Shower shoes=flip flops=slides;Dignity=privacy',
        }
    },

    {
        cat: 'Dorm life',
        id: 'roommategripe',
        q: 'Name something your freshman roommate might complain about.',
        loose: true,
        answers: {
            10: 'Noise=loud=music=talking;Mess=cleanliness=messy=dirty',
            15: 'Guests=people over=boyfriend=girlfriend',
            30: 'Alarms=alarm=snoozing;Temperature=hot=cold=heat;Snoring',
            60: 'Lights on=lights=light=sleep schedule;Smell=trash=laundry;Eating their food=food=borrowing stuff',
            85: 'Phone calls=facetime=calls;Homesickness=homesick=classes',
            100: 'Bunk beds=lofted bed=bunk=bed;The fridge',
        }
    },

    {
        cat: 'Dorm life',
        id: 'dormwalls',
        q: 'Name something you can hear through dorm walls.',
        loose: true,
        answers: {
            10: 'Music=bass=singing;Talking=conversations=voices=people',
            15: 'Video games=gaming=yelling at games=yelling',
            30: 'Alarms=alarm;Phone calls=facetime=calls;Couples=sex=hooking up',
            60: 'Snoring;TV=movies=netflix;Laughing=laughter=party;Arguments=fighting=arguing',
            85: 'Footsteps=walking=stomping=furniture;Door slamming=doors',
            100: 'Pipes=water=toilet=shower;Crying;Guitar=instrument=practicing',
        }
    },

    {
        cat: 'Dorm life',
        id: 'radeals',
        q: 'Name something an RA might have to deal with.',
        loose: true,
        answers: {
            10: 'Noise complaints=noise=loud;Roommate arguments=roommate conflict=roommates',
            15: 'Lockouts=locked out=lost key',
            30: 'Unauthorized guests=guests=visitors;Alcohol=drinking=party=drunk residents;Drugs=weed=smoking',
            60: 'Homesick freshmen=homesick=crying=mental health;Bathroom messes=vomit=bathroom=clogged toilet;Fire alarms=fire alarm=fire drill',
            85: 'Planning events=events=bulletin boards=door decorations;Broken stuff=maintenance',
            100: 'Pests=mice=bugs;Illegal pets=pets=pet',
        }
    },

    {
        cat: 'Dorm life',
        id: 'laundryroom',
        q: 'Name something people forget in the dorm laundry room.',
        loose: true,
        answers: {
            10: 'Socks=sock;Clothes=their laundry=laundry;Detergent=tide pods',
            15: 'Laundry basket=basket=hamper=bag',
            30: 'Dryer sheets=dryer sheet;Underwear;Hoodie=hoodies=sweatshirt',
            60: 'Towel=towels;Sheets=bedding=blanket;MCard=id=wallet',
            85: 'AirPods=headphones=earbuds;Coins=money=cash',
            100: 'Keys=key;Stain remover=fabric softener',
        }
    },

    {
        cat: 'Dorm life',
        id: 'badbathroom',
        q: 'Name something that makes a dorm bathroom unbearable.',
        loose: true,
        answers: {
            10: 'Hair=hair in drain;Bad smell=smell=stench;Clogged toilet=toilet=poop',
            15: 'Wet floor=water=flooding',
            30: 'No soap=lack of soap=soap;No toilet paper=toilet paper;Vomit=puke=throw up',
            60: 'Cold showers=cold water=no hot water;Lines=waiting=crowded=line;Dirty sinks=sink=toothpaste',
            85: 'Mold;Being cleaned right when you need it=closed for cleaning=cleaning',
            100: 'People on the phone=phone calls=talking;Broken lock=stall doors',
        }
    },

    {
        cat: 'Dorm life',
        id: 'forgotpack',
        q: 'Name something freshmen forget to bring to college.',
        loose: true,
        answers: {
            10: 'Shower shoes=flip flops=slides;Umbrella=rain jacket;Extension cord=power strip',
            15: 'Laundry basket=hamper=laundry stuff',
            30: 'Scissors=tape;Fan=box fan;Medicine=tylenol=first aid;Winter coat=boots=coat',
            60: 'Hangers=command strips=hooks;Trash can=trash bags;Utensils=bowl=mug=can opener;Mattress topper',
            85: 'Documents=passport=social security card=birth certificate;Nail clippers=tweezers=sewing kit',
            100: 'Screwdriver=tools=tool kit;Batteries;Stamps',
        }
    },

    {
        cat: 'Dorm life',
        id: 'fromparents',
        q: "Name something students take from their parents' house for their dorm.",
        loose: true,
        answers: {
            10: 'Towels=towel;Snacks=food;Blankets=blanket=pillow=bedding',
            15: 'Hangers=hanger',
            30: 'Utensils=forks=spoons=silverware;Medicine=tylenol;Toilet paper=paper towels',
            60: 'Chargers=charger=extension cord;Mugs=cups=plates=bowls;Fan;Laundry detergent=detergent=cleaning supplies',
            85: 'Tools=screwdriver=scissors;Netflix password=password=streaming',
            100: 'Batteries;Family photos=photos=pictures;Suitcase=luggage',
        }
    },

    {
        cat: 'Dorm life',
        id: 'dormsmell',
        q: 'Name something that makes a dorm room smell bad.',
        loose: true,
        answers: {
            10: 'Laundry=dirty clothes=clothes;Trash=garbage',
            15: 'Leftover food=food=old food',
            30: 'Shoes=feet=socks;Dirty dishes=dishes;Roommate=body odor=not showering=sweat',
            60: 'Weed=smoke=vape;Wet towels=towel=mold;Microwave popcorn=popcorn=burnt food',
            85: 'Mini fridge=fridge=spoiled milk;Too much cologne=cologne=axe=perfume',
            100: 'Gym bag=gym clothes=hockey gear;The vents=vent=no ventilation=closed windows',
        }
    },

    {
        cat: 'Dorm life',
        id: 'dormwallsdecor',
        q: 'Name something people use to decorate dorm walls.',
        loose: true,
        answers: {
            10: 'Posters=poster;Pictures=photos=polaroids',
            15: 'LED lights=lights=string lights=fairy lights',
            30: 'Flags=flag=michigan flag;Tapestry=tapestries',
            60: 'Jerseys=jersey;Vinyl records=records=album covers;Fake vines=vines=fake plants;Whiteboard=calendar=corkboard',
            85: 'Mirror=clock;Postcards=stickers=tickets',
            100: 'Street signs=sign=license plate;Pizza boxes=boxes=cans=bottles',
        }
    },

    {
        cat: 'Dorm life',
        id: 'firealarm',
        q: 'Name a reason a dorm fire alarm might go off.',
        loose: true,
        answers: {
            10: 'Burnt popcorn=popcorn=microwave;Cooking smoke=cooking=burnt food',
            15: 'Fire drill=drill',
            30: 'Toaster=toast;Smoking=vaping=weed=vape;Someone pulled it=pulled=prank=accident=accidental',
            60: 'Ramen without water=ramen=noodles;Hair straightener=hair spray=hair dryer=shower steam;Candle=candles=incense',
            85: 'Actual fire=real fire=fire;Broken system=malfunction=faulty',
            100: 'Dust in the heater=heater=dust;Laundry room=dryer=lint',
        }
    },

    {
        cat: 'Dorm life',
        id: 'markleyroom',
        q: "Name something you'd find in a Markley room.",
        loose: true,
        answers: {
            10: 'Box fan=fan=fans;Mini fridge=fridge=microfridge;Bed=twin xl=beds',
            15: 'Mattress topper',
            30: 'Desk=chair=desk chair;Microwave;Posters=poster;Laundry=clothes=dirty clothes',
            60: 'Air freshener=febreze;Snacks=ramen=food;Roommate=freshman=freshmen=people;LED lights=lights',
            85: 'Humidifier=dehumidifier;Tapestry;Shower caddy=shower shoes',
            100: 'Radiator=heater;Mold;Gaming console=xbox=ps5=tv',
        }
    },

    {
        cat: 'Dorm life',
        id: 'bursley',
        q: 'Name something a Bursley resident complains about.',
        loose: true,
        answers: {
            10: 'Buses=bus=missing the bus=crowded bus;Distance from Central=far=location=distance',
            15: 'Weather=cold=snow=waiting in cold',
            30: 'Nothing to do on North=nothing to do=boring=isolated;Commute time=commute=waking up early',
            60: 'No AC=heat=hot;Small rooms=room=dorm;Dining hall lines=dining hall=food;Missing out on nightlife=parties=going out',
            85: 'Last bus=night bus=weekend bus;No restaurants nearby=restaurants=grocery',
            100: 'Deer=wildlife=geese;Hill up from the stop=hill',
        }
    },

    {
        cat: 'Dorm life',
        id: 'southquad',
        q: 'Name an advantage of living in South Quad.',
        loose: true,
        answers: {
            10: 'Dining hall=food;Location=central=close to class',
            15: 'Near Ross=ross=close to ross',
            30: 'Near the Union=union;AC=air conditioning;Close to friends=social=friends=people',
            60: 'Near State Street=state street=restaurants=food nearby;Walk to the Big House=stadium=big house=football;Near the gym=gym=imsb;Study spaces=study lounge=lounge',
            85: 'Nice bathrooms=bathroom;Athletes live there=athletes=famous athletes',
            100: 'View=views=tall;Elevators=elevator;Near Law Quad=law quad=law library',
        }
    },

    {
        cat: 'Dorm life',
        id: 'friendsdorm',
        q: "Name a reason someone goes to a friend's dorm instead of their own.",
        loose: true,
        answers: {
            10: 'AC=air conditioning;To hang out=friends=social=fun;Dining hall=food',
            15: 'Better room=bigger room=nicer',
            30: 'Closer to class=location=closer=central;Avoiding a roommate=roommate=quieter roommate',
            60: 'To study=studying=study lounge;TV or games=tv=video games=xbox=movie;A party=party=pregame',
            85: 'Cleaner bathroom=bathroom;Locked out=lost key',
            100: 'Free laundry=laundry;Missed the last bus=missed bus=bus',
        }
    },

    {
        cat: 'Dorm life',
        id: 'underbed',
        q: "Name something you'd find under a dorm bed.",
        loose: true,
        answers: {
            10: 'Shoes=shoe;Storage bins=bins=boxes=drawers;Suitcase=luggage',
            15: 'Dust=dust bunnies=dirt',
            30: 'Snacks=food=ramen;Laundry=clothes=socks;Mini fridge=fridge',
            60: 'Water bottles=case of water=water=drinks;Winter clothes=coat=boots;Trash=wrappers',
            85: 'Alcohol=beer;Vacuum=broom=cleaning supplies;Toilet paper=paper towels',
            100: 'Lost AirPod=airpods=pens=charger;Sports gear=skateboard=hockey stick;Air mattress',
        }
    },

    {
        cat: 'Dorm life',
        id: 'borrowfloor',
        q: 'Name something you borrow from someone on your floor.',
        loose: true,
        answers: {
            10: 'Charger=phone charger;Detergent=laundry detergent=tide pods;Scissors',
            15: 'Vacuum=broom=swiffer',
            30: 'Tape=stapler=pen;Food=snacks=salt=sugar;Clothes=dress=shirt',
            60: 'Band-aids=bandage=first aid;Calculator=textbook=notes;Hair dryer=straightener=makeup;Can opener=bottle opener=utensils',
            85: 'Iron=steamer=lint roller;Umbrella',
            100: 'Screwdriver=tools;Printer=stamps;Air pump=air mattress',
        }
    },

    {
        cat: 'Dorm life',
        id: 'missdorm',
        q: 'Name something students miss about living in a dorm.',
        loose: true,
        answers: {
            10: 'Dining halls=food=dining hall;Nearby friends=friends=social=people',
            15: 'Location=campus location=close to class',
            30: 'No utilities=utilities=no bills;Maintenance=someone fixing things;Not cleaning the bathroom=cleaning=janitors=custodians',
            60: 'Meeting new people=community=hall events=events;Roommate=roommates;Lounges=study lounge=lounge',
            85: 'Free toilet paper=toilet paper;Security=safety=front desk',
            100: 'Package room=mail room=packages;Fast Wi-Fi=wifi;Free heat=heat',
        }
    },

    //////////////////////////// Dining halls

    {
        cat: 'Dining halls',
        id: 'alwaysthere',
        q: "Name something that's always available in a dining hall.",
        loose: true,
        answers: {
            10: 'Cereal;Salad=salad bar;Pizza',
            15: 'Fruit=bananas=apples=banana=apple',
            30: 'Bread=toast=bagels;Water=milk=juice;Soda=pop=drinks',
            60: 'Peanut butter=pb&j=jelly;Coffee=tea;Pasta;Ice cream=soft serve=dessert;Burgers=fries=burger',
            85: 'Waffles=waffle;Rice=beans;Cookies',
            100: 'Hummus=tofu;Condiments=ketchup=hot sauce=ranch;Oatmeal=yogurt',
        }
    },

    {
        cat: 'Dining halls',
        id: 'excitedmenu',
        q: 'Name something students get excited to see on a dining hall menu.',
        loose: true,
        answers: {
            10: 'Chicken tenders=tenders=chicken nuggets=chicken strips;Mac and cheese=mac;Steak',
            15: 'Ice cream=soft serve',
            30: 'Fries=curly fries=waffle fries;Tacos=burrito=quesadilla=mexican;Pizza;Burgers=burger',
            60: 'Sushi=poke;Orange chicken=general tsos=chinese food;Wings=chicken wings;Brownies=cookies=dessert=cake',
            85: 'Pho=ramen=noodles;Brunch=pancakes=waffles=bacon',
            100: 'Halal chicken=butter chicken=curry=indian food;Salmon=shrimp=crab=seafood;Lamb=gyro',
        }
    },

    {
        cat: 'Dining halls',
        id: 'onplate',
        q: "Name something you'd put on a dining hall plate.",
        loose: true,
        answers: {
            10: 'Pizza;Chicken;Salad',
            15: 'Burger=burgers=cheeseburger',
            30: 'Pasta=spaghetti=noodles;Fries;Cookies=cookie=dessert',
            60: 'Rice;Fruit=banana=apple;Vegetables=broccoli=veggies;Eggs=scrambled eggs=bacon;Sandwich=wrap',
            85: 'Tofu=beans=falafel;Mashed potatoes=potatoes;Quesadilla=taco',
            100: 'Hummus=pita;Kimchi=dumplings;Couscous=quinoa;Cottage cheese=cheese',
        }
    },

    {
        cat: 'Dining halls',
        id: 'takeout',
        q: 'Name something students sneak out of the dining hall for later.',
        loose: true,
        answers: {
            10: 'Banana=bananas=fruit;Cookie=cookies;Apple=apples',
            15: 'Sandwich=pb&j',
            30: 'Muffin=muffins=pastry=donut;Bagel=bagels;Orange=oranges',
            60: 'Cereal=cereal in cup;Ice cream=ice cream cone;Chips=pizza;Water bottle filled up=water=coffee=soda',
            85: 'Silverware=fork=spoon=utensils;Cup=cups=mug=plate=bowl',
            100: 'Peanut butter=butter packets=condiments=ketchup;Tupperware full of food=tupperware=chicken;Napkins',
        }
    },

    {
        cat: 'Dining halls',
        id: 'diningcomplaint',
        q: 'Name something freshmen complain about at dining halls.',
        loose: true,
        answers: {
            10: 'Lines=line=long lines=crowded;Repetitive food=same food=repetitive;Bad food=taste=quality=bland',
            15: 'Limited hours=hours=closing early=closed',
            30: 'Seating=no seats=tables;Lack of variety=variety=options=choices',
            60: 'Stomach problems=food poisoning=stomach=sick;Undercooked chicken=raw chicken=undercooked=cold food;Few vegan options=vegan=dietary restrictions=allergies=halal;Out of food=ran out=out of clean cups=no forks',
            85: 'Weekend brunch lines=weekend=brunch;Cost=price=meal plan',
            100: 'The dish return=dishes=conveyor belt;Noise=loud;Broken ice cream machine=ice cream machine',
        }
    },

    {
        cat: 'Dining halls',
        id: 'backupmeal',
        q: 'Name something you eat when none of the dining hall food looks good.',
        loose: true,
        answers: {
            10: 'Cereal;Salad;Pizza',
            15: 'Sandwich=deli=grilled cheese',
            30: 'Toast=bread=bagel;Fries=burger;Ice cream=dessert=cookies',
            60: 'Fruit=banana=apple;PB&J=peanut butter=peanut butter and jelly;Pasta=noodles;Rice;Eggs=omelet',
            85: 'Waffle=waffles;Ramen at home=ramen=instant noodles=leave=doordash',
            100: 'Soup;Yogurt=granola=oatmeal;Hummus=chips',
        }
    },

    {
        cat: 'Dining halls',
        id: 'sodamix',
        q: 'Name something students mix together in the soda machine.',
        loose: true,
        answers: {
            10: 'Sprite;Coke=cola=pepsi=diet coke;Lemonade',
            15: 'Fruit punch=hi-c=punch',
            30: 'Root beer;Orange soda=fanta=orange fanta;Dr Pepper',
            60: 'Iced tea=sweet tea=tea;Powerade=gatorade=sports drink;Ginger ale;Mountain Dew',
            85: 'Cranberry juice=juice=apple juice=orange juice;Sparkling water=water=seltzer',
            100: 'Milk=chocolate milk;Coffee;Ice cream=float',
        }
    },

    {
        cat: 'Dining halls',
        id: 'squadvsmojo',
        q: 'Name a reason someone chooses South Quad over Mojo.',
        loose: true,
        answers: {
            10: 'Variety=more options=options;Location=closer=central;Better food=food=taste',
            15: 'Friends=meeting friends',
            30: 'Menu=better menu;Bigger=more seating=seats=size;Convenience=convenient=near class',
            60: 'Halal=dietary options=vegan=allergies;Nicer=newer=atmosphere=vibes;Hours=open later;Near Ross=ross',
            85: 'Lives there=live in south quad=dorm;Shorter line=less crowded=lines',
            100: 'To see athletes=athletes=famous athletes;Avoiding the Hill=hill=walking uphill',
        }
    },

    {
        cat: 'Dining halls',
        id: 'notable',
        q: 'Name something that makes finding a dining hall table impossible.',
        loose: true,
        answers: {
            10: 'Lunch rush=lunch=noon=rush hour;Large groups=group of freshmen=freshmen=big groups',
            15: 'Dinner rush=dinner=6pm',
            30: 'Limited seating=not enough seats=crowded;Family weekend=families=parents weekend=visitors;People studying=studying=laptops',
            60: 'Backpacks saving seats=saving seats=backpacks=bags;Good food day=chicken tenders=special menu;Sunday brunch=brunch=weekend',
            85: 'Sports teams=athletes=football team;Campus tours=tour group=tours=orientation',
            100: 'Dirty tables=dirty;Bad weather=rain=snow;Another dining hall closing=closed dining hall',
        }
    },

    {
        cat: 'Dining halls',
        id: 'diningdollars',
        q: 'Name a place you can spend Dining Dollars.',
        loose: true,
        answers: {
            10: 'Blue Market=blue markets=convenience store;Campus cafés=cafe=blue cafe=mdining cafe',
            15: 'Dining halls=dining hall',
            30: 'Michigan Union=union;Starbucks=coffee shop;Panda Express',
            60: 'Pierpont Commons=pierpont;Subway;Michigan League=league;Shapiro café=shapiro=ugli=berts cafe',
            85: 'Duderstadt café=duderstadt=dude=mujo;Palmer Commons=palmer;Markley=bursley=south quad=east quad',
            100: 'Fields Café=museum cafe=darwins;Law school café=law school',
        }
    },

    {
        cat: 'Dining halls',
        id: 'vending',
        q: 'Name something people buy from a campus vending machine.',
        loose: true,
        answers: {
            10: 'Chips=doritos=lays=cheetos;Candy=skittles=snickers=m&ms;Soda=pop=coke',
            15: 'Energy drink=red bull=celsius=monster',
            30: 'Granola bar=protein bar=nature valley;Water=water bottle;Chocolate=candy bar=reeses=kit kat',
            60: 'Gatorade=sports drink;Cookies=oreos=famous amos;Pretzels=popcorn;Gum=mints;Pop-Tarts=pop tart',
            85: 'Trail mix=peanuts=nuts;Iced coffee=frappuccino=coffee;Cheez-Its=goldfish=crackers',
            100: 'Medicine=tylenol=advil;Phone charger=charger;Emergency contraception=plan b',
        }
    },

    {
        cat: 'Dining halls',
        id: 'breakfast',
        q: 'Name something students eat for breakfast before class.',
        loose: true,
        answers: {
            10: 'Bagel=bagels;Cereal;Banana=fruit=apple;Coffee=just coffee',
            15: 'Granola bar=protein bar',
            30: 'Breakfast sandwich=egg sandwich;Toast=avocado toast;Eggs=bacon;Yogurt',
            60: 'Oatmeal=overnight oats;Muffin=pastry=croissant=donut;Nothing=skip breakfast=air;Waffles=pancakes=eggo',
            85: 'Smoothie=protein shake;Pop-Tart=pop tarts;Leftover pizza=pizza=leftovers',
            100: 'Breakfast burrito=burrito;Hash browns=hash brown;Energy drink=celsius=red bull',
        }
    },

    {
        cat: 'Dining halls',
        id: 'cannotdine',
        q: "Name something a student cooks when they can't use a dining hall.",
        loose: true,
        answers: {
            10: 'Ramen=instant noodles=noodles;Pasta=spaghetti;Eggs=scrambled eggs',
            15: 'Mac and cheese=kraft',
            30: 'Frozen pizza=pizza;Grilled cheese=sandwich;Rice=fried rice',
            60: 'Chicken=chicken breast;Quesadilla=tacos=burrito;Dumplings=frozen dumplings=potstickers;Chicken nuggets=nuggets=frozen food',
            85: 'Stir fry;Soup;Pancakes=oatmeal',
            100: 'Ground beef bowl=ground beef=burger;Salmon=steak;Curry;Hot dogs=hot dog',
        }
    },

    {
        cat: 'Dining halls',
        id: 'checkmenus',
        q: 'Name something students use to check dining hall menus.',
        loose: true,
        answers: {
            10: 'Michigan Dining website=dining website=mdining=website=michigan dining;Michigan app=umich app=app=dining app',
            15: 'Google=search',
            30: 'Friends=ask friend=text friend=group chat=roommate',
            60: 'Instagram=social media=tiktok;Yik Yak;Phone=laptop',
            85: 'Screens at the entrance=screen=tv=sign=posted menu;Just walking in=walk in=looking=go look',
            100: 'Student-made site=student website=discord bot=api;Dining staff=ask staff=worker;ChatGPT=maizey=ai',
        }
    },

    {
        cat: 'Dining halls',
        id: 'cafecarry',
        q: 'Name something you see someone carrying out of a campus café.',
        loose: true,
        answers: {
            10: 'Coffee=latte=iced coffee=cold brew;Bagel;Matcha=matcha latte',
            15: 'Sandwich=wrap=panini',
            30: 'Pastry=croissant=danish;Muffin=scone;Tea=chai=boba',
            60: 'Cookie=brownie;Smoothie=juice;Laptop=backpack=books;Water=soda=energy drink',
            85: 'Salad=soup;Sushi=fruit cup;Donut',
            100: "Cake pop=cake;Oatmeal=yogurt parfait=yogurt;Someone else's order=drink carrier=four coffees",
        }
    },

    {
        cat: 'Dining halls',
        id: 'withfriends',
        q: 'Name a reason dining halls are better with friends.',
        loose: true,
        answers: {
            10: 'Conversation=talking=conversations=gossip;Not eating alone=alone=company',
            15: 'Saving seats=saving table=someone holds table',
            30: 'Laughing=fun=jokes;Staying for hours=procrastinating=hanging out=sitting longer',
            60: "Trying each other's food=sharing food=trying food;People watching=judging people;Catching up=bonding=making memories;Less awkward=awkward",
            85: 'Complaining about the food=complaining about food=complaining;Someone grabs you dessert=getting you food=grab food',
            100: 'Guest swipes=swipe=guest swipe;Weird food challenges=food combinations=drink mixing',
        }
    },

    {
        cat: 'Dining halls',
        id: 'clubfood',
        q: 'Name something that convinces students to attend a club event.',
        loose: true,
        answers: {
            10: 'Free pizza=pizza;Free food=food=dinner',
            15: 'Free merch=merch=t-shirt=stickers',
            30: 'Snacks=donuts=cookies;No Thai;Coffee=boba=drinks;Friends=friends going',
            60: 'Resume boost=resume=networking=recruiters;Points for class=extra credit=attendance;Chipotle=joes pizza=panda express',
            85: 'Raffle=giveaway=prizes=gift card;Guest speaker=speaker=famous person',
            100: 'Cute people=crush=dating;Puppies=dogs=therapy dogs;Insomnia Cookies=insomnia',
        }
    },

    {
        cat: 'Dining halls',
        id: 'diagfood',
        q: "Name a food you'd expect at a Diag fundraising table.",
        loose: true,
        answers: {
            10: 'Donuts=donut=krispy kreme;Cookies=cookie;Brownies=brownie',
            15: 'Cupcakes=cupcake',
            30: 'Samosas=samosa;Bake sale treats=baked goods=muffins=cake;Pizza',
            60: 'Rice Krispies treats=rice krispies=rice crispy treats;Candy=chocolate=lollipops;Boba=lemonade=hot chocolate=drinks;Bagels',
            85: 'Dumplings=egg rolls=spring rolls;Cotton candy=popcorn',
            100: 'Spam musubi=musubi;Empanadas=tamales;Churros=baklava=mochi',
        }
    },

    {
        cat: 'Dining halls',
        id: 'postexam',
        q: "Name something you'd eat right after a three-hour exam.",
        loose: true,
        answers: {
            10: 'Pizza=joes;Burger=fries=mcdonalds;Burrito=chipotle',
            15: 'Ice cream',
            30: 'Noodles=ramen=pad thai=no thai;Chicken tenders=canes=wings=chicken;Tacos',
            60: 'Sushi=poke;Sandwich=sub;Cookies=insomnia cookies=chocolate=candy;Pasta=mac and cheese',
            85: 'Boba=bubble tea;Korean BBQ=kbbq=hot pot;Curry=indian food=halal',
            100: 'Steak;Dining hall food=dining hall;Soup=pho;Gyro=falafel=shawarma',
        }
    },

    //////////////////////////// Getting around

    {
        cat: 'Getting around',
        id: 'busroute',
        q: 'Name a U-M bus route, past or present.',
        answers: {
            10: 'Bursley-Baits=bb=bursley=baits',
            15: 'Northwood=northwood loop',
            30: 'Commuter North=commuter;Commuter South',
            60: 'Diag-to-Diag Express=diag to diag;Northwood Express=nw express',
            85: 'Med Express=medical express;Crisler Express=crisler;North-East Shuttle=north east',
            100: 'Wall Street-NIB=wall street=nib=wall street express;Campus Connector=connector;Oxford Shuttle=oxford',
        }
    },

    {
        cat: 'Getting around',
        id: 'buslate',
        q: 'Name a reason the Blue Bus makes you late.',
        loose: true,
        answers: {
            10: 'Traffic;Too full=overcrowded=overcrowding=full bus=crowded;Missed it=missed bus',
            15: "Didn't show up=never came=late bus=delayed",
            30: 'Construction=detour=road closed;Snow=weather=ice;Out of service',
            60: 'Driver switch=driver change=driver break=shift change;Too many stops=stops=slow loading=boarding;Two buses came at once=bunched=three buses at once',
            85: 'App was wrong=app=wrong time=tracker;Holding at the stop=waiting at stop=waiting at cctc',
            100: 'Train;Football game=game day=football;Geese crossing=geese=accident',
        }
    },

    {
        cat: 'Getting around',
        id: 'busstop',
        q: 'Name a place on campus where the Blue Bus stops.',
        answers: {
            10: 'CCTC=cc little=central campus transit center=geddes;Pierpont Commons=pierpont=pierpont common;Bursley=bursley hall',
            15: 'Michigan Union=union',
            30: 'Northwood=northwood 3=northwood 4=northwood 5=northwood housing;Markley=mary markley=observatory;Rackham=museum=power center',
            60: 'Baits=vera baits;Hill Auditorium=hill;Crisler Center=crisler=crisler lot;Cooley=fxb=bonisteel=murfin;Hospital=university hospital=michigan medicine',
            85: 'Oxford=oxford housing;State Street lots=state street=ross athletic campus;Kellogg Eye Center=kellogg=wall street',
            100: 'Glazier Way=glazier way lot;North Campus Research Complex=ncrc;Stadium=hoover;Green Road=green road lot',
        }
    },

    {
        cat: 'Getting around',
        id: 'waitbus',
        q: 'Name something you do while waiting for the bus.',
        loose: true,
        answers: {
            10: 'Check the bus app=check app=app=magic bus;Scroll TikTok=phone=instagram=tiktok;Listen to music=music=podcast',
            15: 'Complain',
            30: 'Text=call someone=call;Talk to friends=talk=friends;Freeze=shiver=be cold',
            60: 'Study=homework=read=notes;Look down the road=look for bus=stare;Consider walking=walk=start walking',
            85: 'Pace=pace around=stand awkwardly=stand;Eat=drink coffee=snack',
            100: 'Play a game=games=wordle;Post on Yik Yak=yik yak;Count how many people are ahead=people watch',
        }
    },

    {
        cat: 'Getting around',
        id: 'onbus',
        q: 'Name something you see people doing on the Blue Bus.',
        loose: true,
        answers: {
            10: 'Staring at phones=phone=scrolling=phones;Sleeping=napping=sleep;Listening to music=headphones=music',
            15: 'Talking=conversation=friends talking',
            30: 'Standing=holding the pole=holding on;Studying=homework=reading=laptop',
            60: 'Falling over=losing balance=stumbling=falling;Holding coffee=coffee=drinking;Talking on the phone=phone call;Eating=snacks',
            85: 'Avoiding eye contact=eye contact=staring out window=window;Thanking the driver=thank you=thank driver',
            100: 'Finishing an assignment=submitting homework;Hitting people with their backpack=backpack=backpacks;Carrying groceries=groceries=luggage',
        }
    },

    {
        cat: 'Getting around',
        id: 'busdriver',
        q: "Name something you don't want to hear from a Blue Bus driver.",
        loose: true,
        answers: {
            10: 'Out of service=not in service;Bus is full=full=no more room=next bus',
            15: 'Last stop',
            30: 'Everyone off=get off=switch buses;Wait for the next one=wait=another bus behind;Move back=move to the back=step back',
            60: "We're broken down=broken=broke down=flat tire;Driver change=switching drivers=wait for next driver;Detour=different route=wrong route",
            85: "I'm lost=lost=where am i;We're running late=delay=late=traffic",
            100: "Hold on tight=hold on=brakes;It's my first day=first day=new;Oops=uh oh",
        }
    },

    {
        cat: 'Getting around',
        id: 'trackbus',
        q: 'Name something Michigan students use to track buses.',
        loose: true,
        answers: {
            10: 'Magic Bus=mbus;Google Maps=google',
            15: 'Transit app=transit=transit apps',
            30: 'Michigan app=umich app=michigan;Apple Maps=apple',
            60: 'Screens at the stop=screen=sign at stop=stop display;TheRide app=the ride=myride=aaata;Eyes=looking down the street=looking',
            85: 'Friends on the bus=friends=text friend;Schedule=printed schedule=timetable',
            100: 'Student-made app=student app=discord;Moovit;Yik Yak',
        }
    },

    {
        cat: 'Getting around',
        id: 'whywalk',
        q: 'Name a reason someone might walk instead of taking the bus.',
        loose: true,
        answers: {
            10: 'Nice weather=weather=sunny;Short distance=close=near;Bus is crowded=crowded bus=full=crowded',
            15: 'Exercise=steps=health',
            30: 'Bus is late=delays=late=slow;Missed the bus=missed;Faster=walking is faster',
            60: 'With friends=friends=talking;Clear their head=fresh air=stress=music;No bus goes there=no route=route',
            85: 'Carsick=motion sickness=nausea;Getting food on the way=coffee=food;Bus stopped running=not running=no weekend bus',
            100: 'Avoiding someone=ex;Pokemon Go=pokemon;Saving the planet=environment',
        }
    },

    {
        cat: 'Getting around',
        id: 'transport',
        q: 'Name something students use to get around Ann Arbor.',
        loose: true,
        answers: {
            10: 'Bus=blue bus=buses;Walking=feet=legs=walk;Bike=bicycle',
            15: 'Scooter=electric scooter=spin',
            30: 'Car=driving;Uber=lyft=taxi',
            60: "Skateboard=longboard=penny board;TheRide=the ride=aaata=city bus;Friend's car=friends;E-bike=electric bike",
            85: 'Moped=vespa=motorcycle;Zipcar=rental car',
            100: 'Rollerblades=roller skates;Unicycle=onewheel=electric skateboard;Night ride=ride home=saferide;Wheelchair',
        }
    },

    {
        cat: 'Getting around',
        id: 'badwalk',
        q: 'Name something that makes walking across campus miserable.',
        loose: true,
        answers: {
            10: 'Snow;Rain;Cold=freezing=winter;Ice=slipping',
            15: 'Wind=windy',
            30: 'Heavy backpack=backpack=bag;Hills=hill=uphill;Heat=hot=humidity=sun',
            60: 'Construction=detour=closed sidewalk;Crowds=people=slow walkers;Being late=late=running;Puddles=slush=mud',
            85: 'Bad shoes=heels=blisters=shoes;Scooters=bikes=cars=traffic',
            100: 'Seeing someone you know=ex=small talk;Flyer people=flyers=tabling=clubs;Dead headphones=no music=airpods dead',
        }
    },

    {
        cat: 'Getting around',
        id: 'cctc',
        q: "Name something you'd find at CCTC.",
        loose: true,
        answers: {
            10: 'Buses=bus=blue buses=blue bus;Students=people=student',
            15: 'Bus shelters=shelter=bus stop=benches=bench',
            30: 'Backpacks=backpack;Long line=line=lines=crowd;Umbrellas=umbrella',
            60: 'Bus drivers=driver=bus driver;Trash cans=trash;Phones=phone=headphones;Heaters=heat lamp=heater;Signs=bus sign=screen=schedule',
            85: 'Bikes=bike rack=scooters;Snow=slush=puddles;Coffee cups=coffee',
            100: 'Museum pumas=pumas=puma;Squirrels=squirrel=pigeons;Lost gloves=glove=gloves',
        }
    },

    {
        cat: 'Getting around',
        id: 'northdest',
        q: 'Name a place students go to North Campus for.',
        loose: true,
        answers: {
            10: 'Duderstadt=dude=duderstadt center;Bursley=bursley hall;Engineering classes=engineering=class=classes',
            15: 'Pierpont Commons=pierpont',
            30: 'Beyster=bbb=bob and betty beyster building;EECS Building=eecs',
            60: 'Robotics Building=ford robotics=robotics=frb;Stamps=art and architecture=art school=taubman=architecture building;Music school=smtd=moore building=music;GGBL=gg brown=brown;Baits;North Campus Recreation Building=ncrb=gym',
            85: 'Lurie Engineering Center=lurie=lec=chrysler=lurie tower;FXB;Walgreen Drama Center=walgreen;Wilson Center=wilson student team project center',
            100: 'Wave Field=wave;Ford Library=gerald ford library;Cooley;Northwood;Music pond=pond;Leinweber Computer Science=leinweber',
        }
    },

    {
        cat: 'Getting around',
        id: 'missbus',
        q: 'Name a reason someone misses their bus.',
        loose: true,
        answers: {
            10: 'Left late=late=running late;Overslept=slept in=alarm',
            15: 'Bus came early=early',
            30: 'Wrong stop=wrong place=wrong side;App was wrong=wrong app=app;Too full=full=crowded',
            60: 'Getting food=coffee line=breakfast;Class ran over=class ran late=professor;Talking to friends=talking=friends;On their phone=phone=headphones=distracted',
            85: 'Forgot something=forgot laptop=mcard;Red light=crosswalk=traffic',
            100: "Tying their shoe=shoe=slipped=fell;Elevator=elevators=stairs;Driver didn't see them=driver left=driver",
        }
    },

    {
        cat: 'Getting around',
        id: 'aadriving',
        q: 'Name something that makes driving in Ann Arbor difficult.',
        loose: true,
        answers: {
            10: 'Pedestrians=students=jaywalking=people;Parking;Construction=road work=closed roads',
            15: 'One-way streets=one way',
            30: 'Snow=ice=winter=weather;Traffic=rush hour;Potholes=pothole=bad roads',
            60: 'Game day=football saturday=football;Buses=bus;Bikes=scooters=cyclists=bike lanes;Michigan drivers=drivers=bad drivers',
            85: 'Michigan lefts=michigan left=roundabouts=roundabout;Narrow streets=narrow=parked cars',
            100: 'Deer;Trains=train;Hills=hill;Crosswalk rules=crosswalks=crosswalk',
        }
    },

    {
        cat: 'Getting around',
        id: 'runningclass',
        q: "Name something you hope doesn't happen when you're running to class.",
        loose: true,
        answers: {
            10: 'Tripping=trip=falling=slipping=fall;Missing the bus=bus',
            15: 'Spilling your coffee=coffee=drop coffee',
            30: 'Laptop falling=laptop falls=dropping laptop=drop phone;Professor sees you=professor;Someone you know sees you=seeing someone=crush=ex',
            60: 'Red light=crosswalk=train;Stepping on the M=step on m;Rain=snow=puddle;Backpack opens=backpack=bag rips=backpack rips',
            85: 'Shoe untied=shoelace=shoe;Pants falling=pants rip=pants',
            100: 'Getting stopped by a flyer person=flyer=club tabling;Class was canceled=canceled;Wrong building=wrong room',
        }
    },

    {
        cat: 'Getting around',
        id: 'goinghome',
        q: 'Name something people complain about when traveling home for break.',
        loose: true,
        answers: {
            10: 'Flights=flight prices=expensive flights;Traffic;Airport delays=delay=canceled flight=delays',
            15: 'Uber prices=uber=lyft',
            30: 'Luggage=packing=suitcase;TSA line=security=airport lines=lines;Long drive=drive=distance',
            60: 'Weather=snow;Crowded bus=michigan flyer=bus;Homework over break=homework=exams before break;Layovers=layover=early flight',
            85: 'Having to move out=dorm closing=dorms close;Gas prices=gas',
            100: 'Family questions=family=relatives;Middle seat=crying baby=seat;Amtrak=train',
        }
    },

    {
        cat: 'Getting around',
        id: 'flyer',
        q: "Name something you'd bring on the Michigan Flyer to the airport.",
        loose: true,
        answers: {
            10: 'Suitcase=luggage=bag;Backpack;Phone',
            15: 'Headphones=airpods=earbuds',
            30: 'Snacks=food=snack;Water=water bottle;Ticket=boarding pass=reservation',
            60: 'Neck pillow=pillow;Laptop=homework;Charger=portable charger;Passport=id=license;Jacket=hoodie=coat',
            85: 'Book=kindle;Wallet=money=cash;Friend=friends',
            100: 'Blanket;MCard;Motion sickness medicine=dramamine=medicine;Tablet=ipad',
        }
    },

    {
        cat: 'Getting around',
        id: 'outside',
        q: 'Name a place Michigan students might travel to outside Ann Arbor.',
        loose: true,
        answers: {
            10: 'Detroit;Chicago=illinois;East Lansing=michigan state',
            15: 'Toledo=ohio=columbus',
            30: 'Grand Rapids;Toronto=canada=windsor;Ypsilanti=ypsi',
            60: 'New York=nyc=new york city;Traverse City=sleeping bear dunes;Florida=miami=spring break;Novi=somerset=troy=great lakes crossing;Cedar Point=sandusky',
            85: 'Dearborn;Mackinac Island=mackinac=upper peninsula=up=pictured rocks;Dexter=saline=chelsea;Cleveland=indianapolis',
            100: 'Frankenmuth;Hell=hell michigan;Holland=saugatuck;Niagara Falls',
        }
    },

    {
        cat: 'Getting around',
        id: 'worsebus',
        q: 'Name something worse than seeing your bus pull away.',
        loose: true,
        answers: {
            10: 'It was the last bus=last bus;Getting on the wrong bus=wrong bus;Failing an exam=exam=failing',
            15: "It's raining or snowing=rain=snow=cold",
            30: 'Dropping your phone=dropping phone=losing phone;Dropping your MCard=mcard=losing mcard;Making eye contact with the driver=driver saw you=eye contact;Being late to an exam=late to exam=late',
            60: 'Falling while chasing it=falling=tripping;Next one is out of service=out of service=next bus full=full bus;Next bus in 20 minutes=20 minutes=long wait=waiting',
            85: 'Your friends are on it=friends waving=friends;Leaving your laptop on it=left laptop=laptop',
            100: 'Losing to Ohio State=ohio state;Stepping on the M;Splashed by the bus=splashed=puddle',
        }
    },

    {
        cat: 'Getting around',
        id: 'latenorth',
        q: 'Name a reason someone is late to their North Campus class.',
        loose: true,
        answers: {
            10: 'Missed the bus=missed bus;Full bus=bus was full=crowded bus;Overslept=slept in',
            15: 'Traffic',
            30: 'Bus went out of service=out of service;Bus was late=late bus=slow bus=delayed;Back-to-back classes=class on central=previous class',
            60: 'Snow=weather;Wrong bus=got on wrong bus;Construction=detour;Got food=coffee=food line=lunch',
            85: 'Got lost=lost=couldnt find room=ggbl;Forgot it was on North=forgot=thought it was central',
            100: 'Geese=goose=deer;Driver change=driver switch;Napping on the bus=missed stop=fell asleep on bus',
        }
    },

    {
        cat: 'Getting around',
        id: 'nonorth',
        q: 'Name a reason someone has never been to North Campus.',
        loose: true,
        answers: {
            10: 'LSA major=lsa=not an engineer=ross;Bus ride=bus=long bus ride;Too far=far=distance',
            15: 'No classes there=no class=no reason=no need',
            30: 'Too cold=cold=weather;Lives on Central=central=lives in south quad;Nothing to do there=nothing to do=boring',
            60: "Doesn't know anyone there=no friends=friends;Lazy=dont want to=effort;Doesn't know how to get there=dont know how=scared of getting lost=lost",
            85: "Thinks it's a myth=myth=doesnt exist=not real;Just a freshman=freshman=new",
            100: "Boycotting it=pride=principle;Afraid of the geese=geese=wildlife;Can't find the right bus=wrong bus",
        }
    },

    //////////////////////////// Majors

    {
        cat: 'Majors',
        id: 'rosswords',
        q: 'Name something a Ross student says in every conversation.',
        loose: true,
        answers: {
            10: 'Networking=network;Consulting=consultant;Internship=intern',
            15: 'Coffee chat=coffee chats',
            30: 'Recruiting=recruitment;LinkedIn=connect on linkedin;Finance=investment banking=banking=ib',
            60: "Synergy=leverage=circle back=touch base;I'm in Ross=ross=business school;Case=case study=case competition;New York=nyc",
            85: 'Goldman=mckinsey=bain=bcg;Action-based learning=winter garden=section',
            100: 'Deck=slide deck=slides;Blazer=suit=business casual;Offer=return offer=superday',
        }
    },

    {
        cat: 'Majors',
        id: 'cscomplaint',
        q: 'Name something a computer science student complains about.',
        loose: true,
        answers: {
            10: 'Autograder;Debugging=bugs=errors;Internships=job market=jobs=no jobs',
            15: 'Memory leaks=segfault=segmentation fault',
            30: 'Office hours=office hours queue=queue;Projects=workload=eecs 281=281;Group projects=partner=teammates',
            60: 'AI taking their job=ai=chatgpt;LeetCode=coding interviews=technical interviews;Merge conflicts=git=github;Exams=eecs 203=handwritten code=eecs 376',
            85: 'C++=pointers=compiler=cpp;No sleep=sleep=deadlines',
            100: 'No windows in the BBB=bbb=dude=no sunlight;Waitlists=waitlist=enrollment;Honor code=cheating accusations',
        }
    },

    {
        cat: 'Majors',
        id: 'engmajor',
        q: 'Name a Michigan engineering major.',
        answers: {
            10: 'Computer Science=cs=computer science engineering=cse;Mechanical=me=mechanical engineering=meche',
            15: 'Aerospace=aero=aerospace engineering',
            30: 'Electrical=ee=electrical engineering;Industrial and Operations=ioe=industrial=industrial engineering;Biomedical=bme=biomedical engineering;Chemical=cheme=chemical engineering',
            60: 'Civil=civil engineering=cee;Robotics=rob;Computer Engineering=ce;Data Science=ds;Nuclear=nuclear engineering=ners',
            85: 'Materials Science=mse=materials=materials science and engineering;Environmental=environmental engineering=enve;Engineering Physics=ep',
            100: 'Naval Architecture=name=naval=naval architecture and marine engineering=marine engineering;Climate and Space=space sciences=clasp=climate=space science',
        }
    },

    {
        cat: 'Majors',
        id: 'premed',
        q: 'Name something a pre-med student is stressed about.',
        loose: true,
        answers: {
            10: 'MCAT;GPA=grades;Orgo=organic chemistry=chem 210',
            15: 'Med school applications=medical school=med school',
            30: 'Research=lab;Clinical hours=volunteering=shadowing=hospital',
            60: 'Letters of recommendation=recommendation letter=letters;Biochem=biochemistry=biology=bio;Physics;Other pre-meds=competition=comparing',
            85: 'Gap year=getting in;Cost=debt=loans',
            100: 'Personal statement=essay;CASPer=casper test;Extracurriculars=leadership=clubs',
        }
    },

    {
        cat: 'Majors',
        id: 'proglang',
        q: 'Name a programming language a Michigan CS student might use.',
        answers: {
            10: 'C++=cpp=c plus plus;Python=python3',
            15: 'Java',
            30: 'JavaScript=js;MATLAB;R',
            60: 'SQL;TypeScript=ts;Rust;HTML=css=html/css',
            85: 'Go=golang;Swift;Kotlin;Bash=shell;C Sharp',
            100: 'Julia;OCaml;Assembly=lc2k=arm;Verilog=systemverilog;Haskell;Lisp=scheme=racket;PHP;Ruby',
        }
    },

    {
        cat: 'Majors',
        id: 'engbag',
        q: "Name something you'd find in an engineering student's backpack.",
        loose: true,
        answers: {
            10: 'Laptop=computer;Calculator=ti-84;Charger=laptop charger',
            15: 'Water bottle=water',
            30: 'Notebook=paper=notes;iPad=tablet;Headphones=airpods',
            60: 'Energy drink=celsius=red bull=caffeine;Pencil=pen=pencils;Snack=granola bar=snacks;Textbook=book',
            85: 'Umbrella=gloves=hat;Resume=resumes=folder',
            100: 'Arduino=breadboard=raspberry pi;Engineering paper=green paper=graph paper;Calipers=safety glasses=goggles;Screwdriver=tools',
        }
    },

    {
        cat: 'Majors',
        id: 'coffeechat',
        q: 'Name a reason a Ross student has a coffee chat.',
        loose: true,
        answers: {
            10: 'Networking=network=connections;Internship=job=referral',
            15: 'Club recruitment=club=club membership=consulting club',
            30: 'Mentorship=mentor=advice;Recruiting=recruitment=company=interview prep',
            60: 'To look good on an application=application=required=points;To actually get coffee=coffee=free coffee;Learn about a career=career=industry=learn;Make friends=friends=meet people',
            85: 'Actually a date=date=flirting;Section mate=class project=project',
            100: 'To post about it=linkedin;Bored=procrastinating;Selling something=startup=pitching',
        }
    },

    {
        cat: 'Majors',
        id: 'csresume',
        q: 'Name something a CS student might put on their resume.',
        loose: true,
        answers: {
            10: 'Python;C++=cpp;Projects=personal project=project',
            15: 'Machine learning=ai=ml',
            30: 'Git=github;Java=javascript=react=sql;Internship=experience=software engineer=software engineering',
            60: 'GPA=education=coursework=eecs 281;Hackathon=mhacks=hackathons;Research=ia=teaching assistant=instructional aide;Docker=aws=linux=cloud',
            85: 'Data structures=algorithms=data structures and algorithms;Clubs=club=leadership',
            100: 'LeetCode;Excel=microsoft office;Discord bot=game=website;Chess=hobbies=interests',
        }
    },

    {
        cat: 'Majors',
        id: 'polisci',
        q: 'Name something a political science student loves talking about.',
        loose: true,
        answers: {
            10: 'Elections=election=voting;Politics=trump=president=current events;Law school=lsat=law',
            15: 'Policy=public policy',
            30: 'Debates=debate=arguing;Government=congress=senate;The Constitution=supreme court',
            60: 'International relations=foreign policy=war=geopolitics;Democracy=political theory=philosophy;D.C. internship=internship=washington=dc;History',
            85: 'Model UN=mock trial=mun;Polls=polling=statistics=538',
            100: 'Gerrymandering=redistricting=electoral college;Their op-ed=michigan daily=op ed;Machiavelli=locke=hobbes',
        }
    },

    {
        cat: 'Majors',
        id: 'bizslides',
        q: 'Name something a business student puts in a PowerPoint.',
        loose: true,
        answers: {
            10: 'Graph=chart=charts=graphs;SWOT analysis=swot',
            15: 'Recommendation=recommendations=next steps',
            30: 'Market size=tam=market sizing;Executive summary=summary=overview;Logos=pictures=logo=images',
            60: "Agenda=table of contents;Financials=revenue=projections=numbers=data;Porter's five forces=five forces=framework;Timeline=roadmap=gantt chart",
            85: 'Risks=risks and mitigations;Team photos=team slide=headshots;Competitors=competitive analysis=customer persona',
            100: 'Appendix;2x2 matrix=matrix=venn diagram;Thank you slide=questions=thank you;Sources=footnote',
        }
    },

    {
        cat: 'Majors',
        id: 'whydude',
        q: 'Name a reason an engineering student goes to the Dude.',
        loose: true,
        answers: {
            10: 'Study=studying=homework;Group meeting=group project=meeting;Computers=caen=caen lab=computer',
            15: 'Printing=printer=print',
            30: 'Coffee=mujo=cafe=food;Lab=project=work on project;Between classes=kill time=hang out',
            60: "3D printing=3d print=fab lab=fabrication studio;Office hours;It's open late=open late=all nighter=24 hours;Library=books",
            85: 'Nap=sleep;Bathroom=warm up=charge laptop',
            100: 'Design Lab=visualization studio=vr=midas;Recording studio=audio studio=groundworks=video studio;Escape Central=nowhere else on north',
        }
    },

    {
        cat: 'Majors',
        id: 'chembag',
        q: "Name something you might find in a chemistry student's lab bag.",
        loose: true,
        answers: {
            10: 'Goggles=safety goggles=safety glasses;Lab coat=coat;Lab notebook=notebook',
            15: 'Gloves=nitrile gloves',
            30: 'Calculator;Pen=pencil=sharpie;Lab manual=manual=textbook',
            60: 'Closed-toe shoes=shoes;Long pants=pants=change of clothes;Laptop=ipad;Hair tie=hair ties',
            85: 'Molecular model kit=model kit=models;Periodic table;Lab report=prelab',
            100: 'Padlock=lock;Spatula=stir bar=test tube=vial=beaker;Snack=snacks;MCard',
        }
    },

    {
        cat: 'Majors',
        id: 'consultword',
        q: 'Name a word a consulting club uses in every presentation.',
        loose: true,
        answers: {
            10: 'Strategy=strategic;Impact=impactful;Optimize=optimization',
            15: 'Synergy=synergies',
            30: 'Efficiency=efficient;Leverage;Client=clients',
            60: 'Implement=implementation;Opportunity=opportunities;Growth=scale=scalable;Value=value add;Recommendation=recommend;Solution=solutions',
            85: 'Stakeholder=stakeholders;Insights=insight=data-driven;Framework=deliverable',
            100: 'Holistic=robust;Pain points=pain point;Pro bono;Feasibility=viable;Low-hanging fruit',
        }
    },

    {
        cat: 'Majors',
        id: 'architecture',
        q: 'Name something architecture students spend hours working on.',
        loose: true,
        answers: {
            10: 'Models=model=building models;Drawings=drawing=drafting=sketches',
            15: 'CAD=autocad=revit',
            30: 'Renders=rendering=rhino;Floor plans=floor plan=plans=blueprints',
            60: 'Portfolio;Studio project=studio=project;Laser cutting=laser cutter=3d printing;Presentation boards=boards=final review=presentation',
            85: 'Photoshop=illustrator=adobe;Gluing=glue=cutting=foam board',
            100: 'Section cuts=section=elevations;Staying awake=no sleep=sleeping in studio;Tiny trees=tiny people',
        }
    },

    {
        cat: 'Majors',
        id: 'aftergrad',
        q: "Name something a Michigan student says they'll do after graduation.",
        loose: true,
        answers: {
            10: 'Consulting=consultant;Tech=software engineer=big tech=software;Finance=investment banking=banking;Grad school=masters=phd',
            15: 'Medical school=med school=medicine=doctor',
            30: 'Law school=lawyer=law;Get a job=work=job;Move to New York or Chicago=move=new york=chicago=nyc',
            60: 'Travel=europe=backpack europe;No idea=i dont know=figure it out=idk;Move back home=live with parents=home;Gap year=take a break',
            85: 'Startup=start a company=entrepreneur;Teach=teach for america=teacher;Sleep',
            100: 'Peace Corps=nonprofit=volunteer;Stay in Ann Arbor=ann arbor;Win the lottery=marry rich=retire;Ski bum=farm',
        }
    },

    {
        cat: 'Majors',
        id: 'statsmajor',
        q: 'Name a major that involves statistics.',
        answers: {
            10: 'Statistics=stats;Data Science=data=ds;Economics=econ',
            15: 'Psychology=psych',
            30: 'Math=mathematics=actuarial math=actuarial science;Business=bba=finance=ross;Industrial and Operations Engineering=ioe=industrial engineering',
            60: 'Computer Science=cs;Sociology;Political Science=polisci;Biology=bio=neuroscience;Information=information analysis=si',
            85: 'Public Health=epidemiology;Quantitative Finance=quant finance=mathematics of finance;Physics=engineering;Cognitive Science=cogsci',
            100: 'Linguistics;Sport Management=sports management=kinesiology;Environment=environmental science;Nursing;Anthropology;Astronomy',
        }
    },

    {
        cat: 'Majors',
        id: 'whychange',
        q: 'Name a reason a student changes their major.',
        loose: true,
        answers: {
            10: 'Difficult classes=too hard=hard=failing;Salary=money=pay;Lost interest=boredom=boring=not interested',
            15: 'Career prospects=job market=jobs',
            30: 'Workload=stress=too much work;Found something they love=found something better=new interest=passion;Bad grades=gpa',
            60: "Didn't get into Ross=rejected=didnt get in=ross;Parents=family=pressure;Bad professor=professor;One great class=great professor=intro class",
            85: 'Friends=friends in major;Graduate sooner=graduate on time=credits=fewer requirements',
            100: 'North Campus commute=north campus=bus;AI=chatgpt;Internship experience=internship=hated internship',
        }
    },

    {
        cat: 'Majors',
        id: 'engcompany',
        q: 'Name a company Michigan engineering students dream of working for.',
        answers: {
            10: 'Google;Apple;Microsoft;NVIDIA',
            15: 'SpaceX',
            30: 'Tesla;Amazon;Meta=facebook;Ford=ford motor',
            60: 'General Motors=gm;Netflix;Boeing;OpenAI;NASA;Lockheed Martin=lockheed',
            85: 'Anthropic;Rivian;Intel=amd;Qualcomm=texas instruments;Northrop Grumman=raytheon=rtx;Toyota=honda=stellantis',
            100: 'Blue Origin;Jane Street=citadel;Anduril;Duolingo=spotify;KLA;Disney=imagineering=lego;Boston Dynamics',
        }
    },

    {
        cat: 'Majors',
        id: 'bizcompany',
        q: 'Name a company Michigan business students dream of working for.',
        answers: {
            10: 'McKinsey=mckinsey and company;Goldman Sachs=goldman;Bain=bain and company;BCG=boston consulting group',
            15: 'JPMorgan=jpmorgan chase=chase',
            30: 'Deloitte;Morgan Stanley;Google=apple=microsoft=amazon',
            60: 'Blackstone;Bank of America=bofa;EY=ey parthenon=ernst and young;PwC=pricewaterhousecoopers;KPMG;BlackRock;Citi=citigroup=citibank',
            85: 'Evercore;Nike;Procter & Gamble=p&g;KKR;Lazard;Accenture;Disney=netflix',
            100: 'Centerview;PJT=pjt partners;Moelis;Jane Street=citadel;Oliver Wyman;LVMH;Houlihan Lokey;William Blair;Kearney',
        }
    },

    {
        cat: 'Majors',
        id: 'hardermajor',
        q: "Name something every major thinks is harder than everyone else's.",
        loose: true,
        answers: {
            10: 'Exams=tests=exam;Workload=work;Homework=problem sets=assignments',
            15: 'Job search=recruiting=getting a job',
            30: 'Projects=group projects;Classes=courses=weeder class=weed out class;Major itself=their major=major',
            60: 'Professors=professor;Labs=lab;Grading=curve=grades=gpa;Papers=essays=reading=writing',
            85: 'Getting in=applications=admissions;Capstone=thesis=senior project',
            100: 'Explaining it to relatives=explaining their major=explaining;Commute=bus=north campus;Schedule=sleep=lack of sleep',
        }
    },

    {
        cat: 'Majors',
        id: 'engdoubt',
        q: 'Name something that makes an engineering student question their major.',
        loose: true,
        answers: {
            10: 'EECS 281=281=eecs;Failing an exam=exam=bad grade=midterm;Calc=math 116=math=calculus',
            15: 'Physics=physics 140=physics 240',
            30: "All-nighters=no sleep=sleep=workload;LSA friends' free time=lsa friends=friends having fun=friends in other majors;Job market=no internship=rejection",
            60: 'Autograder=debugging=code;North Campus=bus to north=bus;Group projects=group project=teammates;Problem sets=homework=lab=labs',
            85: 'Thermodynamics=thermo=statics=circuits=signals;Seeing Ross salaries=ross=business majors',
            100: 'ENGR 100=engr 101;No dating life=gender ratio=social life;The Dude at 3 AM=dude=sunrise at dude',
        }
    },

    //////////////////////////// Clubs and careers

    {
        cat: 'Clubs and careers',
        id: 'linkedinpost',
        q: "Name a word in every Michigan student's LinkedIn announcement.",
        loose: true,
        answers: {
            10: 'Excited;Thrilled=thrilled to announce;Happy=pleased',
            15: 'Humbled=honored',
            30: 'Grateful=thankful=blessed;Announce=share=announcement;Internship=intern=incoming',
            60: 'Delighted=proud;Opportunity=opportunities;Journey=next chapter;Summer=analyst=joining',
            85: 'Mentors=support=thank you=network;Learned=growth=learning',
            100: 'Ecstatic=elated;Stay tuned;Beyond=looking forward=forward;Leaders and best=go blue',
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'linkedinmeeting',
        q: 'Name something a student adds to LinkedIn after one club meeting.',
        loose: true,
        answers: {
            10: 'Member=club member=club name;Analyst;Consultant=associate consultant',
            15: 'Associate',
            30: 'Leadership role=leadership=leader;President=vice president=founder;Project manager=manager',
            60: 'Skills=skill=teamwork=communication;Everyone in the club=connections=new connections;Board member=eboard=director=executive board;Experience=project',
            85: 'Profile picture=headshot=photo;Post about it=post=announcement',
            100: 'Certification=certificate;Strategist=specialist=advisor;Volunteer=ambassador',
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'clubapp',
        q: 'Name something included in a club application.',
        loose: true,
        answers: {
            10: 'Resume;Essay=short essays=essays=essay question=written response;Interview=interviews',
            15: 'GPA=grades',
            30: 'Name=email=contact info;Availability=schedule;Why do you want to join?=why=why us=interest',
            60: 'Major=year=graduation year;Headshot=photo=picture;Transcript=courses;Cover letter=coffee chats=coffee chat;Fun fact=fun question=creative question',
            85: 'References=reference;Case study=case=video=video response;LinkedIn=portfolio',
            100: 'Dues=application fee;Favorite song=playlist;Uniqname;Who referred you=referral',
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'consultinterview',
        q: 'Name a question consulting clubs ask in interviews.',
        loose: true,
        answers: {
            10: 'Tell me about yourself=about yourself=introduce yourself;Why consulting?;Why this club?=why our club=why us',
            15: 'Market sizing=how many=estimate=guesstimate',
            30: 'Strengths=strength;Weaknesses=weakness;Tell me about a time you led=leadership=time you led',
            60: 'Case question=case=case study=profitability case;Walk me through your resume=resume;A time you failed=failure=time you failed=challenge;Teamwork=conflict=team conflict=time you worked in team',
            85: 'Time commitment=commitments=other clubs=are you busy;Do you have questions for us?=questions for us=questions',
            100: 'Brain teaser=riddle=golf balls in plane;Fun fact=desert island=what animal would you be;Teach me something=pitch me something=sell me this pen',
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'badcoffeechat',
        q: 'Name something that makes you regret signing up for a coffee chat.',
        loose: true,
        answers: {
            10: 'Awkward conversation=awkward=awkward silence;Early time=early=morning=8am',
            15: 'Far location=far=location',
            30: "They don't show up=no show=ghosted=stood up;Conflicting class=conflict=exam=homework;Boring person=boring=nothing in common",
            60: "Long line=crowded=no seats=line;They talk only about themselves=talks about themselves=bragging;Paying for expensive coffee=cost=money=expensive;It's a group chat=five other people=group",
            85: "Bad weather=rain=snow=cold;They're late=late;Being asked hard questions=case question=surprise interview",
            100: "You don't drink coffee=dont like coffee=caffeine;Spilling your drink=spill coffee=spilling;Getting rejected anyway=rejected=rejection",
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'chatplace',
        q: 'Name a place Michigan students hold coffee chats.',
        answers: {
            10: 'Starbucks;Sweetwaters;Ross=winter garden=ross winter garden',
            15: 'Michigan Union=union',
            30: 'Shapiro=ugli=berts=berts cafe;RoosRoast=roos;Zoom=online',
            60: 'Lab=lab cafe;Hyperion=hyperion coffee;Michigan League=league;Pierpont=duderstadt=dude=mujo;Literati;M-36;Espresso Royale;Common Cup',
            85: 'Hatcher=law library=law quad;Comet=comet coffee;Socotra=vertex=argus=argus farm stop;Dining hall=south quad;Boba shop=sharetea=boba',
            100: 'Weiser=mason hall=fishbowl=angell;The Diag;Tisch=tappan;UMMA=umma cafe;Robotics Building',
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'festifallloot',
        q: 'Name something students collect at Festifall.',
        loose: true,
        answers: {
            10: 'Stickers=sticker;Flyers=flyer=pamphlets;Candy=food=snacks',
            15: 'Pens=pen',
            30: 'Tote bags=tote=bags;T-shirts=shirts=merch;QR codes=qr code',
            60: 'Water bottles=water bottle=cups;Email lists=emails=mailing lists;Sunglasses=fans=koozies;Keychains=buttons=pins=lanyards',
            85: 'Regret=too many clubs=anxiety;Friends=new friends=phone numbers;Business cards=interest forms',
            100: 'Sunburn=sunburns;Popsicles=ice cream=boba;Frisbee=stress ball;Condoms',
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'whyjoin',
        q: 'Name a reason someone joins a student organization.',
        loose: true,
        answers: {
            10: 'Friends=make friends=meet people=social;Resume=experience on resume;Networking=network',
            15: 'Free food=food=pizza',
            30: 'Experience=skills=learn;Fun=interest=passion=hobby;Career=internship=job',
            60: 'Community=culture=belonging=identity;Bored=boredom=something to do;Volunteering=give back=service=help people;Leadership=leadership role',
            85: 'A crush=dating=meet partner;Friends made them=friend joined=peer pressure;Exercise=sports=competition',
            100: 'Merch=free shirt=quarter zip;Travel=free trip;Med school applications=grad school;Got a flyer on the Diag=flyer=festifall',
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'eboard',
        q: 'Name something club executive boards argue about.',
        loose: true,
        answers: {
            10: 'Budget=money=funding;Recruitment=who to accept=new members=applications',
            15: 'Events=event planning=event ideas',
            30: 'Attendance=nobody shows up=participation;Scheduling=meeting time=meeting times=time;Who does the work=workload=responsibilities=slacking',
            60: 'Merch design=merch=logo=shirts;Social media=instagram=instagram posts=marketing;Elections=next president=leadership;Food=what food to order=pizza',
            85: 'Room booking=room reservations=location;Dues=fees',
            100: 'Group photo=photos;Constitution=bylaws=rules;Google Drive=slack or groupme=groupme=slack;Font=slides',
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'boardpos',
        q: 'Name a position on a student club executive board.',
        answers: {
            10: 'President=co-president;Vice President=vp;Treasurer=finance chair=vp finance',
            15: 'Secretary',
            30: 'Recruitment Chair=vp recruitment=membership=vp membership;Social Chair=social;Marketing Chair=marketing=vp marketing=social media=social media chair',
            60: 'Event Coordinator=events=events chair=event chair;External=external vp=vp external;Outreach Chair=outreach;Director=executive director;Internal=vp internal=operations=vp operations',
            85: 'DEI Chair=dei;Webmaster=tech chair;Fundraising Chair=fundraising=sponsorship;Professional Development=professional chair=education chair',
            100: 'Historian;Risk Manager=risk;Alumni Chair=alumni relations;Philanthropy Chair=philanthropy;Merch Chair;Freshman Rep=representative;Parliamentarian;Photographer',
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'leaveclub',
        q: 'Name something that makes students leave a club.',
        loose: true,
        answers: {
            10: 'Drama=conflict;Workload=too much work=time commitment=busy;Boring meetings=boring',
            15: 'No friends=lack of friends=cliques',
            30: 'Scheduling=schedule conflict=time conflict;Lost interest=not interested=not fun',
            60: 'Too many meetings=meetings;Bad leadership=president=eboard=leadership;Dues=cost=money=fees;Other clubs=better club=another club',
            85: 'Got the internship=got a job=already on resume;Mandatory attendance=attendance=attendance policy',
            100: 'Graduation=graduating;Free food stopped=no food;Forgot they joined=forgot;On North Campus=location=far',
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'massmeeting',
        q: 'Name something that happens at a club mass meeting.',
        loose: true,
        answers: {
            10: 'Presentation=slides=slideshow=powerpoint;Free food=pizza=food;Introductions=introduce themselves=intro',
            15: 'Icebreaker=icebreakers',
            30: 'Officer speeches=board introductions=eboard;Q&A=questions=qa;QR code to sign in=qr code=sign in=attendance',
            60: 'Application info=recruitment timeline=how to apply=timeline;People leave early=leaving early=leaving;Free merch=stickers;Networking=meeting people=small talk',
            85: 'Tech problems=projector doesnt work=projector=technical difficulties;Join the GroupMe=groupme=slack=join slack',
            100: 'Kahoot=games=trivia;Awkward silence=awkward;Not enough chairs=standing=sitting on floor;Group photo=photo',
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'careerfair',
        q: 'Name something students bring to a career fair.',
        loose: true,
        answers: {
            10: 'Resume=resumes=copies of resume;Suit=blazer=business clothes=tie=professional clothes',
            15: 'Backpack=bag',
            30: 'Folder=portfolio=padfolio;Pen=notebook;Phone=laptop',
            60: 'Elevator pitch=pitch;Water bottle=water;Business cards=business card;MCard=id=name tag;Nice shoes=heels=dress shoes;Confidence=smile',
            85: 'Breath mints=gum=mints;List of companies=notes=company research=questions',
            100: 'Tote bag=tote;Deodorant;Friend=friends;Anxiety=fear=nerves;Transcript',
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'hundredapps',
        q: 'Name something that happens after applying to 100 internships.',
        loose: true,
        answers: {
            10: 'Rejection=rejections=rejection email;Ghosting=no response=ghosted=silence',
            15: 'Interview=one interview',
            30: 'Online assessment=assessment=oa=hirevue;Offer=job=internship=one offer;Burnout=tired=crying=depression',
            60: 'Follow-up email=follow up;Applying to 100 more=apply more=keep applying;Updating your resume=new resume=resume;Giving up=quit=give up',
            85: 'Spam emails=spam=scam;Asking parents for connections=nepotism=referral',
            100: 'A spreadsheet=spreadsheet;Rejection from a job you forgot=forgot applying;Summer classes=research position=go home=lifeguard;Changing your major=change major',
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'rejectemail',
        q: 'Name a word or phrase in an internship rejection email.',
        loose: true,
        answers: {
            10: 'Unfortunately;Thank you=thank you for your interest=thanks',
            15: 'Other candidates=another candidate=move forward with other candidates',
            30: 'Future opportunities=future=apply again;Regret=regret to inform you=we regret;Best of luck=good luck=luck',
            60: 'Competitive=highly competitive=many applicants=volume of applications;Impressed=qualified=impressive;At this time;Not selected=not moving forward=decided not to move forward;Interest=appreciate=appreciate your time',
            85: 'After careful consideration=careful consideration=consideration=difficult decision;Keep your resume on file=resume on file',
            100: 'Do not reply=noreply;Wish you=we wish you the best;Encourage you=we encourage you to apply;Position has been filled=position filled=filled;Sincerely=talent team=recruiting team',
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'recruiterask',
        q: 'Name something a recruiter asks during an interview.',
        loose: true,
        answers: {
            10: 'Tell me about yourself=about yourself;Strengths=strength;Weaknesses=weakness=biggest weakness',
            15: 'Why this company?=why us=why do you want to work here',
            30: 'Experience=past experience=resume=walk me through your resume;A challenge you faced=challenge=time you failed=conflict',
            60: 'Where do you see yourself in five years?=five years=5 years;Leadership=teamwork=time you led;Do you have any questions?=any questions=questions for me;Graduation date=when do you graduate=major',
            85: 'Salary expectations=salary;Visa status=sponsorship=work authorization;Location preference=relocate=location',
            100: 'Other offers=deadlines=offers;Hobbies=fun fact=what do you do for fun;Can you hear me?=hear me;GPA',
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'updateresume',
        q: 'Name a reason a student updates their resume.',
        loose: true,
        answers: {
            10: 'New internship=internship=new job=job;Career fair;Applying to jobs=applications=applying=job search',
            15: 'Club promotion=club=leadership role=new club',
            30: 'New project=project=finished project;New skill=skills=learned something;GPA went up=gpa=new semester=grades',
            60: 'Club application=club applications;Got rejected=rejections=rejection;Graduation=graduating=grad school;Award=honor=scholarship=research',
            85: 'Advisor told them to=career center=resume review;Typo=found typo=formatting',
            100: "Remove high school=high school=take off high school;Friend's looks better=jealous=comparing;Coffee chat;New phone number=new address",
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'skillsoveruse',
        q: 'Name a skill Michigan students overuse on their resumes.',
        loose: true,
        answers: {
            10: 'Leadership=leader;Communication=communicating;Teamwork=collaboration=team player',
            15: 'Excel=microsoft excel=microsoft office',
            30: 'Python=coding=programming;Problem solving=critical thinking=analytical;Time management=organization=organized',
            60: 'PowerPoint=google suite=google docs=word;Data analysis=analysis=sql=r=tableau;Hard worker=hardworking=detail oriented=attention to detail;Public speaking',
            85: 'Spanish=bilingual=language=french;AI=machine learning=chatgpt=prompt engineering',
            100: 'Adaptability=adaptable=fast learner=quick learner;Canva=photoshop;Customer service;Networking;Typing',
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'nightbefore',
        q: 'Name something students do the night before an interview.',
        loose: true,
        answers: {
            10: 'Research the company=research=look up company;Practice questions=practice=mock interview;Panic=stress=cry',
            15: 'Iron clothes=pick outfit=outfit=lay out clothes',
            30: 'Sleep=sleep early=go to bed early;Not sleep=stay up=no sleep;Review their resume=resume',
            60: 'Look up the interviewer=interviewer=linkedin=stalk interviewer;Cram LeetCode=leetcode=case prep=cases;Set five alarms=alarm=alarms=set alarm;Test Zoom=check camera=zoom=wifi',
            85: 'Call their parents=call mom=call dad;Write questions to ask=write questions=notes=make notes',
            100: 'Shower=shave=haircut;Borrow a blazer=borrow clothes=tie;Clean their background=clean room;Pray=meditate',
        }
    },

    {
        cat: 'Clubs and careers',
        id: 'emailsig',
        q: "Name something in a Michigan student's email signature.",
        loose: true,
        answers: {
            10: 'Name=full name;Major=major and minor=minor;Graduation year=class of=class year',
            15: 'University of Michigan=umich=michigan=school',
            30: 'Club title=club position=club=president;LinkedIn=linkedin link=linkedin url;Pronouns=she her=he him=they them',
            60: 'Phone number=phone=cell;College of Engineering=lsa=ross=college;Email=email address;Block M logo=logo=block m;Best=sincerely=thanks=best regards',
            85: 'Go Blue;Job title=research assistant=intern;Website=portfolio=github',
            100: 'Quote=inspirational quote;Headshot=photo;Honors College=honors;Sent from my iPhone=sent from iphone;Address',
        }
    },

    //////////////////////////// Housing

    {
        cat: 'Housing',
        id: 'complex',
        q: 'Name a student apartment building in Ann Arbor.',
        answers: {
            10: 'Foundry Lofts=foundry;The Varsity;Landmark',
            15: 'Zaragon=zaragon place=zaragon west',
            30: 'The Yard;Six11=611;The Standard;Vic Village=vic village north=vic village south;University Towers=u towers=ut',
            60: 'Hub=hub ann arbor;411 Lofts=411;Sterling=sterling arbor blu=arbor blu;Verve=verve ann arbor;Campus Edge;The Courtyards;Tower Plaza;The One=one north campus',
            85: 'Willowtree;McKinley;The George',
            100: 'Forest Place;Island Drive=island drive apartments;Huron Towers;Albert Terrace;Nielsen Square;Rise=rise ann arbor;Arbor Landings;400 Maynard',
        }
    },

    {
        cat: 'Housing',
        id: 'landlord',
        q: 'Name something you complain to your landlord about.',
        loose: true,
        answers: {
            10: 'Heating=heat=no heat=cold;Plumbing=leak=clogged sink=toilet=water;Broken AC=ac=air conditioning',
            15: 'Bugs=mice=pests=cockroaches=rats',
            30: 'Appliances=broken fridge=dishwasher=stove=oven;Rent=rent increase=price;Wi-Fi=internet',
            60: 'Laundry=washer=dryer=laundry machine;Mold;Noise=loud neighbors=neighbors;Snow removal=snow=ice=shoveling;Broken door or window=broken window=lock=door',
            85: 'Security deposit=deposit;Parking;Trash=trash pickup=dumpster',
            100: 'Lights=smoke detector=light bulb=electricity;Squirrels in the attic=squirrels=squirrel=bats;Elevator;Construction;Never answering=not responding',
        }
    },

    {
        cat: 'Housing',
        id: 'roommatefight',
        q: 'Name something your roommates argue about.',
        loose: true,
        answers: {
            10: 'Dishes=dirty dishes=sink;Cleaning=chores=mess=messy;Noise=loud=music',
            15: 'Thermostat=temperature=heat',
            30: 'Trash=taking out trash=garbage;Guests=boyfriend=girlfriend=people over=partner;Rent=bills=money=utilities',
            60: 'Food=stealing food=groceries=eating food;Bathroom=shower=long showers;Who gets which room=bedroom=biggest room=room;Parking=parking spot',
            85: 'Toilet paper=paper towels;Pets=pet=cat=dog;Laundry',
            100: 'TV=what to watch;Lights left on=lights;Borrowing clothes=clothes;Fridge space=fridge;Where to live next year=lease',
        }
    },

    {
        cat: 'Housing',
        id: 'offcampus',
        q: 'Name a reason Michigan students move off campus.',
        loose: true,
        answers: {
            10: 'More space=space=own room=bigger;Freedom=independence=no ra=no rules;Cheaper=cost=money=save money',
            15: 'Kitchen=cooking=cook',
            30: 'Privacy=private;Live with friends=friends=roommates=choose roommates;Own bathroom=bathroom=private bathroom',
            60: 'Tired of dining halls=dining hall=food;Better location=location=closer=near friends;Parties=drinking=hosting;No more freshmen=freshmen=older=upperclassmen',
            85: 'Pets=pet=cat;Not enough dorm space=no dorm space=dorm full=housing lottery;Parking=car',
            100: 'Year-round lease=summer=stay summer;Fire alarms=no fire drills=fire drills;Greek house=frat=sorority=co-op;Backyard=porch',
        }
    },

    {
        cat: 'Housing',
        id: 'aptcost',
        q: 'Name something that makes an Ann Arbor apartment expensive.',
        loose: true,
        answers: {
            10: 'Location=close to campus=central=near campus;Amenities=gym=pool=rooftop;New construction=new building=new=luxury',
            15: 'Private bathroom=bathroom=own bathroom',
            30: 'Size=space=bedrooms=number of bedrooms=own room;High demand=demand=students;Parking=parking spot',
            60: 'In-unit laundry=laundry=washer and dryer;Furnished=furniture=appliances;Greedy landlords=landlord=greed;Utilities included=utilities=wifi;View=balcony=high rise',
            85: 'Signing late=late lease;AC=air conditioning=dishwasher=kitchen;Housing shortage=not enough housing=supply',
            100: 'Property taxes=taxes;Game day access=near stadium=big house;Hot tub=sauna;Fees=application fee=amenity fee;Dog fee=pet fee',
        }
    },

    {
        cat: 'Housing',
        id: 'budget',
        q: 'Name something students forget to budget for.',
        loose: true,
        answers: {
            10: 'Groceries=food;Utilities=electricity=water bill=electric bill;Laundry',
            15: 'Parking=parking ticket=parking tickets',
            30: 'Eating out=coffee=doordash=restaurants;Household supplies=toilet paper=cleaning supplies=trash bags;Textbooks=books',
            60: 'Uber=transportation=gas=flights=travel;Going out=drinks=bars=fun;Subscriptions=netflix=spotify=streaming;Clothes=winter coat=haircut',
            85: 'Club dues=dues=sorority dues=greek dues;Gifts=birthdays=birthday;Football tickets=tickets',
            100: 'Security deposit=deposit;Medicine=doctor=health=copay;Taxes=tax;Renters insurance=insurance;Laptop repair=repairs;Graduation gown=cap and gown',
        }
    },

    {
        cat: 'Housing',
        id: 'rentalstreet',
        q: 'Name an Ann Arbor street with student rental houses.',
        answers: {
            10: 'Packard=packard street;State Street=state=south state;Hill Street=hill;South University=south u',
            15: 'Church=church street',
            30: 'Greenwood=greenwood avenue;Oakland=oakland avenue;East University=east u;Division=division street=south division;Arch=arch street',
            60: 'Tappan=tappan avenue;Forest=south forest=forest avenue;Hoover=hoover avenue;Vaughn=vaughn street;Arbor=arbor street;Fifth=fifth avenue=south fifth;Geddes=geddes avenue;Washtenaw=washtenaw avenue;Catherine;Ann=ann street;William;Thompson;Madison',
            85: 'White=white street;Dewey=dewey avenue;Sybil=sybil street;McKinley=mckinley avenue;Benjamin=benjamin street;Jefferson=jefferson street;Mary=mary street;Fourth=fourth avenue;Main=main street=south main;Kingsley;Lawrence=lawrence street;Elm=elm street;Walnut=walnut street',
            100: 'Cambridge=cambridge road;John=john street;Brown=brown street;Edgewood;Stadium;Prospect=prospect street;Wells=wells street;Olivia=olivia avenue;Hamilton=hamilton place;Linden=linden street;Willard=willard street;Monroe;Mosley;Davis;Potter;Golden=golden avenue;Sheehan;Cross=cross street;Maiden Lane;Wilmot;Greene=greene street',
        }
    },

    {
        cat: 'Housing',
        id: 'apttour',
        q: 'Name something students look for during an apartment tour.',
        loose: true,
        answers: {
            10: 'Room size=size=bedroom=space;Location=distance;Price=rent=cost',
            15: 'Bathroom count=bathrooms=bathroom',
            30: 'Laundry=washer=in unit laundry;Appliances=kitchen=dishwasher=stove;Parking',
            60: 'Bugs=mice=pests=mold=water damage;Cleanliness=clean;Windows=natural light=light;AC=heat=air conditioning;Closet=storage=closets',
            85: 'Furniture=furnished=living room;Water pressure=shower;Noise=thin walls=neighbors',
            100: 'Outlets=outlet;Cell signal=wifi=cell service;Safety=locks=security;Smell;Snoop at current tenants=current tenants stuff=current tenants;Porch=balcony=yard;Gym=amenities',
        }
    },

    {
        cat: 'Housing',
        id: 'neverreplace',
        q: 'Name something your roommates never replace.',
        loose: true,
        answers: {
            10: 'Toilet paper;Trash bags=trash bag=garbage bag;Paper towels=paper towel',
            15: 'Dish soap=soap=sponge',
            30: 'Hand soap;Milk=eggs=food;Laundry detergent=detergent=dryer sheets',
            60: 'Brita filter=water filter=brita;Light bulbs=light bulb;Salt=oil=olive oil=spices=butter;Dishwasher pods=dish pods',
            85: 'Ice=ice trays=ice cube tray;Batteries=smoke detector battery;Air filter=ac filter',
            100: 'Shower curtain=bath mat;Tin foil=foil=ziploc bags=plastic wrap;Coffee=coffee filters;Air freshener=candle;Toilet brush=plunger;Tissues=napkins',
        }
    },

    {
        cat: 'Housing',
        id: 'usedstuff',
        q: 'Name something students buy used for their apartments.',
        loose: true,
        answers: {
            10: 'Couch=sofa;Desk=desk chair=chair;Table=dining table=coffee table',
            15: 'TV=television',
            30: 'Bed frame=bed=mattress;Dresser=drawers=bookshelf=shelf;Mini fridge=fridge=microwave',
            60: 'Lamp=lamps;Rug;Nightstand=tv stand;Chairs=bar stools=stools;Kitchen stuff=dishes=pots=pans=air fryer',
            85: 'Mirror=art=posters;Vacuum;Bike',
            100: 'Beer pong table=pong table;Futon=bean bag;Grill;Speaker=speakers=record player;Fan=window ac=space heater;Shoe rack=coat rack',
        }
    },

    {
        cat: 'Housing',
        id: 'norenew',
        q: "Name a reason you wouldn't renew your lease.",
        loose: true,
        answers: {
            10: 'Rent increase=rent=price=expensive;Bad landlord=landlord=management;Roommate issues=roommates=roommate',
            15: 'Location=far',
            30: 'Maintenance=things broken=repairs=broken appliances;Bugs=mice=pests=mold;Graduating=graduation',
            60: 'Found a better place=better apartment=better place;Loud neighbors=noise=neighbors;Moving in with friends=friends=new roommates;Too small=size=space=no parking',
            85: 'Study abroad=internship=transfer=leaving;Deadline was too early=had to decide too early=early deadline',
            100: 'Haunted=ghost;Building being torn down=demolished=construction;No AC=ac=heating;Breakup=broke up;Unsafe=safety=break in',
        }
    },

    {
        cat: 'Housing',
        id: 'moveoutsell',
        q: 'Name something students sell when moving out.',
        loose: true,
        answers: {
            10: 'Couch=furniture=sofa;Mini fridge=fridge;Desk=table',
            15: 'Microwave=toaster=air fryer',
            30: 'Bed=mattress=bed frame;Chair=desk chair=chairs;TV=television',
            60: 'Lamp=lamps;Dresser=bookshelf=shelf=drawers;Rug;Textbooks=books;Fan=ac unit=air conditioner',
            85: 'Bike=scooter;Clothes=shoes;Mirror=decor=posters',
            100: 'Parking pass=parking spot;Lease=sublease=sublet;Calculator=iclicker;Vacuum;Football tickets=tickets;Plants=plant;Beer pong table=pong table',
        }
    },

    {
        cat: 'Housing',
        id: 'unordered',
        q: 'Name something that arrives at your apartment without you ordering it.',
        loose: true,
        answers: {
            10: "Roommate's package=package;Junk mail=flyers=mail=ads=coupons",
            15: "Previous tenant's mail=old tenant mail=previous tenant",
            30: 'Food delivery=wrong food=doordash=someone elses food;Bugs=mice=ants=spider=bats;Bills=bill=utility bill',
            60: "Neighbor's package=neighbors mail=neighbors amazon;Roommate's friends=guests=roommates boyfriend=visitors;Maintenance worker=maintenance=landlord=inspection;Care package=package from parents=gift",
            85: 'Noise=neighbors music=noise complaint;Credit card offers=credit card=bank offers',
            100: 'Political mailers=ballot=campaign mail=campaign volunteers;Drunk stranger=drunk people=strangers;Squirrel=squirrels;Jury duty;Smell=smoke;Phone book=magazines=magazine',
        }
    },

    {
        cat: 'Housing',
        id: 'bankfear',
        q: 'Name something that makes you check your bank account with fear.',
        loose: true,
        answers: {
            10: 'Rent day=rent;Tuition bill=tuition;Grocery trip=groceries',
            15: 'DoorDash=uber eats=food delivery',
            30: 'Going out=bars=weekend=night out;Parking ticket=parking;Shopping=online shopping=clothes=amazon',
            60: 'Card declined=declined;Venmo request=venmo=venmo requests;Subscription renewal=subscription=free trial;Textbooks=books;Vacation=spring break=flights=trip',
            85: 'Low balance alert=alert=overdraft;Security deposit=deposit;Coffee=boba=starbucks',
            100: 'Sports betting=gambling=betting=sportsbook;Taxes=tax;Medical bill=hospital;Concert tickets=football tickets=tickets;Laptop breaking=laptop=repair;Birthday dinner=group dinner=splitting the bill',
        }
    },

    {
        cat: 'Housing',
        id: 'overspend',
        q: 'Name something Michigan students spend too much money on.',
        loose: true,
        answers: {
            10: 'Food delivery=doordash=eating out=food=uber eats;Coffee=starbucks=matcha;Alcohol=drinks=bars=going out',
            15: 'Rent=housing',
            30: 'Clothes=shopping=lululemon;Football tickets=game tickets=tickets;Boba=bubble tea',
            60: "Michigan merch=merch=mden;Uber=lyft=transportation;Joe's Pizza=pizza=late night food;Textbooks=tuition;Spring break=travel=concerts",
            85: 'Parking=parking tickets;Energy drinks=celsius=vapes=vape;Skincare=makeup=gym membership=nails',
            100: 'Greek life dues=dues=greek life;Halloween costumes=costumes=theme party outfits;Sports betting=gambling=video games;Insomnia Cookies=cookies=ice cream;Subscriptions=spotify;Plants=room decor=decor',
        }
    },

    {
        cat: 'Housing',
        id: 'questionroommate',
        q: 'Name something your roommate does that makes you question living with them.',
        loose: true,
        answers: {
            10: 'Never cleans=messy=mess=dirty;Eats your food=steals food=food;Leaves dirty dishes=dishes',
            15: 'Loud guests=guests=people over=partner over',
            30: "Loud at night=noise=loud=music=up late;Doesn't shower=smells=hygiene;Leaves lights on=lights",
            60: "Doesn't pay on time=late rent=doesnt pay;Snoozes alarms=alarm=alarms;Leaves hair in the drain=hair=bathroom mess;Never takes out the trash=trash;Snores=snoring",
            85: 'Talks on speakerphone=phone calls=speaker phone=facetime;Uses your stuff=borrows=takes clothes=borrows clothes',
            100: 'Leaves the door unlocked=unlocked door=door;Microwaves fish=cooks fish=fish;Passive-aggressive notes=notes=sticky notes;Sets the heat to 80=thermostat=heat;Roots for Ohio State=ohio state fan=ohio state;Clips toenails=toenails;Talks to themselves=weird',
        }
    },

    {
        cat: 'Housing',
        id: 'chore',
        q: 'Name a household chore roommates avoid.',
        loose: true,
        answers: {
            10: 'Dishes=washing dishes;Taking out the trash=trash=garbage;Cleaning the bathroom=bathroom=toilet',
            15: 'Vacuuming=vacuum',
            30: 'Mopping=mop=sweeping=floors;Laundry;Cleaning the fridge=fridge',
            60: 'Emptying the dishwasher=dishwasher;Shoveling snow=snow=shoveling;Dusting=dust;Wiping counters=counters=kitchen=stove',
            85: 'Cleaning the shower drain=drain=shower=hair;Recycling=cardboard=boxes',
            100: 'Mowing the lawn=lawn=yard=mowing;Cleaning the microwave=microwave=oven;Changing light bulbs=light bulb;Buying toilet paper=grocery shopping=buying supplies;Cleaning windows=windows;Cooking',
        }
    },

    {
        cat: 'Housing',
        id: 'venmo',
        q: 'Name something students split on Venmo.',
        loose: true,
        answers: {
            10: 'Uber=lyft=ride;Pizza=food=dinner=takeout;Rent',
            15: 'Groceries',
            30: 'Utilities=electric bill=water bill=bills;Alcohol=drinks=beer;Tickets=football tickets=concert tickets',
            60: 'Wi-Fi=internet;Gas=parking;Airbnb=trip=hotel=vacation;Toilet paper=household supplies=cleaning supplies;Birthday gift=gift=birthday',
            85: 'Coffee=boba;Streaming subscriptions=netflix=spotify=subscription;Costume supplies=decorations=party supplies',
            100: 'Furniture=couch=tv;Parking ticket=fine;Insomnia Cookies=cookies=ice cream;Textbook=course pack=chegg;A two-dollar thing=2 dollars=literally anything;Tailgate food=tailgate;Laundry',
        }
    },

    {
        cat: 'Housing',
        id: 'basement',
        q: "Name something you'd find in a Michigan student house basement.",
        loose: true,
        answers: {
            10: 'Old couch=couch;Laundry machines=washer=dryer=laundry;Beer pong table=pong table=beer pong=table',
            15: 'Spiders=bugs=mice=cobwebs',
            30: 'Random furniture=furniture=chairs;Boxes=storage;Beer cans=alcohol=empty bottles=solo cups=kegs=beer',
            60: 'TV=projector=video games;Mold=water=leak=flood=puddle;String lights=led lights=lights=disco light;Speakers=dj booth=dj=speaker;Water heater=furnace=pipes',
            85: 'A bedroom=someone living there=bedroom=mattress;Bikes=bike=skis;Sticky floor=dirt=dust',
            100: "Drum set=instruments=band;Graffiti=writing on walls=signatures;Gym equipment=weights=bench press;Previous tenants' stuff=previous tenants;Ghosts=ghost;Michigan flag=flag;Halloween decorations=decorations;Ping pong table=pool table=foosball",
        }
    },

    {
        cat: 'Housing',
        id: 'justifybuy',
        q: 'Name something students say to justify an unnecessary purchase.',
        loose: true,
        answers: {
            10: "I deserve it=deserve=treat myself=treat yourself;It's on sale=sale=discount=on sale",
            15: 'YOLO=you only live once=life is short',
            30: "It's an investment=investment;I'll use it every day=use it every day=ill use it;I need it=need",
            60: "Cost per wear=pays for itself=cost per use;Girl math=boy math=its basically free=free;I had a bad day=hard week=bad exam=finished exam;I'm saving money=saving=free shipping",
            85: "My parents are paying=parents=parents money;Money comes back=ill make it back=money always comes back;I'll return it=return",
            100: "It's for school=for class=academic;Student discount;I'm supporting local=small business=support local;It's a limited edition=limited;Everyone has one=everyone;It's an early birthday present=birthday=christmas;Future me's problem=future me=problem for later",
        }
    },

];
