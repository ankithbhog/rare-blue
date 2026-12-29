/*
Everything behind the game: sky, campus, balloon, sparks.

state.alt is how far you are on the route in points, 0 to 700, same as your score.
game.js changes state and this file just draws it.
*/

const Scene = (() =>
{
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const STRETCH = 15;
    const sky = document.getElementById('sky');
    const canvas = document.getElementById('world');
    const pen = canvas.getContext('2d');
    const state = {
        alt: 0,
        goal: 0,
        vel: 0,
        mode: 'home',
        flame: 0,
        flash: 0,
        shake: 0,
        dip: 0,
        aura: [255, 203, 5]
    };
    let paintedHeight = 0;
    let paintedWidth = 0;
    let width = 1;
    let height = 1;
    let sharp = 1;
    let skyDetail = 0.85;
    let art = null;
    let lastFrame = 0;
    let slowness = 0;
    let frameCount = 0;
    const balloonAt = {
        x: 0,
        y: 0,
        s: 1,
        init: 0
    };

    function clamp(x, a, b)
    {
        return Math.max(a, Math.min(b, x));
    }

    // k is 0 to 1, how far from a to b
    function between(a, b, k)
    {
        return a + (b - a) * k;
    }

    // 0 before a, 1 after b, smooth in the middle
    function fade(a, b, x)
    {
        x = clamp((x - a) / (b - a), 0, 1);
        return x * x * (3 - 2 * x);
    }

    // same seed same numbers, so the trees dont move every time
    function seededRandom(s)
    {
        return () =>
        {
            s = (s + 0x6d2b79f5) | 0;
            let t = Math.imul(s ^ (s >>> 15), 1 | s);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    //////////////////////////// sky

    /*
    Shader, runs on the graphics card once per pixel.
    grad = sunset to night, stars = stars, fb = cloudy noise, main puts it together.
    a gets bigger as it gets later, sx is how far sideways you went.
    */

    const FRAG = `
precision highp float;
uniform vec2 r;
uniform float t,a,span,fl,sx;
uniform vec3 au;
float h2(vec2 p)
{
    p = fract(p*vec2(123.34,456.21));
    p += dot(p,p+45.32);
    return fract(p.x*p.y);
}

float ns(vec2 p)
{
    vec2 i = floor(p),f = fract(p);
    f = f*f*f*(f*(f*6.-15.)+10.);
    return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);
}

float fb(vec2 p)
{
    float s = 0.,w = .5;
    for(int i = 0;i<5;i++)
    {
        s += w*ns(p);
        p = mat2(1.6,1.2,-1.2,1.6)*p+7.3;
        w *= .5;
    }
    return s;
}

vec3 grad(float y)
{
    vec3 k = mix(vec3(1.,.70,.40),vec3(.93,.47,.42),smoothstep(-4.,22.,y));
    k = mix(k,vec3(.47,.36,.58),smoothstep(12.,55.,y));
    k = mix(k,vec3(.13,.29,.55),smoothstep(38.,130.,y));
    k = mix(k,vec3(.02,.13,.29),smoothstep(110.,310.,y));
    return mix(k,vec3(.008,.018,.055),smoothstep(270.,600.,y));
}

float stars(vec2 p,float d)
{
    vec2 i = floor(p*d),f = fract(p*d)-.5;
    float h = h2(i);
    if(h<.86)return 0.;
    vec2 o = vec2(h2(i+3.1),h2(i+8.7))*.7-.35;
    float m = length(f-o),b = (h-.86)/.14;
    return b*b*(smoothstep(.10,.0,m)+.25*smoothstep(.3,.0,m))*(.7+.3*sin(t*(1.+3.*h2(i+1.7))+h*90.));
}

void main()
{
    vec2 u = gl_FragCoord.xy/r;
    float as = r.x/r.y;
    vec2 p = vec2((u.x-.5)*as,u.y);
    float y = a+u.y*span;
    vec3 k = grad(y);
    float low = 1.-smoothstep(0.,110.,a);
    vec2 sp = p-vec2(.16*as,.16-a*.008);
    k += vec3(1.,.55,.22)*(.55*exp(-dot(sp,sp)*9.)+.5*exp(-dot(sp,sp)*70.))*low;
    float nt = smoothstep(110.,400.,y);
    if(nt>0.)
    {
        vec2 q = p+vec2(sx*.12,a*.0035);
        k += nt*(vec3(.85,.92,1.)*stars(q,26.)*1.1+vec3(1.,.93,.78)*stars(q+4.,13.)*1.3+vec3(.7,.8,1.)*stars(q+9.,55.)*.6);
        float mw = smoothstep(380.,600.,y);
        if(mw>0.)
        {
            vec2 m = mat2(.8,.6,-.6,.8)*(q-vec2(0.,2.4));
            float bd = exp(-m.y*m.y*7.);
            float f = fb(m*3.+2.),g = fb(m*7.);
            k += mw*bd*(vec3(.30,.26,.42)*f*f*1.6+vec3(.42,.30,.22)*f*g*.7)*(1.-.6*smoothstep(.5,.7,g));
        }
        float am = smoothstep(270.,360.,y)*(1.-smoothstep(500.,600.,y));
        if(am>0.)
        {
            float w = fb(vec2(p.x*1.6+sx*.3+t*.03,t*.02));
            for(int i = 0;i<2;i++)
            {
                float fi = float(i);
                float b = .32+.26*fi+(w-.5)*.75+.05*sin(p.x*5.+t*.25+fi*2.)-(a-370.)*.0022;
                float e = u.y-b;
                float c = smoothstep(-.015,.02,e)*exp(-max(e,0.)*4.6);
                float ray = .45+.55*ns(vec2(p.x*24.+w*9.+fi*7.,t*.35));
                k += am*c*ray*mix(vec3(.10,.80,.52),vec3(.42,.25,.85),clamp(e*3.2,0.,1.))*.55;
            }
        }
    }
    float mv = smoothstep(290.,360.,a);
    if(mv>0.)
    {
        vec2 m = p-vec2(.33*as,.80-(a-380.)*.001);
        float R = .115*min(1.,.45+as*.5),d = length(m);
        if(d<R)
        {
            vec3 nn = vec3(m,sqrt(R*R-d*d))/R;
            float cr = fb(nn.xy*3.2+5.),c2 = fb(nn.xy*11.);
            float l = clamp(dot(nn,normalize(vec3(-.55,.35,.62))),0.,1.);
            vec3 mc = vec3(.95,.93,.87)*(.42+.62*smoothstep(.3,.62,cr))*(.78+.4*c2)*(.03+1.05*l);
            k = mix(k,mc,smoothstep(R,R-2.5/r.y,d)*mv);
        }
        k += mv*vec3(.35,.42,.6)*exp(-max(d-R,0.)*13.)*.3*step(R,d);
    }
    for(int i = 0;i<2;i++)
    {
        float fi = float(i),par = mix(.55,1.,fi),yy = a*par+u.y*span;
        float cv = smoothstep(26.,80.,y)*(1.-smoothstep(230.,310.,y))*.95+.32*(1.-smoothstep(20.,60.,y))*step(fi,.5);
        cv += .3*smoothstep(170.,215.,y)*(1.-smoothstep(230.,290.,y));
        cv *= .62;
        if(cv<=0.01)continue;
        vec2 cp = vec2((p.x+sx*par)*mix(1.5,1.05,fi)+t*mix(.008,.018,fi)+fi*13.,yy*.034);
        cp += .35*vec2(fb(cp*1.4+3.),0.);
        float d = fb(cp*1.5);
        float dn = smoothstep(.66-.27*cv,.92-.27*cv,d);
        if(dn<=.003)continue;
        float l = clamp((d-fb(cp*1.5+vec2(.16,-.20)))*2.6+.5,0.,1.);
        float hi = smoothstep(40.,190.,y);
        vec3 lit = mix(vec3(1.,.78,.58),vec3(.66,.76,.95),hi),sh = mix(vec3(.50,.33,.45),vec3(.07,.15,.32),hi);
        vec3 cc = mix(sh,lit,l*l*(3.-2.*l));
        cc = mix(cc,k,.18);
        k = mix(k,cc,dn*mix(.72,.88,fi)*clamp(cv*1.3,0.,1.));
    }
    k += au*fl*.35*exp(-dot(p-vec2(0.,.62),p-vec2(0.,.62))*3.5);
    k *= 1.-.32*dot(u-.5,u-.5)*1.7;
    k += (h2(gl_FragCoord.xy+fract(t)*61.)-.5)*.018;
    gl_FragColor = vec4(k,1.);
}

`;
    let gl = null;
    let uniforms = {};
    try
    {
        gl = sky.getContext('webgl', {
            antialias: false,
            alpha: false,
            powerPreference: 'low-power'
        });

        if(gl)
        {
            function compileShader(ty, s)
            {
                const o = gl.createShader(ty);
                gl.shaderSource(o, s);
                gl.compileShader(o);

                if(!gl.getShaderParameter(o, gl.COMPILE_STATUS))
                {
                    throw Error(gl.getShaderInfoLog(o));
                }

                return o;
            }

            const pr = gl.createProgram();
            gl.attachShader(
                pr,
                compileShader(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')
            );
            gl.attachShader(pr, compileShader(gl.FRAGMENT_SHADER, FRAG));
            gl.linkProgram(pr);

            if(!gl.getProgramParameter(pr, gl.LINK_STATUS))
            {
                throw Error('link');
            }

            gl.useProgram(pr);
            gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
            const l = gl.getAttribLocation(pr, 'p');
            gl.enableVertexAttribArray(l);
            gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);

            for(const k of ['r', 't', 'a', 'span', 'fl', 'au', 'sx'])
            {
                uniforms[k] = gl.getUniformLocation(pr, k);
            }
        }
    }
    catch(e)
    {
        console.warn('Sky shader unavailable, using a plain gradient', e);
        gl = null;
    }

    sky.addEventListener('webglcontextlost', () =>
    {
        gl = null;
    });

    // sky is drawn smaller then stretched, nobody can tell
    function sizeSky()
    {
        sky.width = Math.max(2, Math.round(width * skyDetail));
        sky.height = Math.max(2, Math.round(height * skyDetail));
        gl?.viewport(0, 0, sky.width, sky.height);
    }

    function resize()
    {
        width = innerWidth;
        height = innerHeight;
        sharp = Math.min(2, devicePixelRatio || 1);
        canvas.width = width * sharp;
        canvas.height = height * sharp;
        sizeSky();

        if(
            !art ||
            (paintedHeight !== height && Math.abs(height - paintedHeight) < 80) ||
            paintedWidth !== width ||
            height > paintedHeight
        )
        {
            art = Campus.build(height, width, sharp);
            paintedHeight = height;
            paintedWidth = width;
        }

        balloonAt.init = 0;

        if(still)
        {
            frame(performance.now());
        }
    }

    let anchor = 0.5;

    // spot on the route -> spot on the screen
    function screenX(x, cam)
    {
        return width * anchor + (x - cam) * STRETCH * art.U;
    } // trees go in the gaps so they dont cover buildings

    const treeRandom = seededRandom(21);
    const trees = [];

    for(let x = -60; x < 770; x += 4.5 + treeRandom() * 5)
    {
        const s = STOPS.find(s => Math.abs(s.x - x) * STRETCH < s.w * 0.5 + 10);

        if(!s && Math.abs(x - 485) > 24)
        {
            trees.push({
                x,
                i: (treeRandom() * 6) | 0,
                s: 0.7 + treeRandom() * 0.5
            });
        }
    }

    const students = Array.from(
        {
            length: 60
        },
        () => ({
            x: treeRandom() * 760 - 30,
            v: (treeRandom() < 0.5 ? -1 : 1) * (1 + treeRandom() * 0.8),
            p: treeRandom() * 6,
            h: 15 + treeRandom() * 4,
            c: ['#ffcb05', '#1d5a9c', '#d8dbe6', '#7a3b4a', '#2f3a5c'][(treeRandom() * 5) | 0]
        })
    );

    // k is how night it is, draws day then fades night on top
    function repeatStrip(im, y, off, k)
    {
        for(const [a, o] of [
            [1, im[0]],
            [k, im[1]]
        ])
        {
            if(a < 0.01)
            {
                continue;
            }

            pen.globalAlpha = a;

            for(let x = -(((off % art.TW) + art.TW) % art.TW); x < width; x += art.TW)
            {
                pen.drawImage(o, x, y - o.h, o.w + 1, o.h);
            }
        }

        pen.globalAlpha = 1;
    }

    /*
    Back to front: skyline, grass, river, trees, buildings, road, people, buses.
    Anything farther back moves slower so it looks 3D.
    */

    function campus(cam, t, GY)
    {
        const U = art.U;
        const k = Campus.nightAt(cam);

        function mc(a, b)
        {
            return Campus.mixc(a, b, k);
        }

        const fx = cam * STRETCH * U - (anchor - 0.5) * width;
        repeatStrip(art.far, GY - 8, fx * 0.22, k);
        repeatStrip(art.mid, GY + 2, fx * 0.5, k);
        let g = pen.createLinearGradient(0, GY, 0, height);
        g.addColorStop(0, mc('#6f5a42', '#152a3a'));
        g.addColorStop(1, mc('#2c2036', '#070d1e'));
        pen.fillStyle = g;
        pen.fillRect(0, GY, width, height - GY);
        const ra = screenX(463, cam);
        const rb = screenX(507, cam);
        const water = rb > 0 && ra < width;

        if(water)
        {
            g = pen.createLinearGradient(0, GY - 6, 0, height);
            g.addColorStop(0, mc('#ff9a6a', '#4a86b4'));
            g.addColorStop(0.4, mc('#6a4a7a', '#17385f'));
            g.addColorStop(1, '#081226');
            pen.fillStyle = g;
            pen.beginPath();
            pen.moveTo(ra - 30, height);
            pen.quadraticCurveTo(ra, GY + 8, ra + 40, GY - 30);
            pen.lineTo(rb - 40, GY - 30);
            pen.quadraticCurveTo(rb, GY + 8, rb + 30, height);
            pen.fill();
            pen.save();
            pen.clip();
            pen.globalCompositeOperation = 'lighter';

            for(let i = 0; i < 46; i++)
            {
                const y = GY - 28 + (((i * 37) % 100) / 100) * (height - GY + 28);
                const x = ra + ((i * 0.618) % 1) * (rb - ra) + Math.sin(t * 0.8 + i) * 14;
                const w = 20 + ((i * 53) % 60);
                pen.fillStyle = `rgba(170,215,255,${0.05 + 0.09 * Math.abs(Math.sin(t * 1.3 + i * 1.7))})`;
                pen.fillRect(x, y, w, 1.6);
            }

            pen.globalCompositeOperation = 'source-over';
            const bx = ra + (((t * 0.035) % 1.3) - 0.15) * (rb - ra);
            const by = GY - 13;
            pen.fillStyle = '#f0e2c4';
            pen.beginPath();
            pen.ellipse(bx, by, 62, 2.6, 0, 0, 7);
            pen.fill();
            const st = Math.sin(t * 2.4);

            for(let i = 0; i < 5; i++)
            {
                const x = bx - 40 + i * 20;
                pen.strokeStyle = '#e9eef8';
                pen.lineWidth = 1.2;
                pen.beginPath();
                pen.moveTo(x, by - 3);
                pen.lineTo(x + st * 9, by + 9);
                pen.stroke();
                pen.strokeStyle = '#ffcb05';
                pen.lineWidth = 4;
                pen.lineCap = 'round';
                pen.beginPath();
                pen.moveTo(x, by - 3);
                pen.lineTo(x - st * 2.5, by - 9);
                pen.stroke();
                pen.fillStyle = '#d9a27c';
                pen.beginPath();
                pen.arc(x - st * 3, by - 13, 2.5, 0, 7);
                pen.fill();
            }

            pen.restore();
        }

        // trees
        for(const T of trees)
        {
            const x = screenX(T.x, cam);

            if(x < -140 || x > width + 140)
            {
                continue;
            }

            for(const [a, l] of [
                [1, 0],
                [Campus.nightAt(T.x), 1]
            ])
            {
                if(a < 0.01)
                {
                    continue;
                }

                const o = art.trees[l][T.i];
                const w = o.w * T.s;
                pen.globalAlpha = a;
                pen.drawImage(o, x - w / 2, GY + 5 - w, w, w);
            }
        }

        pen.globalAlpha = 1;

        // the actual landmarks
        STOPS.forEach((s, i) =>
        {
            const o = art.sprites[i];

            if(!o)
            {
                return;
            }

            const x = screenX(s.x, cam) - o.w / 2;

            if(x < width && x + o.w > 0)
            {
                pen.drawImage(o, x, GY + 6 - o.h + 12 * U, o.w, o.h);
            }
        });
        // path, road and people
        const ry = GY + 34 * Math.min(1, U + 0.1);
        const rh = 30;
        pen.fillStyle = mc('#b98f7c', '#2f3b58');
        pen.fillRect(0, GY + 14, width, 9);

        if(water)
        {
            pen.fillStyle = mc('#c9a08c', '#46506e');
            pen.fillRect(ra - 20, ry - 9, rb - ra + 40, 5);

            for(let x = ra - 20; x < rb + 20; x += 15)
            {
                pen.fillRect(x, ry - 6, 4, 7);
            }
        }

        g = pen.createLinearGradient(0, ry, 0, ry + rh);
        g.addColorStop(0, mc('#4b3b50', '#1a2238'));
        g.addColorStop(1, mc('#382b42', '#121829'));
        pen.fillStyle = g;
        pen.fillRect(0, ry, width, rh);
        pen.fillStyle = 'rgba(255,203,5,.55)';

        for(let x = -((fx % 46) + 46) % 46; x < width; x += 46)
        {
            pen.fillRect(x, ry + rh / 2 - 1, 22, 2);
        }

        // students walking
        for(const w of students)
        {
            const X = screenX(w.x + (still ? 0 : Math.sin(t * 0.05 * w.v + w.p) * 14), cam);

            if(X < -10 || X > width + 10)
            {
                continue;
            }

            const st = still ? 0.5 : Math.sin(t * 7 * Math.abs(w.v) + w.p);
            const h = w.h;
            const Y = GY + 20;
            pen.strokeStyle = '#1a1428';
            pen.lineWidth = 2.2;
            pen.lineCap = 'round';
            pen.beginPath();
            pen.moveTo(X, Y - h * 0.45);
            pen.lineTo(X - st * 3, Y);
            pen.moveTo(X, Y - h * 0.45);
            pen.lineTo(X + st * 3, Y);
            pen.stroke();
            pen.strokeStyle = w.c;
            pen.lineWidth = 5;
            pen.beginPath();
            pen.moveTo(X, Y - h * 0.5);
            pen.lineTo(X, Y - h * 0.82);
            pen.stroke();
            pen.fillStyle = '#d9a27c';
            pen.beginPath();
            pen.arc(X, Y - h * 1.12, 2.7, 0, 7);
            pen.fill();
        }

        // blue buses
        for(const o of [0, 1])
        {
            const span = width + 900;
            const x = ((((t * (95 + o * 24) - fx + o * span * 0.55) % span) + span) % span) - 300;
            const z = 0.72;
            pen.drawImage(art.bus, x, ry + rh - art.bus.h * z + 3, art.bus.w * z, art.bus.h * z);
            pen.globalCompositeOperation = 'lighter';
            g = pen.createLinearGradient(x + 150, 0, x + 290, 0);
            g.addColorStop(0, 'rgba(255,235,180,.38)');
            g.addColorStop(1, 'rgba(255,235,180,0)');
            pen.fillStyle = g;
            pen.beginPath();
            pen.moveTo(x + 150, ry + 10);
            pen.lineTo(x + 290, ry + 2);
            pen.lineTo(x + 290, ry + rh + 8);
            pen.lineTo(x + 150, ry + 17);
            pen.fill();
            pen.globalCompositeOperation = 'source-over';
        }

        g = pen.createLinearGradient(0, GY - 150, 0, GY + 20);
        g.addColorStop(0, 'rgba(255,160,110,0)');
        g.addColorStop(1, `rgba(255,160,110,${0.16 * (1 - k)})`);
        pen.fillStyle = g;
        pen.fillRect(0, GY - 150, width, 170);
    }

    const random = seededRandom(5);
    const motes = Array.from(
        {
            length: 90
        },
        () => ({
            x: random(),
            y: random(),
            z: 0.25 + random() * random() * 1.1,
            p: random() * 6
        })
    );
    const birds = Array.from(
        {
            length: 7
        },
        (_, i) => ({
            x: random(),
            h: 28 + random() * 110,
            z: 0.5 + random() * 0.6,
            s: 0.012 + random() * 0.012,
            p: random() * 6
        })
    );
    let sparks = [];
    let rings = [];
    let shootingStar = null;

    // power 0 to 3
    function burst(k)
    {
        const col = state.aura;
        rings.push({
            t: 0,
            col
        });

        if(k > 1)
        {
            rings.push({
                t: -0.18,
                col
            });
        }

        const N = still ? 0 : [10, 26, 60, 130][k];

        for(let i = 0; i < N; i++)
        {
            const a = Math.random() * 6.283;
            const v = 60 + Math.random() * [120, 190, 280, 420][k];
            sparks.push({
                x: balloonAt.x,
                y: balloonAt.y,
                vx: Math.cos(a) * v,
                vy: Math.sin(a) * v - 60,
                l: 0,
                m: 0.9 + Math.random() * 1.5,
                s: 1 + Math.random() * 2.6,
                c: Math.random() < 0.6 ? col : [255, 255, 255]
            });
        }
    }

    //////////////////////////// balloon

    // how wide the balloon is, v goes top (0) to bottom (1)
    function balloonShape(v)
    {
        return v < 0.62
            ? Math.sin(Math.acos(clamp(1 - v / 0.62, -1, 1)))
            : between(1, 0.2, Math.pow((v - 0.62) / 0.38, 1.55));
    }

    const ROWS = 22;
    const outline = Array.from(
        {
            length: ROWS + 1
        },
        (_, i) =>
        {
            const v = i / ROWS;
            return [balloonShape(v), v];
        }
    );

    function glow(x, y, r, s)
    {
        const g = pen.createRadialGradient(x, y, 0, x, y, r);
        s.forEach(([o, k]) => g.addColorStop(o, k));
        return g;
    }

    /*
    The stripes are skinny strips around a circle, so they turn for real.
    Then the shine, the burner, the squirrel and the basket.
    */

    function balloon(x, y, s, t, night)
    {
        const rot = t * 0.16;
        const RX = 92;
        const TH = 214;
        const top = -168;
        pen.save();
        pen.translate(x, y);
        pen.scale(s, s);
        pen.rotate(Math.sin(t * 0.7) * 0.025 + clamp(state.vel * 0.0016, -0.13, 0.13));
        const f = state.flame;
        const A = state.aura.join();
        pen.globalCompositeOperation = 'lighter';
        pen.fillStyle = glow(0, -60, 250, [
            [0, `rgba(${A},${0.1 + 0.22 * night + 0.25 * f})`],
            [1, `rgba(${A},0)`]
        ]);
        pen.fillRect(-250, -310, 500, 500);
        pen.globalCompositeOperation = 'source-over';
        pen.strokeStyle = '#2a2030';
        pen.lineWidth = 1.3;
        pen.beginPath();

        for(const k of [-1, -0.4, 0.4, 1])
        {
            pen.moveTo(k * 17, 46);
            pen.lineTo(k * 25, 92);
        }

        pen.stroke();
        const n = 48;
        const lx = 0.75;

        for(let i = 0; i < n; i++)
        {
            const a0 = -1.5708 + (i / n) * 3.1416;
            const a1 = -1.5708 + ((i + 1.35) / n) * 3.1416;
            const am = (a0 + a1) / 2;
            const g = Math.floor(((((am + rot) / 6.2832) * 16) % 16) + 16) % 2;
            const seam = Math.abs(((((((am + rot) / 6.2832) * 16) % 1) + 1) % 1) - 0.5) > 0.45 ? 0.86 : 1;
            const l =
                (0.34 + 0.72 * Math.max(0, Math.cos(am - lx))) * seam * (1 - 0.25 * night) +
                f * 0.25 +
                night * 0.12;
            const k = g ? [255, 203, 5] : [14, 66, 122];
            const cs = k.map(v => Math.min(255, v * l + (g ? 0 : 10)) | 0);
            pen.fillStyle = `rgb(${cs})`;
            pen.beginPath();
            outline.forEach(([w, v], j) => pen[j ? 'lineTo' : 'moveTo'](RX * w * Math.sin(a0), top + v * TH));

            for(let j = ROWS; j >= 0; j--)
            {
                pen.lineTo(RX * outline[j][0] * Math.sin(Math.min(a1, 1.5708)), top + outline[j][1] * TH);
            }

            pen.fill();
        }

        pen.save();
        pen.beginPath();
        outline.forEach(([w, v], j) => pen[j ? 'lineTo' : 'moveTo'](-RX * w, top + v * TH));

        for(let j = ROWS; j >= 0; j--)
        {
            pen.lineTo(RX * outline[j][0], top + outline[j][1] * TH);
        }

        pen.clip();
        let g = pen.createLinearGradient(0, top, 0, top + TH);
        g.addColorStop(0, 'rgba(255,255,255,.16)');
        g.addColorStop(0.45, 'rgba(0,0,0,0)');
        g.addColorStop(1, 'rgba(0,8,30,.55)');
        pen.fillStyle = g;
        pen.fillRect(-RX, top, RX * 2, TH);
        pen.fillStyle = glow(36, top + 52, 52, [
            [0, 'rgba(255,250,230,.5)'],
            [1, 'rgba(255,250,230,0)']
        ]);
        pen.fillRect(-RX, top, RX * 2, TH);
        pen.globalCompositeOperation = 'lighter';
        pen.fillStyle = glow(0, top + TH, 170, [
            [0, `rgba(255,170,60,${0.25 + 0.3 * night + 0.5 * f})`],
            [1, 'rgba(255,120,20,0)']
        ]);
        pen.fillRect(-RX, top, RX * 2, TH);
        pen.restore();
        // burner
        pen.globalCompositeOperation = 'lighter';
        const fh = 10 + f * 46 + Math.sin(t * 31) * 3 * (0.3 + f);
        pen.fillStyle = glow(0, 58, 26 + f * 44, [
            [0, `rgba(255,200,110,${0.35 + f * 0.6})`],
            [1, 'rgba(255,120,30,0)']
        ]);
        pen.fillRect(-80, -20, 160, 160);

        for(const [w, k, col] of [
            [8, 1, 'rgba(255,140,40,.8)'],
            [4.5, 0.66, 'rgba(255,240,190,.95)']
        ])
        {
            pen.fillStyle = col;
            pen.beginPath();
            pen.moveTo(-w, 66);
            pen.quadraticCurveTo(-w, 66 - fh * k * 0.5, Math.sin(t * 23) * 2, 66 - fh * k);
            pen.quadraticCurveTo(w, 66 - fh * k * 0.5, w, 66);
            pen.fill();
        }

        pen.globalCompositeOperation = 'source-over';
        pen.fillStyle = '#4c4650';
        pen.fillRect(-9, 65, 18, 4);

        // squirrel

        // light side to dark side
        function fur(X, Y, r)
        {
            return glow(X + r * 0.35, Y - r * 0.4, r * 1.7, [
                [0, '#e69a5c'],
                [0.5, '#b5622c'],
                [1, '#5e2c14']
            ]);
        }

        const tl = Math.sin(t * 2.4) * 3 + f * 4;
        pen.fillStyle = fur(26, 80, 24);
        pen.beginPath();
        pen.moveTo(12, 112);
        pen.bezierCurveTo(46, 114, 48 + tl, 86, 36 + tl, 72);
        pen.bezierCurveTo(30 + tl, 62, 38 + tl, 54, 48 + tl, 56);
        pen.bezierCurveTo(32 + tl, 44, 14 + tl, 58, 20, 78);
        pen.bezierCurveTo(24, 92, 14, 96, 10, 106);
        pen.fill();
        const by = state.dip > 0.05 ? 4 : Math.sin(t * 2.1) * 1.2;
        pen.save();
        pen.translate(-3, by);
        pen.fillStyle = '#6d3519';

        for(const k of [-1, 1])
        {
            pen.beginPath();
            pen.moveTo(k * 13, 80);
            pen.quadraticCurveTo(k * 18, 64, k * 12, 61);
            pen.quadraticCurveTo(k * 3, 66, k * 4, 76);
            pen.fill();
        }

        pen.fillStyle = fur(0, 98, 17);
        pen.beginPath();
        pen.ellipse(0, 110, 15, 18, 0, 0, 7);
        pen.fill();
        pen.fillStyle = fur(0, 87, 17);
        pen.beginPath();
        pen.ellipse(0, 87, 17, 15.5, 0, 0, 7);
        pen.fill();
        pen.fillStyle = '#f3d8b4';
        pen.beginPath();
        pen.ellipse(0, 94, 9.5, 7, 0, 0, 7);
        pen.fill();
        pen.fillStyle = '#22120c';
        pen.beginPath();
        pen.ellipse(0, 90.5, 2.6, 1.9, 0, 0, 7);
        pen.fill();
        const bl = Math.sin(t * 0.9) > 0.985 ? 0.15 : 1;

        for(const k of [-1, 1])
        {
            pen.fillStyle = '#170d12';
            pen.beginPath();
            pen.ellipse(k * 7.6, 84.5, 3.1, 3.7 * bl, 0, 0, 7);
            pen.fill();
            pen.fillStyle = '#fff';
            pen.beginPath();
            pen.arc(k * 7.6 + 1.1, 83.2, 1.05 * bl, 0, 7);
            pen.fill();
        }

        pen.strokeStyle = '#5e2c14';
        pen.lineWidth = 1.1;
        pen.beginPath();

        if(state.dip > 0.05)
        {
            pen.arc(0, 98.5, 3, 3.5, 5.9);
        }
        else
        {
            pen.arc(0, 93.5, 3, 0.3, 2.8);
        }

        pen.stroke();
        g = pen.createLinearGradient(-15, 0, 15, 0);
        g.addColorStop(0, '#c79600');
        g.addColorStop(1, '#ffdc4d');
        pen.fillStyle = g;
        pen.beginPath();
        pen.moveTo(-15, 99);
        pen.quadraticCurveTo(0, 109, 15, 99);
        pen.lineTo(14, 106);
        pen.quadraticCurveTo(0, 115, -14, 106);
        pen.fill();
        pen.restore();
        // basket
        g = pen.createLinearGradient(-30, 0, 30, 0);
        g.addColorStop(0, '#4a2a18');
        g.addColorStop(0.65, '#a86a36');
        g.addColorStop(1, '#dc9b58');
        pen.fillStyle = g;
        pen.beginPath();
        pen.moveTo(-29, 110);
        pen.lineTo(29, 110);
        pen.quadraticCurveTo(28, 148, 22, 150);
        pen.lineTo(-22, 150);
        pen.quadraticCurveTo(-28, 148, -29, 110);
        pen.fill();
        pen.strokeStyle = 'rgba(45,20,8,.42)';
        pen.lineWidth = 1;
        pen.beginPath();

        for(let yy = 116; yy < 149; yy += 5)
        {
            pen.moveTo(-28, yy);
            pen.quadraticCurveTo(0, yy + 3, 28, yy);
        }

        for(let xx = -24; xx <= 24; xx += 6)
        {
            pen.moveTo(xx, 112);
            pen.lineTo(xx * 0.86, 149);
        }

        pen.stroke();
        g = pen.createLinearGradient(-32, 0, 32, 0);
        g.addColorStop(0, '#3b2013');
        g.addColorStop(1, '#f0b674');
        pen.strokeStyle = g;
        pen.lineWidth = 5.5;
        pen.lineCap = 'round';
        pen.beginPath();
        pen.moveTo(-29, 110);
        pen.quadraticCurveTo(0, 113.5, 29, 110);
        pen.stroke();

        for(const k of [-1, 1])
        {
            pen.fillStyle = fur(k * 14, 109, 5);
            pen.beginPath();
            pen.ellipse(k * 13 - 3, 108.5, 5, 4, 0, 0, 7);
            pen.fill();
        }

        pen.restore();
    }

    // runs every frame
    function frame(now)
    {
        const dt = Math.min(0.05, (now - lastFrame) / 1000 || 0.016);
        lastFrame = now;
        frameCount++;
        const t = still ? 20 : now / 1000;

        if(state.mode !== 'climb')
        {
            const d = state.goal - state.alt;
            state.vel = d * 3;
            state.alt = still || Math.abs(d) < 0.02 ? state.goal : state.alt + d * (1 - Math.exp(-3 * dt));
            state.flame += (clamp(d / 40, 0, 1) - state.flame) * dt * 5;
        }

        // everything fades out
        state.flash *= Math.exp(-2.6 * dt);
        state.shake *= Math.exp(-5 * dt);
        state.dip *= Math.exp(-1.6 * dt);
        const cam = state.alt;
        const small = width < 700; // where the balloon sits on each screen, x y and size
        const T = {
            home: small ? [0.5, 0.5, 0.7] : [0.7, 0.36, 0.98],
            play: small ? [0.5, 0.66, 0.42] : [0.12, 0.5, 0.72],
            climb: [0.5, small ? 0.52 : 0.5, small ? 0.62 : 0.82],
            reveal: small ? [0.5, 0.74, 0.46] : [0.2, 0.5, 0.74],
            end: small ? [0.84, 0.12, 0.3] : [0.11, 0.42, 0.7]
        }[state.mode];
        const skyA = 390 * Math.pow(clamp(cam / 700, 0, 1), 1.15);

        if(!small && state.mode === 'play' && width < 1000)
        {
            T[2] = 0.5;
        }

        const hs = clamp(height / 800, 0.6, 1.1);
        T[2] *= hs;

        if(!balloonAt.init || still)
        {
            balloonAt.x = T[0] * width;
            balloonAt.y = T[1] * height;
            balloonAt.s = T[2];
            balloonAt.init = 1;
        }
        else
        {
            const k = 1 - Math.exp(-3.2 * dt);
            balloonAt.x += (T[0] * width - balloonAt.x) * k;
            balloonAt.y += (T[1] * height - balloonAt.y) * k;
            balloonAt.s += (T[2] - balloonAt.s) * k;
        }

        const idle = Math.abs(state.vel) < 2 && state.flash < 0.02 && state.mode !== 'climb';

        if(gl)
        {
            if(!idle || frameCount % 2 === 0)
            {
                gl.uniform2f(uniforms.r, sky.width, sky.height);
                gl.uniform1f(uniforms.t, t);
                gl.uniform1f(uniforms.a, skyA);
                gl.uniform1f(uniforms.sx, cam * 0.006);
                gl.uniform1f(uniforms.span, height / 12);
                gl.uniform1f(uniforms.fl, state.flash);
                gl.uniform3f(uniforms.au, ...state.aura.map(v => v / 255));
                gl.drawArrays(gl.TRIANGLES, 0, 3);
            }
        }
        else
        {
            sky.style.background =
                skyA < 60
                    ? 'linear-gradient(#214a8c,#775c94 60%,#f0a070)'
                    : skyA < 300
                        ? 'linear-gradient(#05213f,#214a8c)'
                        : 'linear-gradient(#02050e,#05213f)';
        }

        // laggy? make the sky blurrier so it keeps up
        if(!document.hidden && frameCount > 30)
        {
            slowness = slowness * 0.95 + (dt > 0.028 ? 1 : 0) * 0.05;

            if(slowness > 0.6 && skyDetail > 0.42)
            {
                skyDetail *= 0.75;
                slowness = 0;
                sizeSky();
            }
        }

        pen.setTransform(sharp, 0, 0, sharp, 0, 0);
        pen.clearRect(0, 0, width, height);
        pen.save();

        if(state.shake > 0.02 && !still)
        {
            pen.translate((Math.random() - 0.5) * 14 * state.shake, (Math.random() - 0.5) * 14 * state.shake);
        }

        const AT = small ? 0.5 : state.mode === 'reveal' ? 0.79 : state.mode === 'end' ? 0.88 : 0.5;
        anchor = still ? AT : anchor + (AT - anchor) * (1 - Math.exp(-3 * dt));

        // gets darker the farther north you are
        const night = Campus.nightAt(cam);
        const GY = height - (small ? 124 : 112); // birds

        for(const b of birds)
        {
            const y = height * (0.12 + (b.h / 138) * 0.4);
            const X = (((((b.x + t * b.s - cam * 0.004 * b.z) % 1.2) + 1.2) % 1.2) - 0.1) * width;
            const w = 8 * b.z;
            const fl = Math.sin(t * 7 + b.p) * w * 0.55;
            pen.strokeStyle = `rgba(32,22,52,${0.65 * (1 - night)})`;
            pen.lineWidth = 1.7;
            pen.lineCap = 'round';
            pen.beginPath();
            pen.moveTo(X - w, y - fl);
            pen.quadraticCurveTo(X - w * 0.4, y - fl * 0.4 - 2, X, y);
            pen.quadraticCurveTo(X + w * 0.4, y - fl * 0.4 - 2, X + w, y - fl);
            pen.stroke();
        }

        pen.globalCompositeOperation = 'lighter';
        const st = clamp(state.vel * 0.32, -60, 60);

        // dust, turns into streaks when youre moving
        for(const m of motes)
        {
            const y = ((m.y + (still ? 0 : t * 0.008 * m.z)) % 1) * height;
            const X =
                (((((m.x - (cam * STRETCH * m.z * 0.9) / width + Math.sin(t * 0.2 + m.p) * 0.012) % 1.1) +
                    1.1) %
                    1.1) -
                    0.05) *
                width;
            const al = (0.16 + 0.34 * Math.abs(Math.sin(t * 0.6 + m.p))) * m.z;
            pen.strokeStyle = `rgba(${night > 0.5 ? '205,225,255' : '255,226,175'},${al})`;
            pen.lineWidth = 1.9 * m.z;
            pen.lineCap = 'round';
            pen.beginPath();
            pen.moveTo(X, y);
            pen.lineTo(X + st * m.z * 1.4 + 0.01, y);
            pen.stroke();
        }

        // shooting star every once in a while
        if(cam > 430 && !still)
        {
            if(!shootingStar && Math.random() < dt * 0.14)
            {
                shootingStar = {
                    x: Math.random() * width,
                    y: Math.random() * height * 0.35,
                    l: 0
                };
            }

            if(shootingStar)
            {
                shootingStar.l += dt * 1.5;
                const k = shootingStar.l;
                const X = shootingStar.x + k * 320;
                const Y = shootingStar.y + k * 130;
                const g = pen.createLinearGradient(X - 130, Y - 53, X, Y);
                g.addColorStop(0, 'rgba(200,220,255,0)');
                g.addColorStop(1, `rgba(235,245,255,${Math.max(0, 1 - k)})`);
                pen.strokeStyle = g;
                pen.lineWidth = 2;
                pen.beginPath();
                pen.moveTo(X - 130, Y - 53);
                pen.lineTo(X, Y);
                pen.stroke();

                if(k > 1)
                {
                    shootingStar = null;
                }
            }
        }

        pen.globalCompositeOperation = 'source-over';
        campus(cam, t, GY);
        const by = balloonAt.y + (still ? 0 : Math.sin(t * 1.1) * 7) + state.dip * 46;
        balloon(balloonAt.x + (still ? 0 : Math.sin(t * 0.5) * 6), by, balloonAt.s, t, night);
        pen.globalCompositeOperation = 'lighter';

        // shockwave rings
        rings = rings.filter(k => (k.t += dt) < 1.1);

        if(!still)
        {
            for(const k of rings)
            {
                if(k.t > 0)
                {
                    const e = 1 - (1 - k.t / 1.1) ** 3;
                    pen.strokeStyle = `rgba(${k.col},${(1 - k.t / 1.1) * 0.7})`;
                    pen.lineWidth = 1 + 10 * (1 - k.t / 1.1);
                    pen.beginPath();
                    pen.arc(balloonAt.x, balloonAt.y, 40 + e * Math.max(width, height) * 0.6, 0, 7);
                    pen.stroke();
                }
            }
        }

        // sparks
        sparks = sparks.filter(k => (k.l += dt) < k.m);

        for(const k of sparks)
        {
            k.vx *= 0.975;
            k.vy = k.vy * 0.975 + 46 * dt;
            k.x += k.vx * dt;
            k.y += k.vy * dt;
            const al = 1 - k.l / k.m;
            pen.fillStyle = `rgba(${k.c},${al * 0.22})`;
            pen.beginPath();
            pen.arc(k.x, k.y, k.s * 3.4, 0, 7);
            pen.fill();
            pen.fillStyle = `rgba(${k.c},${al})`;
            pen.beginPath();
            pen.arc(k.x, k.y, k.s, 0, 7);
            pen.fill();
        }

        pen.restore();

        if(!still)
        {
            requestAnimationFrame(frame);
        }
    }

    addEventListener('resize', resize);
    resize();
    document.fonts
        ?.load('700 14px Rokkitt')
        .then(f =>
        {
            if(f.length)
            {
                art = null;
                resize();
            }
        })
        .catch(() =>
        {});

    if(!still)
    {
        requestAnimationFrame(frame);
    }

    return {
        state: state,
        burst,
        still,
        set(mode, goal)
        {
            state.mode = mode;

            if(goal != null)
            {
                state.goal = goal;
            }

            if(still)
            {
                state.alt = state.goal;
                frame(0);
            }
        },
        draw: () => still && frame(0)
    };
})();
