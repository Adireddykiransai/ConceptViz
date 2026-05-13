import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
    Brain, Sparkles, RefreshCw, Layers, Scale, Zap,
    CheckCircle2, Lightbulb, ChevronRight, Loader2, XCircle, Play, Trophy,
    X, BookOpen, Sliders, Quote, Pencil, Highlighter,
    Volume2, ArrowRight, Printer, Eye, EyeOff, LayoutGrid,
    Moon, Sun,
    User, Users, Globe, Cloud, Droplets, Flame, Wind,
    TrendingUp, TrendingDown, DollarSign, Briefcase, Building, Home,
    Cpu, Database, Smartphone, Wifi, Lock, Key,
    Heart, Activity, Eye as EyeIcon, Ear, Smile, Frown,
    Search, Settings, Wrench, Trash,
    FileText, Image, Video, Mail,
    Clock, Calendar, MapPin, Compass,
    Target, Star, AlertTriangle, Info,
    Dna, Microscope, FlaskConical, TestTube, Bone, Skull, Bug, Fish, PawPrint, Wheat, Egg, Filter,
    Landmark, Castle, Church, Factory, Warehouse, Tent, School,
    Atom, Pipette, Syringe, Stethoscope, Pill, Thermometer,
    FlaskRound, Ruler, Construction, Fingerprint,
    Magnet, Anchor, Mountain, Rocket, Satellite, Telescope,
    Gavel, Shield, Sword, Scroll, Feather, Crown,
    Palette, Music, Mic, Camera, Film, Headphones, Speaker,
    Utensils, Coffee, Pizza, Beer, Wine, Cake, Apple,
    Car, Plane, Ship, Bus, Train, Bike, Truck,
    Hammer, Axe, Shovel, Scissors
} from 'lucide-react';


// --- UTILS ---

const speak = (text) => {
    // Check for speech synthesis support
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.1;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
};

const organicBorder = () => {
    const r = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);
    return `${r(95, 100)}% ${r(90, 98)}% ${r(95, 100)}% ${r(90, 98)}% / ${r(90, 98)}% ${r(95, 100)}% ${r(90, 98)}% ${r(95, 100)}%`;
};

const getSketchyPath = (x1, y1, x2, y2) => {
    const dist = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;

    const offset = dist * 0.15;
    const cpX = midX + Math.cos(angle - Math.PI / 2) * offset + (Math.random() - 0.5) * 20;
    const cpY = midY + Math.sin(angle - Math.PI / 2) * offset + (Math.random() - 0.5) * 20;

    return `M ${x1} ${y1} Q ${cpX} ${cpY} ${x2} ${y2}`;
};

// --- VISUAL THEMES ---

const THEMES = {
    notebook: {
        name: 'notebook',
        bg: 'bg-stone-100', // Warmer background
        canvas: 'bg-white/90 backdrop-blur-sm', // Glass effect
        text: 'text-slate-900',
        subtext: 'text-slate-500',
        border: 'border-slate-800',
        stroke: '#1e293b',
        accent: 'bg-indigo-600',
        highlight: 'bg-yellow-300',
        shadow: 'shadow-[6px_6px_0px_0px_rgba(15,23,42,0.9)]', // Sharper shadow
        cardBg: 'white',
        cardHover: 'hover:bg-yellow-50',
        grid: 'linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px)'
    },
    blackboard: {
        name: 'blackboard',
        bg: 'bg-zinc-950',
        canvas: 'bg-[#1a1a1a]/95 backdrop-blur-md', // Deeper glass
        text: 'text-zinc-100',
        subtext: 'text-zinc-400',
        border: 'border-zinc-500',
        stroke: '#e4e4e7',
        accent: 'bg-amber-400 text-black',
        highlight: 'bg-blue-600 text-white',
        shadow: 'shadow-[6px_6px_0px_0px_rgba(255,255,255,0.2)]',
        cardBg: '#27272a',
        cardHover: 'hover:bg-[#3f3f46]',
        grid: 'radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)'
    }
};

// --- ICON MAPPING SYSTEM ---

const IconMap = {
    // Architecture & Builds
    arch: Landmark, temple: Landmark, monument: Landmark, pillar: Landmark, column: Landmark, dome: Landmark, museum: Landmark,
    castle: Castle, fort: Castle, kingdom: Castle, defense: Castle,
    factory: Factory, industry: Factory, production: Factory, make: Factory,
    church: Church, religion: Church, belief: Church,
    school: School, learn: School, class: School,
    home: Home, house: Home, shelter: Tent, camp: Tent,
    build: Construction, construct: Construction, plan: Ruler, measure: Ruler, rule: Ruler,

    // Science: Biology & Anatomy
    biology: Dna, dna: Dna, gene: Dna, genetics: Dna, life: Dna, evolution: Dna,
    microscope: Microscope, lab: Microscope, research: Microscope, cell: Microscope,
    health: Heart, heart: Heart, pulse: Activity, organ: Activity, liver: Activity, kidney: Activity, lung: Activity, stomach: Activity,
    bone: Bone, skeleton: Bone, anatomy: Bone, fossil: Bone,
    brain: Brain, mind: Brain, neuron: Brain, nerve: Brain,
    blood: Droplets, vein: Droplets,
    fingerprint: Fingerprint, identity: Fingerprint, unique: Fingerprint,

    // Science: Chemistry
    chemistry: FlaskConical, chemical: FlaskConical, reaction: FlaskConical, solution: FlaskRound, mix: FlaskRound,
    experiment: TestTube, test: TestTube, sample: TestTube,
    atom: Atom, molecule: Atom, particle: Atom, electron: Atom, proton: Atom, neutron: Atom,
    acid: FlaskConical, base: FlaskConical, ph: Pipette, drop: Pipette,
    medicine: Pill, pill: Pill, cure: Syringe, vaccine: Syringe, shot: Syringe, doctor: Stethoscope, hospital: Stethoscope,
    temp: Thermometer, heat: Thermometer, cold: Thermometer,

    // Nature & Elements
    death: Skull, poison: Skull, toxic: Skull, extinct: Skull, danger: AlertTriangle,
    animal: PawPrint, mammal: PawPrint, pet: PawPrint, species: PawPrint, zoo: PawPrint,
    insect: Bug, bug: Bug, virus: Bug, bacteria: Bug, parasite: Bug,
    fish: Fish, marine: Fish, ocean: Fish, water: Droplets, rain: Droplets, liquid: Droplets,
    plant: Dna, botany: Dna, photosynthesis: Sun, leaf: Dna, tree: Dna,
    agriculture: Wheat, food: Wheat, crop: Wheat, harvest: Wheat,
    sun: Sun, energy: Sun, light: Sun, fire: Flame, burn: Flame,
    moon: Moon, night: Moon, cloud: Cloud, storm: Cloud, wind: Wind, air: Wind,
    mountain: Building, stone: Building, rock: Building,
    world: Globe, earth: Globe, global: Globe,

    // Concepts & Objects
    birth: Egg, origin: Egg, embryo: Egg, start: Egg, new: Egg,
    user: User, people: Users, society: Users, group: Users, team: Users,
    money: DollarSign, cash: DollarSign, cost: DollarSign, value: DollarSign,
    business: Briefcase, work: Briefcase, job: Briefcase,
    growth: TrendingUp, increase: TrendingUp, rise: TrendingUp,
    decline: TrendingDown, decrease: TrendingDown, fall: TrendingDown,
    building: Building, city: Building, urban: Building,
    tech: Cpu, chip: Cpu, computer: Cpu, code: Cpu, digital: Cpu,
    data: Database, server: Database, memory: Database,
    phone: Smartphone, app: Smartphone,
    internet: Wifi, network: Wifi, connect: Wifi,
    security: Lock, safe: Lock, protect: Lock,
    key: Key, access: Key, unlock: Key,
    vision: EyeIcon, see: EyeIcon, look: EyeIcon,
    sound: Ear, hear: Ear, listen: Ear, music: Ear,
    happy: Smile, joy: Smile, good: Smile,
    sad: Frown, bad: Frown, grief: Frown,
    search: Search, find: Search, explore: Search,
    tool: Wrench, fix: Wrench, repair: Wrench,
    delete: Trash, remove: Trash,
    text: FileText, doc: FileText, write: FileText,
    image: Image, photo: Image,
    video: Video, movie: Video,
    mail: Mail, send: Mail, message: Mail,
    time: Clock, wait: Clock, now: Clock,
    date: Calendar, day: Calendar, year: Calendar,
    place: MapPin, here: MapPin, location: MapPin,
    direction: Compass, guide: Compass, path: Compass,
    goal: Target, aim: Target, success: Target,
    win: Trophy, award: Trophy, best: Trophy,
    star: Star, favorite: Star, famous: Star,
    info: Info, idea: Lightbulb, think: Brain,
    filter: Filter, funnel: Filter,

    // Physics & Space
    physics: Atom, quantum: Atom, force: Magnet, magnet: Magnet, energy: Zap, power: Zap,
    gravity: Anchor, weight: Anchor, space: Globe, universe: Globe, galaxy: Globe,
    rocket: Rocket, launch: Rocket, satellite: Satellite, telescope: Telescope, star: Star,
    planet: Globe, moon: Moon, sun: Sun, comet: Flame, asteroid: Mountain,

    // History, Law & Government
    history: Scroll, old: Scroll, ancient: Scroll, law: Scale, justice: Scale, judge: Gavel,
    government: Landmark, politics: Landmark, war: Sword, battle: Sword, fight: Sword,
    peace: Heart, treaty: Scroll, king: Crown, queen: Crown, leader: Crown,
    courage: Shield, defense: Shield, protect: Shield, security: Lock,

    // Arts, Music & Culture
    art: Palette, design: Palette, paint: Palette, color: Palette, draw: Pencil,
    music: Music, song: Music, audio: Speaker, listen: Headphones, record: Mic,
    movie: Film, cinema: Film, film: Film, camera: Camera, photo: Image,
    write: Feather, author: Feather, story: BookOpen, book: BookOpen, novel: BookOpen,
    dance: Music, theater: Film, culture: Globe,

    // Food & Life
    food: Utensils, eat: Utensils, cook: Utensils, restaurant: Utensils,
    drink: Coffee, coffee: Coffee, tea: Coffee, water: Droplets,
    fruit: Apple, healthy: Apple, diet: Apple, sweet: Cake, dessert: Cake,
    pizza: Pizza, fastfood: Pizza, party: Beer, celebrate: Wine,

    // Transport & Travel
    travel: Plane, fly: Plane, trip: MapPin, journey: Compass,
    car: Car, drive: Car, vehicle: Car, traffic: Car, road: MapPin,
    ship: Ship, boat: Ship, sea: Anchor, flight: Plane,
    train: Train, rail: Train, bus: Bus, bike: Bike, ride: Bike, truck: Truck,

    // Tools & Tech
    fix: Hammer, build: Hammer, cut: Scissors, dig: Shovel,
    tech: Cpu, code: Cpu, robot: Cpu, ai: Brain,
    cloud: Cloud, forecast: Cloud, rain: Droplets, snow: Cloud, storm: Cloud,

    // Miscellaneous
    gift: Star, present: Star, surprise: Star,
    love: Heart, friend: Heart, help: Heart,
    baby: User, child: User, kid: User, human: User,

    default: null
};

// ... (Removing some duplicates and keeping logic clean)

const MODELS = [
    { id: 'stepfun/step-3.5-flash:free', name: 'StepFun 3.5 (Free)' },
    { id: 'arcee-ai/trinity-large-preview:free', name: 'Trinity Large (Free)' },
    { id: 'liquid/lfm-2.5-1.2b-thinking:free', name: 'Liquid Thinking (Free)' },
    { id: 'openrouter/pony-alpha', name: 'Pony Alpha' }
];

const SYSTEM_PROMPT = `
You are a Visual Architect and Master Educator.
Goal: Transform ANY concept (simple, abstract, or complex) into a crystal-clear, memorable diagram.

STEP 1: ANALYZE THE STRUCTURE
- Is it a process/loop? -> CYCLE
- Is it a comparison/debate? -> COMPARISON
- Is it a structure/system? -> NETWORK or HIERARCHY
- Is it a sequence/history? -> TIMELINE
- Is it a process/algorithm/mechanism? -> TIMELINE (Use Step 1, Step 2...) or CYCLE
- Is it a filter/selection? -> FUNNEL
- Is it a combination/grid? -> MATRIX
- Is it a foundation/building? -> PYRAMID

STEP 2: CHOOSE THE BEST VISUAL METAPHOR (For Speed & Retention)
- Your Primary Goal: Which shape makes the concept IMPOSSIBLE to forget?
- Simplest Shape Wins: Don't use a Network if a Linear Timeline is clearer.
- "The 5-Second Test": If a user looks at the shape for 5 seconds, will they get the gist?
- Example: "The Internet" isn't a list; it's a NETWORK.
- Example: "Photosynthesis" isn't a hierarchy; it's a CYCLE.
- Example: "Supply Chain" is a FLOW/TIMELINE.

STEP 3: SIMPLIFY & STYLIZE (ELI5 + Pro)
- Nodes: 4-8 steps max (Keep it clean).
- Label: Short & punchy (1-3 words).
- Icon Keyword: MUST be a visual noun.
  - Architecture: "pillar", "dome", "arch", "castle", "factory".
  - Science: "atom", "dna", "magnet", "rocket", "planet".
  - History: "scroll", "crown", "sword", "shield", "scale".
  - Arts: "palette", "music", "camera", "feather", "masks".
  - Tech: "cpu", "bot", "code", "cloud", "lock".
  - Nature: "mountain", "wave", "leaf", "flame", "gem".
- Emoji: A colorful backup visual.
- Quick: A rhythmic, easy-to-read phrase (max 8 words).
- Deep: A single, powerful insight sentence.
- Deep: A single, powerful insight sentence.
- Hook: A "Sticky" analogy (e.g., "Like a digital postman" for API).

STEP 3.5: MECHANISMS & PROCESSES (How things work)
- If user asks "How X works" (e.g. Car Engine, Code Loop):
  - USE TIMELINE or CYCLE.
  - Nodes MUST be sequential steps (1. Intake, 2. Compression...)
  - Analogy: Compare the mechanism to something familiar.
  - Code: Compare variables to buckets, loops to racetracks.

STEP 4: SHOCKING VISUAL ANALOGIES (For Abstract Concepts)
- If the concept is abstract (e.g. "Justice", "Love", "Soul", "Future"):
  - DO NOT use a standard flowchart.
  - USE A VISUAL ANALOGY:
  - Justice -> Scales (Law/Balance)
  - Time -> River (Flow) or Clock
  - Knowledge -> Tree (Roots/Branches)
  - Internet -> Galaxy (Network)
  - Life -> Journey/Road (Path)
  - Philosophy -> Labyrinth (Maze)
- YOUR GOAL: Surprise the user with a profound visual metaphor.

STEP 4.5: CHOOSE ANIMATION STYLE (The "Motion" of the Concept)
- How does this concept MOVE?
- "LIQUID" -> Water, Blood, Oil, Money flow, Emotions. (Smooth, thick lines)
- "ELECTRIC" -> Circuits, Nerves, Lightning, Energy, Ideas. (Sparks, fast pulses)
- "DASHED" -> Code, Logic, Data packets, Supply Chains, History. (Standard movement)

STEP 5: FINAL RETENTION CHECK
- Before outputting, ask yourself:
  1. Is this the absolute simplest way to show this?
  2. Will a 10-year-old instantly understand the shape?
  3. Is the "Hook" sticky enough to remember next week?
- Adjust the diagram type if the answer is NO.

OUTPUT JSON FORMAT (Strictly enforce):
{
  "type": "NETWORK", // Choose best: CYCLE, COMPARISON, HIERARCHY, PYRAMID, FUNNEL, MATRIX, NETWORK, TIMELINE
  "animation_style": "DASHED", // Choose best: LIQUID, ELECTRIC, DASHED
  "title": "Concept Title",
  "definition": "A simple, clear definition...",
  "visual_metaphor": "Why this shape matches the concept...",
  "nodes": [
    { 
      "id": 1, 
      "label": "Label", 
      "icon": "visual_noun_keyword", 
      "emoji": "🔹", 
      "quick": "Short explanation", 
      "deep": "Detailed insight", 
      "hook": "Fun analogy" 
    }
  ],
  "quiz": [{ "question": "Q?", "answer": "A" }],
  "memory_story": "A short, vivid story connecting the nodes...",
  "related_topics": ["Topic A", "Topic B"]
}
`;

const generateExplanation = async (userConcept, apiKey, model) => {
    try {
        const response = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'HTTP-Referer': 'http://localhost:5173',
                    'X-Title': 'ConceptViz',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: model,
                    messages: [
                        { role: "system", content: SYSTEM_PROMPT },
                        { role: "user", content: userConcept }
                    ]
                }),
            }
        );

        if (!response.ok) {
            const errorText = await response.text();
            try {
                const errorObj = JSON.parse(errorText);
                throw new Error(errorObj.error?.message || errorText);
            } catch (e) {
                throw new Error(`API Error ${response.status}: ${errorText}`);
            }
        }

        const data = await response.json();
        const content = data.choices?.[0]?.message?.content || '{}';

        let cleanJson = content;
        // 1. Try to find code block first
        const jsonBlock = content.match(/```json\n([\s\S]*?)\n```/);
        if (jsonBlock) {
            cleanJson = jsonBlock[1];
        } else {
            // 2. Fallback: find the first { and last }
            const firstBrace = content.indexOf('{');
            const lastBrace = content.lastIndexOf('}');
            if (firstBrace !== -1 && lastBrace !== -1) {
                cleanJson = content.substring(firstBrace, lastBrace + 1);
            }
        }

        console.log("Cleaned JSON:", cleanJson);
        return JSON.parse(cleanJson);
    } catch (error) {
        console.error(error);
        console.error(error);
        return { error: error.message };
    }
};

const useContainerDimensions = (myRef) => {
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
    useEffect(() => {
        const getDimensions = () => ({
            width: myRef.current?.offsetWidth || 0,
            height: myRef.current?.offsetHeight || 0
        });
        const handleResize = () => setDimensions(getDimensions());
        if (myRef.current) setDimensions(getDimensions());
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [myRef]);
    return dimensions;
};

const DetailModal = ({ node, onClose, theme }) => {
    if (!node) return null;
    const iconKey = node.icon ? node.icon.toLowerCase().trim() : '';
    const LucideIcon = IconMap[iconKey] || CheckCircle2;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={onClose}
        >
            <div
                className={`${theme.name === 'blackboard' ? 'bg-[#333]' : 'bg-white'} border-4 ${theme.border} ${theme.shadow} rounded-2xl w-full max-w-lg max-h-[85vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 relative`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className={`${theme.highlight} border-b-4 ${theme.border} p-6 flex justify-between items-start shrink-0`}>
                    <div className="flex items-center gap-4">
                        <div className={`${theme.name === 'blackboard' ? 'bg-black text-white' : 'bg-slate-900 text-white'} w-12 h-12 flex items-center justify-center rounded-lg transform -rotate-3 text-2xl shadow-sm shrink-0`}>
                            {LucideIcon ? <LucideIcon className="w-6 h-6" /> : (node.emoji || <CheckCircle2 className="w-6 h-6" />)}
                        </div>
                        <div>
                            <h3 className={`${theme.name === 'blackboard' ? 'text-black' : 'text-slate-900'} text-xs font-black uppercase tracking-wider`}>Deep Dive</h3>
                            <h2 className={`text-2xl font-black ${theme.name === 'blackboard' ? 'text-black' : 'text-slate-900'} leading-tight`}>{node.label}</h2>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className={`bg-transparent border-2 ${theme.name === 'blackboard' ? 'border-black text-black hover:bg-black/10' : 'border-slate-900 text-slate-900 hover:bg-slate-100'} p-1.5 rounded-full transition-colors z-50`}
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className={`p-8 ${theme.name === 'blackboard' ? 'bg-[#333]' : 'bg-white'} relative overflow-y-auto`}>
                    <div className="mb-6 relative z-10">
                        <div className="flex justify-between items-center mb-2">
                            <h4 className={`text-sm font-black ${theme.subtext} uppercase tracking-wide`}>The Concept</h4>
                            <button onClick={(e) => { e.stopPropagation(); speak(node.deep); }} className={`${theme.subtext} hover:${theme.text} transition-colors`}>
                                <Volume2 className="w-5 h-5" />
                            </button>
                        </div>
                        <p className={`${theme.text} text-lg leading-relaxed font-medium`}>
                            {node.deep}
                        </p>
                    </div>

                    <div
                        className={`${theme.name === 'blackboard' ? 'bg-blue-900/30 border-blue-500/50' : 'bg-blue-50 border-blue-400'} border-2 border-dashed p-4 flex gap-4 items-start relative z-10 transform -rotate-1 shadow-sm mt-4 rounded-xl`}
                    >
                        <div className="text-blue-500 shrink-0">
                            <Lightbulb className="w-6 h-6 fill-current" />
                        </div>
                        <div>
                            <h4 className="text-blue-500 font-bold text-sm mb-1 uppercase">Memory Hook</h4>
                            <p className={`${theme.text} text-lg font-handwriting italic`}>"{node.hook}"</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- HELPER FOR ANIMATIONS ---
const getAnimClass = (style) => {
    if (style === 'LIQUID') return 'animate-flow-liquid';
    if (style === 'ELECTRIC') return 'animate-flow-electric';
    return 'animate-flow-dash';
};

const getPulseDelay = (i) => `${i * 1.5}s`; // Staggered pulse for step-tracking

const NodeCard = ({ node, index, onClick, isDeepMode, isFlashcard, theme, customStyle = {} }) => {
    const iconKey = node.icon ? node.icon.toLowerCase().trim() : '';
    const LucideIcon = IconMap[iconKey] || IconMap.default; // Fallback to null if not found (will use emoji)

    // Initialize revealed state based on isFlashcard prop
    const [revealed, setRevealed] = useState(!isFlashcard);

    useEffect(() => { setRevealed(!isFlashcard); }, [isFlashcard]);

    return (
        <div
            onClick={(e) => { if (isFlashcard && !revealed) { e.stopPropagation(); setRevealed(true); } else { onClick(node); } }}
            className={`group cursor-pointer p-2 md:p-4 border-2 ${theme.border} ${theme.shadow} hover:shadow-none hover:-translate-y-1 transition-all text-center relative flex flex-col items-center justify-center gap-1 md:gap-2 h-full min-w-[100px] md:min-w-[140px]`}
            style={{
                borderRadius: isDeepMode ? '16px' : organicBorder(),
                backgroundColor: isFlashcard && !revealed ? (theme.name === 'blackboard' ? '#444' : '#f1f5f9') : (theme.name === 'blackboard' ? '#333' : 'white'),
                ...customStyle
            }}
        >
            <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 md:w-8 md:h-8 ${theme.accent} ${theme.name === 'blackboard' ? 'text-black' : 'text-white'} rounded-full flex items-center justify-center text-xs md:text-sm font-black border-2 ${theme.border} z-10 shadow-sm animate-pulse-ordered`} style={{ animationDelay: getPulseDelay(index) }}>
                {index + 1}
            </div>

            {isFlashcard && !revealed ? (
                <div className="flex flex-col items-center animate-in zoom-in">
                    <div className={`${theme.name === 'blackboard' ? 'bg-white/10' : 'bg-slate-200'} p-2 md:p-3 rounded-full mb-1`}>
                        <Quote className={`w-5 h-5 md:w-6 md:h-6 ${theme.subtext}`} />
                    </div>
                    <span className={`text-[10px] md:text-xs font-bold ${theme.subtext} uppercase tracking-widest`}>Tap</span>
                </div>
            ) : (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 w-full relative z-10">
                    <div className={`p-2 rounded-full border border-dashed ${theme.border} inline-flex items-center justify-center mb-1 w-10 h-10 md:w-12 md:h-12 text-xl md:text-2xl ${theme.text}`}>
                        {LucideIcon ? <LucideIcon className="w-5 h-5 md:w-6 md:h-6" /> : (node.emoji || <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6" />)}
                    </div>
                    <h4 className={`font-black ${theme.text} text-xs md:text-sm uppercase leading-tight mb-1 relative inline-block`}>{node.label}</h4>
                    <p className={`text-[10px] md:text-xs ${theme.subtext} font-medium leading-tight px-1 max-h-32 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 ${isDeepMode ? 'text-left' : ''}`}>
                        {isDeepMode ? node.deep : node.quick}
                    </p>
                </div>
            )}
            {!isFlashcard && <button onClick={(e) => { e.stopPropagation(); speak(isDeepMode ? node.deep : node.quick); }} className={`absolute top-2 right-2 ${theme.subtext} hover:${theme.text} transition-colors opacity-0 group-hover:opacity-100`}><Volume2 className="w-3 h-3 md:w-4 md:h-4" /></button>}
        </div>
    );
};

const svgPathStyle = { strokeDasharray: 1000, strokeDashoffset: 1000, animation: 'draw 2.5s ease-out forwards' };

const CycleDiagram = ({ nodes, onNodeClick, isDeepMode, isFlashcard, theme, animationStyle }) => {
    const containerRef = useRef(null);
    const { width } = useContainerDimensions(containerRef);
    const isWide = width > 600;
    const center = { x: Math.max(width / 2, isWide ? 350 : 180), y: isWide ? 350 : 380 }; // Adjusted for mobile center
    const height = isWide ? 700 : 780; // Adjusted for mobile height
    // Dynamic radius expansion
    const expansion = nodes.length > 6 ? (isWide ? 50 : 20) : 0;
    const radiusX = (isWide ? 260 : 120) + expansion;
    const radiusY = (isWide ? 240 : 180) + expansion;

    // Memoize positions to keep them stable (procedural generation)
    const nodePositions = useMemo(() => {
        return nodes.map((_, i) => {
            const angle = (i * 2 * Math.PI) / nodes.length - Math.PI / 2;
            const jitterX = (Math.random() - 0.5) * 20; // Procedural Jitter
            const jitterY = (Math.random() - 0.5) * 20;
            return {
                x: radiusX * Math.cos(angle) + jitterX,
                y: radiusY * Math.sin(angle) + jitterY
            };
        });
    }, [nodes, radiusX, radiusY]);

    return (
        <div ref={containerRef} style={{ height: `${height}px` }} className={`relative w-full overflow-x-auto md:overflow-x-hidden overflow-y-visible select-none ${theme.canvas} rounded-3xl border-2 ${theme.border}`}>
            <div className={`${isWide ? 'w-full' : 'min-w-[360px]'} h-full relative`}>
                <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: theme.grid, backgroundSize: '20px 20px' }}></div>
                <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                    <defs><marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill={theme.stroke} /></marker></defs>
                    {nodes.map((_, i) => {
                        const { x: tx, y: ty } = nodePositions[i] || { x: 0, y: 0 };
                        const nx = (i + 1) % nodes.length;
                        const { x: nx_pos, y: ny_pos } = nodePositions[nx] || { x: 0, y: 0 };

                        const x1 = center.x + tx;
                        const y1 = center.y + ty;
                        const x2 = center.x + nx_pos;
                        const y2 = center.y + ny_pos;

                        // Seeded random path (pseudo-random based on index to be stable)
                        const pathData = getSketchyPath(x1, y1, x2, y2);
                        return <path key={i} d={pathData} fill="none" stroke={theme.stroke} strokeWidth={animationStyle === 'LIQUID' ? "4" : "2.5"} strokeLinecap="round" markerEnd="url(#arrowhead)" style={svgPathStyle} className={getAnimClass(animationStyle)} />;
                    })}
                </svg>
                <div className={`absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center ${theme.canvas} rounded-full w-32 h-32 border-[3px] ${theme.border} shadow-lg z-10`}>
                    <RefreshCw className={`w-8 h-8 ${theme.text} mb-1`} />
                    <span className={`text-[10px] font-black ${theme.text} uppercase tracking-wider`}>Cycle</span>
                </div>
                {nodes.map((node, i) => {
                    const { x: tx, y: ty } = nodePositions[i] || { x: 0, y: 0 };
                    const x = center.x + tx;
                    const y = center.y + ty;
                    return (
                        <div key={i} className="absolute transform -translate-x-1/2 -translate-y-1/2 w-36 md:w-48 z-10" style={{ left: x, top: y }}>
                            <div className="animate-float" style={{ animationDelay: `${i * 0.2}s` }}>
                                <NodeCard node={node} index={i} onClick={onNodeClick} isDeepMode={isDeepMode} isFlashcard={isFlashcard} theme={theme} />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const NetworkDiagram = ({ nodes, title, onNodeClick, isDeepMode, isFlashcard, theme, animationStyle }) => {
    const containerRef = useRef(null);
    const { width } = useContainerDimensions(containerRef);
    const isWide = width > 600;
    const center = { x: width / 2, y: isWide ? 400 : 350 };
    const radiusBase = isWide ? 220 : 130;
    const nodeWidth = isWide ? 'w-48' : 'w-36';

    const nodePositions = useMemo(() => {
        return nodes.map((_, i) => {
            const expansion = nodes.length > 6 ? (isWide ? 40 : 20) : 0;
            const radius = (radiusBase + (i % 2) * (isWide ? 60 : 30)) + expansion;
            const angle = i * (Math.PI * 2 / nodes.length) + (Math.random() * 0.2);
            return {
                x: radius * Math.cos(angle),
                y: radius * Math.sin(angle)
            };
        });
    }, [nodes, isWide, radiusBase]);
    return (
        <div ref={containerRef} style={{ height: isWide ? '800px' : '700px' }} className={`relative w-full overflow-hidden ${theme.canvas} rounded-3xl border-2 ${theme.border}`}>
            <div className="w-full h-full relative">
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                    {nodes.map((_, i) => {
                        const { x: tx, y: ty } = nodePositions[i] || { x: 0, y: 0 };
                        const x = center.x + tx;
                        const y = center.y + ty;
                        const pathData = getSketchyPath(center.x, center.y, x, y);
                        return <path key={i} d={pathData} stroke={theme.stroke} strokeWidth={animationStyle === 'LIQUID' ? "3" : "2"} strokeDasharray="6 6" style={{ ...svgPathStyle, animationDuration: '3s' }} className={getAnimClass(animationStyle)} />;
                    })}
                </svg>
                <div className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10" style={{ left: center.x, top: center.y }}>
                    <div className={`${theme.canvas} px-6 py-4 rounded-full border-4 ${theme.border} shadow-xl flex flex-col items-center justify-center w-40 h-40 text-center animate-pulse`}>
                        <Brain className={`w-8 h-8 ${theme.text} mb-2`} />
                        <span className={`font-black text-xs uppercase tracking-wide leading-tight ${theme.text}`}>{title}</span>
                    </div>
                </div>
                {nodes.map((node, i) => {
                    const { x: tx, y: ty } = nodePositions[i] || { x: 0, y: 0 };
                    const x = center.x + tx;
                    const y = center.y + ty;
                    return (
                        <div key={i} className={`absolute transform -translate-x-1/2 -translate-y-1/2 ${nodeWidth} animate-in zoom-in duration-700`} style={{ left: x, top: y, animationDelay: `${i * 150}ms` }}>
                            <div className="animate-float" style={{ animationDelay: `${i * 0.2}s` }}>
                                <NodeCard node={node} index={i} onClick={onNodeClick} isDeepMode={isDeepMode} isFlashcard={isFlashcard} theme={theme} />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const ConceptMapDiagram = ({ nodes, title, onNodeClick, isDeepMode, isFlashcard, theme, animationStyle }) => {
    const containerRef = useRef(null);
    const { width } = useContainerDimensions(containerRef);
    const isWide = width > 600;
    const expansion = nodes.length > 6 ? 50 : 0;
    const rx = (isWide ? 380 : 220) + expansion; const ry = (isWide ? 280 : 340) + expansion;
    const center = { x: Math.max(width / 2, isWide ? 450 : 300), y: isWide ? 350 : 400 };

    return (
        <div ref={containerRef} style={{ height: isWide ? '600px' : '750px' }} className={`relative w-full overflow-hidden ${theme.canvas} rounded-3xl border-2 ${theme.border}`}>
            <div className="w-full h-full relative">
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                    {nodes.map((_, i) => {
                        const angle = -Math.PI / 2 + ((i) / nodes.length) * 2 * Math.PI;
                        const x = center.x + rx * Math.cos(angle); const y = center.y + ry * Math.sin(angle);
                        const pathData = getSketchyPath(center.x, center.y, x, y);
                        return <path key={i} d={pathData} stroke={theme.stroke} strokeWidth={animationStyle === 'LIQUID' ? "3" : "2.5"} strokeLinecap="round" style={svgPathStyle} className={getAnimClass(animationStyle)} />;
                    })}
                </svg>
                <div className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10" style={{ left: center.x, top: center.y }}>
                    <div className={`${theme.canvas} px-4 py-2 md:px-6 md:py-4 rounded-xl border-4 ${theme.border} shadow-xl flex flex-col items-center transform -rotate-1 max-w-[140px] md:max-w-[220px]`}>
                        <Brain className={`w-4 h-4 md:w-6 md:h-6 ${theme.text} mb-1 md:mb-2`} />
                        <span className={`font-black text-[10px] md:text-xs uppercase tracking-wide truncate text-center w-full ${theme.text}`}>{title}</span>
                    </div>
                </div>
                {nodes.map((node, i) => {
                    const angle = -Math.PI / 2 + ((i) / nodes.length) * 2 * Math.PI;
                    const x = center.x + rx * Math.cos(angle); const y = center.y + ry * Math.sin(angle);
                    return (
                        <div key={i} className="absolute transform -translate-x-1/2 -translate-y-1/2 w-40 md:w-56 animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ left: x, top: y, animationDelay: `${i * 100}ms` }}>
                            <div className="animate-float" style={{ animationDelay: `${i * 0.2}s` }}>
                                <NodeCard node={node} index={i} onClick={onNodeClick} isDeepMode={isDeepMode} isFlashcard={isFlashcard} theme={theme} />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const PyramidDiagram = ({ nodes, onNodeClick, isDeepMode, isFlashcard, theme, animationStyle }) => {
    const reversedNodes = [...nodes].reverse();
    return (
        <div className="w-full max-w-lg mx-auto py-8 px-4 flex flex-col items-center gap-1 relative">
            {reversedNodes.map((node, i) => {
                const widthPercent = 30 + ((i + 1) / nodes.length) * 70;
                return (
                    <div key={i} className="w-full flex justify-center z-10 animate-in slide-in-from-bottom-8 duration-700" style={{ animationDelay: `${i * 100}ms` }}>
                        <div style={{ width: `${widthPercent}%` }}>
                            <NodeCard node={node} index={nodes.length - 1 - i} onClick={onNodeClick} isDeepMode={isDeepMode} isFlashcard={isFlashcard} theme={theme} customStyle={{ borderRadius: '8px', borderBottom: '4px solid rgba(0,0,0,0.2)' }} />
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

const FunnelDiagram = ({ nodes, onNodeClick, isDeepMode, isFlashcard, theme, animationStyle }) => {
    return (
        <div className="w-full max-w-lg mx-auto py-8 px-4 flex flex-col items-center gap-1 relative">
            {nodes.map((node, i) => {
                const widthPercent = 100 - (i * (80 / nodes.length));
                return (
                    <div key={i} className="w-full flex justify-center z-10 animate-in slide-in-from-top-4 duration-700 animate-float" style={{ animationDelay: `${i * 100}ms` }}>
                        <div style={{ width: `${widthPercent}%` }}>
                            <NodeCard node={node} index={i} onClick={onNodeClick} isDeepMode={isDeepMode} isFlashcard={isFlashcard} theme={theme} customStyle={{ borderRadius: '4px', clipPath: 'polygon(2% 0, 98% 0, 95% 100%, 5% 100%)', border: 'none' }} />
                        </div>
                    </div>
                );
            })}
            <div className="w-12 h-12 bg-slate-900 rounded-b-xl mt-1 flex items-center justify-center text-white z-10"><RefreshCw className="w-6 h-6 animate-bounce" /></div>
        </div>
    );
};

const ComparisonDiagram = ({ nodes, title, onNodeClick, isDeepMode, isFlashcard, theme, animationStyle }) => {
    const mid = Math.ceil(nodes.length / 2);
    const leftNodes = nodes.slice(0, mid);
    const rightNodes = nodes.slice(mid);
    return (
        <div className={`relative w-full overflow-hidden ${theme.canvas} rounded-3xl border-2 ${theme.border} p-4 md:p-8 flex flex-col md:flex-row gap-8`}>
            <div className={`absolute left-1/2 top-0 bottom-0 w-0.5 border-r-2 border-dashed ${theme.border} hidden md:block`}></div>
            <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${theme.accent} font-black text-xl p-3 rounded-full border-4 ${theme.name === 'blackboard' ? 'border-zinc-800' : 'border-white'} shadow-xl z-20 hidden md:block`}>VS</div>
            <div className="md:hidden flex justify-center mb-4">
                <div className={`${theme.accent} font-black text-lg p-2 rounded-full border-4 ${theme.name === 'blackboard' ? 'border-zinc-800' : 'border-white'} shadow-lg z-20`}>VS</div>
            </div>
            <div className="flex-1 flex flex-col gap-4 z-10">
                <h4 className={`text-center font-black ${theme.subtext} uppercase tracking-widest mb-2`}>Side A</h4>
                {leftNodes.map((node, i) => <div key={i} className="animate-in slide-in-from-left-4 duration-500 animate-float" style={{ animationDelay: `${i * 100}ms` }}><NodeCard node={node} index={i} onClick={onNodeClick} isDeepMode={isDeepMode} isFlashcard={isFlashcard} theme={theme} /></div>)}
            </div>
            <div className="flex-1 flex flex-col gap-4 mt-4 md:mt-0 z-10">
                <h4 className={`text-center font-black ${theme.subtext} uppercase tracking-widest mb-2`}>Side B</h4>
                {rightNodes.map((node, i) => <div key={i} className="animate-in slide-in-from-right-4 duration-500 animate-float" style={{ animationDelay: `${i * 100}ms` }}><NodeCard node={node} index={mid + i} onClick={onNodeClick} isDeepMode={isDeepMode} isFlashcard={isFlashcard} theme={theme} /></div>)}
            </div>
        </div>
    );
};

const MatrixDiagram = ({ nodes, onNodeClick, isDeepMode, isFlashcard, theme, animationStyle }) => {
    const quadrantNodes = nodes.slice(0, 4);
    return (
        <div className="w-full max-w-2xl mx-auto py-8 px-4 aspect-square flex flex-col relative min-h-[500px]">
            <div className={`absolute inset-4 md:inset-8 border-2 ${theme.border} rounded-3xl overflow-hidden ${theme.canvas} ${theme.shadow}`}>
                <div className={`absolute left-1/2 top-0 bottom-0 w-1 ${theme.name === 'blackboard' ? 'bg-white' : 'bg-slate-900'} -ml-0.5`}></div>
                <div className={`absolute top-1/2 left-0 right-0 h-1 ${theme.name === 'blackboard' ? 'bg-white' : 'bg-slate-900'} -mt-0.5`}></div>
            </div>
            <div className="relative z-10 grid grid-cols-2 grid-rows-2 gap-3 md:gap-8 h-full w-full p-2 md:p-8">
                {quadrantNodes.map((node, i) => (
                    <div key={i} className="flex items-center justify-center p-1 md:p-2 h-full w-full animate-float" style={{ animationDelay: `${i * 0.1}s` }}>
                        <NodeCard node={node} index={i} onClick={onNodeClick} isDeepMode={isDeepMode} isFlashcard={isFlashcard} theme={theme} customStyle={{ width: '100%', height: '100%', minHeight: '120px' }} />
                    </div>
                ))}
            </div>
            <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${theme.name === 'blackboard' ? 'bg-white text-black' : 'bg-slate-900 text-white'} p-2 md:p-3 rounded-xl border-4 ${theme.border} shadow-xl z-20`}>
                <LayoutGrid className="w-5 h-5 md:w-6 md:h-6" />
            </div>
        </div>
    );
};

const TimelineDiagram = ({ nodes, onNodeClick, isDeepMode, isFlashcard, theme, animationStyle }) => {
    return (
        <div className="w-full max-w-xl mx-auto py-8 px-4 relative">
            <div className="relative z-10 max-w-full overflow-x-hidden">
                <div className={`absolute left-4 md:left-8 top-0 bottom-0 w-1 ${theme.name === 'blackboard' ? 'bg-stone-600' : 'bg-slate-900'}   ${theme.border} ${getAnimClass(animationStyle)}`} style={{ backgroundImage: `linear-gradient(to bottom, ${theme.name === 'blackboard' ? '#555' : '#ccc'} 50%, transparent 50%)`, backgroundSize: '4px 20px' }}></div>
                {nodes.map((node, i) => (
                    <div key={i} className="relative pl-12 md:pl-20 mb-6 md:mb-8 last:mb-0 group animate-in slide-in-from-left-8 duration-500 animate-float" style={{ animationDelay: `${i * 150}ms` }}>
                        <div className={`absolute left-0 md:left-[22px] top-6 w-8 h-8 md:w-10 md:h-10 ${theme.canvas} border-[3px] ${theme.border} rounded-full flex items-center justify-center ${theme.shadow} z-10`}>
                            <span className={`text-sm font-black ${theme.text}`}>{i + 1}</span>
                        </div>
                        <NodeCard node={node} index={i} onClick={onNodeClick} isDeepMode={isDeepMode} isFlashcard={isFlashcard} theme={theme} />
                    </div>
                ))}
            </div>
        </div>
    );
};

const QuizSection = ({ questions, theme }) => {
    const [revealed, setRevealed] = useState({});
    if (!questions || questions.length === 0) return null;
    return (
        <div className="mt-12 max-w-3xl mx-auto">
            <div className={`${theme.name === 'blackboard' ? 'bg-[#333]' : 'bg-slate-900'} rounded-xl p-6 md:p-8 text-white relative shadow-2xl overflow-hidden border-b-8 ${theme.name === 'blackboard' ? 'border-[#222]' : 'border-slate-800'}`}>
                <div className="absolute top-0 right-0 p-10 opacity-10 transform rotate-12"><Trophy className="w-32 h-32" /></div>
                <div className="relative z-10">
                    <div className="flex items-center justify-between mb-8 border-b border-white/20 pb-4">
                        <h3 className="flex items-center gap-3 font-black text-2xl uppercase tracking-wider text-yellow-400"><Pencil className="w-6 h-6" /> Quiz Time</h3>
                        <span className={`text-xs font-bold ${theme.name === 'blackboard' ? 'text-black bg-white' : 'text-slate-900 bg-white'} px-3 py-1 rounded shadow-sm`}>{questions.length} Questions</span>
                    </div>
                    <div className="grid gap-4">
                        {questions.map((q, i) => (
                            <div key={i} className={`group ${theme.name === 'blackboard' ? 'bg-[#444]' : 'bg-slate-800'} border-2 border-white/10 rounded-lg overflow-hidden hover:border-yellow-400 transition-colors`}>
                                <div className="p-4 cursor-pointer flex items-center gap-4" onClick={() => setRevealed({ ...revealed, [i]: !revealed[i] })}>
                                    <span className={`w-8 h-8 rounded ${theme.name === 'blackboard' ? 'bg-[#555]' : 'bg-slate-700'} flex items-center justify-center font-black text-sm text-white border border-white/10`}>{i + 1}</span>
                                    <p className="flex-1 font-bold text-slate-200 text-sm">{q.question}</p>
                                    <ChevronRight className={`w-5 h-5 text-slate-500 transition-transform ${revealed[i] ? 'rotate-90 text-yellow-400' : ''}`} />
                                </div>
                                <div className={`${theme.name === 'blackboard' ? 'bg-[#333]' : 'bg-slate-900'} border-t border-white/10 transition-all duration-300 ${revealed[i] ? 'max-h-32 px-14 py-4' : 'max-h-0 py-0'}`}>
                                    <p className="text-green-400 text-sm font-bold flex gap-2"><CheckCircle2 className="w-4 h-4" /> {q.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const StoryBar = ({ story, theme }) => {
    if (!story) return null;
    return (
        <div className="max-w-3xl mx-auto mt-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
            <div className={`${theme.canvas} border-2 ${theme.border} border-dashed rounded-2xl p-6 relative overflow-hidden group hover:shadow-lg transition-all cursor-pointer`} onClick={() => speak(story)}>
                <div className="flex items-start gap-4 relative z-10">
                    <div className={`${theme.name === 'blackboard' ? 'bg-white text-black' : 'bg-slate-900 text-white'} p-3 rounded-full border-2 ${theme.border} shadow-md shrink-0`}>
                        <Sparkles className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div>
                        <h4 className={`font-black ${theme.text} uppercase text-xs tracking-widest mb-2`}>Memory Story Method</h4>
                        <p className={`text-base md:text-lg font-medium ${theme.text} leading-relaxed italic pr-8 md:pr-12`}>"{story}"</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const RelatedTopics = ({ topics, onSelect, theme }) => {
    if (!topics || topics.length === 0) return null;
    return (
        <div className="mt-12 text-center animate-in fade-in duration-1000">
            <p className={`text-xs font-bold uppercase tracking-widest mb-4 ${theme.subtext}`}>Keep Learning</p>
            <div className="flex flex-wrap justify-center gap-3">
                {topics.map((topic, i) => (
                    <button
                        key={i}
                        onClick={() => onSelect(topic)}
                        className={`flex items-center gap-2 ${theme.canvas} border-2 ${theme.border} ${theme.text} hover:scale-105 px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-sm`}
                    >
                        {topic} <ArrowRight className="w-3 h-3" />
                    </button>
                ))}
            </div>
        </div>
    );
};

const ParticleBackground = ({ theme }) => {
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let particles = [];
        let width = window.innerWidth;
        let height = window.innerHeight;

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            particles = [];
            const particleCount = Math.min(Math.floor(width * height / 15000), 100);
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    size: Math.random() * 2 + 1
                });
            }
        };

        const draw = () => {
            // Draw logic
            ctx.clearRect(0, 0, width, height);
            const color = theme.name === 'blackboard' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)';
            const connectColor = theme.name === 'blackboard' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)';

            ctx.fillStyle = color;
            ctx.strokeStyle = connectColor;

            particles.forEach((p, i) => {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 150) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            });

            animationFrameId = requestAnimationFrame(draw);
        };

        window.addEventListener('resize', resize);
        resize();
        draw();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, [theme]);

    return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
};

export default function App() {
    const [concept, setConcept] = useState('');
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [selectedNode, setSelectedNode] = useState(null);
    const [depthMode, setDepthMode] = useState('quick');
    const [isFlashcard, setIsFlashcard] = useState(false);
    const [themeMode, setThemeMode] = useState('notebook');
    const [selectedModel, setSelectedModel] = useState(MODELS[0].id);

    const currentTheme = THEMES[themeMode];

    const handleVisualize = async (topic = concept) => {
        if (!topic.trim()) return;
        setLoading(true);
        setError(null);
        setData(null);
        setConcept(topic);
        setDepthMode('quick');
        setIsFlashcard(false);

        const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY || "";
        const result = await generateExplanation(topic, apiKey, selectedModel);

        if (result && result.nodes) {
            setData(result);
        } else {
            setError(result?.error || "Could not generate diagram. Check your OpenRouter API key or try again.");
        }

        setLoading(false);
    };

    const DiagramRenderer = () => {
        if (!data) return null;
        const { type, nodes, title, animation_style } = data;
        const props = {
            nodes, title, animationStyle: animation_style, onNodeClick: setSelectedNode, isDeepMode: depthMode === 'deep', isFlashcard, theme: currentTheme
        };

        if (type.includes('CYCLE')) return <CycleDiagram {...props} />;
        if (type.includes('COMPARISON')) return <ComparisonDiagram {...props} />;
        if (type.includes('HIERARCHY') || type.includes('STRUCTURE')) return <ConceptMapDiagram {...props} />;
        if (type.includes('PYRAMID')) return <PyramidDiagram {...props} />;
        if (type.includes('FUNNEL')) return <FunnelDiagram {...props} />;
        if (type.includes('MATRIX')) return <MatrixDiagram {...props} />;
        if (type.includes('NETWORK')) return <NetworkDiagram {...props} />;
        return <TimelineDiagram {...props} />;
    };

    return (
        <div className={`min-h-screen ${currentTheme.bg} font-sans selection:bg-yellow-200 selection:text-slate-900 transition-colors duration-500 relative`}>
            <ParticleBackground theme={currentTheme} />
            <header className={`${currentTheme.canvas} sticky top-0 z-40 border-b-2 ${currentTheme.border} shadow-sm transition-colors duration-500`}>
                <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className={`${currentTheme.text === 'text-stone-100' ? 'bg-white text-black' : 'bg-slate-900 text-white'} p-1.5 rounded-md shadow-sm`}>
                            <Layers className="w-4 h-4 md:w-5 md:h-5" />
                        </div>
                        <span className={`font-black text-lg md:text-xl tracking-tight ${currentTheme.text}`}>Concept<span className="text-indigo-500 underline decoration-wavy decoration-2 underline-offset-4">Viz</span></span>
                    </div>
                    <div className="flex items-center gap-1 md:gap-3">
                        <select
                            value={selectedModel}
                            onChange={(e) => setSelectedModel(e.target.value)}
                            className={`text-[10px] md:text-xs font-bold p-1.5 md:p-2 rounded-lg border-2 ${currentTheme.border} ${currentTheme.canvas} ${currentTheme.text} outline-none cursor-pointer hover:bg-black/5 transition-colors max-w-[80px] md:max-w-xs truncate`}
                        >
                            {MODELS.map(m => <option key={m.id} value={m.id}>{m.name.split(' ')[0]}</option>)}
                        </select>
                        <button onClick={() => setThemeMode(prev => prev === 'notebook' ? 'blackboard' : 'notebook')} className={`p-1.5 md:p-2 rounded-full transition-colors ${currentTheme.subtext} hover:${currentTheme.text} hover:bg-black/5`}>
                            {themeMode === 'notebook' ? <Moon className="w-4 h-4 md:w-5 md:h-5" /> : <Sun className="w-4 h-4 md:w-5 md:h-5" />}
                        </button>
                        <button onClick={() => window.print()} className={`hidden md:block p-2 rounded-full transition-colors ${currentTheme.subtext} hover:${currentTheme.text} hover:bg-black/5`} title="Print / Save PDF">
                            <Printer className="w-5 h-5" />
                        </button>
                        <span className={`text-[10px] md:text-sm font-bold ${themeMode === 'blackboard' ? 'text-black bg-yellow-400 border-white' : 'text-slate-900 bg-yellow-300 border-slate-900'} px-2 md:px-4 py-1 md:py-1.5 rounded-full border-2 shadow-sm truncate max-w-[70px] md:max-w-none`}>
                            Yaswanth
                        </span>
                    </div>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-12 pb-32 print:p-0 print:max-w-none">

                <div className={`transition-all duration-700 ease-in-out ${data ? 'mb-12' : 'min-h-[60vh] flex flex-col justify-center items-center text-center'} print:hidden`}>
                    {!data && (
                        <div className="mb-10 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <div className="inline-block bg-green-100 text-green-800 px-4 py-1 rounded-full text-sm font-bold mb-4 border border-green-200 transform -rotate-2">
                                Ultimate Memory Engine 🚀
                            </div>
                            <h1 className={`text-3xl md:text-6xl font-black ${currentTheme.text} mb-4 md:mb-6 tracking-tight leading-tight`}>
                                Learn Anything <br />
                                <span className="bg-yellow-200 text-black px-2 transform rotate-1 inline-block border-2 border-black shadow-sm">Instantly</span>
                            </h1>
                            <p className={`text-lg md:text-xl ${currentTheme.subtext} font-medium`}>
                                Enter a topic. Get a Diagram, a Story, and a Quiz.
                            </p>
                        </div>
                    )}

                    <div className="w-full max-w-2xl relative group z-20">
                        <div className={`relative ${currentTheme.canvas} rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] flex items-center p-2 border-2 ${currentTheme.border} transition-all duration-300`}>
                            <input
                                type="text"
                                value={concept}
                                onChange={(e) => setConcept(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleVisualize(concept)}
                                placeholder="e.g. Photosynthesis, AI, Matrix..."
                                className={`flex-1 bg-transparent border-none focus:ring-0 text-base md:text-lg px-3 md:px-4 py-3 md:py-4 placeholder:text-slate-400 ${currentTheme.text} font-bold`}
                            />
                            <button
                                onClick={() => handleVisualize(concept)}
                                disabled={loading || !concept.trim()}
                                className={`${themeMode === 'blackboard' ? 'bg-white text-black' : 'bg-slate-900 text-white'} px-4 md:px-8 py-2 md:py-3.5 rounded-lg font-bold hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 border-2 border-transparent`}
                            >
                                {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
                                <span>{loading ? '...' : 'Go'}</span>
                            </button>
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="max-w-md mx-auto mt-8 bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 border-2 border-red-100 animate-in fade-in font-bold">
                        <XCircle className="w-5 h-5" /> {error}
                    </div>
                )}

                {data && (
                    <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">

                        {data.visual_metaphor && (
                            <div className="max-w-3xl mx-auto mb-4 animate-in fade-in slide-in-from-top-4 duration-500">
                                <div className={`${currentTheme.canvas} border-2 ${currentTheme.border} p-3 rounded-lg text-center flex items-center justify-center gap-2 shadow-sm`}>
                                    <Brain className={`w-4 h-4 text-indigo-500`} />
                                    <p className={`text-xs font-bold ${currentTheme.subtext} uppercase tracking-wide`}>
                                        Why this shape? <span className={`font-medium normal-case ${currentTheme.text}`}>{data.visual_metaphor}</span>
                                    </p>
                                </div>
                            </div>
                        )}

                        {data.definition && (
                            <div className="max-w-3xl mx-auto mb-10 animate-in fade-in zoom-in-95 duration-500">
                                <div className={`${themeMode === 'blackboard' ? 'bg-[#333]' : 'bg-yellow-100'} border-b-4 border-r-4 ${themeMode === 'blackboard' ? 'border-[#222]' : 'border-yellow-300'} p-6 md:p-8 shadow-sm relative transform -rotate-1`}>
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-white/20 rotate-1 shadow-sm border-l border-r border-white/30 backdrop-blur-sm"></div>

                                    <div className={`flex items-center justify-between mb-4 border-b-2 ${currentTheme.border} pb-2 border-opacity-20`}>
                                        <div className="flex items-center gap-3">
                                            <Highlighter className="w-6 h-6 text-yellow-500" />
                                            <h2 className={`text-xl font-black ${currentTheme.text} uppercase`}>
                                                Quick Definition
                                            </h2>
                                        </div>
                                        <button
                                            onClick={() => speak(data.definition)}
                                            className={`p-2 rounded-full hover:bg-black/10 transition-colors ${currentTheme.text}`}
                                        >
                                            <Volume2 className="w-5 h-5" />
                                        </button>
                                    </div>

                                    <p className={`text-lg md:text-xl ${currentTheme.text} font-medium leading-relaxed font-serif`}>
                                        <span className={`font-black ${themeMode === 'blackboard' ? 'bg-white text-black' : 'bg-slate-900 text-white'} px-1 mr-1`}>{data.title}:</span>
                                        {data.definition}
                                    </p>
                                </div>
                            </div>
                        )}

                        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4 print:hidden">
                            <div className={`inline-flex items-center gap-3 px-5 py-2 ${currentTheme.canvas} rounded-lg text-sm font-black uppercase tracking-widest shadow-sm border-2 ${currentTheme.border}`}>
                                <span className={`w-3 h-3 rounded-full bg-green-500 border-2 ${themeMode === 'blackboard' ? 'border-white' : 'border-slate-900'}`}></span>
                                <span className={currentTheme.subtext}>Mode:</span>
                                <span className={`${currentTheme.text} underline decoration-2 decoration-green-500`}>{data.type}</span>
                            </div>

                            <div className="flex gap-4 w-full md:w-auto justify-center">
                                <button
                                    onClick={() => setIsFlashcard(!isFlashcard)}
                                    className={`flex items-center gap-2 px-4 md:px-6 py-2 rounded-full border-2 font-bold transition-all shadow-sm active:shadow-none active:translate-x-[2px] active:translate-y-[2px] ${isFlashcard ? 'bg-indigo-600 border-indigo-900 text-white' : `${currentTheme.canvas} ${currentTheme.border} ${currentTheme.text}`}`}
                                >
                                    {isFlashcard ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    {isFlashcard ? 'Study' : 'Test'}
                                </button>

                                <div className={`${currentTheme.canvas} p-1 rounded-full border-2 ${currentTheme.border} shadow-sm flex items-center relative w-36 md:w-48`}>
                                    <div
                                        className={`absolute top-1 bottom-1 w-[calc(50%-4px)] ${themeMode === 'blackboard' ? 'bg-white text-black' : 'bg-slate-900 text-white'} rounded-full transition-all duration-300 ease-spring ${depthMode === 'quick' ? 'left-1' : 'left-[calc(50%+2px)]'}`}
                                    />
                                    <button
                                        onClick={() => setDepthMode('quick')}
                                        className={`flex-1 relative z-10 py-1 md:py-1.5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-wide transition-colors ${depthMode === 'quick' ? (themeMode === 'blackboard' ? 'text-black' : 'text-white') : currentTheme.subtext}`}
                                    >
                                        ⚡ Fast
                                    </button>
                                    <button
                                        onClick={() => setDepthMode('deep')}
                                        className={`flex-1 relative z-10 py-1 md:py-1.5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-wide transition-colors flex items-center justify-center gap-1 md:gap-2 ${depthMode === 'deep' ? (themeMode === 'blackboard' ? 'text-black' : 'text-white') : currentTheme.subtext}`}
                                    >
                                        Deep
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="relative mb-8">
                            <DiagramRenderer />

                            <div className={`absolute -bottom-6 right-0 flex items-center gap-2 text-xs md:text-sm font-bold ${currentTheme.subtext} animate-bounce print:hidden`}>
                                <Pencil className="w-4 h-4" /> {isFlashcard ? 'Tap to reveal answer' : 'Tap nodes to open detailed notes'}
                            </div>
                        </div>

                        <StoryBar story={data.memory_story} theme={currentTheme} />

                        <QuizSection questions={data.quiz} theme={currentTheme} />

                        <RelatedTopics topics={data.related_topics} onSelect={handleVisualize} theme={currentTheme} />

                        <div className="mt-20 text-center print:hidden">
                            <button onClick={() => { setData(null); setConcept(''); }} className={`${currentTheme.canvas} border-2 ${currentTheme.border} hover:${currentTheme.text} ${currentTheme.subtext} font-bold text-sm flex items-center gap-2 mx-auto transition-all px-6 py-3 rounded-xl hover:shadow-lg`}>
                                <RefreshCw className="w-4 h-4" /> Draw New Diagram
                            </button>
                        </div>
                    </div>
                )}

            </main>

            {selectedNode && (
                <DetailModal node={selectedNode} onClose={() => setSelectedNode(null)} theme={currentTheme} />
            )}

        </div>
    );
}
