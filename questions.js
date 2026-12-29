/*
All the questions. Facts checked December 2026.

cat     = category, has to be one of the 7 already in here
id      = short name, dont reuse one
q       = what the player sees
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
            100: 'Erastus Haven=haven;Harry Hutchins=hutchins=harry burns hutchins;C. C. Little=little=clarence little=cc little=clarence cook little',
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
            10: 'Michigan Stadium=big house;Michigan Union=union;The Diag=diag;Hatcher Library=hatcher=hatcher graduate library=grad library;Shapiro Library=ugli=shapiro=undergraduate library;Angell Hall=angell;Mason Hall=mason',
            15: 'Burton Tower=burton memorial tower=bell tower=burton;The Cube=cube=endover',
            30: 'Law Quad=law quadrangle;Hill Auditorium=hill;Nichols Arboretum=arb=arboretum=nichols;Michigan League=league;Crisler Center=crisler=crisler arena;Yost Ice Arena=yost;Rackham=rackham building=rackham auditorium;UMMA=museum of art=university of michigan museum of art;Duderstadt Center=duderstadt=the dude=dude;Chemistry Building=chem building=chemistry',
            60: 'Weiser Hall=weiser;East Hall;Haven Hall=haven;Tisch Hall=tisch;Modern Languages Building=mlb;Pierpont Commons=pierpont;Lurie Tower=lurie bell tower=lurie;Trotter Multicultural Center=trotter;Power Center;Weill Hall=weill;Museum of Natural History=natural history museum=ummnh;Biological Sciences Building=bsb;Beyster Building=beyster;Palmer Commons=palmer;Blau Hall=blau',
            85: 'Kelsey Museum=kelsey=newberry hall;Dana Building=dana;Lorch Hall=lorch;Tappan Hall=tappan;West Hall;Clements Library=clements;Ingalls Mall=ingalls;Walgreen Drama Center=walgreen;Lydia Mendelssohn Theatre=lydia mendelssohn=mendelssohn;FXB Building=fxb=francois xavier bagnoud',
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
            85: 'Lawyers Club=the lawyers club;Harper Hall=royster harper hall=e royster harper hall=harper',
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
            30: 'Duderstadt=dude=the dude=duderstadt center=duderstadt library=art architecture and engineering library;Museum of Natural History=natural history museum=ummnh=natural history',
            60: 'Kelsey Museum of Archaeology=kelsey=kelsey museum=archaeology museum;Taubman Health Sciences Library=taubman=health sciences library=taubman library;Gerald R. Ford Library=ford library=ford presidential library=gerald ford library=gerald r ford presidential library;Kresge Library=kresge=business library',
            85: 'Clements Library=clements=william clements library;Bentley Historical Library=bentley=bentley library;Music Library;Fine Arts Library',
            100: 'Clark Library=clark=map library;Askwith Media Library=askwith;Detroit Observatory=observatory;Stearns Collection=stearns',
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
            100: 'Lawyers Club=the lawyers club;Martha Cook',
        }
    },

    {
        cat: 'Student life',
        id: 'acappella',
        q: 'Name a U-M a cappella group, past or present.',
        answers: {
            10: "Amazin' Blue=amazing blue",
            15: 'The G-Men=gmen=g men',
            30: 'Compulsive Lyres;Maize Mirchi',
            60: 'The Friars=friars;The Harmonettes=harmonettes;Dicks and Janes=the dicks and janes;58 Greene=fifty eight greene',
            85: "Midnight Blue;The Sopranos=sopranos;Men's Glee Club=glee club=mens glee club",
            100: 'Kol HaKavod;Gimble',
        }
    },

    {
        cat: 'Student life',
        id: 'orgs',
        q: 'Name a U-M student organization, project team or publication.',
        answers: {
            10: 'The Michigan Daily=daily=michigan daily;Michigan Marching Band=marching band=mmb;Central Student Government=csg=student government',
            15: 'Solar Car Team=solar car=um solar car',
            30: 'Dance Marathon=dance marathon at the university of michigan=dmum;MHacks;Maize Rage;MUSKET;WCBN=wcbn fm',
            60: 'Gargoyle=gargoyle magazine=gargoyle humor magazine;MRacing=m racing=formula sae;K-grams=kgrams;Wolverine Support Network=wsn;Michigan Review;Rude Mechanicals;MASA=michigan aeronautical science association;V1 Michigan=v1',
            85: 'Basement Arts;The Every Three Weekly=every three weekly=e3w;Steel Bridge=steel bridge team;Baja Racing=baja;Shei Magazine=shei;Michiganensian=the michiganensian',
            100: 'UMGASS=gilbert and sullivan society;Concrete Canoe=concrete canoe team;Human-Powered Submarine=human powered submarine;Squirrel Club=michigan squirrel club',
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
            30: "Cottage Inn;New York Pizza Depot=nypd;Good Time Charley's=charleys;Raising Cane's=canes;Sava's=savas;Tios=tios mexican cafe=tios;Ashley's=ashleys;Condado=condado tacos;Chela's=chelas;The Brown Jug=brown jug;Hopcat;Panda Express;Panera",
            60: "Fleetwood Diner=fleetwood;Angelo's=angelos;Jolly Pumpkin;Mani Osteria=mani;Aventura;Tomukun=tomukun noodle bar=tomukun korean bbq;Isalita;Blue Leprechaun=blue lep=the blue lep;Red Hawk;Miss Kim;Sadako;Slurping Turtle;Jerusalem Garden;Bell's Diner=bells;Cantina=cantina taqueria;Garage Bar;Dominick's=dominicks;Buffalo Wild Wings=bdubs;No Thai=no thai!;Grizzly Peak;Knight's=knights steakhouse",
            85: "Gandy Dancer=the gandy dancer;Spencer;The Ranch=the ranch honky tonk;Huna;Echelon;Drake's Sandwich Shop=drakes;Old Town Tavern=old town;Zamaan Grill=zamaan;Stubborn Brothers;Madras Masala;Pacific Rim;The Earle=earle;Alley Bar;Eightball Saloon=8 ball=eight ball",
            100: "Casey's Tavern=caseys;Del Rio;Earthen Jar;Ahmo's=ahmos;Pretzel Bell",
        }
    },

    {
        cat: 'Ann Arbor',
        id: 'cafes',
        q: 'Name a coffee, boba or dessert spot in Ann Arbor, open or closed.',
        answers: {
            10: "Starbucks;Sweetwaters=sweetwaters coffee and tea;Insomnia Cookies=insomnia;Blank Slate=blank slate creamery;Ben & Jerry's=ben and jerrys",
            15: 'RoosRoast=roos roast=roos',
            30: 'Espresso Royale;Common Cup;Lab=lab cafe;Comet Coffee=comet;Literati=literati coffee;Washtenaw Dairy;Bubble Island;Kung Fu Tea;Kilwins;Sweeting',
            60: "Hyperion=hyperion coffee;M-36=m36=m36 coffee;Socotra=socotra coffee house;Vertex=vertex coffee;Mighty Good=mighty good coffee;Chatime;Argus Farm Stop=argus;Cafe Zola=zola;Shibam=shibam coffee;Coffee Beanery;Biggby=biggby coffee;Zingerman's Coffee=zingermans coffee company;Michigan Creamery",
            85: "19 Drips;Espy Cafe=espy;Blue Whale Cafe=blue whale;Cafe Felix;Bev's Bagels=bevs",
            100: "Cafe Verde;Cafe Ambrosia;TeaHaus=tea haus;Stucchi's=stucchis",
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
            30: 'Lloyd Carr=carr;Rich Rodriguez=rodriguez=rich rod=richrod;Brady Hoke=hoke;Kyle Whittingham=whittingham;Jake Dickert=dickert',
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
            60: 'Magic Bus=mbus=m bus=michigan bus;LSA Course Guide=course guide;U-M GPT=umgpt=um gpt;Maize Pages;Yik Yak;Slack;Notion;Claude;Overleaf;GitHub;Rate My Professors=rate my professor=rmp;Michigan app=michigan mobile app=umich app;MDining=dining app=michigan dining;Discord;TheRide=the ride',
            85: 'Schedule Builder;Lecture Capture=lecture recordings;Sessions=sessions at michigan;Spin;Autograder=autograder io;MCard=mcard app;MPrint;Ed Discussion=ed;Dropbox',
            100: 'eCoach=ecoach;MCommunity;Problem Roulette;Perusall',
        }
    },

    {
        cat: 'Right now',
        id: 'codes',
        q: 'Name a U-M course subject code, like the letters before a course number.',
        answers: {
            10: 'EECS;MATH;ECON;PSYCH=psychology;STATS=stat;CHEM=chemistry',
            15: 'SI',
            30: 'BIOLOGY=bio;PHYSICS;ENGLISH;ENGR;POLSCI=poli sci=political science;COMM;HISTORY;SPANISH;SOC=sociology;ACC;FIN;STRATEGY;DATASCI=data sci',
            60: 'IOE;MECHENG=me=mech eng;BIOMEDE=bme;AEROSP=aero;CEE;MKT;MO;TO;PHIL=philosophy;LING=linguistics;ANTHRCUL=anthro;ANTHRBIO;ASTRO=astronomy;WGS;MCDB;EEB;FRENCH;GERMAN;PUBPOL;PUBHLTH;MOVESCI;ENVIRON;NEUROSCI;BIOLCHEM;ASIAN;FTVM;ROB;MATSCIE;CHE;BCOM',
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
            10: 'Go Blue;Big House=the big house;UgLi=the ugli;The Diag=diag;Hail',
            15: 'The Arb=arb',
            30: 'The Dude=dude;MoJo;GSI;Skeeps;The Cube=cube;The Fishbowl=fishbowl;South U;Blue Bus=blue buses',
            60: 'MLB;The League=league;The Hill=hill;NoCo=north=north campus;Central=central campus;The Union;The Posting Wall=posting wall;UMMA;NYPD;A2=ace deuce;The Daily=daily;Tree Town=tree town;CCTC;Squad;Maize Out=maize out;Leaders and Best=leaders and the best;LSA;Umich=u of m=um',
            85: "The Rock=rock;B-school=bschool=b school;Ulrichs=ulrich's",
            100: 'Res College=rc=residential college;Michigan Time=umich time=michigan time',
        }
    },

    {
        cat: 'Traditions',
        id: 'events',
        q: 'Name a U-M or Ann Arbor tradition, superstition or yearly event.',
        answers: {
            10: "Don't step on the M=block m=stepping on the m=the m=m;Game day=football saturday=football game=tailgating=tailgate=football saturdays;Hash Bash;Ohio State game=the game=osu game=beat ohio=ohio state",
            15: 'Painting the Rock=the rock=rock;Naked Mile=the naked mile',
            30: 'Festifall;Welcome Week;Art Fair=ann arbor art fair;Singing The Victors=the victors=victors;Spinning the Cube=the cube=cube;Homecoming;Commencement=graduation;Feeding the squirrels=squirrels',
            60: 'Winterfest;Dance Marathon;Shakespeare in the Arb;Peony garden=peonies=peony bloom=peony garden in the arb;Maize Out;FestiFools=foolmoon;Kissing under the Engin Arch=engineering arch=west engineering arch=engin arch=engine arch',
            85: 'Rubbing the pumas=pumas=the pumas=puma;Ann Arbor Film Festival=film festival;Dexter-Ann Arbor Run=dexter ann arbor run;Top of the Park=summer festival=ann arbor summer festival;Burton Tower bells=carillon=bells;Folk Festival=ann arbor folk festival',
            100: 'Mud Bowl=mudbowl;Messiah at Hill=messiah=handels messiah;Fountain walk=walking through the fountain=triton fountain=cooley fountain;MLK Symposium=mlk day',
        }
    },

];
