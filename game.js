/*
Rare Blue
Name something about umich, rarer answers take you farther.
Big House is 0 points and Lurie Tower is 700.
*/


/*
Same points as krillion.
clever is the 15 one: feels rare, but everybody picks it.
pitch is the bell note, ms is how long that part of the flight takes.
power is how big the sparks and the screen shake get.
*/

const TIERS = [
    { points: 10,  name: 'Campus tour', note: 'Every tour guide says that one.',               color: '201,216,238', emoji: '⬜', power: 0, pitch: 330, ms: 800 },
    { points: 15,  name: 'Overthinker', note: 'Felt rare, but everybody thinks of that one.',  color: '196,160,255', emoji: '🟪', power: 0, pitch: 392, ms: 350 },
    { points: 30,  name: 'Local',       note: 'You have spent some real time here.',           color: '110,205,255', emoji: '🟦', power: 1, pitch: 494, ms: 700 },
    { points: 60,  name: 'Insider',     note: 'Genuinely uncommon around here.',               color: '255,150,84',  emoji: '🟧', power: 2, pitch: 587, ms: 900 },
    { points: 85,  name: 'Townie',      note: 'Only true Ann Arbor people come up with that.', color: '255,118,136', emoji: '🟥', power: 2, pitch: 659, ms: 850 },
    { points: 100, name: 'Legend',      note: 'Almost nobody says that. Hail!',                color: '255,203,5',   emoji: '🟨', power: 3, pitch: 784, ms: 900 }
];

const MISS = { points: 0, name: 'No lift', note: 'The burner sputtered, so you stay put.', color: '170,184,210', emoji: '⬛' };

const BEST_TIER = TIERS.length - 1;
const MAIZE = '255,203,5';
const SECONDS = 25;
const PROMPTS = 7;
const DAY_ONE = Date.UTC(2026, 11, 28);
const SAVE_KEY = 'rareblue1';
// dont change the key or everybody loses their streak


function grab(id)
{
    return document.getElementById(id);
}

// takes the class off and puts it back so the css animation runs again
function replay(thing, className)
{
    thing.classList.remove(className);
    void thing.offsetWidth;
    thing.classList.add(className);
}


//////////////////////////// random stuff

// same seed = same numbers, thats how everybody gets the same daily
function seededRandom(seed)
{
    return function()
    {
        seed = seed + 0x6D2B79F5 | 0;
        let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}

function shuffled(cards, random)
{
    let deck = [...cards];

    for(let i = deck.length - 1; i > 0; --i)
    {
        let j = Math.floor(random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    return deck;
}


//////////////////////////// checking answers

// "The Diag!" and "diag" should be the same thing
function squish(text)
{
    return text.toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/&/g, 'and')
        .replace(/#/g, 'sharp')
        .replace(/[^a-z0-9 ]/g, '')
        .trim()
        .replace(/^the /, '')
        .replace(/ /g, '');
}

/*
Edit distance: how many letters you add, drop or swap to turn a into b.
Only need the row above, so no full table.
*/

function typoCount(a, b)
{
    let above = [];
    for(let j = 0; j <= b.length; ++j)
    {
        above.push(j);
    }

    for(let i = 1; i <= a.length; ++i)
    {
        let row = [i];

        for(let j = 1; j <= b.length; ++j)
        {
            let swapCost = 1;
            if(a[i - 1] === b[j - 1])
            {
                swapCost = 0;
            }

            row[j] = Math.min(above[j] + 1, row[j - 1] + 1, above[j - 1] + swapCost);
        }

        above = row;
    }

    return above[b.length];
}

// long words get 2 typos, short ones get none
function typosAllowed(word)
{
    // eecs 280 is not a typo of eecs 281
    if(/[0-9]/.test(word))
    {
        return 0;
    }

    if(word.length >= 9)
    {
        return 2;
    }

    if(word.length >= 5)
    {
        return 1;
    }

    return 0;
}

/*
Opinion questions only. Breaks a sentence into plain words so
"the buses are late" and "bus late" look the same.
*/

const FILLER = ['the', 'a', 'an', 'my', 'your', 'their', 'his', 'her', 'to', 'of', 'is', 'are', 'was', 'be', 'being', 'and', 'so', 'really', 'always'];

function plainWords(text)
{
    let words = text.toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f'’]/g, '')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim()
        .split(' ');

    let plain = [];

    for(let word of words)
    {
        if(word === '' || FILLER.includes(word))
        {
            continue;
        }

        // chop the ending off, sleeping -> sleep
        if(word.length > 4)
        {
            word = word.replace(/(ing|ed|es|s|e)$/, '').replace(/y$/, 'i').replace(/(.)\1$/, '$1');
        }
        else if(word.length === 4)
        {
            word = word.replace(/s$/, '');
        }

        plain.push(word);
    }

    return plain;
}

// most words in common wins, but every word of the answer has to be there
function findLoose(question, text)
{
    let said = plainWords(text);
    let best = null;
    let mostWords = 0;

    for(const answer of question.list)
    {
        for(const words of answer.words)
        {
            if(words.length > mostWords && words.every(word => said.includes(word)))
            {
                mostWords = words.length;
                best = answer;
            }
        }
    }

    return best;
}

function findAnswer(question, text)
{
    let guess = squish(text);
    if(guess === '')
    {
        return null;
    }

    // 1 exact
    for(const answer of question.list)
    {
        if(answer.spellings.includes(guess))
        {
            return answer;
        }
    }

    // 2 said it in a longer way
    if(question.loose)
    {
        let answer = findLoose(question, text);
        if(answer)
        {
            return answer;
        }
    }

    // 3 close enough
    let closest = null;
    let fewest = Infinity;

    for(const answer of question.list)
    {
        for(const spelling of answer.spellings)
        {
            let allowed = typosAllowed(spelling);
            if(allowed === 0 || Math.abs(spelling.length - guess.length) > allowed)
            {
                continue;
            }

            let typos = typoCount(guess, spelling);
            if(typos <= allowed && typos < fewest)
            {
                fewest = typos;
                closest = answer;
            }
        }
    }

    return closest;
}

// "Bursley=bursley hall;Markley" -> list of answers w their tier
function loadQuestions()
{
    let questions = {};

    for(const card of BANK)
    {
        let list = [];

        for(let tier = 0; tier < TIERS.length; ++tier)
        {
            let line = card.answers[TIERS[tier].points];
            if(!line)
            {
                continue;
            }

            for(const chunk of line.split(';'))
            {
                let names = chunk.split('=');
                list.push({ name: names[0], tier: tier, spellings: names.map(squish), words: names.map(plainWords) });
            }
        }

        questions[card.id] = { id: card.id, cat: card.cat, q: card.q, loose: card.loose, list: list };
    }

    return questions;
}


//////////////////////////// picking the 7

// days since launch, first day is 1
function todayNumber()
{
    let now = new Date();
    let midnight = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((midnight - DAY_ONE) / 86400000) + 1;
}

function categories()
{
    return [...new Set(BANK.map(card => card.cat))];
}

// splits the bank up by category, every pile shuffled
function makePiles(random)
{
    let piles = [];

    for(const cat of categories())
    {
        piles.push(shuffled(BANK.filter(card => card.cat === cat), random));
    }

    return piles;
}

/*
Takes 7 cards from 7 different piles.
If a pile has as many cards as there are days left it has to go now,
or it wont be able to finish. After that bigger piles get picked more.
*/

function dealDay(piles, daysLeft, random)
{
    let picks = [];
    let open = piles.filter(pile => pile.length > 0);

    while(picks.length < PROMPTS)
    {
        let pile = open.find(p => p.length >= daysLeft);

        if(!pile)
        {
            let tickets = open.flatMap(p => p.map(() => p));
            pile = tickets[Math.floor(random() * tickets.length)];
        }

        picks.push(pile.pop().id);
        open = open.filter(p => p !== pile);
    }

    return shuffled(picks, random);
}

/*
A season is however many days it takes to go through the whole bank,
so you dont see a question twice until the next season.
*/

function dailySet(day)
{
    let seasonLength = Math.floor(BANK.length / PROMPTS);
    let season = Math.floor((day - 1) / seasonLength);
    let spot = day - 1 - season * seasonLength;
    let random = seededRandom(season * 7919 + 17);
    let piles = makePiles(random);

    // the bank might not split evenly, a few sit out this season
    for(let extra = BANK.length - seasonLength * PROMPTS; extra > 0; --extra)
    {
        piles.sort((a, b) => b.length - a.length);
        piles[0].pop();
    }

    let picks = [];
    for(let i = 0; i <= spot; ++i)
    {
        picks = dealDay(piles, seasonLength - i, random);
    }

    return picks;
}

function practiceSet()
{
    return dealDay(makePiles(Math.random), Infinity, Math.random);
}


//////////////////////////// sound

/*
No sound files, its all made with oscillators.
Browser wont let sound start until you click something, so wakeUp gets called on clicks.
*/

class Boombox
{
    constructor()
    {
        this.speaker = null;
        this.wind = null;
        this.muted = false;
    }

    wakeUp()
    {
        if(this.muted)
        {
            return;
        }

        try
        {
            if(!this.speaker)
            {
                this.speaker = new AudioContext();
            }

            if(this.speaker.state === 'suspended')
            {
                this.speaker.resume().catch(() => {});
            }
        }
        catch
        {
            // no sound then, game still works
        }
    }

    beep(pitch, wait = 0, length = 0.12, volume = 0.08, shape = 'triangle')
    {
        if(this.muted || !this.speaker)
        {
            return;
        }

        let start = this.speaker.currentTime + wait;
        let wave = this.speaker.createOscillator();
        let knob = this.speaker.createGain();

        wave.type = shape;
        wave.frequency.value = pitch;
        knob.gain.setValueAtTime(volume, start);
        knob.gain.exponentialRampToValueAtTime(0.0001, start + length);

        wave.connect(knob).connect(this.speaker.destination);
        wave.start(start);
        wave.stop(start + length);
    }

    // a bell is a few beeps stacked up, high ones die faster
    bell(pitch, wait = 0, volume = 0.1)
    {
        let layers = [[1, 1.8], [2, 1.2], [2.4, 0.9], [3, 0.6], [4.2, 0.35]];

        for(let i = 0; i < layers.length; ++i)
        {
            this.beep(pitch * layers[i][0], wait, layers[i][1], volume / (i + 1), 'sine');
        }
    }

    victory()
    {
        let notes = [784, 698, 659, 587, 523, 784, 1047];

        for(let i = 0; i < notes.length; ++i)
        {
            this.bell(notes[i], 0.15 + i * 0.2, 0.07);
        }
    }

    // speed is 0 to 1
    blow(speed)
    {
        if(!this.speaker)
        {
            return;
        }

        let now = this.speaker.currentTime;

        if(this.muted)
        {
            if(this.wind)
            {
                this.wind.knob.gain.setTargetAtTime(0, now, 0.05);
            }
            return;
        }

        if(!this.wind)
        {
            this.makeWind();
        }

        this.wind.knob.gain.setTargetAtTime(speed * 0.09, now, 0.08);
        this.wind.filter.frequency.setTargetAtTime(260 + speed * 900, now, 0.08);
    }

    // 2 seconds of static on a loop, filter makes it sound like wind
    makeWind()
    {
        let rate = this.speaker.sampleRate;
        let tape = this.speaker.createBuffer(1, rate * 2, rate);
        let samples = tape.getChannelData(0);

        for(let i = 0; i < samples.length; ++i)
        {
            samples[i] = Math.random() * 2 - 1;
        }

        let player = this.speaker.createBufferSource();
        let filter = this.speaker.createBiquadFilter();
        let knob = this.speaker.createGain();

        player.buffer = tape;
        player.loop = true;
        filter.type = 'bandpass';
        filter.Q.value = 0.8;
        knob.gain.value = 0;

        player.connect(filter).connect(knob).connect(this.speaker.destination);
        player.start();

        this.wind = { filter: filter, knob: knob };
    }
}


//////////////////////////// player count

/*
GoatCounter keeps the number since github pages cant save anything.
Every browser counts once, the first time they start a game.
Only runs on the real site so testing doesnt mess it up.
*/

class HeadCount
{
    constructor()
    {
        this.site = 'https://rareblue.goatcounter.com';
        this.page = encodeURIComponent('/player');
        this.live = location.hostname === 'ankithbhog.github.io';
    }

    // true if it went through
    async addMe()
    {
        if(!this.live)
        {
            return false;
        }

        try
        {
            // ns = dont merge people on the same wifi
            let link = this.site + '/count?p=' + this.page + '&t=Player&ns=true&rnd=' + Math.random();
            await fetch(link, { mode: 'no-cors', keepalive: true });
            return true;
        }
        catch
        {
            return false;
            // ad blocker prob, try again next game
        }
    }

    // number comes back as text like "1,204", empty if theres nothing to show
    async total()
    {
        if(!this.live)
        {
            return '';
        }

        try
        {
            let answer = await fetch(this.site + '/counter/' + this.page + '.json');
            if(!answer.ok)
            {
                return '';
            }

            let data = await answer.json();
            return String(data.count || '');
        }
        catch
        {
            return '';
        }
    }
}


//////////////////////////// the game

class Skipper
{
    constructor()
    {
        this.questions = loadQuestions();
        this.boombox = new Boombox();
        this.headCount = new HeadCount();
        this.save = this.loadSave();
        this.boombox.muted = Boolean(this.save.mute);

        this.trip = null;
        // trip = { mode, day, ids, res } , res is one per answer

        this.clock = 0;
        this.deadline = 0;
        this.lastTick = 0;
        this.landNow = null;
        // only set while the balloon is moving

        this.buildRoute();
        this.hookUpButtons();
        this.fitKeyboard();
        this.muteLabel();
    }


    //////////////// saving

    loadSave()
    {
        let save = {};

        try
        {
            save = JSON.parse(localStorage.getItem(SAVE_KEY)) || {};
        }
        catch
        {
            save = {};
        }

        // there used to be 4 tiers, move an old game over to the 6
        if(save.daily && !save.daily.six)
        {
            let oldToNew = [0, 2, 3, 5];

            for(const r of save.daily.res)
            {
                if(r.t >= 0)
                {
                    r.t = oldToNew[r.t];
                }
            }
            save.daily.six = true;
        }

        delete save.practice;
        return save;
    }

    writeSave()
    {
        if(this.trip && this.trip.mode === 'daily')
        {
            this.save.daily = this.trip;
        }

        try
        {
            localStorage.setItem(SAVE_KEY, JSON.stringify(this.save));
        }
        catch
        {
            // private window prob, oh well
        }
    }


    //////////////// little helpers

    score()
    {
        let total = 0;
        for(const r of this.trip.res)
        {
            total += r.p;
        }
        return total;
    }

    done()
    {
        return this.trip.res.length >= PROMPTS;
    }

    question()
    {
        return this.questions[this.trip.ids[this.trip.res.length]];
    }

    // last stop you made it past
    stopAt(points)
    {
        let name = STOPS[0].name;
        for(const stop of STOPS)
        {
            if(stop.x <= points + 0.01)
            {
                name = stop.name;
            }
        }
        return name;
    }

    show(screen)
    {
        for(const id of ['home', 'play', 'rise', 'after', 'end'])
        {
            grab(id).hidden = id !== screen;
        }

        let bare = screen === 'home' || screen === 'end';
        grab('hud').hidden = bare;
        grab('route').hidden = bare;
        document.body.classList.toggle('bare', bare);
    }

    // glow color for the text and the balloon
    tint(color)
    {
        document.documentElement.style.setProperty('--tier', color);
        Scene.state.aura = color.split(',').map(Number);
    }


    //////////////// top of the screen

    buildRoute()
    {
        this.dots = [];

        for(const stop of STOPS)
        {
            let dot = document.createElement('s');
            dot.style.left = stop.x / 7 + '%';
            grab('route').append(dot);
            this.dots.push(dot);
        }
    }

    moveMarker(points)
    {
        let name = this.stopAt(points);
        if(grab('feet').textContent !== name)
        {
            grab('feet').textContent = name;
        }

        grab('routeFill').style.width = points / 7 + '%';

        for(let i = 0; i < STOPS.length; ++i)
        {
            this.dots[i].classList.toggle('on', STOPS[i].x <= points + 0.01);
        }
    }

    // current is which of the 7 you're on
    updateHud(points, current)
    {
        this.moveMarker(points);
        grab('stat').textContent = Math.round(points);
        grab('where').textContent = Math.min(PROMPTS, current + 1) + ' of ' + PROMPTS;

        let pips = grab('pips');
        pips.textContent = '';

        for(let i = 0; i < PROMPTS; ++i)
        {
            let pip = document.createElement('i');

            if(i === current)
            {
                pip.className = 'now';
            }
            else if(i < current && this.trip.res[i])
            {
                let color = this.tierOf(this.trip.res[i]).color;
                pip.style.background = 'rgb(' + color + ')';
                pip.style.boxShadow = '0 0 12px rgba(' + color + ',.8)';
            }

            pips.append(pip);
        }
    }

    tierOf(r)
    {
        if(r.t < 0)
        {
            return MISS;
        }
        return TIERS[r.t];
    }


    //////////////// home

    goHome()
    {
        clearInterval(this.clock);
        this.trip = null;
        this.show('home');
        this.tint(MAIZE);
        Scene.set('home', 0);

        let label = "Fly today's seven";
        let daily = this.save.daily;

        if(daily && daily.day === todayNumber())
        {
            label = "Continue today's flight";
            if(daily.res.length >= PROMPTS)
            {
                label = "See today's result";
            }
        }
        grab('daily').textContent = label;

        grab('best').textContent = '';
        if(this.save.best)
        {
            grab('best').textContent = 'Your best: ' + this.save.best + '. ';
        }
    }

    async showPlayers()
    {
        let total = await this.headCount.total();

        if(total === '' || total === '0')
        {
            return;
        }

        grab('players').textContent = total + (total === '1' ? ' player' : ' players') + ' so far. ';
    }

    async countPlayer()
    {
        if(this.save.counted)
        {
            return;
        }

        this.save.counted = true;
        // set it first so 2 quick clicks dont count twice

        this.save.counted = await this.headCount.addMe();
        this.writeSave();
    }

    start(mode)
    {
        this.boombox.wakeUp();
        this.countPlayer();
        let day = todayNumber();

        if(mode === 'practice')
        {
            this.trip = { mode: mode, ids: practiceSet(), res: [], six: true };
        }
        else if(this.save.daily && this.save.daily.day === day)
        {
            this.trip = this.save.daily;
            // pick up where you left off
        }
        else
        {
            this.trip = { mode: mode, day: day, ids: dailySet(day), res: [], six: true };
        }

        this.next();
    }

    next()
    {
        if(this.done())
        {
            this.finish();
        }
        else
        {
            this.ask();
        }
    }


    //////////////// asking

    ask()
    {
        let question = this.question();

        this.show('play');
        this.tint(MAIZE);
        Scene.set('play', this.score());
        this.updateHud(this.score(), this.trip.res.length);

        grab('cat').textContent = question.cat;
        grab('q').textContent = question.q;
        grab('msg').textContent = 'Rarer answers take you farther.';
        grab('panel').classList.remove('no');
        grab('ans').value = '';
        grab('ans').focus({ preventScroll: true });

        this.deadline = Date.now() + SECONDS * 1000;
        clearInterval(this.clock);
        this.clock = setInterval(() => this.tick(), 100);
        this.tick();
    }

    tick()
    {
        let left = Math.max(0, this.deadline - Date.now());
        let secs = Math.ceil(left / 1000);

        grab('secs').textContent = secs;
        grab('arc').style.strokeDashoffset = 100 - left / SECONDS / 10;
        grab('play').classList.toggle('hurry', secs <= 5);

        if(secs !== this.lastTick)
        {
            this.lastTick = secs;
            if(secs <= 5 && secs > 0)
            {
                this.boombox.beep(620, 0, 0.07, 0.04);
            }
        }

        if(left === 0)
        {
            // times up, take whatever they typed
            this.lockIn(findAnswer(this.question(), grab('ans').value));
        }
    }

    guess(text)
    {
        if(text.trim() === '')
        {
            return;
        }

        let answer = findAnswer(this.question(), text);
        if(answer)
        {
            this.lockIn(answer);
            return;
        }

        // wrong ones are free
        grab('msg').textContent = '“' + text.trim() + '” isn\'t on our list. Try again.';
        replay(grab('panel'), 'no');
        this.boombox.beep(150, 0, 0.15, 0.08);
        grab('ans').select();
    }

    // answer is null if they skipped or ran out of time
    lockIn(answer)
    {
        clearInterval(this.clock);
        let question = this.question();
        let before = this.score();

        let result = { p: 0, a: '', t: -1 };
        if(answer)
        {
            result = { p: TIERS[answer.tier].points, a: answer.name, t: answer.tier };
        }

        this.trip.res.push(result);
        this.writeSave();
        // save first so you cant refresh for a redo

        this.fly(result, before, () => this.reveal(question, answer));
    }


    //////////////// flying

    /*
    The balloon goes from the old score to the new one. It slows down at every tier
    on the way so you dont know if its gonna stop there or keep going.
    */

    flightSpot(tier, time, total)
    {
        let goal = TIERS[tier].points;
        let i = 0;
        let left = time;

        while(i < tier && left >= TIERS[i].ms)
        {
            left -= TIERS[i].ms;
            ++i;
        }

        let from = 0;
        if(i > 0)
        {
            from = TIERS[i - 1].points;
        }

        let part = this.ease(Math.min(1, left / TIERS[i].ms));
        let stepped = from + (TIERS[i].points - from) * part;
        let smooth = goal * (1 - (1 - time / total) ** 2);

        return 0.62 * stepped + 0.38 * smooth;
        // all stepped looks jerky
    }

    ease(x)
    {
        if(x < 0.5)
        {
            return 4 * x * x * x;
        }
        return 1 - (2 - 2 * x) ** 3 / 2;
    }

    flightTime(tier)
    {
        let total = 0;
        for(let i = 0; i <= tier; ++i)
        {
            total += TIERS[i].ms;
        }
        return total;
    }

    // name flips when you pass a tier
    passTier(i, last)
    {
        let power = 0;
        if(i === last)
        {
            power = TIERS[i].power;
        }

        this.tint(TIERS[i].color);
        grab('riser').textContent = TIERS[i].name;
        replay(grab('riser'), 'hit');
        this.boombox.bell(TIERS[i].pitch, 0, 0.06);
        Scene.state.flash = 0.25 + TIERS[i].power * 0.2;
        Scene.burst(power);
    }

    fly(result, before, then)
    {
        let tier = result.t;
        let missed = tier < 0;
        let after = before + result.p;
        let world = Scene.state;

        this.show('rise');
        this.updateHud(before, this.trip.res.length - 1);
        document.activeElement?.blur();
        grab('riser').textContent = '';
        Scene.set('climb', after);

        let total = 1100;
        if(!missed)
        {
            total = this.flightTime(tier);
        }

        let startTime = 0;
        let lastTime = 0;
        let lastSpot = before;
        let passed = 0;
        let loop = 0;
        let backup = 0;

        const skip = event =>
        {
            if(event.repeat || event.key === 'Tab' || event.key === 'Shift')
            {
                return;
            }
            event.preventDefault();
            this.landNow();
        };

        this.landNow = () =>
        {
            this.landNow = null;
            cancelAnimationFrame(loop);
            clearTimeout(backup);
            removeEventListener('pointerdown', skip);
            removeEventListener('keydown', skip);

            world.alt = after;
            world.vel = 0;
            world.flame = 0;
            this.boombox.blow(0);
            this.landing(tier);
            then();
        };

        if(Scene.still)
        {
            this.landNow();
            return;
            // they have animations turned off
        }

        if(missed)
        {
            world.dip = 1;
        }

        addEventListener('pointerdown', skip);
        addEventListener('keydown', skip);

        backup = setTimeout(() =>
        {
            if(this.landNow)
            {
                this.landNow();
            }
        }, total + 700);
        // in case the tab was in the background

        const step = now =>
        {
            if(!this.landNow)
            {
                return;
            }

            if(startTime === 0)
            {
                startTime = now;
            }

            let time = now - startTime;
            if(time >= total)
            {
                this.landNow();
                return;
            }

            if(!missed)
            {
                let gained = this.flightSpot(tier, time, total);
                world.alt = before + gained;

                if(lastTime > 0)
                {
                    let secs = Math.max(1, now - lastTime) / 1000;
                    let speed = (world.alt - lastSpot) / secs;
                    world.vel += (speed - world.vel) * 0.25;
                }
                lastTime = now;
                lastSpot = world.alt;

                world.flame += (Math.min(1, world.vel / 45) - world.flame) * 0.15;
                this.boombox.blow(Math.min(1, world.vel / 70));

                this.moveMarker(world.alt);
                grab('stat').textContent = Math.round(world.alt);

                while(passed < tier && gained >= TIERS[passed].points)
                {
                    this.passTier(passed, tier);
                    ++passed;
                }
            }

            loop = requestAnimationFrame(step);
        };

        loop = requestAnimationFrame(step);
    }

    landing(tier)
    {
        if(tier < 0)
        {
            this.tint(MISS.color);
            this.boombox.beep(95, 0, 0.35, 0.2, 'sine');
            return;
        }

        let power = TIERS[tier].power;
        this.passTier(tier, tier);
        replay(grab('fx'), 'pop');
        Scene.state.flash = 0.5 + power * 0.35;
        Scene.state.shake = [0, 0.25, 0.6, 1][power];

        if(tier === BEST_TIER)
        {
            this.boombox.victory();
        }
    }


    //////////////// after each answer

    reveal(question, answer)
    {
        let points = this.score();
        let result = this.trip.res[this.trip.res.length - 1];
        let tier = this.tierOf(result);

        this.show('after');
        Scene.set('reveal', points);
        this.updateHud(points, this.trip.res.length);

        grab('tname').textContent = tier.name;
        replay(grab('tname'), 'hit');
        grab('note').textContent = tier.note;
        grab('gainPoints').textContent = '+' + result.p + ' points';

        if(answer)
        {
            grab('atext').textContent = '“' + answer.name + '”';
            grab('gainPlace').textContent = ', now at ' + this.stopAt(points);
        }
        else
        {
            grab('atext').textContent = 'No answer this time';
            grab('gainPlace').textContent = ', still at ' + this.stopAt(points);
        }

        this.showHundreds(question, answer);

        grab('next').textContent = 'Keep going';
        if(this.done())
        {
            grab('next').textContent = 'See your score';
        }
        grab('next').focus({ preventScroll: true });
    }

    // a few you couldve said
    showHundreds(question, answer)
    {
        let missedOut = question.list.filter(a => a.tier === BEST_TIER && a !== answer);
        let names = shuffled(missedOut, Math.random).slice(0, 3).map(a => a.name);

        let start = 'Worth 100: ';
        if(answer && answer.tier === BEST_TIER)
        {
            start = 'Also 100: ';
        }

        grab('amore').textContent = '';
        if(names.length > 0)
        {
            grab('amore').textContent = start + names.join(', ') + '.';
        }
    }


    //////////////// the end

    finish()
    {
        let points = this.score();
        let daily = this.trip.mode === 'daily';

        if(daily && !this.trip.done)
        {
            this.countStreak(points);
        }
        this.writeSave();

        this.show('end');
        this.tint(MAIZE);
        Scene.set('end', points);
        grab('end').scrollTop = 0;

        grab('etitle').textContent = 'Practice flight';
        grab('estreak').textContent = '';
        if(daily)
        {
            let days = this.save.streak === 1 ? ' day' : ' days';
            grab('etitle').textContent = 'Daily flight ' + this.trip.day;
            grab('estreak').textContent = 'Streak: ' + this.save.streak + days;
        }

        grab('total').textContent = points;
        grab('share').textContent = 'Copy result';
        grab('everdict').textContent = this.verdict(points, daily);
        this.listAnswers();
    }

    countStreak(points)
    {
        this.trip.done = 1;

        if(this.save.last === this.trip.day - 1)
        {
            this.save.streak = (this.save.streak || 0) + 1;
        }
        else
        {
            this.save.streak = 1;
        }

        this.save.last = this.trip.day;
        this.save.best = Math.max(this.save.best || 0, points);
    }

    verdict(points, daily)
    {
        let text = 'out of 700. ';

        if(points >= 700)
        {
            text += 'You rang the bells at Lurie Tower. A perfect flight!';
        }
        else if(points < STOPS[1].x)
        {
            text += 'You are still tailgating at the Big House. Go more obscure to get moving.';
        }
        else
        {
            let here = this.stopAt(points).replace('The ', 'the ');
            let nextStop = STOPS.find(stop => stop.x > points).name;
            text += 'You made it to ' + here + '. Next stop: ' + nextStop + '.';
        }

        if(daily)
        {
            text += ' A new set arrives at midnight.';
        }
        return text;
    }

    listAnswers()
    {
        let list = grab('res');
        list.textContent = '';

        for(let i = 0; i < this.trip.res.length; ++i)
        {
            let question = this.questions[this.trip.ids[i]];
            let result = this.trip.res[i];

            let item = document.createElement('li');
            let row = document.createElement('div');
            let name = document.createElement('span');
            let points = document.createElement('span');
            let details = document.createElement('details');
            let summary = document.createElement('summary');

            name.textContent = result.a || 'No answer';
            points.textContent = result.p;
            summary.textContent = question.q;
            details.append(summary);

            // best ones first
            for(let tier = BEST_TIER; tier >= 0; --tier)
            {
                let names = question.list.filter(a => a.tier === tier).map(a => a.name);
                if(names.length === 0)
                {
                    continue;
                }

                let line = document.createElement('p');
                line.className = 'all';
                line.textContent = TIERS[tier].points + ' points: ' + names.join(', ');
                details.append(line);
            }

            row.append(name, points);
            item.append(row, details);
            list.append(item);
        }
    }

    // doesnt spoil the answers
    async share()
    {
        let title = 'practice';
        if(this.trip.mode === 'daily')
        {
            title = '#' + this.trip.day;
        }

        let squares = '';
        for(const r of this.trip.res)
        {
            squares += this.tierOf(r).emoji;
        }

        try
        {
            await navigator.clipboard.writeText('Rare Blue ' + title + ': ' + this.score() + '/700\n' + squares);
            grab('share').textContent = 'Copied';
        }
        catch
        {
            grab('share').textContent = 'Copy was blocked';
        }
    }


    //////////////// buttons

    muteLabel()
    {
        grab('mute').textContent = this.boombox.muted ? 'Sound off' : 'Sound on';
    }

    flipMute()
    {
        this.boombox.muted = !this.boombox.muted;
        this.save.mute = this.boombox.muted;
        this.writeSave();
        this.muteLabel();
        this.boombox.wakeUp();
        this.boombox.blow(0);
        this.boombox.bell(587, 0, 0.06);
    }

    hookUpButtons()
    {
        grab('daily').onclick = () => this.start('daily');
        grab('practice').onclick = () => this.start('practice');
        grab('again').onclick = () => this.start('practice');
        grab('back').onclick = () => this.goHome();
        grab('next').onclick = () => this.next();
        grab('share').onclick = () => this.share();
        grab('mute').onclick = () => this.flipMute();

        grab('skip').onclick = () =>
        {
            this.boombox.wakeUp();
            this.lockIn(null);
        };

        grab('form').onsubmit = event =>
        {
            event.preventDefault();
            if(grab('play').hidden)
            {
                return;
            }
            this.boombox.wakeUp();
            this.guess(grab('ans').value);
        };
    }

    // phone keyboard covers the answer box if you dont do this
    fitKeyboard()
    {
        const fit = () =>
        {
            let view = window.visualViewport;
            let height = view ? view.height : innerHeight;
            let top = view ? view.offsetTop : 0;

            document.documentElement.style.setProperty('--vh', height + 'px');
            grab('app').style.top = top + 'px';
        };

        window.visualViewport?.addEventListener('resize', fit);
        window.visualViewport?.addEventListener('scroll', fit);
        addEventListener('resize', fit);
        fit();
    }

    boot()
    {
        this.goHome();
        this.showPlayers();
    }
}


//////////////////////////// go

const skipper = new Skipper();
skipper.boot();
