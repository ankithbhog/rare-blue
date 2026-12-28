// Rare Blue question bank. Facts checked December 2026.
// Each question: cat = category, q = prompt, a = [common, less common, rare, very rare].
// Inside a tier, ";" separates answers and "=" adds other spellings of the same answer.
// Points per tier are hand-set estimates of rarity (see POINTS in index.html), not real player data.
// The daily game takes one question from each category, so keep 7 categories with 3 questions each.
const BANK = [
{cat:'History', id:'presidents', q:'Name a president of the University of Michigan.', a:[
 'Santa Ono=ono;Mark Schlissel=schlissel;Cybele Raver=raver=c cybele raver',
 'Mary Sue Coleman=coleman;Domenico Grasso=grasso;James Angell=angell=james b angell=james burrill angell',
 'Lee Bollinger=bollinger;James Duderstadt=duderstadt;Harold Shapiro=shapiro;Henry Tappan=tappan=henry philip tappan',
 'Erastus Haven=haven;Harry Hutchins=hutchins=harry burns hutchins;Marion Burton=burton=marion leroy burton;C. C. Little=little=clarence little=cc little=clarence cook little;Alexander Ruthven=ruthven;Harlan Hatcher=hatcher;Robben Fleming=fleming']},
{cat:'History', id:'schools', q:'Name one of the 19 schools and colleges on the Ann Arbor campus.', a:[
 'Ross School of Business=ross=business=ross business;LSA=literature science and the arts=college of lsa;Engineering=college of engineering=coe',
 'Law=law school;Medicine=medical school=medical=med school;Nursing=school of nursing;Information=school of information=umsi;Kinesiology=kines=school of kinesiology',
 'Public Health=school of public health=sph;Music, Theatre & Dance=smtd=music=school of music=music theater and dance;Ford School of Public Policy=ford=ford school=public policy;Stamps School of Art & Design=stamps=art and design=art;Education=marsal=marsal school=school of education;Pharmacy=college of pharmacy;Dentistry=dental=dental school=school of dentistry',
 'Taubman College=taubman=architecture=architecture and urban planning;Rackham Graduate School=rackham=graduate school;Social Work=school of social work;Environment and Sustainability=seas=environment=sustainability']},
{cat:'History', id:'alumni', q:'Name a famous person who studied at U-M, whether or not they graduated.', a:[
 'Tom Brady=brady;Gerald Ford=ford=president ford;Madonna;James Earl Jones;Michael Phelps=phelps;Charles Woodson=woodson',
 'Larry Page=page;Desmond Howard;Jim Harbaugh=harbaugh;Darren Criss=criss;Lucy Liu=liu;Derek Jeter=jeter;Stephen Ross=stephen m ross;Jalen Rose;Chris Webber=webber;Juwan Howard;Sanjay Gupta=gupta;Iggy Pop',
 'Arthur Miller=miller;Gilda Radner=radner;Selma Blair;Barry Larkin;Mike Wallace;Ann Coulter=coulter;Tony Fadell=fadell;Raoul Wallenberg=wallenberg;Claude Shannon=shannon;Charlie Munger=munger;Benj Pasek=pasek;Justin Paul;Tom Hayden;Jim Abbott',
 'Clarence Darrow=darrow;Lawrence Kasdan=kasdan;Jessye Norman;Robert Hayden;Branch Rickey=rickey;Kelly Johnson;Ed White;Jim McDivitt=mcdivitt;Al Worden=worden=alfred worden;Jack Lousma=lousma;Susan Orlean=orlean;Avery Hopwood=hopwood;David Alan Grier=grier;Robert Shiller=shiller;Marge Piercy=piercy;Dick Costolo=costolo;Christine Lahti=lahti;Justin Amash=amash']},

{cat:'Campus', id:'buildings', q:'Name a building or landmark on the Ann Arbor campus.', a:[
 'Michigan Stadium=big house;Michigan Union=union;The Diag=diag;Hatcher Library=hatcher=hatcher graduate library=grad library;Shapiro Library=ugli=shapiro=undergraduate library;Angell Hall=angell;Mason Hall=mason',
 'Burton Tower=burton memorial tower=bell tower=burton;Law Quad=law quadrangle;Hill Auditorium=hill;The Cube=cube=endover;Nichols Arboretum=arb=arboretum=nichols;Michigan League=league;Crisler Center=crisler=crisler arena;Yost Ice Arena=yost;Rackham=rackham building=rackham auditorium;UMMA=museum of art=university of michigan museum of art;Duderstadt Center=duderstadt=the dude=dude;Chemistry Building=chem building=chemistry',
 'Weiser Hall=weiser;East Hall;Haven Hall=haven;Tisch Hall=tisch;Modern Languages Building=mlb;Pierpont Commons=pierpont;Lurie Tower=lurie bell tower=lurie;Trotter Multicultural Center=trotter;Power Center;Weill Hall=weill;Museum of Natural History=natural history museum=ummnh;Biological Sciences Building=bsb;Beyster Building=beyster;Palmer Commons=palmer;Blau Hall=blau',
 'Kelsey Museum=kelsey=newberry hall;Dana Building=dana;Lorch Hall=lorch;Tappan Hall=tappan;Kraus Building=kraus;Randall Laboratory=randall;West Hall;Lane Hall=lane;Detroit Observatory;Clements Library=clements;Wave Field;Ingalls Mall=ingalls;Walgreen Drama Center=walgreen;Lydia Mendelssohn Theatre=lydia mendelssohn=mendelssohn;FXB Building=fxb=francois xavier bagnoud;Cooley Building=cooley']},
{cat:'Campus', id:'halls', q:'Name a U-M residence hall or housing community.', a:[
 'South Quad=south quadrangle=squad;West Quad=west quadrangle;East Quad=east quadrangle;Bursley=bursley hall;Mary Markley=markley=markley hall',
 'Mosher-Jordan=mojo=mosher jordan hall;Couzens=couzens hall;Alice Lloyd=lloyd=alice lloyd hall;Stockwell=stockwell hall;North Quad;Baits=baits ii=baits 2=vera baits;Wolverine Village',
 'Martha Cook=martha cook building;Northwood=northwood apartments=northwood community apartments;Munger=munger graduate residences;Betsy Barbour=barbour;Helen Newberry=newberry;Oxford=oxford houses',
 'Fletcher=fletcher hall;Lawyers Club=the lawyers club;Henderson House=henderson;Harper Hall=royster harper hall=e royster harper hall=harper']},
{cat:'Campus', id:'libraries', q:'Name a U-M library or museum in Ann Arbor.', a:[
 'Shapiro Library=ugli=shapiro=undergraduate library=shapiro undergraduate library;Hatcher Library=hatcher=hatcher graduate library=grad library;UMMA=museum of art=university of michigan museum of art',
 'Law Library=smith law library;Duderstadt=dude=the dude=duderstadt center=duderstadt library=art architecture and engineering library;Museum of Natural History=natural history museum=ummnh=natural history',
 'Kelsey Museum of Archaeology=kelsey=kelsey museum=archaeology museum;Taubman Health Sciences Library=taubman=health sciences library=taubman library;Gerald R. Ford Library=ford library=ford presidential library=gerald ford library=gerald r ford presidential library;Kresge Library=kresge=business library',
 'Clements Library=clements=william clements library;Bentley Historical Library=bentley=bentley library;Clark Library=clark=map library;Music Library;Fine Arts Library;Askwith Media Library=askwith;Detroit Observatory=observatory;Stearns Collection=stearns']},

{cat:'Student life', id:'dining', q:'Name a U-M dining hall.', a:[
 'South Quad=squad=south quad dining hall',
 'Mosher-Jordan=mojo=mosher jordan dining hall;Bursley;East Quad=east quad dining hall',
 'Markley=mary markley;North Quad=north quad dining hall;Wolverine Village',
 'Twigs at Oxford=twigs=oxford;Lawyers Club=the lawyers club;Martha Cook']},
{cat:'Student life', id:'acappella', q:'Name a U-M a cappella group, past or present.', a:[
 "Amazin' Blue=amazing blue",'The G-Men=gmen=g men;Compulsive Lyres;Maize Mirchi','The Friars=friars;The Harmonettes=harmonettes;Dicks and Janes=the dicks and janes;58 Greene=fifty eight greene',
 'Kol HaKavod;Gimble;Midnight Blue;The Sopranos=sopranos;Men\'s Glee Club=glee club=mens glee club']},
{cat:'Student life', id:'orgs', q:'Name a U-M student organization, project team or publication.', a:[
 'The Michigan Daily=daily=michigan daily;Michigan Marching Band=marching band=mmb;Central Student Government=csg=student government',
 'Dance Marathon=dance marathon at the university of michigan=dmum;Solar Car Team=solar car=um solar car;MHacks;Maize Rage;MUSKET;WCBN=wcbn fm',
 'Gargoyle=gargoyle magazine=gargoyle humor magazine;MRacing=m racing=formula sae;K-grams=kgrams;Wolverine Support Network=wsn;Michigan Review;Rude Mechanicals;MASA=michigan aeronautical science association;V1 Michigan=v1',
 'Basement Arts;The Every Three Weekly=every three weekly=e3w;UMGASS=gilbert and sullivan society;Concrete Canoe=concrete canoe team;Human-Powered Submarine=human powered submarine;Squirrel Club=michigan squirrel club;Steel Bridge=steel bridge team;Baja Racing=baja;Shei Magazine=shei;Michiganensian=the michiganensian']},

{cat:'Ann Arbor', id:'food', q:'Name an Ann Arbor restaurant or bar, open or closed.', a:[
 "Zingerman's=zingermans deli=zingermans delicatessen=zingermans roadhouse;Joe's Pizza=joes;Skeepers=skeeps=scorekeepers;Rick's=ricks american cafe;Pizza House;Chipotle",
 "Frita Batidos=fritas=frita;Blimpy Burger=krazy jims=krazy jims blimpy burger;Cottage Inn;New York Pizza Depot=nypd;Good Time Charley's=charleys;Raising Cane's=canes;Sava's=savas;Tios=tios mexican cafe=tios;Ashley's=ashleys;Condado=condado tacos;Chela's=chelas;The Brown Jug=brown jug;Hopcat;Panda Express;Panera",
 "Fleetwood Diner=fleetwood;Angelo's=angelos;Jolly Pumpkin;Mani Osteria=mani;Aventura;Tomukun=tomukun noodle bar=tomukun korean bbq;Isalita;Blue Leprechaun=blue lep=the blue lep;Red Hawk;Miss Kim;Sadako;Slurping Turtle;Jerusalem Garden;Bell's Diner=bells;Cantina=cantina taqueria;Garage Bar;Dominick's=dominicks;Buffalo Wild Wings=bdubs;No Thai=no thai!;Grizzly Peak;Knight's=knights steakhouse",
 "Casey's Tavern=caseys;Gandy Dancer=the gandy dancer;Spencer;The Ranch=the ranch honky tonk;Huna;Echelon;Del Rio;Drake's Sandwich Shop=drakes;Old Town Tavern=old town;Earthen Jar;Zamaan Grill=zamaan;Stubborn Brothers;Madras Masala;Ahmo's=ahmos;Pacific Rim;The Earle=earle;Alley Bar;Eightball Saloon=8 ball=eight ball;Pretzel Bell"]},
{cat:'Ann Arbor', id:'cafes', q:'Name a coffee, boba or dessert spot in Ann Arbor, open or closed.', a:[
 'Starbucks;Sweetwaters=sweetwaters coffee and tea;Insomnia Cookies=insomnia;Blank Slate=blank slate creamery;Ben & Jerry\'s=ben and jerrys',
 'Espresso Royale;RoosRoast=roos roast=roos;Common Cup;Lab=lab cafe;Comet Coffee=comet;Literati=literati coffee;Washtenaw Dairy;Bubble Island;Kung Fu Tea;Kilwins;Sweeting',
 'Hyperion=hyperion coffee;M-36=m36=m36 coffee;Socotra=socotra coffee house;Vertex=vertex coffee;Mighty Good=mighty good coffee;Chatime;Argus Farm Stop=argus;Cafe Zola=zola;Shibam=shibam coffee;Coffee Beanery;Biggby=biggby coffee;Zingerman\'s Coffee=zingermans coffee company;Michigan Creamery',
 '19 Drips;Espy Cafe=espy;Blue Whale Cafe=blue whale;Cafe Verde;Cafe Felix;Cafe Ambrosia;TeaHaus=tea haus;Stucchi\'s=stucchis;Bev\'s Bagels=bevs']},
{cat:'Ann Arbor', id:'streets', q:'Name a street in Ann Arbor.', a:[
 'State Street=state=south state;Main Street=main;South University=south u=south university avenue;Liberty=liberty street;Packard=packard street;Washtenaw=washtenaw avenue',
 'Hill Street=hill;William=william street;Huron=huron street;North University=north u;East University=east u;Stadium Boulevard=stadium;Church Street=church;Geddes=geddes avenue;Plymouth=plymouth road;Division=division street;Washington=washington street;Hoover=hoover avenue',
 'Oakland=oakland avenue;Tappan=tappan avenue;Greenwood=greenwood avenue;Forest=forest avenue;Maynard=maynard street;Thompson=thompson street;Arch=arch street;Fuller=fuller road;Observatory=observatory street;Madison=madison street;Catherine=catherine street;Ann=ann street;Fifth=fifth avenue;Fourth=fourth avenue;Miller=miller avenue;Murfin=murfin avenue;Bonisteel=bonisteel boulevard;Jackson=jackson road;Eisenhower=eisenhower parkway;Broadway;Hubbard;Monroe=monroe street;Thayer=thayer street;Kingsley',
 'Sybil=sybil street;Dewey=dewey avenue;Benjamin=benjamin street;McKinley=mckinley avenue;Prospect=prospect street;Olivia=olivia avenue;Baldwin=baldwin avenue;Fletcher=fletcher street;Ingalls=ingalls street;Glen=glen avenue;Jefferson=jefferson street;Nickels Arcade;Detroit Street=detroit;White=white street;Beal=beal avenue;Cambridge=cambridge road;Lincoln=lincoln avenue;Wells=wells street;Pontiac Trail=pontiac;Barton Drive=barton;Seventh=seventh street;Scio Church=scio church road']},

{cat:'Sports', id:'varsity', q:'Name a varsity sport played at Michigan.', a:[
 'Football;Basketball=mens basketball=womens basketball;Ice Hockey=hockey',
 'Baseball;Softball;Soccer=mens soccer=womens soccer;Volleyball;Swimming & Diving=swimming=diving=swim;Tennis=mens tennis=womens tennis',
 'Gymnastics=mens gymnastics=womens gymnastics;Track & Field=track;Wrestling;Lacrosse=mens lacrosse=womens lacrosse;Golf=mens golf=womens golf',
 'Field Hockey;Rowing=crew=womens rowing;Water Polo;Cross Country']},
{cat:'Sports', id:'coaches', q:'Name a head football coach at Michigan, from any era.', a:[
 'Jim Harbaugh=harbaugh;Bo Schembechler=schembechler=bo;Sherrone Moore=moore',
 'Lloyd Carr=carr;Rich Rodriguez=rodriguez=rich rod=richrod;Brady Hoke=hoke;Kyle Whittingham=whittingham;Jake Dickert=dickert',
 'Fielding Yost=yost=fielding h yost;Fritz Crisler=crisler;Gary Moeller=moeller;Bump Elliott=elliott',
 'Bennie Oosterbaan=oosterbaan;Harry Kipke=kipke;Tad Wieman=wieman=elton wieman;George Little=little;Gustave Ferbert=ferbert;Langdon Lea=lea=biffy lea;William Ward=ward;William McCauley=mccauley;Frank Barbour=barbour;Frank Crawford=crawford;Mike Murphy=murphy']},
{cat:'Sports', id:'athletes', q:'Name an athlete who played for Michigan.', a:[
 'Tom Brady=brady;Charles Woodson=woodson;JJ McCarthy=mccarthy;Blake Corum=corum;Aidan Hutchinson=hutchinson;Michael Phelps=phelps;Desmond Howard=howard',
 'Jalen Rose=rose;Chris Webber=webber;Juwan Howard;Denard Robinson=denard=shoelace;Trey Burke=burke;Jordan Poole=poole;Franz Wagner=wagner;Hunter Dickinson=dickinson;Donovan Edwards;Jim Harbaugh=harbaugh;Yaxel Lendeborg=yaxel=lendeborg;Quinn Hughes=hughes;Braylon Edwards',
 'Glen Rice=rice;Tom Harmon=harmon;Gerald Ford=ford;Barry Larkin;Dylan Larkin;Jake Butt=butt;Chad Henne=henne;Mike Hart=hart;Jake Long=long;Jabrill Peppers=peppers;Tim Hardaway Jr=hardaway=tim hardaway;Mitch McGary=mcgary;Nik Stauskas=stauskas;Moe Wagner=moritz wagner;Anthony Carter;Adam Fantilli=fantilli;Kyle Connor=connor;Naz Hillmon=hillmon;Jamal Crawford;Luke Hughes;Owen Power=power',
 'Cazzie Russell=cazzie;Rudy Tomjanovich=tomjanovich=rudy t;Jim Abbott=abbott;Willis Ward;Bennie Oosterbaan=oosterbaan;Dan Dierdorf=dierdorf;Jennie Ritter=ritter;Brendan Morrison=morrison;Marty Turco=turco;Campy Russell;Rumeal Robinson=rumeal;Terry Mills;Zach Hyman=hyman;Max Pacioretty=pacioretty;Tiffany Ofili=ofili;Bill Freehan=freehan;Elise Ray=ray']},

{cat:'Right now', id:'headlines', q:'Name a person, place or event from U-M news in 2025 or 2026.', a:[
 "Men's basketball national title=basketball=national championship=basketball championship=ncaa championship=march madness=mens basketball=basketball won=national champions=natty;Sherrone Moore=moore=sherrone moore fired;Santa Ono=ono=ono leaving=santa ono leaving",
 'Kyle Whittingham=whittingham=whittingham fired;Jake Dickert=dickert=new football coach=football coach;Wolverine Village=new dorms=new dorm=new residence halls;Domenico Grasso=grasso;Cybele Raver=raver=new president=c cybele raver',
 'Early Decision=ed=early decision admissions;Tios closing=tios=tios closed;Record applications=applications=record number of applications;Yaxel Lendeborg=yaxel=lendeborg;Dusty May=may',
 'Elbel Field=elbel=new elbel field;Sports medicine institute=sports medicine;Harper Hall=royster harper hall;Blue Leprechaun closing=blue leprechaun=blue lep']},
{cat:'Right now', id:'apps', q:'Name an app or website U-M students use to get through the semester.', a:[
 'Canvas;Wolverine Access;Google Drive=google docs=google=gmail=google calendar;ChatGPT',
 'Atlas;Gradescope;Piazza;Duo=duo mobile;Zoom;Handshake;iClicker;Quizlet;GroupMe;Instagram;LinkedIn;Reddit=r uofm=uofm reddit;Maizey',
 'Magic Bus=mbus=m bus=michigan bus;LSA Course Guide=course guide;U-M GPT=umgpt=um gpt;Maize Pages;Yik Yak;Slack;Notion;Claude;Overleaf;GitHub;Rate My Professors=rate my professor=rmp;Michigan app=michigan mobile app=umich app;MDining=dining app=michigan dining;Discord;TheRide=the ride',
 'eCoach=ecoach;Schedule Builder;Lecture Capture=lecture recordings;MCommunity;Problem Roulette;Sessions=sessions at michigan;Spin;Perusall;Autograder=autograder io;MCard=mcard app;MPrint;Ed Discussion=ed;Dropbox']},
{cat:'Right now', id:'codes', q:'Name a U-M course subject code, like the letters before a course number.', a:[
 'EECS;MATH;ECON;PSYCH=psychology;STATS=stat;CHEM=chemistry',
 'BIOLOGY=bio;PHYSICS;ENGLISH;ENGR;POLSCI=poli sci=political science;COMM;SI;HISTORY;SPANISH;SOC=sociology;ACC;FIN;STRATEGY;DATASCI=data sci',
 'IOE;MECHENG=me=mech eng;BIOMEDE=bme;AEROSP=aero;CEE;MKT;MO;TO;PHIL=philosophy;LING=linguistics;ANTHRCUL=anthro;ANTHRBIO;ASTRO=astronomy;WGS;MCDB;EEB;FRENCH;GERMAN;PUBPOL;PUBHLTH;MOVESCI;ENVIRON;NEUROSCI;BIOLCHEM;ASIAN;FTVM;ROB;MATSCIE;CHE;BCOM',
 'NAVARCH;NERS;CLIMATE;EARTH;CLCIV;LHSP;UROP;AAS;AMCULT;HISTART;MIDEAST;JUDAIC;INTLSTD;ORGSTUDY;COGSCI;COMPLIT;RCHUMS;RCCORE;RCLANG;ARTDES;ARCH;MUSICOL;THTREMUS;SPACE;ALA;LATIN;GREEK;SLAVIC;PHYSIOL;ANATOMY;EDUC;NURS;KINESLGY;SPORTMGT=sm;TCHNCLCM=tc']},

{cat:'Traditions', id:'victors', q:'Give one word from the chorus of “The Victors.”', a:[
 'Hail;Victors=victor','Michigan;Valiant;Champions=champion','Conquering=conquring=conquerin;Heroes=hero;Leaders=leader;Best','West;To;The;And;Of']},
{cat:'Traditions', id:'lingo', q:'Give a piece of U-M slang or a campus nickname.', a:[
 'Go Blue;Big House=the big house;UgLi=the ugli;The Diag=diag;Hail',
 'The Arb=arb;The Dude=dude;MoJo;GSI;Skeeps;The Cube=cube;The Fishbowl=fishbowl;South U;Blue Bus=blue buses',
 'MLB;The League=league;The Hill=hill;NoCo=north=north campus;Central=central campus;The Union;The Posting Wall=posting wall;UMMA;NYPD;A2=ace deuce;The Daily=daily;Tree Town=tree town;CCTC;Squad;Maize Out=maize out;Leaders and Best=leaders and the best;LSA;Umich=u of m=um',
 'The Rock=rock;B-school=bschool=b school;Res College=rc=residential college;Ulrichs=ulrich\'s;Michigan Time=umich time=michigan time']},
{cat:'Traditions', id:'events', q:'Name a U-M or Ann Arbor tradition, superstition or yearly event.', a:[
 'Don\'t step on the M=block m=stepping on the m=the m=m;Game day=football saturday=football game=tailgating=tailgate=football saturdays;Hash Bash;Ohio State game=the game=osu game=beat ohio=ohio state',
 'Festifall;Welcome Week;Art Fair=ann arbor art fair;Singing The Victors=the victors=victors;Painting the Rock=the rock=rock;Spinning the Cube=the cube=cube;Homecoming;Commencement=graduation;Feeding the squirrels=squirrels',
 'Winterfest;Dance Marathon;Naked Mile=the naked mile;Shakespeare in the Arb;Peony garden=peonies=peony bloom=peony garden in the arb;Maize Out;FestiFools=foolmoon;Kissing under the Engin Arch=engineering arch=west engineering arch=engin arch=engine arch',
 'Rubbing the pumas=pumas=the pumas=puma;Ann Arbor Film Festival=film festival;Dexter-Ann Arbor Run=dexter ann arbor run;Top of the Park=summer festival=ann arbor summer festival;Mud Bowl=mudbowl;Burton Tower bells=carillon=bells;Folk Festival=ann arbor folk festival;Messiah at Hill=messiah=handels messiah;Fountain walk=walking through the fountain=triton fountain=cooley fountain;MLK Symposium=mlk day']},
];
