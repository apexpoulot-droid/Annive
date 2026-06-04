console.log("SCRIPT.JS CHARGE");
const starRiddles = [
    { 
        id: 1, 
        text: "L'endroit ou on mange tout le temps", 
        target: [48.78951054915835, 2.425543395489465],
        radius: 150,
        completed: false 
    },
    { 
        id: 2, 
        text: "La ou nos regards se sont croises pour la premiere fois", 
        target: [48.78632837884297, 2.4242123888712235],
        radius: 100,
        completed: false 
    },
    { 
        id: 3, 
        text: "Notre endroit prefere (la ou nous pouvons etre seuls tous les deux)", 
        target: [48.815801, 2.426498],
        radius: 200,
        completed: false 
    },
    { 
        id: 4, 
        text: "La ou on mange avec tes couz, et se retrouvons pendant les vacances", 
        target: [48.77999033300833, 2.456424140403102],
        radius: 300,
        completed: false 
    }
];

const starMemories = [
    "Ont adore aller la bas pas vrai, c'est vrai que on passe pas mal de temps la bas mon coeur. Bon pas plus que le client fidel lui c'est 24h/24 mdrrrr. Mais sache que j'ai pris enormemnt de plaisir a aller la bas avec toi c'est un pur bonheur de pouvoir manger et rigoler avec toi betul. Je t'aime de tout mon coeur et j'aimerais aller tout les jours mdr. Un peu notre moment a nous. Merci de me rendre heureux.",
    "Ce jour la, Salle A206. Sale info. Nous sommes arriver ensemble. Comme si le destin avait decide que ce serait le jour ou tout changerait. Depuis se jour la, je n'est pas arreter une seule seconde de poser les yeux sur toi, tu etais magnifique et remplie de mystere j'avais tellement envie de savoir qui tu etais au fond de toi. Je t'admirais enormement et meme encore aujourd'hui tu sais. Tu m'interesais enormement, sans le savoir quelque chose c'etait produit ce jour la, j'ai essayer de te parler mais rien a faire j'etais tellement pretrifier a l'idee de te parler. C'etait impossible. Je t'aime.",
    "Quoi Dire de plus, Juste incroyable, tout ces moments passees chez moi a ce blotir l'un contre l'autre. Es que quelque chose de mieux existe ? je ne pense pas. Ont se raconte des choses, ont regarde des series, des films. Ce sont les meilleurs moment de ma vie. J'adore etre proche de toi, je me sens bien, moi meme. Avec celle que j'aime le plus au monde. Toi, Betul, Je t'aime tellement fort, tu n'as pas idee. Je me dis comment j'ai pue vivre sans toi auparavent. Etre pres de toi, aussi proche peau a peau, ca me fait sentir que je ne suis qu'a toi et personne d'autre et j'adore cette sensation d'etre privilegie. Tu es parfaites a mes yeux betul.",
    "Ahhh Creteil Soleil. On dirait je parle comme si j'avais 50 ans mdr. Mais Creteil Soleil fait aussi partie de l'un de mes rendroit prefere pour passee du temps avec toi, parce que ya la bouffe mdrr et j'adore manger avec toi. Mais aussi parce que j'adore faire les boutiques avec toi, tu me fais decouvir des trucs et j'adore ca, quand ont va a Stardivarius par exemple. J'adore je peux te donner des conseils etc sur ce qui peut bien t'aller etc.. Et en vrai je me suis trouver une nouvelle sorte de passion en vrai, de base j'aime pas trop mais avec toi, c'est tout autre chose. Tu me fais faire des trucs que j'aurais jamais penser faire de ma vie, Je te remercie pour ca du fond du coeur l'amour de ma vie. Merci pour toi mon amour, je t'aime."
];

const constellationsInitial = [
    {
        name: "Coeur",
        stars: [
            { x: 22, y: 30 }, { x: 26, y: 24 }, { x: 32, y: 22 },
            { x: 38, y: 24 }, { x: 42, y: 30 }, { x: 32, y: 44 },
            { x: 22, y: 30 }
        ],
        lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6]]
    },
    {
        name: "Etoile",
        stars: [
            { x: 65, y: 15 }, { x: 68, y: 28 }, { x: 80, y: 28 },
            { x: 71, y: 36 }, { x: 74, y: 48 }, { x: 65, y: 40 },
            { x: 56, y: 48 }, { x: 59, y: 36 }, { x: 50, y: 28 },
            { x: 62, y: 28 }
        ],
        lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,0]]
    },
    {
        name: "Infini",
        stars: [
            { x: 30, y: 70 }, { x: 24, y: 65 }, { x: 22, y: 72 },
            { x: 24, y: 79 }, { x: 30, y: 74 }, { x: 36, y: 69 },
            { x: 38, y: 76 }, { x: 36, y: 83 }, { x: 30, y: 78 }
        ],
        lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,0]]
    },
    {
        name: "Fleche",
        stars: [
            { x: 72, y: 62 }, { x: 76, y: 58 }, { x: 80, y: 54 },
            { x: 84, y: 58 }, { x: 80, y: 62 }, { x: 80, y: 68 },
            { x: 80, y: 74 }, { x: 80, y: 80 }
        ],
        lines: [[0,1],[1,2],[2,3],[3,4],[2,5],[5,6],[6,7]]
    }
];

const constellationsCompleted = [
    {
        name: "B",
        stars: [
            { x: 25, y: 20 }, { x: 25, y: 26 }, { x: 25, y: 32 },
            { x: 25, y: 38 }, { x: 25, y: 44 }, { x: 33, y: 20 },
            { x: 37, y: 23 }, { x: 37, y: 29 }, { x: 33, y: 32 },
            { x: 38, y: 35 }, { x: 38, y: 41 }, { x: 33, y: 44 }
        ],
        lines: [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[8,2],[8,9],[9,10],[10,11],[11,4]]
    },
    {
        name: "Coeur",
        stars: [
            { x: 65, y: 32 }, { x: 60, y: 26 }, { x: 56, y: 20 },
            { x: 58, y: 15 }, { x: 62, y: 14 }, { x: 65, y: 18 },
            { x: 68, y: 14 }, { x: 72, y: 15 }, { x: 74, y: 20 },
            { x: 70, y: 26 }
        ],
        lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,0]]
    },
    {
        name: "Etoile",
        stars: [
            { x: 30, y: 62 }, { x: 32, y: 69 }, { x: 39, y: 69 },
            { x: 34, y: 74 }, { x: 36, y: 81 }, { x: 30, y: 77 },
            { x: 24, y: 81 }, { x: 26, y: 74 }, { x: 21, y: 69 },
            { x: 28, y: 69 }
        ],
        lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,0]]
    },
    {
        name: "Oiseau",
        stars: [
            { x: 80, y: 66 }, { x: 77, y: 64 }, { x: 75, y: 62 },
            { x: 74, y: 60 }, { x: 83, y: 68 }, { x: 86, y: 70 },
            { x: 85, y: 71 }, { x: 76, y: 60 }, { x: 72, y: 56 },
            { x: 69, y: 54 }, { x: 84, y: 60 }, { x: 88, y: 56 },
            { x: 91, y: 54 }
        ],
        lines: [[0,1],[1,2],[2,3],[0,4],[4,5],[4,6],[1,7],[7,8],[8,9],[0,10],[10,11],[11,12]]
    }
];

const constellations = JSON.parse(JSON.stringify(constellationsInitial));

const constellationTransitions = [
    { progress: 0, transitioning: false },
    { progress: 0, transitioning: false },
    { progress: 0, transitioning: false },
    { progress: 0, transitioning: false }
];

const specialStarPositions = [
    { x: 32, y: 22, constellationIdx: 0 },
    { x: 65, y: 15, constellationIdx: 1 },
    { x: 30, y: 74, constellationIdx: 2 },
    { x: 80, y: 54, constellationIdx: 3 }
];

const StarField = {
    canvas: null, ctx: null, stars: [], mouseX: 0, mouseY: 0, animating: false,
    init() {
        this.canvas = document.getElementById('canvas-stars');
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        this.generate();
        if (!this.animating) {
            this.animating = true;
            this.animate();
        }
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
    },
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    },
    generate() {
        this.stars = Array.from({length: 500}, () => ({
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            baseX: 0, baseY: 0,
            size: Math.random() * 1.5 + 0.2,
            opacity: Math.random() * 0.8 + 0.2,
            speed: Math.random() * 0.03 + 0.01,
            flicker: (Math.random() - 0.5) * 0.02,
            depth: Math.random() * 3 + 1
        }));
        this.stars.forEach(s => { s.baseX = s.x; s.baseY = s.y; });
    },
    animate() {
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        const cx = this.canvas.width / 2;
        const cy = this.canvas.height / 2;
        const dx = (this.mouseX - cx) / cx;
        const dy = (this.mouseY - cy) / cy;
        
        this.stars.forEach(s => {
            s.opacity += s.flicker;
            if(s.opacity > 1) { s.opacity = 1; s.flicker *= -1; }
            if(s.opacity < 0.1) { s.opacity = 0.1; s.flicker *= -1; }
            
            const px = s.baseX + dx * s.depth * 8;
            const py = s.baseY + dy * s.depth * 8;
            
            this.ctx.fillStyle = 'rgba(255, 255, 255, ' + s.opacity + ')';
            this.ctx.beginPath();
            this.ctx.arc(px, py, s.size, 0, Math.PI * 2);
            this.ctx.fill();
            
            s.baseY -= s.speed;
            if(s.baseY < -5) s.baseY = this.canvas.height + 5;
        });
        
        requestAnimationFrame(() => this.animate());
    }
};

function startConstellationTransition(cIdx) {
    constellationTransitions[cIdx].transitioning = true;
    constellationTransitions[cIdx].progress = 0;
    
    const duration = 2000;
    const startTime = Date.now();
    
    function animateTransition() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = progress < 0.5 
            ? 4 * progress * progress * progress 
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        
        constellationTransitions[cIdx].progress = eased;
        
        if (progress < 1) {
            requestAnimationFrame(animateTransition);
        } else {
            constellationTransitions[cIdx].transitioning = false;
            constellationTransitions[cIdx].progress = 1;
        }
    }
    
    requestAnimationFrame(animateTransition);
}

const SpecialStars = {
    canvas: null, ctx: null, initialized: false, animationId: null,
    init() {
        this.canvas = document.getElementById('stella-interact');
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        this.canvas.classList.add('visible');
        
        if (this._clickHandler) {
            this.canvas.removeEventListener('click', this._clickHandler);
        }
        this._clickHandler = (e) => this.handleClick(e);
        this.canvas.addEventListener('click', this._clickHandler);
        
        window.addEventListener('resize', () => this.resize());

        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        this.initialized = true;
        this.animate();
    },
    resize() {
        if (this.canvas) {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        }
    },
    toPixel(percentX, percentY) {
        return {
            x: (percentX / 100) * this.canvas.width,
            y: (percentY / 100) * this.canvas.height
        };
    },
    handleClick(e) {
        const rect = this.canvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;
        
        for (var i = 0; i < specialStarPositions.length; i++) {
            const sp = specialStarPositions[i];
            const pos = this.toPixel(sp.x, sp.y);
            const dist = Math.hypot(clickX - pos.x, clickY - pos.y);
            if (dist < 35 && !starRiddles[i].completed) {
                openGeoGame(starRiddles[i]);
                return;
            }
        }
    },
    lerpStar(initial, completed, progress) {
        return {
            x: initial.x + (completed.x - initial.x) * progress,
            y: initial.y + (completed.y - initial.y) * progress
        };
    },
    drawConstellationLines(time) {
        const ctx = this.ctx;
        
        constellationsInitial.forEach((initialConstellation, cIdx) => {
            const isCompleted = starRiddles[cIdx] && starRiddles[cIdx].completed;
            const transition = constellationTransitions[cIdx];
            const completedConstellation = constellationsCompleted[cIdx];
            
            var currentStars, currentLines;
            
            if (isCompleted && transition.progress >= 1) {
                currentStars = completedConstellation.stars;
                currentLines = completedConstellation.lines;
            } else if (isCompleted && transition.progress > 0 && transition.progress < 1) {
                const maxStars = Math.max(initialConstellation.stars.length, completedConstellation.stars.length);
                currentStars = [];
                for (var i = 0; i < maxStars; i++) {
                    const initStar = initialConstellation.stars[i % initialConstellation.stars.length];
                    const compStar = completedConstellation.stars[i % completedConstellation.stars.length];
                    currentStars.push(this.lerpStar(initStar, compStar, transition.progress));
                }
                if (transition.progress < 0.5) {
                    currentLines = initialConstellation.lines;
                } else {
                    currentLines = completedConstellation.lines;
                }
            } else {
                currentStars = initialConstellation.stars;
                currentLines = initialConstellation.lines;
            }
            
            const lineAlpha = isCompleted ? 0.3 : 0.08;
            const lineColor = isCompleted 
                ? 'rgba(255, 215, 0, ' + lineAlpha + ')'
                : 'rgba(0, 210, 255, ' + lineAlpha + ')';
            
            currentLines.forEach(function(pair) {
                const a = pair[0];
                const b = pair[1];
                if (a < currentStars.length && b < currentStars.length) {
                    const pA = SpecialStars.toPixel(currentStars[a].x, currentStars[a].y);
                    const pB = SpecialStars.toPixel(currentStars[b].x, currentStars[b].y);
                    
                    ctx.strokeStyle = lineColor;
                    ctx.lineWidth = isCompleted ? 1.5 : 1;
                    ctx.beginPath();
                    ctx.moveTo(pA.x, pA.y);
                    ctx.lineTo(pB.x, pB.y);
                    ctx.stroke();
                }
            });
            
            currentStars.forEach(function(star) {
                const pos = SpecialStars.toPixel(star.x, star.y);
                const flicker = 0.3 + Math.sin(time * 1.5 + star.x + star.y) * 0.2;
                
                const starSize = isCompleted ? 2 : 1.5;
                ctx.fillStyle = isCompleted 
                    ? 'rgba(255, 215, 0, ' + (flicker + 0.1) + ')'
                    : 'rgba(200, 220, 255, ' + flicker + ')';
                ctx.beginPath();
                ctx.arc(pos.x, pos.y, starSize, 0, Math.PI * 2);
                ctx.fill();
                
                if (isCompleted && transition.progress >= 1) {
                    const glowSize = 6 + Math.sin(time * 2 + star.x) * 2;
                    const gradient = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, glowSize);
                    gradient.addColorStop(0, 'rgba(255, 215, 0, ' + (0.15 * flicker) + ')');
                    gradient.addColorStop(1, 'rgba(255, 215, 0, 0)');
                    ctx.fillStyle = gradient;
                    ctx.beginPath();
                    ctx.arc(pos.x, pos.y, glowSize, 0, Math.PI * 2);
                    ctx.fill();
                }
            });
        });
    },
    drawSpecialStars(time) {
        const ctx = this.ctx;
        
        specialStarPositions.forEach((sp, i) => {
            const pos = this.toPixel(sp.x, sp.y);
            const riddle = starRiddles[i];
            const isCompleted = riddle.completed;
            
            const pulse = 1 + Math.sin(time * 2 + i * 1.5) * 0.4;
            const breathe = 0.6 + Math.sin(time * 1.2 + i) * 0.4;
            
            if (isCompleted) {
                const gradient = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 30 * pulse);
                gradient.addColorStop(0, 'rgba(255, 215, 0, ' + (0.6 * breathe) + ')');
                gradient.addColorStop(0.4, 'rgba(255, 215, 0, ' + (0.15 * breathe) + ')');
                gradient.addColorStop(1, 'rgba(255, 215, 0, 0)');
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(pos.x, pos.y, 30 * pulse, 0, Math.PI * 2);
                ctx.fill();
                
                ctx.fillStyle = 'rgba(255, 215, 0, 0.9)';
                ctx.beginPath();
                ctx.arc(pos.x, pos.y, 4, 0, Math.PI * 2);
                ctx.fill();
                
                ctx.strokeStyle = 'rgba(255, 215, 0, ' + (0.3 * breathe) + ')';
                ctx.lineWidth = 1;
                var rayLen = 12 * pulse;
                ctx.beginPath();
                ctx.moveTo(pos.x - rayLen, pos.y);
                ctx.lineTo(pos.x + rayLen, pos.y);
                ctx.moveTo(pos.x, pos.y - rayLen);
                ctx.lineTo(pos.x, pos.y + rayLen);
                ctx.stroke();
            } else {
                var outerGlow = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 45 * pulse);
                outerGlow.addColorStop(0, 'rgba(0, 210, 255, ' + (0.35 * breathe) + ')');
                outerGlow.addColorStop(0.4, 'rgba(0, 210, 255, ' + (0.12 * breathe) + ')');
                outerGlow.addColorStop(1, 'rgba(0, 210, 255, 0)');
                ctx.fillStyle = outerGlow;
                ctx.beginPath();
                ctx.arc(pos.x, pos.y, 45 * pulse, 0, Math.PI * 2);
                ctx.fill();
                
                var gradient = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 22 * pulse);
                gradient.addColorStop(0, 'rgba(255, 255, 255, ' + (0.95 * breathe) + ')');
                gradient.addColorStop(0.15, 'rgba(200, 240, 255, ' + (0.8 * breathe) + ')');
                gradient.addColorStop(0.4, 'rgba(0, 210, 255, ' + (0.4 * breathe) + ')');
                gradient.addColorStop(1, 'rgba(0, 210, 255, 0)');
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(pos.x, pos.y, 22 * pulse, 0, Math.PI * 2);
                ctx.fill();
                
                ctx.fillStyle = 'rgba(255, 255, 255, 0.97)';
                ctx.beginPath();
                ctx.arc(pos.x, pos.y, 5 * (0.8 + pulse * 0.2), 0, Math.PI * 2);
                ctx.fill();
                
                ctx.strokeStyle = 'rgba(255, 255, 255, ' + (0.5 * breathe) + ')';
                ctx.lineWidth = 1.5;
                var rayLen2 = 16 * pulse;
                ctx.beginPath();
                ctx.moveTo(pos.x - rayLen2, pos.y);
                ctx.lineTo(pos.x + rayLen2, pos.y);
                ctx.moveTo(pos.x, pos.y - rayLen2);
                ctx.lineTo(pos.x, pos.y + rayLen2);
                ctx.stroke();
                
                ctx.strokeStyle = 'rgba(0, 210, 255, ' + (0.3 * breathe) + ')';
                ctx.lineWidth = 0.8;
                var diagLen = 10 * pulse;
                ctx.beginPath();
                ctx.moveTo(pos.x - diagLen, pos.y - diagLen);
                ctx.lineTo(pos.x + diagLen, pos.y + diagLen);
                ctx.moveTo(pos.x + diagLen, pos.y - diagLen);
                ctx.lineTo(pos.x - diagLen, pos.y + diagLen);
                ctx.stroke();
            }
        });
    },
    animate() {
        if (!this.canvas || !this.ctx) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        const time = Date.now() * 0.001;
        
        this.drawConstellationLines(time);
        this.drawSpecialStars(time);
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
};


function showToast(message, type, duration) {
    type = type || 'success';
    duration = duration || 3000;
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    requestAnimationFrame(() => {
        toast.classList.add('show');
    });
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    }, duration);
}

const loadingMessages = [
    "Chargement de nos souvenirs...",
    "Connexion de mon coeurs...",
    "Mon coeur brille pour toi...",
    "Je t'aime....",
    "Activation des souvenirs...",
    "Presque pret..."
];

function startLoadingAnimation() {
    var progress = 0;
    var msgIndex = 0;
    const bar = document.getElementById('load-bar');
    const percent = document.getElementById('load-percent');
    const msgEl = document.getElementById('load-message');
    
    if (bar) bar.style.width = '0%';
    if (percent) percent.textContent = '0%';
    if (msgEl) {
        msgEl.textContent = loadingMessages[0];
        msgEl.style.color = '';
    }
    
    const msgInterval = setInterval(() => {
        msgIndex = (msgIndex + 1) % loadingMessages.length;
        msgEl.style.opacity = '0';
        setTimeout(() => {
            msgEl.textContent = loadingMessages[msgIndex];
            msgEl.style.opacity = '1';
        }, 300);
    }, 1200);
    
    const progressInterval = setInterval(() => {
        const increment = Math.random() * 3 + 0.5;
        progress = Math.min(progress + increment, 100);
        
        bar.style.width = progress + '%';
        percent.textContent = Math.floor(progress) + '%';
        
        if (progress >= 100) {
            clearInterval(progressInterval);
            clearInterval(msgInterval);
            
            msgEl.style.opacity = '0';
            setTimeout(() => {
                msgEl.textContent = "Les etoiles t'attendent";
                msgEl.style.opacity = '1';
                msgEl.style.color = 'var(--gold)';
            }, 300);
            
            setTimeout(() => {
                goToStep(3);
            }, 1500);
        }
    }, 80);
}

var geoMap = null;
var userMarker = null;
var currentStar = null;

function openGeoGame(star) {
    currentStar = star;
    document.getElementById('geoguessr-overlay').style.display = 'flex';
    document.getElementById('riddle-text').innerText = star.text;
    
    if (!geoMap) {
        geoMap = L.map('map', { zoomControl: true }).setView([48.803, 2.417], 14);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: ''
        }).addTo(geoMap);  
        geoMap.on('click', (e) => {
            if (userMarker) geoMap.removeLayer(userMarker);
            userMarker = L.marker(e.latlng).addTo(geoMap);
        });
    } else {
        if (userMarker) {
            geoMap.removeLayer(userMarker);
            userMarker = null;
        }
        geoMap.setView([48.803, 2.417], 14);
        setTimeout(() => geoMap.invalidateSize(), 200);
    }
}

function validateGeoGuess() {
    if (!userMarker) {
        showToast("Place un marqueur sur la carte !", "error");
        return;
    }
    
    const userPos = userMarker.getLatLng();
    const targetPos = L.latLng(currentStar.target[0], currentStar.target[1]);
    const distance = userPos.distanceTo(targetPos);
    
    if (distance <= currentStar.radius) {
        currentStar.completed = true;
        closeGeoGame();
        
        const completedCount = starRiddles.filter(s => s.completed).length;
        document.getElementById('counter-text').textContent = 
            completedCount + ' / ' + starRiddles.length + ' souvenirs restaures';
        
        const starIndex = starRiddles.indexOf(currentStar);
        startConstellationTransition(starIndex);
        
        showToast("Souvenir restaure ! Ouii bien jouer, tu as reussi !!", "gold", 4000);
        
        showMemoryOverlay(starIndex);
    } else {
        var hint;
        if (distance > 2000) {
            hint = "oh, tu es sur ? C'est loin la...";
        } else if (distance > 200) {
            hint = "Tu es pas loin mon bb tu peux le faire...";
        } else {
            hint = "Presque ! Cherche encore un peu...";
        }
        showToast(hint, "error", 3000);
    }
}

function closeGeoGame() {
    document.getElementById('geoguessr-overlay').style.display = 'none';
}

var typewriterInterval = null;
var memoryParticlesAnimId = null;
var memoryHeartsInterval = null;

function showMemoryOverlay(starIndex) {
    const overlay = document.getElementById('memory-overlay');
    const textEl = document.getElementById('memory-typewriter-text');
    const cursor = document.getElementById('typewriter-cursor');
    const continueBtn = document.getElementById('btn-memory-continue');
    
    textEl.textContent = '';
    cursor.style.display = 'inline';
    continueBtn.style.opacity = '0';
    continueBtn.style.pointerEvents = 'none';
    
    overlay.classList.add('active');
    
    startMemoryFloatingHearts();
    
    startMemoryParticles();
    
    const memoryText = starMemories[starIndex] || "Un souvenir precieux qui brille pour toujours";
    
    var charIndex = 0;
    if (typewriterInterval) clearInterval(typewriterInterval);
    
    typewriterInterval = setInterval(() => {
        if (charIndex < memoryText.length) {
            textEl.textContent += memoryText[charIndex];
            charIndex++;
            
            const container = textEl.parentElement;
            container.scrollTop = container.scrollHeight;
        } else {
            clearInterval(typewriterInterval);
            typewriterInterval = null;
            cursor.style.display = 'none';
            
            setTimeout(() => {
                continueBtn.style.opacity = '1';
                continueBtn.style.pointerEvents = 'auto';
            }, 500);
        }
    }, 40);
}

function startMemoryFloatingHearts() {
    const container = document.getElementById('memory-hearts-container');
    container.innerHTML = '';
    
    var hearts = ['\u2764', '\uD83D\uDC95', '\uD83D\uDC96', '\u2728', '\uD83D\uDC97', '\uD83D\uDC93'];
    
    function spawnHeart() {
        const heart = document.createElement('div');
        heart.className = 'memory-floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (12 + Math.random() * 14) + 'px';
        heart.style.animationDuration = (3 + Math.random() * 3) + 's';
        heart.style.animationDelay = Math.random() * 0.5 + 's';
        container.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) heart.remove();
        }, 7000);
    }
    
    for (var i = 0; i < 6; i++) {
        setTimeout(spawnHeart, i * 400);
    }
    
    memoryHeartsInterval = setInterval(spawnHeart, 800);
}

function startMemoryParticles() {
    const canvas = document.getElementById('memory-particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = Array.from({length: 60}, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.4 + 0.1,
        flickerSpeed: Math.random() * 0.02 + 0.005,
        color: Math.random() > 0.5 ? '255, 215, 0' : '255, 182, 193'
    }));
    
    function animateMemoryParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            p.x += p.speedX;
            p.y += p.speedY;
            p.opacity += Math.sin(Date.now() * p.flickerSpeed) * 0.005;
            p.opacity = Math.max(0.05, Math.min(0.5, p.opacity));
            
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;
            
            var gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
            gradient.addColorStop(0, 'rgba(' + p.color + ', ' + p.opacity + ')');
            gradient.addColorStop(1, 'rgba(' + p.color + ', 0)');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.fillStyle = 'rgba(' + p.color + ', ' + (p.opacity * 1.5) + ')';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        });
        
        memoryParticlesAnimId = requestAnimationFrame(animateMemoryParticles);
    }
    
    animateMemoryParticles();
}

function stopMemoryEffects() {
    if (memoryHeartsInterval) {
        clearInterval(memoryHeartsInterval);
        memoryHeartsInterval = null;
    }
    if (memoryParticlesAnimId) {
        cancelAnimationFrame(memoryParticlesAnimId);
        memoryParticlesAnimId = null;
    }
    const container = document.getElementById('memory-hearts-container');
    if (container) container.innerHTML = '';
}

function closeMemoryOverlay() {
    const overlay = document.getElementById('memory-overlay');
    overlay.classList.remove('active');
    
    if (typewriterInterval) {
        clearInterval(typewriterInterval);
        typewriterInterval = null;
    }
    
    stopMemoryEffects();
    
    checkFinalVictory();
}

var victoryHeartsInterval = null;
var victoryParticlesAnimId = null;
var finalDecryptTimer = null;

function checkFinalVictory() {
    if (starRiddles.every(s => s.completed)) {
        setTimeout(() => {
            const coreBtn = document.getElementById('btn-core-access');
            if (coreBtn) coreBtn.classList.add('visible');
            showToast("Tous les souvenirs sont restaures ! Un nouveau chemin s'ouvre...", "gold", 4000);
        }, 2000);
    }
}

function showVictory() {
    const overlay = document.getElementById('victory-overlay');
    const messageBtn = document.getElementById('btn-winner-message');
    if (messageBtn) messageBtn.disabled = false;
    overlay.classList.remove('closing');
    overlay.classList.add('active');
    
    startVictoryHeartsRain();
    startVictoryParticles();
}

function startVictoryHeartsRain() {
    const container = document.getElementById('victory-hearts-rain');
    container.innerHTML = '';
    if (victoryHeartsInterval) {
        clearInterval(victoryHeartsInterval);
        victoryHeartsInterval = null;
    }
    
    var hearts = ['\u2764', '\uD83D\uDC95', '\uD83D\uDC96', '\uD83D\uDC97', '\u2728', '\uD83D\uDC93', '\u2B50', '\uD83D\uDC9B'];
    
    function spawnRainHeart() {
        const overlay = document.getElementById('victory-overlay');
        if (!overlay || !overlay.classList.contains('active')) return;
        
        const heart = document.createElement('div');
        heart.className = 'victory-rain-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (14 + Math.random() * 20) + 'px';
        heart.style.animationDuration = (4 + Math.random() * 6) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) heart.remove();
        }, 12000);
    }
    
    for (var i = 0; i < 20; i++) {
        setTimeout(spawnRainHeart, i * 150);
    }
    
    victoryHeartsInterval = setInterval(spawnRainHeart, 500);
}

function startVictoryParticles() {
    const canvas = document.getElementById('victory-particles');
    const ctx = canvas.getContext('2d');
    if (victoryParticlesAnimId) {
        cancelAnimationFrame(victoryParticlesAnimId);
        victoryParticlesAnimId = null;
    }
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    
    for (var i = 0; i < 100; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 3 + 0.5,
            speedX: (Math.random() - 0.5) * 1.5,
            speedY: -(Math.random() * 1.5 + 0.3),
            opacity: Math.random() * 0.6 + 0.2,
            color: 'gold',
            life: 1,
            decay: Math.random() * 0.002 + 0.001
        });
    }
    
    for (var j = 0; j < 60; j++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2.5 + 0.5,
            speedX: (Math.random() - 0.5) * 1,
            speedY: -(Math.random() * 1 + 0.2),
            opacity: Math.random() * 0.5 + 0.1,
            color: 'pink',
            life: 1,
            decay: Math.random() * 0.002 + 0.001
        });
    }
    
    for (var k = 0; k < 15; k++) {
        particles.push({
            x: canvas.width / 2 + (Math.random() - 0.5) * 200,
            y: canvas.height / 2 + (Math.random() - 0.5) * 200,
            size: Math.random() * 40 + 20,
            speedX: (Math.random() - 0.5) * 0.3,
            speedY: (Math.random() - 0.5) * 0.3,
            opacity: Math.random() * 0.06 + 0.02,
            color: 'light',
            life: 1,
            decay: 0
        });
    }
    
    function getColor(p) {
        if (p.color === 'gold') return 'rgba(255, 215, 0, ' + (p.opacity * p.life) + ')';
        if (p.color === 'pink') return 'rgba(255, 107, 157, ' + (p.opacity * p.life) + ')';
        if (p.color === 'light') return 'rgba(255, 230, 180, ' + p.opacity + ')';
        return 'rgba(255, 255, 255, ' + (p.opacity * p.life) + ')';
    }
    
    function animateVictoryParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const time = Date.now() * 0.001;
        const haloSize = 200 + Math.sin(time) * 50;
        const haloGradient = ctx.createRadialGradient(
            canvas.width / 2, canvas.height / 2, 0,
            canvas.width / 2, canvas.height / 2, haloSize
        );
        haloGradient.addColorStop(0, 'rgba(255, 215, 0, 0.04)');
        haloGradient.addColorStop(0.5, 'rgba(255, 182, 193, 0.02)');
        haloGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = haloGradient;
        ctx.beginPath();
        ctx.arc(canvas.width / 2, canvas.height / 2, haloSize, 0, Math.PI * 2);
        ctx.fill();
        
        particles.forEach(p => {
            p.x += p.speedX;
            p.y += p.speedY;
            p.life -= p.decay;
            
            if (p.color !== 'light') {
                if (p.y < -20 || p.life <= 0) {
                    p.y = canvas.height + 10;
                    p.x = Math.random() * canvas.width;
                    p.life = 1;
                }
            } else {
                p.opacity = 0.03 + Math.sin(time * 0.5 + p.x * 0.01) * 0.02;
            }
            
            if (p.color === 'light') {
                var gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
                gradient.addColorStop(0, getColor(p));
                gradient.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            } else {
                var glowSize = p.size * 3;
                var gradient2 = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowSize);
                gradient2.addColorStop(0, getColor(p));
                gradient2.addColorStop(1, 'rgba(0,0,0,0)');
                ctx.fillStyle = gradient2;
                ctx.beginPath();
                ctx.arc(p.x, p.y, glowSize, 0, Math.PI * 2);
                ctx.fill();
                
                ctx.fillStyle = getColor(p);
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            }
        });
        
        victoryParticlesAnimId = requestAnimationFrame(animateVictoryParticles);
    }
    
    animateVictoryParticles();
}

function stopVictoryEffects() {
    if (victoryHeartsInterval) {
        clearInterval(victoryHeartsInterval);
        victoryHeartsInterval = null;
    }
    if (victoryParticlesAnimId) {
        cancelAnimationFrame(victoryParticlesAnimId);
        victoryParticlesAnimId = null;
    }
    const container = document.getElementById('victory-hearts-rain');
    if (container) container.innerHTML = '';
}

function accessFinalMessage() {
    const victoryOverlay = document.getElementById('victory-overlay');
    const messageBtn = document.getElementById('btn-winner-message');
    if (messageBtn) messageBtn.disabled = true;
    
    if (victoryOverlay && victoryOverlay.classList.contains('active')) {
        victoryOverlay.classList.add('closing');
        setTimeout(function() {
            victoryOverlay.classList.remove('active');
            victoryOverlay.classList.remove('closing');
            stopVictoryEffects();
            openFinalMessageReward();
        }, 720);
        return;
    }
    
    stopVictoryEffects();
    openFinalMessageReward();
}

function openFinalMessageReward() {
    if (finalDecryptTimer) {
        clearTimeout(finalDecryptTimer);
        finalDecryptTimer = null;
    }
    
    const puzzleOverlay = document.getElementById('puzzle-overlay');
    const phase1 = document.getElementById('puzzle-phase1');
    const phase2 = document.getElementById('puzzle-phase2');
    const phase3 = document.getElementById('puzzle-phase3');
    
    if (puzzleOverlay) {
        puzzleOverlay.classList.add('active');
        puzzleOverlay.classList.add('final-reveal');
    }
    if (phase1) phase1.classList.add('hidden');
    if (phase2) phase2.classList.remove('active');
    if (phase3) phase3.classList.add('active');
    
    const mainOverlay = document.querySelector('.overlay');
    if (mainOverlay) mainOverlay.style.display = 'none';
    startPuzzleBgParticles();
    
    setTimeout(function() {
        showFinalDecryptedPhase();
    }, 420);
}

const FINAL_LOVE_LETTER = [
    "Joyeux anniversaire Betül je t'aime tellement",
    "",
    "Bravo mon bb tu as reussi a tout faire, j'espere que ca ta plu et que tu as pris du plaisir",
    "comme j'ai dis, ca ma pris du temps de faire tout ca pour toi j'ai pris je pense bien 24-48h en vrai, bien sur pas tout d'un coup mais j'espere que tu as ressenti tout l'amour que j'ai mis dedans, parce que c'etait vraiment fait avec tout mon coeur pour toi.",
    "",
    "Je voulais vraiment faire quelque chose de special pour toi, parce que tu le merite et je voulais te faire plaisir alors j'ai mis tout mon argent et tout mon temps dedans",
    "J'espere que c'est le plus beau cadeau de ta vie. Comme tu as fais pour moi, c'etait la moindre des choses.",
    "",
    "Enfin bref, enfin 18 ans, mais nan Tu es un adulte responsable maintenant mdrrr",
    "Tu sais mon coeur t'aime plus que tout au monde, tu es la personne la plus importante pour moi, et je suis tellement heureux de t'avoir dans ma vie.",
    "",
    "Je serais toujours la pour toi, pour toujours, jamais je partirais, je serais a toi pour toujours, et je t'aime pour toujours, tu es mon amour, ma vie, mon ame.",
    "On passera notre vie ensemble, on vieillira ensemble, on aura des enfants ensemble, on fera tout ensemble, On baisera ensemble aussi surtout meme mdrrr",
    "",
    "Je n'ai jamais été si heureux qu'avec toi. J'aimerais pouvoir etre avec toi h24, pourvoir parler et entre l'un contre l'autre tout le temps. Je ne reves que de ca.",
    "J'amerais qu'on est 20 ans ou jsp et qu'on puisse tout faire ensemble, habiter ensemble etc tout seraient tellement plus simple.",
    "",
    "Je sais que tu te sens inutile mais pas a mes yeux. Juste ta présence est pour moi le plus grand des bonheurs. Betul tu es intelligente,magnifique,drôle et je n’aurais jamais pue rêver de t'avoir dans ma vie tellement c’est magique. Ce n’est pas parce que tu fais certaines choses mal ou pas comme je voudrais que ce je t'aime moins et que je suis soûler. Parce qu'au fond de moi je sais que tu en est capable.",
    "-- L'homme de ta vie"
];

var puzzleTiles = [];
var puzzleMoves = 0;
var puzzleGlitchInterval = null;
var puzzleBgParticlesAnimId = null;
var puzzleTileElements = {};
var puzzleDragState = null;
var puzzleResizeBound = false;
var puzzleSolved = false;
var puzzleScatterSeed = 0;
var puzzleCurrentMetrics = null;
var finalDecryptScrollFrame = null;

const PUZZLE_IMAGE_URL = 'assets/IMG_3000.jpg';
const PUZZLE_GRID_SIZE = 6;
const PUZZLE_TAB_RATIO = 0.18;
var GLITCH_CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?/~ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

function getRandomGlitchChar() {
    return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
}

function generateGlitchText(originalText) {
    return originalText.split('').map(function() { return getRandomGlitchChar(); }).join('');
}

function initCorruptedText() {
    const container = document.getElementById('corrupted-text-container');
    if (!container) return;
    container.innerHTML = '';
    
    FINAL_LOVE_LETTER.forEach(function(line, idx) {
        const p = document.createElement('p');
        p.className = 'corrupted-line';
        p.dataset.originalText = line;
        p.dataset.lineIndex = idx;
        p.textContent = line.length > 0 ? generateGlitchText(line) : '';
        container.appendChild(p);
    });
    
    if (puzzleGlitchInterval) clearInterval(puzzleGlitchInterval);
    puzzleGlitchInterval = setInterval(function() {
        const lines = container.querySelectorAll('.corrupted-line:not(.decrypted)');
        lines.forEach(function(line) {
            const original = line.dataset.originalText;
            if (original && original.length > 0) {
                line.textContent = generateGlitchText(original);
            }
        });
    }, 80);
}

function startPuzzleBgParticles() {
    const canvas = document.getElementById('puzzle-bg-particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (puzzleBgParticlesAnimId) {
        cancelAnimationFrame(puzzleBgParticlesAnimId);
        puzzleBgParticlesAnimId = null;
    }
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = Array.from({length: 40}, function() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 0.5,
            speedX: (Math.random() - 0.5) * 0.2,
            speedY: (Math.random() - 0.5) * 0.2,
            opacity: Math.random() * 0.3 + 0.05,
            color: Math.random() > 0.5 ? '255, 0, 127' : '0, 210, 255'
        };
    });
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(function(p) {
            p.x += p.speedX;
            p.y += p.speedY;
            p.opacity += Math.sin(Date.now() * 0.002 + p.x) * 0.002;
            p.opacity = Math.max(0.03, Math.min(0.35, p.opacity));
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;
            
            var gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
            gradient.addColorStop(0, 'rgba(' + p.color + ', ' + p.opacity + ')');
            gradient.addColorStop(1, 'rgba(' + p.color + ', 0)');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
            ctx.fill();
        });
        puzzleBgParticlesAnimId = requestAnimationFrame(animate);
    }
    animate();
}

function openPuzzleOverlay() {
    const overlay = document.getElementById('puzzle-overlay');
    const phase1 = document.getElementById('puzzle-phase1');
    const phase2 = document.getElementById('puzzle-phase2');
    const phase3 = document.getElementById('puzzle-phase3');
    
    phase1.classList.remove('hidden');
    phase2.classList.remove('active');
    phase3.classList.remove('active');
    var warning = phase1.querySelector('.corruption-warning');
    var repairBtn = document.getElementById('btn-start-repair');
    if (warning) warning.style.display = '';
    if (repairBtn) repairBtn.style.display = '';
    
    overlay.classList.remove('final-reveal');
    overlay.classList.add('active');
    
    document.querySelector('.overlay').style.display = 'none';
    const stellaCanvas = document.getElementById('stella-interact');
    if (stellaCanvas) stellaCanvas.classList.remove('visible');
    
    initCorruptedText();
    startPuzzleBgParticles();
}
function startPuzzlePhase2() {
    const phase1 = document.getElementById('puzzle-phase1');
    const phase2 = document.getElementById('puzzle-phase2');
    
    phase1.classList.add('hidden');
    phase2.classList.add('active');
    
    generateSlidingPuzzle();
}

function generateSlidingPuzzle() {
    const board = document.getElementById('puzzle-board');
    if (!board) return;
    
    puzzleMoves = 0;
    puzzleSolved = false;
    puzzleDragState = null;
    puzzleScatterSeed++;
    
    setupPuzzleBoard();
    scatterPuzzlePieces();
    renderPuzzle();
    updatePuzzleCounter();
    
    if (!puzzleResizeBound) {
        window.addEventListener('resize', function() {
            const phase2 = document.getElementById('puzzle-phase2');
            if (phase2 && phase2.classList.contains('active')) {
                renderPuzzle();
            }
        });
        puzzleResizeBound = true;
    }
}

function setupPuzzleBoard() {
    const board = document.getElementById('puzzle-board');
    if (!board) return;
    
    board.innerHTML = '';
    puzzleTiles = [];
    puzzleTileElements = {};
    updatePuzzlePreview();
    
    var target = document.createElement('div');
    target.className = 'puzzle-target';
    target.id = 'puzzle-target';
    board.appendChild(target);
    
    var totalPieces = PUZZLE_GRID_SIZE * PUZZLE_GRID_SIZE;
    for (var slotIndex = 0; slotIndex < totalPieces; slotIndex++) {
        var slot = document.createElement('div');
        slot.className = 'puzzle-slot';
        slot.dataset.slotIndex = slotIndex;
        target.appendChild(slot);
    }
    
    for (var value = 1; value <= totalPieces; value++) {
        var row = Math.floor((value - 1) / PUZZLE_GRID_SIZE);
        var col = (value - 1) % PUZZLE_GRID_SIZE;
        var tile = createPuzzlePiece(value, row, col);
        
        puzzleTiles.push({
            value: value,
            row: row,
            col: col,
            x: 0,
            y: 0,
            rotation: 0,
            placed: false
        });
        
        puzzleTileElements[value] = tile;
        board.appendChild(tile);
    }
}

function createPuzzlePiece(value, row, col) {
    var tile = document.createElement('div');
    tile.className = 'puzzle-tile';
    tile.dataset.tileValue = value;
    tile.setAttribute('role', 'button');
    tile.setAttribute('aria-label', 'Piece ' + value);
    tile.tabIndex = 0;
    
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'puzzle-piece-svg');
    svg.setAttribute('viewBox', '-18 -18 136 136');
    svg.setAttribute('preserveAspectRatio', 'none');
    
    var defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    var clip = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
    var clipId = 'puzzle-clip-' + value;
    clip.setAttribute('id', clipId);
    clip.setAttribute('clipPathUnits', 'userSpaceOnUse');
    
    var pathData = buildPuzzlePiecePath(row, col);
    var clipPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    clipPath.setAttribute('d', pathData);
    clip.appendChild(clipPath);
    defs.appendChild(clip);
    svg.appendChild(defs);
    
    var image = document.createElementNS('http://www.w3.org/2000/svg', 'image');
    image.setAttribute('x', String(-col * 100));
    image.setAttribute('y', String(-row * 100));
    image.setAttribute('width', String(PUZZLE_GRID_SIZE * 100));
    image.setAttribute('height', String(PUZZLE_GRID_SIZE * 100));
    image.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    image.setAttribute('clip-path', 'url(#' + clipId + ')');
    image.setAttribute('href', PUZZLE_IMAGE_URL);
    image.setAttributeNS('http://www.w3.org/1999/xlink', 'href', PUZZLE_IMAGE_URL);
    svg.appendChild(image);
    
    var shine = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    shine.setAttribute('class', 'puzzle-piece-shine');
    shine.setAttribute('d', pathData);
    svg.appendChild(shine);
    
    var outline = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    outline.setAttribute('class', 'puzzle-piece-outline');
    outline.setAttribute('d', pathData);
    svg.appendChild(outline);
    
    tile.appendChild(svg);
    
    tile.addEventListener('pointerdown', handlePuzzlePointerDown);
    tile.addEventListener('pointermove', handlePuzzlePointerMove);
    tile.addEventListener('pointerup', handlePuzzlePointerEnd);
    tile.addEventListener('pointercancel', handlePuzzlePointerEnd);
    tile.addEventListener('keydown', handlePuzzleKeydown);
    
    return tile;
}

function buildPuzzlePiecePath(row, col) {
    var t = 18;
    var top = row === 0 ? 0 : -getPuzzleBottomEdge(row - 1, col);
    var right = col === PUZZLE_GRID_SIZE - 1 ? 0 : getPuzzleRightEdge(row, col);
    var bottom = row === PUZZLE_GRID_SIZE - 1 ? 0 : getPuzzleBottomEdge(row, col);
    var left = col === 0 ? 0 : -getPuzzleRightEdge(row, col - 1);
    var d = 'M 0 0 ';
    
    d += edgeTop(top, t);
    d += edgeRight(right, t);
    d += edgeBottom(bottom, t);
    d += edgeLeft(left, t);
    
    return d + ' Z';
}

function getPuzzleRightEdge(row, col) {
    return ((row + col) % 2 === 0) ? 1 : -1;
}

function getPuzzleBottomEdge(row, col) {
    return ((row + col) % 2 === 0) ? -1 : 1;
}

function edgeTop(sign, t) {
    if (sign === 0) return 'L 100 0 ';
    var y = sign > 0 ? -t : t;
    return 'L 35 0 C 39 ' + y + ' 61 ' + y + ' 65 0 L 100 0 ';
}

function edgeRight(sign, t) {
    if (sign === 0) return 'L 100 100 ';
    var x = sign > 0 ? 100 + t : 100 - t;
    return 'L 100 35 C ' + x + ' 39 ' + x + ' 61 100 65 L 100 100 ';
}

function edgeBottom(sign, t) {
    if (sign === 0) return 'L 0 100 ';
    var y = sign > 0 ? 100 + t : 100 - t;
    return 'L 65 100 C 61 ' + y + ' 39 ' + y + ' 35 100 L 0 100 ';
}

function edgeLeft(sign, t) {
    if (sign === 0) return 'L 0 0 ';
    var x = sign > 0 ? -t : t;
    return 'L 0 65 C ' + x + ' 61 ' + x + ' 39 0 35 L 0 0 ';
}

function updatePuzzlePreview() {
    var preview = document.getElementById('puzzle-preview');
    if (preview) {
        preview.style.backgroundImage = 'url("' + PUZZLE_IMAGE_URL + '")';
    }
}

function getPuzzleMetrics(board) {
    var width = board.clientWidth || 900;
    var height = board.clientHeight || 620;
    var isMobile = width < 680;
    var targetSize = Math.min(
        isMobile ? width * 0.78 : width * 0.46,
        isMobile ? height * 0.48 : height * 0.68,
        isMobile ? 340 : 480
    );
    targetSize = Math.max(Math.min(width * 0.7, height * 0.42), targetSize);
    
    var coreSize = targetSize / PUZZLE_GRID_SIZE;
    var tabSize = coreSize * PUZZLE_TAB_RATIO;
    var pieceSize = coreSize + (tabSize * 2);
    var targetX = (width - targetSize) / 2;
    var targetY = (height - targetSize) / 2 + (isMobile ? 18 : 0);
    
    return {
        width: width,
        height: height,
        isMobile: isMobile,
        targetSize: targetSize,
        coreSize: coreSize,
        tabSize: tabSize,
        pieceSize: pieceSize,
        targetX: targetX,
        targetY: targetY
    };
}

function getPuzzleCorrectPosition(piece, metrics) {
    return {
        x: metrics.targetX + (piece.col * metrics.coreSize) - metrics.tabSize,
        y: metrics.targetY + (piece.row * metrics.coreSize) - metrics.tabSize
    };
}

function shufflePuzzleArray(items) {
    for (var i = items.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = items[i];
        items[i] = items[j];
        items[j] = temp;
    }
    return items;
}

function randomBetween(min, max) {
    if (max <= min) return min;
    return min + Math.random() * (max - min);
}

function getPuzzleScatterSidePoint(metrics, side) {
    var padding = 8;
    var maxX = metrics.width - metrics.pieceSize - padding;
    var maxY = metrics.height - metrics.pieceSize - padding;
    var targetRight = metrics.targetX + metrics.targetSize;
    var targetBottom = metrics.targetY + metrics.targetSize;
    var softOverlap = metrics.pieceSize * (metrics.isMobile ? 0.44 : 0.52);
    var xRange = [padding, maxX];
    var yRange = [padding, maxY];
    
    if (side === 'top') {
        yRange = [padding, clamp(metrics.targetY - metrics.pieceSize + softOverlap, padding, maxY)];
    } else if (side === 'bottom') {
        yRange = [clamp(targetBottom - softOverlap, padding, maxY), maxY];
    } else if (side === 'left') {
        xRange = [padding, clamp(metrics.targetX - metrics.pieceSize + softOverlap, padding, maxX)];
    } else {
        xRange = [clamp(targetRight - softOverlap, padding, maxX), maxX];
    }
    
    return {
        x: randomBetween(xRange[0], xRange[1]),
        y: randomBetween(yRange[0], yRange[1])
    };
}

function scorePuzzleScatterCandidate(piece, point, metrics, usedPoints) {
    var correct = getPuzzleCorrectPosition(piece, metrics);
    var distanceFromCorrect = Math.hypot(point.x - correct.x, point.y - correct.y);
    if (distanceFromCorrect <= metrics.coreSize * 0.78) return -Infinity;
    
    var centerX = point.x + metrics.pieceSize / 2;
    var centerY = point.y + metrics.pieceSize / 2;
    var minDistance = metrics.width + metrics.height;
    
    for (var i = 0; i < usedPoints.length; i++) {
        var used = usedPoints[i];
        minDistance = Math.min(minDistance, Math.hypot(centerX - used.x, centerY - used.y));
    }
    
    return minDistance + Math.min(distanceFromCorrect, metrics.targetSize) * 0.18 + Math.random() * metrics.coreSize * 0.4;
}

function placePuzzlePieceRandomly(piece, metrics, side, usedPoints) {
    var bestPoint = null;
    var bestScore = -Infinity;
    
    for (var attempt = 0; attempt < 90; attempt++) {
        var point = getPuzzleScatterSidePoint(metrics, side);
        var score = scorePuzzleScatterCandidate(piece, point, metrics, usedPoints);
        if (score > bestScore) {
            bestScore = score;
            bestPoint = point;
        }
    }
    
    if (!bestPoint) {
        bestPoint = getPuzzleScatterSidePoint(metrics, side);
    }
    
    piece.x = clamp(bestPoint.x, 4, metrics.width - metrics.pieceSize - 4);
    piece.y = clamp(bestPoint.y, 4, metrics.height - metrics.pieceSize - 4);
    piece.rotation = randomBetween(-11, 11);
    piece.placed = false;
    
    usedPoints.push({
        x: piece.x + metrics.pieceSize / 2,
        y: piece.y + metrics.pieceSize / 2
    });
}

function keepPuzzlePiecesOutOfSolvedState(metrics) {
    var sides = shufflePuzzleArray(['top', 'right', 'bottom', 'left']);
    var usedPoints = [];
    
    for (var i = 0; i < puzzleTiles.length; i++) {
        var piece = puzzleTiles[i];
        if (shouldSnapPuzzlePiece(piece, metrics)) {
            placePuzzlePieceRandomly(piece, metrics, sides[i % sides.length], usedPoints);
        } else {
            usedPoints.push({
                x: piece.x + metrics.pieceSize / 2,
                y: piece.y + metrics.pieceSize / 2
            });
        }
    }
}

function scatterPuzzlePieces() {
    const board = document.getElementById('puzzle-board');
    if (!board) return;
    
    var metrics = getPuzzleMetrics(board);
    var total = puzzleTiles.length;
    var pieces = shufflePuzzleArray(puzzleTiles.slice());
    var sides = [];
    var sideOrder = ['top', 'right', 'bottom', 'left'];
    var usedPoints = [];
    
    for (var i = 0; i < total; i++) {
        sides.push(sideOrder[i % sideOrder.length]);
    }
    
    shufflePuzzleArray(sides);
    
    for (var pieceIndex = 0; pieceIndex < pieces.length; pieceIndex++) {
        placePuzzlePieceRandomly(pieces[pieceIndex], metrics, sides[pieceIndex], usedPoints);
    }
    
    separatePuzzlePieces(metrics);
    keepPuzzlePiecesOutOfSolvedState(metrics);
}

function separatePuzzlePieces(metrics) {
    for (var pass = 0; pass < 4; pass++) {
        for (var i = 0; i < puzzleTiles.length; i++) {
            for (var j = i + 1; j < puzzleTiles.length; j++) {
                var a = puzzleTiles[i];
                var b = puzzleTiles[j];
                var dx = (a.x + metrics.pieceSize / 2) - (b.x + metrics.pieceSize / 2);
                var dy = (a.y + metrics.pieceSize / 2) - (b.y + metrics.pieceSize / 2);
                var distance = Math.max(Math.hypot(dx, dy), 1);
                var minDistance = metrics.pieceSize * 0.62;
                
                if (distance < minDistance) {
                    var push = (minDistance - distance) / 2;
                    var nx = dx / distance;
                    var ny = dy / distance;
                    a.x = clamp(a.x + nx * push, 10, metrics.width - metrics.pieceSize - 10);
                    a.y = clamp(a.y + ny * push, 10, metrics.height - metrics.pieceSize - 10);
                    b.x = clamp(b.x - nx * push, 10, metrics.width - metrics.pieceSize - 10);
                    b.y = clamp(b.y - ny * push, 10, metrics.height - metrics.pieceSize - 10);
                }
            }
        }
    }
}

function renderPuzzle() {
    const board = document.getElementById('puzzle-board');
    if (!board) return;
    if (Object.keys(puzzleTileElements).length === 0) setupPuzzleBoard();
    
    var metrics = getPuzzleMetrics(board);
    puzzleCurrentMetrics = metrics;
    
    var target = document.getElementById('puzzle-target');
    if (target) {
        target.style.width = metrics.targetSize + 'px';
        target.style.height = metrics.targetSize + 'px';
        target.style.transform = 'translate3d(' + metrics.targetX + 'px, ' + metrics.targetY + 'px, 0)';
        target.style.setProperty('--puzzle-grid-size', PUZZLE_GRID_SIZE);
        target.style.backgroundImage = 'linear-gradient(rgba(10, 10, 18, 0.76), rgba(10, 10, 18, 0.76)), url("' + PUZZLE_IMAGE_URL + '")';
    }
    
    var slots = board.querySelectorAll('.puzzle-slot');
    for (var slotIndex = 0; slotIndex < slots.length; slotIndex++) {
        var slotRow = Math.floor(slotIndex / PUZZLE_GRID_SIZE);
        var slotCol = slotIndex % PUZZLE_GRID_SIZE;
        slots[slotIndex].style.width = metrics.coreSize + 'px';
        slots[slotIndex].style.height = metrics.coreSize + 'px';
        slots[slotIndex].style.transform = 'translate3d(' + (slotCol * metrics.coreSize) + 'px, ' + (slotRow * metrics.coreSize) + 'px, 0)';
    }
    
    puzzleTiles.forEach(function(piece) {
        var tile = puzzleTileElements[piece.value];
        if (!tile) return;
        
        if (piece.placed) {
            var correct = getPuzzleCorrectPosition(piece, metrics);
            piece.x = correct.x;
            piece.y = correct.y;
            piece.rotation = 0;
        } else {
            piece.x = clamp(piece.x, 4, metrics.width - metrics.pieceSize - 4);
            piece.y = clamp(piece.y, 4, metrics.height - metrics.pieceSize - 4);
        }
        
        tile.style.width = metrics.pieceSize + 'px';
        tile.style.height = metrics.pieceSize + 'px';
        tile.style.transform = 'translate3d(' + piece.x + 'px, ' + piece.y + 'px, 0) rotate(' + piece.rotation + 'deg)';
        tile.classList.toggle('placed', piece.placed);
        tile.classList.toggle('correct', piece.placed);
    });
}

function getPuzzlePieceByValue(value) {
    for (var i = 0; i < puzzleTiles.length; i++) {
        if (puzzleTiles[i].value === value) return puzzleTiles[i];
    }
    return null;
}

function handlePuzzlePointerDown(event) {
    if (event.button !== undefined && event.button !== 0) return;
    
    var tile = event.currentTarget;
    var tileValue = parseInt(tile.dataset.tileValue, 10);
    var piece = getPuzzlePieceByValue(tileValue);
    if (!piece || piece.placed || puzzleSolved) return;
    
    var board = document.getElementById('puzzle-board');
    var metrics = getPuzzleMetrics(board);
    var rect = board.getBoundingClientRect();
    
    puzzleDragState = {
        tile: tile,
        piece: piece,
        pointerId: event.pointerId,
        offsetX: event.clientX - rect.left - piece.x,
        offsetY: event.clientY - rect.top - piece.y,
        metrics: metrics,
        lastClientX: event.clientX,
        lastClientY: event.clientY
    };
    
    tile.classList.add('dragging');
    tile.style.zIndex = String(40 + puzzleMoves);
    tile.setPointerCapture(event.pointerId);
    event.preventDefault();
}

function handlePuzzlePointerMove(event) {
    if (!puzzleDragState || event.currentTarget !== puzzleDragState.tile) return;
    
    var board = document.getElementById('puzzle-board');
    var rect = board.getBoundingClientRect();
    var metrics = getPuzzleMetrics(board);
    var piece = puzzleDragState.piece;
    var deltaX = event.clientX - puzzleDragState.lastClientX;
    var deltaY = event.clientY - puzzleDragState.lastClientY;
    
    piece.x = clamp(event.clientX - rect.left - puzzleDragState.offsetX, 4, metrics.width - metrics.pieceSize - 4);
    piece.y = clamp(event.clientY - rect.top - puzzleDragState.offsetY, 4, metrics.height - metrics.pieceSize - 4);
    piece.rotation = clamp(piece.rotation * 0.78 + deltaX * 0.12 + deltaY * 0.03, -9, 9);
    puzzleDragState.lastClientX = event.clientX;
    puzzleDragState.lastClientY = event.clientY;
    
    puzzleDragState.tile.style.transform = 'translate3d(' + piece.x + 'px, ' + piece.y + 'px, 0) rotate(' + piece.rotation + 'deg) scale(1.035)';
    updatePuzzleSnapHint(piece, metrics);
    event.preventDefault();
}

function handlePuzzlePointerEnd(event) {
    if (!puzzleDragState || event.currentTarget !== puzzleDragState.tile) return;
    
    var state = puzzleDragState;
    var piece = state.piece;
    var tile = state.tile;
    var metrics = getPuzzleMetrics(document.getElementById('puzzle-board'));
    
    tile.classList.remove('dragging');
    
    try {
        tile.releasePointerCapture(state.pointerId);
    } catch (err) {}
    
    puzzleDragState = null;
    puzzleMoves++;
    
    if (shouldSnapPuzzlePiece(piece, metrics)) {
        snapPuzzlePiece(piece, tile, metrics);
    } else {
        tile.classList.remove('snap-ready');
        piece.rotation = (Math.random() - 0.5) * 8;
        renderPuzzle();
    }
    
    updatePuzzleCounter();
    checkPuzzleComplete();
    event.preventDefault();
}

function handlePuzzleKeydown(event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    var tileValue = parseInt(event.currentTarget.dataset.tileValue, 10);
    var piece = getPuzzlePieceByValue(tileValue);
    if (!piece || piece.placed) return;
    var metrics = getPuzzleMetrics(document.getElementById('puzzle-board'));
    if (shouldSnapPuzzlePiece(piece, metrics)) {
        snapPuzzlePiece(piece, event.currentTarget, metrics);
        puzzleMoves++;
        updatePuzzleCounter();
        checkPuzzleComplete();
    }
}

function updatePuzzleSnapHint(piece, metrics) {
    var tile = puzzleTileElements[piece.value];
    if (!tile) return;
    tile.classList.toggle('snap-ready', shouldSnapPuzzlePiece(piece, metrics));
}

function shouldSnapPuzzlePiece(piece, metrics) {
    var correct = getPuzzleCorrectPosition(piece, metrics);
    var distance = Math.hypot(piece.x - correct.x, piece.y - correct.y);
    return distance <= metrics.coreSize * 0.32;
}

function snapPuzzlePiece(piece, tile, metrics) {
    var correct = getPuzzleCorrectPosition(piece, metrics);
    piece.x = correct.x;
    piece.y = correct.y;
    piece.rotation = 0;
    piece.placed = true;
    tile.classList.remove('snap-ready');
    tile.classList.add('placed', 'snap-pop');
    renderPuzzle();
    
    setTimeout(function() {
        tile.classList.remove('snap-pop');
    }, 520);
}

function handleTileClick(index) {
    var piece = puzzleTiles[index];
    if (!piece || piece.placed) return;
    var tile = puzzleTileElements[piece.value];
    var metrics = getPuzzleMetrics(document.getElementById('puzzle-board'));
    if (shouldSnapPuzzlePiece(piece, metrics)) {
        snapPuzzlePiece(piece, tile, metrics);
        puzzleMoves++;
        updatePuzzleCounter();
        checkPuzzleComplete();
    }
}

function shufflePuzzle() {
    const board = document.getElementById('puzzle-board');
    puzzleMoves = 0;
    puzzleSolved = false;
    puzzleScatterSeed++;
    if (board) board.classList.add('shuffling');
    scatterPuzzlePieces();
    renderPuzzle();
    updatePuzzleCounter();
    if (board) {
        setTimeout(function() {
            board.classList.remove('shuffling');
        }, 620);
    }
    showToast("Puzzle melange !", "success", 1500);
}

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

function updatePuzzleCounter() {
    var counterText = document.getElementById('puzzle-counter-text');
    if (counterText) {
        counterText.textContent = puzzleMoves + ' mouvements';
    }
}

function isPuzzleSolvedState() {
    for (var i = 0; i < puzzleTiles.length; i++) {
        if (!puzzleTiles[i].placed) return false;
    }
    return puzzleTiles.length > 0;
}

function checkPuzzleComplete() {
    if (!puzzleSolved && isPuzzleSolvedState()) {
        puzzleSolved = true;
        setTimeout(function() { triggerPuzzleVictory(); }, 600);
    }
}

function triggerPuzzleVictory() {
    const flash = document.getElementById('puzzle-flash');
    flash.classList.add('active');
    
    setTimeout(function() {
        flash.classList.remove('active');
        
        const phase2 = document.getElementById('puzzle-phase2');
        phase2.classList.remove('active');
        
        showVictory();
    }, 1200);
}

function revealDecryptedLetter() {
    if (puzzleGlitchInterval) {
        clearInterval(puzzleGlitchInterval);
        puzzleGlitchInterval = null;
    }
    
    const container = document.getElementById('corrupted-text-container');
    const lines = container.querySelectorAll('.corrupted-line');
    
    const phase1 = document.getElementById('puzzle-phase1');
    phase1.classList.remove('hidden');
    
    const warning = phase1.querySelector('.corruption-warning');
    const repairBtn = document.getElementById('btn-start-repair');
    if (warning) warning.style.display = 'none';
    if (repairBtn) repairBtn.style.display = 'none';
    
    var lineIndex = 0;
    
    function decryptNextLine() {
        if (lineIndex >= lines.length) {
            setTimeout(function() {
                phase1.classList.add('hidden');
                showFinalDecryptedPhase();
            }, 2000);
            return;
        }
        
        var line = lines[lineIndex];
        var originalText = line.dataset.originalText;
        
        if (!originalText || originalText.length === 0) {
            line.classList.add('decrypted');
            line.textContent = '';
            lineIndex++;
            setTimeout(decryptNextLine, 200);
            return;
        }
        var charIdx = 0;
        var decryptInterval = setInterval(function() {
            if (charIdx >= originalText.length) {
                clearInterval(decryptInterval);
                line.classList.add('decrypted');
                line.textContent = originalText;
                lineIndex++;
                setTimeout(decryptNextLine, 300);
                return;
            }
            
            var decrypted = originalText.substring(0, charIdx + 1);
            var remaining = originalText.substring(charIdx + 1).split('').map(function() { return getRandomGlitchChar(); }).join('');
            line.textContent = decrypted + remaining;
            charIdx++;
        }, 30);
        line.classList.add('decrypted');
    }
    
    setTimeout(decryptNextLine, 800);
}

function keepFinalDecryptLineVisible(container, activeLine, instant) {
    if (!container || !activeLine) return;
    
    if (finalDecryptScrollFrame) {
        cancelAnimationFrame(finalDecryptScrollFrame);
        finalDecryptScrollFrame = null;
    }
    
    finalDecryptScrollFrame = requestAnimationFrame(function() {
        var lineTop = activeLine.offsetTop;
        var lineBottom = lineTop + activeLine.offsetHeight;
        var visibleTop = container.scrollTop;
        var visibleBottom = visibleTop + container.clientHeight;
        var margin = Math.max(24, Math.min(70, container.clientHeight * 0.22));
        var nextTop = visibleTop;
        
        if (lineTop < visibleTop + margin) {
            nextTop = lineTop - margin;
        } else if (lineBottom > visibleBottom - margin) {
            nextTop = lineBottom - container.clientHeight + margin;
        }
        
        nextTop = clamp(nextTop, 0, Math.max(0, container.scrollHeight - container.clientHeight));
        
        if (Math.abs(nextTop - visibleTop) > 1) {
            container.scrollTo({
                top: nextTop,
                behavior: instant ? 'auto' : 'smooth'
            });
        }
        
        finalDecryptScrollFrame = null;
    });
}

function showFinalDecryptedPhase() {
    const phase3 = document.getElementById('puzzle-phase3');
    const textContainer = document.getElementById('decrypted-text-container');
    const content = phase3 ? phase3.querySelector('.decrypted-content') : null;
    if (!phase3 || !textContainer) return;
    
    if (finalDecryptTimer) {
        clearTimeout(finalDecryptTimer);
        finalDecryptTimer = null;
    }
    if (finalDecryptScrollFrame) {
        cancelAnimationFrame(finalDecryptScrollFrame);
        finalDecryptScrollFrame = null;
    }
    
    textContainer.innerHTML = '';
    textContainer.scrollTop = 0;
    textContainer.classList.remove('final-complete');
    textContainer.classList.add('final-decoding');
    phase3.classList.remove('final-complete');
    phase3.classList.add('final-decoding');
    
    if (content) {
        content.classList.remove('final-complete');
        content.classList.add('final-decoding');
        content.querySelectorAll('.final-spark').forEach(function(spark) { spark.remove(); });
        for (var sparkIndex = 0; sparkIndex < 34; sparkIndex++) {
            var spark = document.createElement('span');
            spark.className = 'final-spark';
            if (sparkIndex % 5 === 0) spark.classList.add('spark-large');
            if (sparkIndex % 7 === 0) spark.classList.add('spark-bright');
            spark.style.left = (Math.random() * 100) + '%';
            spark.style.top = (Math.random() * 100) + '%';
            spark.style.animationDelay = (Math.random() * 1.6) + 's';
            spark.style.animationDuration = (2.2 + Math.random() * 2.4) + 's';
            content.appendChild(spark);
        }
    }
    
    var lineElements = [];
    
    function createFinalLineElement() {
        const p = document.createElement('p');
        p.className = 'decrypted-line-final';
        p.textContent = '';
        p.style.setProperty('--decode-scale', '0');
        textContainer.appendChild(p);
        lineElements.push(p);
        return p;
    }
    
    phase3.classList.add('active');
    
    var lineIndex = 0;
    var charIndex = 0;
    var currentEl = null;
    
    function decryptFinalCharacter() {
        if (lineIndex >= FINAL_LOVE_LETTER.length) {
            lineElements.forEach(function(lineEl) { lineEl.classList.remove('decrypting', 'revealing'); });
            phase3.classList.remove('final-decoding');
            phase3.classList.add('final-complete');
            textContainer.classList.remove('final-decoding');
            textContainer.classList.add('final-complete');
            if (content) {
                content.classList.remove('final-decoding');
                content.classList.add('final-complete');
            }
            showToast("Memoire critique restauree avec succes", "gold", 5000);
            finalDecryptTimer = null;
            return;
        }
        
        var currentLine = FINAL_LOVE_LETTER[lineIndex];
        if (!currentEl) {
            currentEl = createFinalLineElement();
            keepFinalDecryptLineVisible(textContainer, currentEl, lineIndex === 0);
        }
        
        lineElements.forEach(function(lineEl) { lineEl.classList.remove('decrypting'); });
        currentEl.classList.add('decrypting', 'revealing');
        
        if (!currentLine || currentLine.length === 0) {
            currentEl.textContent = '\u00A0';
            currentEl.classList.remove('decrypting', 'revealing');
            currentEl.classList.add('revealed');
            currentEl.style.setProperty('--decode-scale', '1');
            keepFinalDecryptLineVisible(textContainer, currentEl, false);
            lineIndex++;
            charIndex = 0;
            currentEl = null;
            finalDecryptTimer = setTimeout(decryptFinalCharacter, 70);
            return;
        }
        
        if (charIndex >= currentLine.length) {
            currentEl.textContent = currentLine;
            currentEl.classList.remove('decrypting', 'revealing');
            currentEl.classList.add('revealed');
            currentEl.style.setProperty('--decode-scale', '1');
            keepFinalDecryptLineVisible(textContainer, currentEl, false);
            lineIndex++;
            charIndex = 0;
            currentEl = null;
            finalDecryptTimer = setTimeout(decryptFinalCharacter, 95);
            return;
        }
        
        var decrypted = currentLine.substring(0, charIndex + 1);
        var tailSource = currentLine.substring(charIndex + 1, charIndex + 7);
        var glitchedTail = tailSource.length > 0 ? generateGlitchText(tailSource) : '';
        currentEl.textContent = decrypted + glitchedTail;
        currentEl.style.setProperty('--decode-scale', String(Math.max(0.08, (charIndex + 1) / currentLine.length)));
        charIndex++;
        keepFinalDecryptLineVisible(textContainer, currentEl, false);
        finalDecryptTimer = setTimeout(decryptFinalCharacter, 12);
    }
    
    finalDecryptTimer = setTimeout(decryptFinalCharacter, 180);
}
function goToStep(n) {
    document.querySelectorAll('.step').forEach(function(s) { s.classList.remove('active'); });
    
    var stepId = n === 'loading' ? 'step-loading' : 'step' + n;
    var stepEl = document.getElementById(stepId);
    if (stepEl) stepEl.classList.add('active');
    
    var card = document.getElementById('main-card');
    
    if (n === 4) {
        openPuzzleOverlay();
        return;
    }
    
    var puzzleOverlay = document.getElementById('puzzle-overlay');
    if (puzzleOverlay) puzzleOverlay.classList.remove('active');
    document.querySelector('.overlay').style.display = '';
    
    if (n === 3) {
        card.classList.remove('sin-active');
        card.classList.remove('success-flash');
        setTimeout(function() {
            card.classList.add('immersive-mode');
        }, 2000);
        SpecialStars.init();
    } else {
        card.classList.remove('immersive-mode');
        var stellaCanvas = document.getElementById('stella-interact');
        if (stellaCanvas) stellaCanvas.classList.remove('visible');
    }
    
    if (n === 2) card.classList.add('sin-active');
    else card.classList.remove('sin-active');
    
    if (n === 'loading') {
        startLoadingAnimation();
    }
}
function checkAuth() {
    var fn = document.getElementById('fn').value.trim().toLowerCase();
    var dt = document.getElementById('dt').value.trim().replace(/\//g, "");
    if (fn === "betul" && dt === "30062025") {
        goToStep(2);
    } else {
        showToast("Identifiants incorrects.", "error");
    }
}

var stepPin = false;
function runSinCode(e) {
    if(e.key === 'Enter') {
        var rawCmd = e.target.value.trim();
        var cmd = rawCmd.replace(/\s/g, ''); 
        var mon = document.getElementById('sin-monitor');
        var helper = document.getElementById('helper');
        var heartModule = document.getElementById('heart-module');
        var heartLabel = document.getElementById('heart-label');
        var heartStatusText = document.getElementById('heart-status-text');
        
        if (cmd.includes("13")) {
            mon.innerHTML += '<p class="error-text">> ERREUR : Betul, Raphael utilise la variable heart pas le pin 13 !!</p>';
        }
        else if (!rawCmd.endsWith(';')) {
            mon.innerHTML += '<p class="error-text">> Systeme : Attention a la fin de la ligne il manque un petit truc</p>';
        } 
        else if (cmd.includes("pinMode")) {
            if (cmd === "pinMode(heart,OUTPUT);") {
                mon.innerHTML += '<p class="success-text">> [OK] Initialisation du module heart reussie.</p>';
                helper.innerHTML = "<b>Systeme :</b> \"Parfait ! Le coeur de Raphael est pret. Maintenant faut le faire briller (HIGH) \"";
                helper.classList.add('success-state');
                
                mon.classList.add('success-glow');
                showToast("Module heart initialise !", "green", 2000);
                
                stepPin = true;
            } 
            else if (cmd.includes("INPUT"))
                {
                mon.innerHTML += '<p class="error-text">> ERREUR : Attention, Mon coeur est une sortie ou une entree mon amour ? </p>';               
                }
            else {
                mon.innerHTML += '<p class="error-text">> Erreur syntaxe : Verifie les arguments (variable, etat).</p>';
            }
        }
        else if (cmd.includes("digitalWrite")) {
            if (!stepPin) {
                mon.innerHTML += '<p class="error-text">> Erreur : Impossible d\'ecrire sur un PIN non configure.</p>';
            } else if (cmd === "digitalWrite(heart,HIGH);") {
                mon.innerHTML += '<p class="success-text">> [SUCCESS] Signal envoye. Redirection...</p>';
                
                heartModule.classList.add('active');
                heartLabel.classList.add('active');
                heartStatusText.textContent = 'HIGH';
                
                showToast("Le coeur de Raphael bat !!", "green", 3000);
                
                setTimeout(function() {
                    heartModule.classList.remove('active');
                    heartModule.classList.add('success');
                    heartLabel.classList.remove('active');
                    heartLabel.classList.add('success');
                    heartStatusText.textContent = 'READY';
                    
                    var card2 = document.getElementById('main-card');
                    card2.classList.add('success-flash');
                }, 1000);
                
                setTimeout(function() { goToStep('loading'); }, 2500);
            } else {
                mon.innerHTML += '<p class="error-text">> Erreur : Etat de sortie non reconnu.</p>';
            }
        }
        else {
            mon.innerHTML += '<p style="color:#777">> Commande \'' + rawCmd + '\' non reconnue.</p>';
        }

        e.target.value = "";
        mon.scrollTop = mon.scrollHeight;
    }
} 
function openPinPad() { document.getElementById('pin-pad').style.display = 'block'; }
function closePinPad() { document.getElementById('pin-pad').style.display = 'none'; }
function checkPin() {
    if (document.getElementById('pin-input').value === "2008") {
        document.getElementById('pin-pad').style.display = 'none';
        document.getElementById('dev-panel').style.display = 'flex';
    }
}
function closeDevPanel() { document.getElementById('dev-panel').style.display = 'none'; }

function triggerVictory() {
    starRiddles.forEach(function(r) { r.completed = true; });
    
    var counterText = document.getElementById('counter-text');
    if (counterText) {
        counterText.textContent = starRiddles.length + ' / ' + starRiddles.length + ' souvenirs restaures';
    }
    
    for (var i = 0; i < constellationTransitions.length; i++) {
        constellationTransitions[i].progress = 1;
        constellationTransitions[i].transitioning = false;
    }
    
    document.querySelectorAll('.step').forEach(function(s) { s.classList.remove('active'); });
    
    closeDevPanel();
    
    showVictory();
    
    showToast("Mode Dev : Animation Winner activee !", "gold", 2000);
}

window.openPinPad = openPinPad;
window.closePinPad = closePinPad;
window.checkPin = checkPin;
window.closeDevPanel = closeDevPanel;
window.goToStep = goToStep;
window.checkAuth = checkAuth;
window.runSinCode = runSinCode;

window.validateGeoGuess = validateGeoGuess;
window.closeGeoGame = closeGeoGame;
window.closeMemoryOverlay = closeMemoryOverlay;
window.triggerVictory = triggerVictory;
window.accessFinalMessage = accessFinalMessage;
window.startPuzzlePhase2 = startPuzzlePhase2;
window.shufflePuzzle = shufflePuzzle;

window.onload = function() {
    StarField.init();
};
