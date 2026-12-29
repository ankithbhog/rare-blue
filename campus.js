/*
The buildings, south to north.

x is where it is on the route in points, so x: 240 means you get there at 240.
w and h are how big the picture is.
Not exact, just close enough to recognize.
*/

const STOPS = [
    {
        x: 0,
        name: 'Big House',
        w: 1040,
        h: 250
    },
    {
        x: 85,
        name: 'Yost',
        w: 640,
        h: 230
    },
    {
        x: 165,
        name: 'Law Quad',
        w: 820,
        h: 350
    },
    {
        x: 240,
        name: 'State Street',
        w: 800,
        h: 380
    },
    {
        x: 315,
        name: 'The Diag',
        w: 860,
        h: 300
    },
    {
        x: 395,
        name: 'Burton Tower',
        w: 800,
        h: 500
    },
    {
        x: 485,
        name: 'Huron River',
        w: 10,
        h: 10
    },
    {
        x: 590,
        name: 'The Dude',
        w: 860,
        h: 270
    },
    {
        x: 700,
        name: 'Lurie Tower',
        w: 620,
        h: 500
    }
];
const Campus = (() =>
{
    function clamp(x, a, b)
    {
        return Math.max(a, Math.min(b, x));
    }

    function fade(a, b, x)
    {
        x = clamp((x - a) / (b - a), 0, 1);
        return x * x * (3 - 2 * x);
    }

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

    // "#ff0000" -> 255 0 0
    function splitColor(h)
    {
        return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
    }

    // dark = 0 is sunset, 1 is night
    function mixColor(a, b, dark)
    {
        a = splitColor(a);
        b = splitColor(b);
        return `rgb(${a.map((v, i) => (v + (b[i] - v) * dark) | 0)})`;
    }

    // night starts around Yost, all the way dark by the river
    function nightAt(x)
    {
        return fade(60, 420, x);
    } // material: [dusk shadow, dusk light, night shadow, night light]

    // sunset shadow, sunset light, night shadow, night light
    const MATERIALS = {
        stone: ['#6b5266', '#f5c79b', '#1c2444', '#6d7391'],
        brick: ['#4e2a3a', '#d9805a', '#1a1a33', '#6a4a50'],
        slate: ['#3a3450', '#93748a', '#101831', '#3a4566'],
        copper: ['#3c5a5e', '#a9b896', '#142e3c', '#4a7a78'],
        conc: ['#574a63', '#d9b39b', '#1b2340', '#666d88'],
        dark: ['#2a2038', '#4a3448', '#0c1226', '#1e2540']
    };

    /*
    All the building pieces. y goes UP from the ground in here
    bc its way easier to think about for buildings.
    */

    function makeKit(pen, dark, random)
    {
        function gradient(x0, y0, x1, y1, ...s)
        {
            const l = pen.createLinearGradient(x0, y0, x1, y1);
            s.forEach((c, i) => l.addColorStop(i / (s.length - 1), c));
            return l;
        }

        // sun is on the right so the left is darker
        function face(m, x, w)
        {
            return gradient(
                x,
                0,
                x + w,
                0,
                mixColor(MATERIALS[m][0], MATERIALS[m][2], dark),
                mixColor(MATERIALS[m][1], MATERIALS[m][3], dark)
            );
        }

        function shape(m, pts, x, w)
        {
            pen.fillStyle = face(m, x, w);
            pen.beginPath();
            pts.forEach(([a, b], i) => pen[i ? 'lineTo' : 'moveTo'](a, -b));
            pen.closePath();
            pen.fill();
        }

        // bricks, speckles, shadow at the bottom
        function wall(m, x, y, w, h)
        {
            pen.fillStyle = face(m, x, w);
            pen.fillRect(x, -y - h, w, h);

            if(m === 'brick')
            {
                pen.fillStyle = 'rgba(20,8,20,.13)';

                for(let i = 3; i < h; i += 4)
                {
                    pen.fillRect(x, -y - i, w, 1);
                }
            }

            if(m === 'stone')
            {
                pen.fillStyle = 'rgba(30,16,30,.10)';

                for(let i = 9; i < h; i += 10)
                {
                    pen.fillRect(x, -y - i, w, 1);
                }
            }

            for(let i = 0; i < (w * h) / 110; i++)
            {
                pen.fillStyle = random() < 0.5 ? 'rgba(255,230,200,.06)' : 'rgba(10,5,25,.09)';
                pen.fillRect(x + random() * w, -y - random() * h, 2 + random() * 5, 1.6);
            }

            pen.fillStyle = gradient(0, -y - h, 0, -y, 'rgba(10,8,34,0)', `rgba(10,8,34,${0.34})`);
            pen.fillRect(x, -y - h, w, h);

            if(dark > 0.25)
            {
                pen.fillStyle = gradient(
                    0,
                    -y - Math.min(h, 130),
                    0,
                    -y,
                    'rgba(255,176,90,0)',
                    `rgba(255,176,90,${0.34 * dark})`
                );
                pen.fillRect(x, -y - Math.min(h, 130), w, Math.min(h, 130));
            }

            pen.fillStyle = `rgba(255,214,160,${0.5 - 0.35 * dark})`;
            pen.fillRect(x + w - 1.5, -y - h, 1.5, h);
        }

        // ledge on top of stuff
        function cap(m, x, y, w, h = 5)
        {
            pen.fillStyle = 'rgba(8,4,26,.35)';
            pen.fillRect(x + 2, -y, w - 4, 4);
            pen.fillStyle = face(m, x, w);
            pen.fillRect(x, -y - h, w, h);
            pen.fillStyle = 'rgba(255,232,200,.28)';
            pen.fillRect(x, -y - h, w, 1.2);
        }

        // a = 1 round top, 'g' pointy law quad top
        function path(x, y, w, h, a)
        {
            pen.beginPath();
            pen.moveTo(x, -y);

            if(a === 'g')
            {
                pen.lineTo(x, -y - h + w * 0.8);
                pen.quadraticCurveTo(x, -y - h + w * 0.25, x + w / 2, -y - h);
                pen.quadraticCurveTo(x + w, -y - h + w * 0.25, x + w, -y - h + w * 0.8);
            }
            else if(a)
            {
                pen.lineTo(x, -y - h + w / 2);
                pen.arc(x + w / 2, -y - h + w / 2, w / 2, Math.PI, 0);
            }
            else
            {
                pen.lineTo(x, -y - h);
                pen.lineTo(x + w, -y - h);
            }

            pen.lineTo(x + w, -y);
            pen.closePath();
        }

        // some lights are on, more at night
        function windowPane(x, y, w, h, o = {})
        {
            const on = o.on ?? random() < 0.42 + 0.25 * dark;
            path(x - 1.2, y - 1.2, w + 2.4, h + 2.4, o.a);
            pen.fillStyle = 'rgba(16,8,30,.45)';
            pen.fill();
            path(x, y, w, h, o.a);
            const v = 0.65 + random() * 0.35;
            pen.fillStyle = on
                ? gradient(
                    0,
                    -y - h,
                    0,
                    -y,
                      `rgba(255,${(206 * v) | 0},${(112 * v) | 0},1)`,
                      `rgba(255,${(232 * v) | 0},${(168 * v) | 0},1)`
                )
                : gradient(
                    x,
                    -y - h,
                    x + w,
                    -y,
                    mixColor('#8c6f94', '#223058', dark),
                    mixColor('#33284a', '#0b1128', dark)
                );
            pen.fill();
            pen.strokeStyle = 'rgba(30,16,34,.6)';
            pen.lineWidth = 1;
            pen.beginPath();
            const nx = o.nx ?? (w > 9 ? 2 : 1);
            const ny = o.ny ?? Math.max(1, Math.round(h / 12));

            for(let i = 1; i < nx; i++)
            {
                pen.moveTo(x + (w * i) / nx, -y);
                pen.lineTo(x + (w * i) / nx, -y - h + (o.a ? w * 0.3 : 0));
            }

            for(let i = 1; i < ny; i++)
            {
                pen.moveTo(x, -y - (h * i) / ny);
                pen.lineTo(x + w, -y - (h * i) / ny);
            }

            pen.stroke();
        }

        function windowGrid(x, y, w, h, nx, ny, ww, wh, o)
        {
            for(let j = 0; j < ny; j++)
            {
                for(let i = 0; i < nx; i++)
                {
                    windowPane(
                        x + ((i + 0.5) * w) / nx - ww / 2,
                        y + ((j + 0.5) * h) / ny - wh / 2,
                        ww,
                        wh,
                        o
                    );
                }
            }
        }

        function glowDot(x, y, R, a = 0.5, c = '255,205,120')
        {
            const l = pen.createRadialGradient(x, -y, 0, x, -y, R);
            l.addColorStop(0, `rgba(${c},${a})`);
            l.addColorStop(1, `rgba(${c},0)`);
            pen.fillStyle = l;
            pen.fillRect(x - R, -y - R, R * 2, R * 2);
        }

        function sign(s, x, y, z, c = '#ffe9b8')
        {
            pen.font = `700 ${z}px Rokkitt,Rockwell,Georgia,serif`;
            pen.textAlign = 'center';
            pen.fillStyle = 'rgba(20,8,24,.6)';
            pen.fillText(s, x + 1, -y + 1);
            pen.fillStyle = c;
            pen.fillText(s, x, -y);
        }

        function column(x, y, w, h)
        {
            pen.fillStyle = gradient(
                x,
                0,
                x + w,
                0,
                mixColor('#7a5c6c', '#2a3252', dark),
                mixColor('#ffe0b8', '#c0a98e', dark),
                mixColor('#a87c74', '#4a4a60', dark)
            );
            pen.fillRect(x, -y - h, w, h);
            cap('stone', x - 2, y + h - 4, w + 4, 5);
            cap('stone', x - 2, y, w + 4, 4);
        }

        // 420 leaf blobs, dark ones first
        function tree(x, z, pal, y = 0)
        {
            const P =
                pal ||
                [
                    ['#4a2438', '#e8912f'],
                    ['#46203a', '#d4582f'],
                    ['#4d3030', '#ffc540'],
                    ['#2c2c3c', '#8b8a4a']
                ][(random() * 4) | 0];
            pen.strokeStyle = mixColor('#35202e', '#0d1024', dark);
            pen.lineCap = 'round';
            pen.lineWidth = z * 0.07;
            pen.beginPath();
            pen.moveTo(x, -y + 2);
            pen.lineTo(x + z * 0.02, -y - z * 0.55);
            pen.stroke();
            pen.lineWidth = z * 0.03;
            pen.beginPath();
            pen.moveTo(x, -y - z * 0.32);
            pen.lineTo(x - z * 0.2, -y - z * 0.6);
            pen.moveTo(x, -y - z * 0.38);
            pen.lineTo(x + z * 0.2, -y - z * 0.66);
            pen.stroke();
            const n = 420;
            const B = [];

            for(let i = 0; i < n; i++)
            {
                const a = random() * 6.283;
                const d = Math.sqrt(random());
                const dx = Math.cos(a) * d * 0.4;
                const dy = Math.sin(a) * d * 0.36;
                B.push([dx, dy, dx * 0.9 - dy * 1.1 + random() * 0.22]);
            }

            B.sort((a, b) => a[2] - b[2]);

            for(const [dx, dy, l] of B)
            {
                const v = clamp(l + 0.38, 0, 1);
                pen.fillStyle = mixColor(
                    mixHex(P[0], P[1], v),
                    dark > 0.01 ? mixHex('#0b1328', '#4a4650', v * 0.8) : P[0],
                    dark * 0.82
                );
                pen.beginPath();
                pen.ellipse(
                    x + dx * z,
                    -y - z * 0.68 + dy * z,
                    z * (0.026 + random() * 0.034),
                    z * (0.02 + random() * 0.026),
                    random() * 3,
                    0,
                    7
                );
                pen.fill();
            }
        }

        function lamp(x, y = 0, h = 62)
        {
            pen.fillStyle = mixColor('#2a1c30', '#0a1020', 1 * dark);
            pen.fillRect(x - 1.5, -y - h, 3, h);
            pen.fillRect(x - 4, -y - 5, 8, 5);
            glowDot(x, y + h + 5, 46, 0.5 + 0.3 * dark);
            pen.fillStyle = '#fff1c9';
            pen.beginPath();
            pen.arc(x, -y - h - 5, 5.5, 0, 7);
            pen.fill();
        }

        return {
            pen,
            dark,
            random,
            gradient,
            shape,
            wall,
            cap,
            windowPane,
            windowGrid,
            glowDot,
            sign,
            column,
            tree,
            lamp,
            face,
            path
        };
    }

    function mixHex(a, b, dark)
    {
        a = splitColor(a);
        b = splitColor(b);
        return '#' + a.map((v, i) => ((v + (b[i] - v) * dark) | 0).toString(16).padStart(2, '0')).join('');
    }

    // the bells up top
    function belfry(kit, x, w, y, h, n)
    {
        const { windowPane, pen, gradient } = kit;

        for(let i = 0; i < n; i++)
        {
            const W = ((w * 0.62) / n) * 1.1;
            const X = x + w * (0.12 + (0.76 * (i + 0.5)) / n) - W / 2;
            kit.path(X, y, W, h, 1);
            pen.fillStyle = gradient(0, -y - h, 0, -y, '#3a2238', '#ffc766');
            pen.fill();
            pen.fillStyle = '#3a2234';
            pen.beginPath();
            pen.arc(X + W / 2, -y - h * 0.55, W * 0.3, Math.PI, 0);
            pen.lineTo(X + W * 0.9, -y - h * 0.36);
            pen.lineTo(X + W * 0.1, -y - h * 0.36);
            pen.fill();
        }
    }

    function clock(kit, x, y, R)
    {
        const pen = kit.pen;
        kit.glowDot(x, y, R * 2.6, 0.45, '255,225,160');
        pen.fillStyle = '#fff3d2';
        pen.beginPath();
        pen.arc(x, -y, R, 0, 7);
        pen.fill();
        pen.strokeStyle = '#33254d';
        pen.lineWidth = 2;
        pen.stroke();

        for(let i = 0; i < 12; i++)
        {
            const a = i * 0.5236;
            pen.beginPath();
            pen.moveTo(x + Math.sin(a) * R * 0.8, -y - Math.cos(a) * R * 0.8);
            pen.lineTo(x + Math.sin(a) * R * 0.92, -y - Math.cos(a) * R * 0.92);
            pen.stroke();
        }

        pen.beginPath();
        pen.moveTo(x, -y - R * 0.7);
        pen.lineTo(x, -y);
        pen.lineTo(x + R * 0.45, -y + R * 0.28);
        pen.stroke();
    }

    //////////////// Big House

    function paintBigHouse(kit)
    {
        const {
            wall,
            cap,
            windowGrid,
            windowPane,
            sign,
            glowDot,
            pen,
            shape,
            tree,
            lamp
        } = kit;

        for(const x of [70, 300, 740, 970])
        {
            pen.fillStyle = '#2c2138';
            pen.fillRect(x - 2, -238, 4, 150);
            pen.fillRect(x - 24, -240, 48, 16);

            for(let i = 0; i < 6; i++)
            {
                pen.fillStyle = '#fff6d8';
                pen.fillRect(x - 22 + i * 8, -238, 5, 12);
            }

            glowDot(x, 232, 70, 0.5, '255,240,200');
        }

        wall('brick', 110, 0, 250, 190);
        wall('brick', 680, 0, 250, 190);

        for(const x of [122, 692])
        {
            for(let j = 0; j < 2; j++)
            {
                windowGrid(x, 92 + j * 42, 226, 40, 12, 1, 16, 30, {
                    on: true,
                    nx: 1,
                    ny: 2
                });
            }
        }

        cap('stone', 104, 190, 262, 8);
        cap('stone', 674, 190, 262, 8);

        for(const x of [104, 336, 674, 906])
        {
            wall('brick', x, 0, 30, 206);
            cap('stone', x - 3, 206, 36, 6);
        }

        shape(
            'dark',
            [
                [360, 100],
                [400, 132],
                [640, 132],
                [680, 100]
            ],
            360,
            320
        );
        pen.fillStyle = '#0c1830';
        pen.fillRect(440, -206, 160, 62);
        pen.fillStyle = '#22365c';
        pen.fillRect(446, -200, 148, 50);
        sign('GO BLUE', 520, 166, 30, '#ffcb05');
        pen.fillStyle = '#2a2038';
        pen.fillRect(462, -144, 6, 16);
        pen.fillRect(572, -144, 6, 16);
        wall('brick', 20, 0, 1000, 96);
        cap('stone', 14, 96, 1012, 8);

        for(let i = 0; i < 25; i++)
        {
            const x = 34 + i * 39.6;

            if(i > 10 && i < 14)
            {
                continue;
            }

            windowPane(x, 10, 22, 62, {
                a: 1,
                on: i % 3 !== 1,
                nx: 2,
                ny: 3
            });
            wall('brick', x + 27.5, 0, 5, 96);
        }

        wall('stone', 462, 0, 116, 118);
        cap('stone', 456, 118, 128, 8);

        for(let i = 0; i < 3; i++)
        {
            windowPane(474 + i * 33, 0, 26, 66, {
                a: 1,
                on: true
            });
        }

        sign('MICHIGAN STADIUM', 520, 86, 12.5, kit.dark > 0.5 ? '#ffe9b8' : '#3a2234');

        for(const x of [0, 1036])
        {
            tree(x, 120);
        }

        for(const x of [230, 430, 610, 810])
        {
            lamp(x, 0, 50);
        }
    }

    //////////////// Yost

    function paintYost(kit)
    {
        const { wall, cap, windowPane, sign, shape, pen, tree, lamp } = kit;
        shape(
            'slate',
            [
                [60, 120],
                [110, 186],
                [180, 212],
                [320, 222],
                [460, 212],
                [530, 186],
                [580, 120]
            ],
            60,
            520
        );
        pen.strokeStyle = 'rgba(20,12,34,.25)';
        pen.lineWidth = 1;

        for(let x = 90; x < 570; x += 16)
        {
            pen.beginPath();
            pen.moveTo(x, -120);
            pen.lineTo(320 + (x - 320) * 0.9, -206);
            pen.stroke();
        }

        wall('brick', 50, 0, 540, 126);
        cap('stone', 44, 126, 552, 7);

        for(let i = 0; i < 11; i++)
        {
            if(i > 3 && i < 7)
            {
                continue;
            }

            const x = 64 + i * 47.5;
            windowPane(x, 16, 33, 88, {
                a: 1,
                on: true,
                nx: 3,
                ny: 6
            });
            wall('brick', x + 37, 0, 7, 126);
        }

        shape(
            'brick',
            [
                [236, 0],
                [236, 150],
                [320, 196],
                [404, 150],
                [404, 0]
            ],
            236,
            168
        );
        pen.strokeStyle = '#ffdcae';
        pen.globalAlpha = 0.6;
        pen.lineWidth = 5;
        pen.beginPath();
        pen.moveTo(232, -150);
        pen.lineTo(320, -199);
        pen.lineTo(408, -150);
        pen.stroke();
        pen.globalAlpha = 1;
        windowPane(264, 58, 112, 88, {
            a: 1,
            on: true,
            nx: 6,
            ny: 5
        });
        sign('YOST ICE ARENA', 320, 42, 15);

        for(let i = 0; i < 4; i++)
        {
            windowPane(262 + i * 30, 0, 25, 34, {
                on: true,
                nx: 2,
                ny: 1
            });
        }

        tree(18, 130);
        tree(622, 112);
        lamp(214);
        lamp(426);
    }

    //////////////// Law Quad

    function paintLawQuad(kit)
    {
        const { wall, cap, windowPane, shape, pen, tree, lamp } = kit;

        function wing(x, w)
        {
            shape(
                'slate',
                [
                    [x - 6, 124],
                    [x + 22, 184],
                    [x + w - 22, 184],
                    [x + w + 6, 124]
                ],
                x,
                w
            );
            wall('stone', x, 0, w, 126);
            cap('stone', x - 4, 124, w + 8, 6);
            const n = Math.round(w / 44);

            for(let i = 0; i < n; i++)
            {
                const X = x + ((i + 0.5) * w) / n;
                windowPane(X - 12, 18, 24, 34, {
                    nx: 3,
                    ny: 2
                });
                windowPane(X - 12, 72, 24, 34, {
                    nx: 3,
                    ny: 2
                });

                if(i % 2 === 0)
                {
                    shape(
                        'stone',
                        [
                            [X - 15, 130],
                            [X - 15, 154],
                            [X, 174],
                            [X + 15, 154],
                            [X + 15, 130]
                        ],
                        X - 15,
                        30
                    );
                    windowPane(X - 6, 134, 12, 20, {
                        a: 'g',
                        on: true
                    });
                }
            }

            for(const X of [x + w * 0.3, x + w * 0.72])
            {
                wall('brick', X, 180, 14, 34);
                cap('stone', X - 2, 214, 18, 4);
            }
        }

        wing(40, 270);
        wing(510, 270);
        shape(
            'slate',
            [
                [290, 190],
                [330, 262],
                [490, 262],
                [530, 190]
            ],
            290,
            240
        );
        wall('stone', 296, 0, 228, 196);
        cap('stone', 290, 196, 240, 7);

        for(let i = 0; i < 3; i++)
        {
            windowPane(326 + i * 62, 74, 44, 108, {
                a: 'g',
                on: true,
                nx: 4,
                ny: 7
            });
        }

        for(const x of [284, 512])
        {
            wall('stone', x, 0, 26, 286);
            cap('stone', x - 3, 286, 32, 6);
            shape(
                'stone',
                [
                    [x, 292],
                    [x + 13, 342],
                    [x + 26, 292]
                ],
                x,
                26
            );

            for(const y of [210, 240])
            {
                windowPane(x + 8, y, 10, 20, {
                    a: 'g',
                    on: false
                });
            }
        }

        windowPane(378, 0, 64, 62, {
            a: 'g',
            on: true,
            nx: 4,
            ny: 3
        });
        pen.strokeStyle = 'rgba(255,226,180,.5)';
        pen.lineWidth = 4;
        kit.path(374, 0, 72, 68, 'g');
        pen.stroke();

        for(let x = 300; x < 520; x += 16)
        {
            wall('stone', x, 203, 9, 9);
        }

        tree(14, 150);
        tree(806, 140);
        tree(250, 84);
        tree(580, 80);
        lamp(350);
        lamp(470);
    }

    //////////////// Union on State

    function paintUnion(kit)
    {
        const {
            wall,
            cap,
            windowPane,
            windowGrid,
            shape,
            pen,
            tree,
            lamp,
            sign
        } = kit;

        for(const [x, w] of [
            [50, 280],
            [470, 280]
        ])
        {
            shape(
                'slate',
                [
                    [x - 6, 150],
                    [x + 20, 196],
                    [x + w - 20, 196],
                    [x + w + 6, 150]
                ],
                x,
                w
            );
            wall('brick', x, 0, w, 152);
            cap('stone', x - 5, 150, w + 10, 7);
            cap('stone', x, 48, w, 4);
            windowGrid(x + 8, 54, w - 16, 94, 8, 2, 18, 32, {
                nx: 2,
                ny: 3
            });

            for(let i = 0; i < 8; i++)
            {
                windowPane(x + 8 + ((i + 0.5) * (w - 16)) / 8 - 10, 6, 20, 36, {
                    a: 1,
                    on: true
                });
            }

            for(let i = 0; i < 3; i++)
            {
                const X = x + w * (0.22 + i * 0.28);
                shape(
                    'brick',
                    [
                        [X - 14, 158],
                        [X - 14, 178],
                        [X, 192],
                        [X + 14, 178],
                        [X + 14, 158]
                    ],
                    X - 14,
                    28
                );
                windowPane(X - 6, 160, 12, 18);
            }
        }

        wall('brick', 318, 0, 164, 318);

        for(const x of [314, 464])
        {
            for(let y = 0; y < 318; y += 18)
            {
                wall('stone', x, y, y % 36 ? 22 : 16, 9);
            }
        }

        cap('stone', 310, 318, 180, 8);
        cap('stone', 314, 206, 172, 6);

        for(let x = 312; x < 484; x += 22)
        {
            wall('brick', x, 326, 13, 14);
        }

        for(let i = 0; i < 3; i++)
        {
            windowPane(340 + i * 44, 222, 30, 78, {
                a: 1,
                on: true,
                nx: 3,
                ny: 6
            });
        }

        for(let j = 0; j < 2; j++)
        {
            for(let i = 0; i < 3; i++)
            {
                windowPane(344 + i * 42, 100 + j * 50, 24, 36, {
                    nx: 2,
                    ny: 3
                });
            }
        }

        wall('stone', 328, 0, 144, 84);
        cap('stone', 322, 84, 156, 7);

        for(let i = 0; i < 3; i++)
        {
            windowPane(340 + i * 44, 14, 32, 58, {
                a: 1,
                on: true,
                nx: 2,
                ny: 3
            });
        }

        sign('MICHIGAN UNION', 400, 74, 10, kit.dark > 0.5 ? '#ffe9b8' : '#3a2234');

        for(let i = 0; i < 4; i++)
        {
            pen.fillStyle = mixColor('#c9a08c', '#4e5672', kit.dark);
            pen.fillRect(326 - i * 6, -14 + i * 3.5, 148 + i * 12, 3.4);
        }

        pen.fillStyle = '#1c1a2c';
        pen.fillRect(598, -104, 4, 104);
        pen.fillStyle = '#17684a';
        pen.fillRect(556, -106, 92, 20);
        pen.strokeStyle = '#e8fff2';
        pen.lineWidth = 1;
        pen.strokeRect(558, -104, 88, 16);
        sign('STATE ST', 602, 91, 14, '#fff');
        tree(14, 150);
        tree(790, 150);
        tree(262, 70);
        lamp(292);
        lamp(508);
    }

    //////////////// Diag, w Hatcher

    function paintDiag(kit)
    {
        const {
            wall,
            cap,
            windowPane,
            windowGrid,
            column,
            shape,
            pen,
            tree,
            lamp,
            sign
        } = kit;
        wall('brick', 220, 0, 420, 262);
        cap('stone', 214, 262, 432, 8);
        windowGrid(230, 196, 400, 62, 15, 2, 11, 20);
        wall('stone', 130, 0, 600, 196);
        cap('stone', 122, 190, 616, 12);
        cap('stone', 130, 46, 600, 5);

        for(const x of [142, 600])
        {
            windowGrid(x, 54, 118, 130, 4, 2, 18, 46, {
                nx: 2,
                ny: 4
            });
        }

        for(const x of [142, 600])
        {
            windowGrid(x, 4, 118, 42, 4, 1, 16, 24);
        }

        pen.fillStyle = 'rgba(20,10,34,.55)';
        pen.fillRect(262, -184, 336, 136);

        for(let i = 0; i < 9; i++)
        {
            windowPane(275 + i * 36, 60, 20, 104, {
                a: 1,
                on: true,
                nx: 2,
                ny: 7
            });
        }

        for(let i = 0; i < 10; i++)
        {
            column(262 + i * 35.9, 50, 12, 134);
        }

        cap('stone', 256, 184, 348, 12);

        for(let i = 0; i < 3; i++)
        {
            windowPane(388 + i * 32, 0, 24, 40, {
                on: true
            });
        }

        sign('HATCHER GRADUATE LIBRARY', 430, 196, 11, kit.dark > 0.5 ? '#ffe9b8' : '#3a2234');

        for(let i = 0; i < 6; i++)
        {
            pen.fillStyle = mixColor('#d8ab92', '#525a76', kit.dark);
            pen.fillRect(372 - i * 7, -20 + i * 3.4, 116 + i * 14, 3.3);
        }

        pen.fillStyle = mixColor('#f2dcc4', '#8b93ad', kit.dark);
        pen.fillRect(100, -296, 3.4, 296);
        pen.fillStyle = '#ffcb05';
        pen.beginPath();
        pen.moveTo(103, -292);
        pen.bezierCurveTo(122, -302, 134, -280, 158, -290);
        pen.lineTo(158, -262);
        pen.bezierCurveTo(134, -252, 122, -274, 103, -264);
        pen.fill();
        tree(30, 170);
        tree(200, 96);
        tree(676, 110);
        tree(820, 176);
        lamp(320);
        lamp(540);
    }

    //////////////// Burton Tower and Hill

    function paintBurtonTower(kit)
    {
        const { wall, cap, windowPane, column, shape, pen, tree, lamp, sign } = kit;
        wall('brick', 330, 0, 410, 150);
        cap('stone', 322, 150, 426, 12);
        shape(
            'slate',
            [
                [350, 162],
                [380, 184],
                [690, 184],
                [720, 162]
            ],
            350,
            370
        );
        pen.fillStyle = 'rgba(20,10,34,.5)';
        pen.fillRect(410, -140, 250, 120);

        for(let i = 0; i < 5; i++)
        {
            windowPane(424 + i * 48, 18, 30, 92, {
                on: true,
                nx: 3,
                ny: 5
            });
        }

        for(let i = 0; i < 6; i++)
        {
            column(408 + i * 47.6, 16, 13, 122);
        }

        sign('HILL AUDITORIUM', 535, 151, 12, kit.dark > 0.5 ? '#ffe9b8' : '#3a2234');

        for(const x of [346, 690])
        {
            for(const y of [16, 84])
            {
                windowPane(x, y, 30, 42, {
                    a: 1
                });
            }
        }

        for(let i = 0; i < 4; i++)
        {
            pen.fillStyle = mixColor('#d8ab92', '#525a76', kit.dark);
            pen.fillRect(398 - i * 6, -14 + i * 3.5, 274 + i * 12, 3.4);
        }

        const x = 130;
        const w = 104;
        wall('stone', x - 16, 0, w + 32, 70);
        cap('stone', x - 20, 70, w + 40, 6);
        wall('stone', x, 76, w, 250);

        for(let i = 0; i < 4; i++)
        {
            wall('stone', x + 4 + i * 28, 76, 11, 250);
        }

        for(let i = 0; i < 3; i++)
        {
            for(let j = 0; j < 8; j++)
            {
                windowPane(x + 18 + i * 28, 88 + j * 26, 11, 18, {
                    ny: 2
                });
            }
        }

        cap('stone', x - 5, 326, w + 10, 7);
        wall('stone', x, 333, w, 34);
        clock(kit, x + w / 2, 300, 25);
        wall('stone', x + 5, 333, w - 10, 92);
        belfry(kit, x + 5, w - 10, 344, 68, 3);
        cap('stone', x, 425, w, 7);
        shape(
            'copper',
            [
                [x + 4, 432],
                [x + 22, 456],
                [x + w - 22, 456],
                [x + w - 4, 432]
            ],
            x,
            w
        );
        shape(
            'copper',
            [
                [x + 22, 456],
                [x + w / 2, 492],
                [x + w - 22, 456]
            ],
            x + 22,
            w - 44
        );
        kit.path(x + 36, 0, 32, 48, 1);
        pen.fillStyle = '#ffd27a';
        pen.fill();
        tree(40, 160);
        tree(290, 104);
        tree(776, 150);
        lamp(270);
        lamp(392);
        lamp(678);
    }

    //////////////// the Dude

    function paintDude(kit)
    {
        const {
            wall,
            cap,
            windowPane,
            windowGrid,
            shape,
            pen,
            tree,
            lamp,
            sign,
            gradient
        } = kit;
        wall('brick', 40, 0, 270, 178);
        cap('conc', 34, 178, 282, 8);
        windowGrid(52, 16, 246, 150, 7, 3, 24, 32, {
            nx: 2,
            ny: 2
        });
        wall('brick', 590, 0, 240, 150);
        cap('conc', 584, 150, 252, 8);
        windowGrid(600, 14, 220, 126, 6, 3, 24, 26, {
            nx: 2,
            ny: 2
        });
        wall('conc', 300, 0, 300, 222);
        cap('conc', 292, 222, 316, 9);
        pen.fillStyle = gradient(312, -214, 588, 0, '#ffd98c', '#fff0c4', '#f0b45c');
        pen.fillRect(312, -212, 276, 212);

        for(let i = 0; i < 34; i++)
        {
            pen.fillStyle = `rgba(120,70,40,${0.12 + kit.random() * 0.22})`;
            const X = 316 + kit.random() * 262;
            pen.fillRect(
                X,
                -(((kit.random() * 4) | 0) * 53 + 2) - 10 - kit.random() * 20,
                4 + kit.random() * 14,
                10 + kit.random() * 20
            );
        }

        pen.strokeStyle = 'rgba(36,30,54,.85)';
        pen.lineWidth = 2;
        pen.beginPath();

        for(let i = 0; i <= 12; i++)
        {
            pen.moveTo(312 + i * 23, 0);
            pen.lineTo(312 + i * 23, -212);
        }

        for(let j = 0; j <= 8; j++)
        {
            pen.moveTo(312, -j * 26.5);
            pen.lineTo(588, -j * 26.5);
        }

        pen.stroke();
        pen.lineWidth = 6;
        pen.beginPath();

        for(const y of [53, 106, 159])
        {
            pen.moveTo(312, -y);
            pen.lineTo(588, -y);
        }

        pen.stroke();
        kit.glowDot(450, 90, 260, 0.28);
        pen.fillStyle = 'rgba(255,255,255,.12)';
        pen.beginPath();
        pen.moveTo(340, -212);
        pen.lineTo(410, -212);
        pen.lineTo(350, 0);
        pen.lineTo(312, 0);
        pen.lineTo(312, -100);
        pen.fill();
        pen.fillStyle = '#1e1c34';
        pen.fillRect(372, -66, 156, 20);
        sign('DUDERSTADT CENTER', 450, 51, 14);
        tree(10, 130);
        tree(180, 70);
        tree(700, 74);
        tree(846, 140);
        lamp(286);
        lamp(616);
    }

    //////////////// Lurie Tower, the finish line

    function paintLurieTower(kit)
    {
        const { wall, cap, windowPane, shape, pen, tree, lamp, glowDot } = kit;

        for(const [x, w, h] of [
            [150, 300, 26],
            [-40, 300, 20],
            [400, 320, 22]
        ])
        {
            pen.fillStyle = mixColor('#6b5a3c', '#16283a', kit.dark);
            pen.beginPath();
            pen.ellipse(x + w / 2, 2, w / 2, h, 0, Math.PI, 0);
            pen.fill();
        }

        const x = 258;
        const w = 104;
        wall('brick', x - 10, 8, w + 20, 50);
        cap('conc', x - 14, 58, w + 28, 6);
        wall('brick', x, 64, w, 262);
        wall('conc', x + w / 2 - 13, 64, 26, 262);

        for(let j = 0; j < 9; j++)
        {
            windowPane(x + w / 2 - 6, 76 + j * 27, 12, 19, {
                on: true,
                nx: 1,
                ny: 2
            });
        }

        for(const y of [140, 220])
        {
            cap('conc', x - 2, y, w + 4, 4);
        }

        cap('conc', x - 7, 326, w + 14, 9);

        for(const X of [x, x + w - 20])
        {
            wall('brick', X, 335, 20, 92);
        }

        pen.fillStyle = kit.gradient(0, -427, 0, -335, '#3a2238', '#ffc766');
        pen.fillRect(x + 20, -427, w - 40, 92);
        belfry(kit, x + 14, w - 28, 337, 86, 2);
        cap('conc', x - 5, 427, w + 10, 8);
        shape(
            'copper',
            [
                [x - 6, 435],
                [x + w / 2, 488],
                [x + w + 6, 435]
            ],
            x,
            w
        );
        pen.fillStyle = '#ffcb05';
        pen.fillRect(x + w / 2 - 1, -498, 2, 12);
        glowDot(x + w / 2, 380, 130, 0.4);
        kit.path(x + 36, 8, 32, 40, 1);
        pen.fillStyle = '#ffd27a';
        pen.fill();
        tree(40, 150);
        tree(150, 110);
        tree(470, 120);
        tree(580, 160);
        lamp(214, 10);
        lamp(406, 10);
    } // same order as STOPS, river gets drawn in scene.js

    const PAINTERS = [
        paintBigHouse,
        paintYost,
        paintLawQuad,
        paintUnion,
        paintDiag,
        paintBurtonTower,
        null,
        paintDude,
        paintLurieTower
    ];

    // draws everything once at the start, then scene.js just moves the pictures
    function build(H, W, D)
    {
        const size = clamp((H - 150) / 600, 0.55, 1.12) * (W < 700 ? 0.86 : 1);

        function make(w, h, f)
        {
            const o = document.createElement('canvas');
            o.width = Math.ceil(w * D);
            o.height = Math.ceil(h * D);
            const pen = o.getContext('2d');
            pen.scale(D, D);
            f(pen);
            o.w = w;
            o.h = h;
            return o;
        }

        const pad = 70;
        const sprites = STOPS.map(
            (s, i) =>
                PAINTERS[i] &&
                make((s.w + pad * 2) * size, (s.h + 100) * size, pen =>
                {
                    pen.scale(size, size);
                    pen.translate(pad, s.h + 88);
                    PAINTERS[i](makeKit(pen, nightAt(s.x), seededRandom(40 + i)));
                })
        ); // hazy skyline that repeats, in dusk and night versions
        const STRIP_WIDTH = 1900;

        // skyline that repeats forever
        function line(dark, h, near)
        {
            return make(STRIP_WIDTH, h, pen =>
            {
                const random = seededRandom(near ? 9 : 4);
                const kit = makeKit(pen, dark, random);

                // draw it 3 times so the edges match up
                function wrap(x, f)
                {
                    for(const o of [-STRIP_WIDTH, 0, STRIP_WIDTH])
                    {
                        pen.save();
                        pen.translate(x + o, 0);
                        f();
                        pen.restore();
                    }
                }

                function blob(base, z, col, step)
                {
                    pen.fillStyle = col;

                    for(let x = 0; x < STRIP_WIDTH; x += step)
                    {
                        const s = z * (0.7 + random() * 0.7);
                        const y = base + Math.sin((x / STRIP_WIDTH) * 12.566) * 8;
                        const B = Array.from(
                            {
                                length: 10
                            },
                            () => [random() * 6.3, random() * s * 0.6, s * (0.16 + random() * 0.24)]
                        );
                        wrap(x, () =>
                            B.forEach(([a, d, R]) =>
                            {
                                pen.beginPath();
                                pen.arc(Math.cos(a) * d, y - s * 0.5 + Math.sin(a) * d * 0.8, R, 0, 7);
                                pen.fill();
                            })
                        );
                    }

                    pen.fillRect(0, base - z * 0.1, STRIP_WIDTH, h);
                }

                if(!near)
                {
                    blob(h - 46, 26, mixColor('#a5617a', '#15264a', dark), 14);

                    for(let x = 0; x < STRIP_WIDTH - 110;)
                    {
                        const w = 50 + random() * 90;
                        const b = 60 + random() * 60;
                        pen.fillStyle = kit.gradient(
                            0,
                            h - b,
                            0,
                            h,
                            mixColor('#93587a', '#13213f', dark),
                            mixColor('#7a4a70', '#0f1a36', dark)
                        );
                        pen.fillRect(x, h - b, w, b);

                        for(let y = h - b + 9; y < h - 10; y += 13)
                        {
                            for(let X = x + 7; X < x + w - 8; X += 11)
                            {
                                const v = random();
                                const b = random();

                                if(v < 0.3 + 0.2 * dark)
                                {
                                    pen.fillStyle = `rgba(255,215,140,${0.35 + b * 0.4})`;
                                    pen.fillRect(X, y, 4, 6);
                                }
                            }
                        }

                        x += w + 20 + random() * 70;
                    }

                    blob(h - 14, 30, mixColor('#7d4a6c', '#0f1c38', dark), 17);
                }
                else
                {
                    blob(h - 30, 44, mixColor('#5f3858', '#0c1730', dark), 24);
                    blob(h - 6, 36, mixColor('#4a2c4c', '#0a1228', dark), 20);
                }
            });
        }

        const far = [0, 1].map(dark => line(dark, 190 * size, false));
        const mid = [0, 1].map(dark => line(dark, 110 * size, true));
        const trees = [0, 1].map(dark =>
            [1, 2, 3, 4, 5, 6].map(s =>
                make(190 * size, 190 * size, pen =>
                {
                    pen.scale(size, size);
                    pen.translate(95, 184);
                    makeKit(pen, dark, seededRandom(s * 7)).tree(0, 120 + s * 9);
                })
            )
        );
        const bus = make(230, 84, pen =>
        {
            pen.translate(12, 76);
            const kit = makeKit(pen, 0, seededRandom(2));
            pen.fillStyle = kit.gradient(0, -64, 0, -8, '#2b6cb4', '#0d3a70', '#07264d');
            pen.beginPath();
            pen.roundRect(0, -66, 196, 58, 8);
            pen.fill();
            pen.fillStyle = '#ffcb05';
            pen.fillRect(0, -26, 196, 5);
            pen.fillStyle = '#0a1c38';
            pen.fillRect(8, -58, 180, 24);

            for(let i = 0; i < 6; i++)
            {
                pen.fillStyle = kit.gradient(0, -58, 0, -34, '#ffe7a8', '#ffc864');
                pen.fillRect(10 + i * 27, -57, 24, 22);
                pen.fillStyle = 'rgba(50,30,50,.6)';

                if(i % 2)
                {
                    pen.beginPath();
                    pen.arc(22 + i * 27, -44, 5, 0, 7);
                    pen.fill();
                    pen.fillRect(16 + i * 27, -40, 12, 5);
                }
            }

            pen.fillStyle = '#bfe0ff';
            pen.fillRect(173, -57, 19, 26);
            pen.fillStyle = '#ffb52e';
            pen.font = '700 9px Figtree,sans-serif';
            pen.fillText('NORTH CAMPUS', 62, -13);

            for(const x of [36, 154])
            {
                pen.fillStyle = '#0a0a14';
                pen.beginPath();
                pen.arc(x, -7, 13, 0, 7);
                pen.fill();
                pen.fillStyle = '#8892a8';
                pen.beginPath();
                pen.arc(x, -7, 6, 0, 7);
                pen.fill();
            }

            pen.fillStyle = '#fff6d0';
            pen.fillRect(192, -20, 5, 7);
            pen.fillStyle = '#ff4a3a';
            pen.fillRect(-1, -22, 3, 8);
        });
        return {
            U: size,
            sprites,
            far,
            mid,
            trees,
            bus,
            TW: STRIP_WIDTH
        };
    }

    return {
        build,
        nightAt,
        sm: fade,
        clamp,
        seed: seededRandom,
        mixc: mixColor
    };
})();
