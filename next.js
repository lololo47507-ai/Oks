cat > package.json <<'EOF'
{
  "name": "designer-site",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint || echo 'lint skipped'"
  },
  "dependencies": {
    "@react-three/drei": "^9.97.0",
    "@react-three/fiber": "^8.15.14",
    "framer-motion": "^11.0.0",
    "next": "^14.2.4",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "three": "^0.160.0"
  }
}
EOF

cat > next.config.js <<'EOF'
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'drive.google.com' }
    ]
  }
};
module.exports = nextConfig;
EOF

mkdir -p app components components/i18n data app/api/contact public/sfx

cat > app/globals.css <<'EOF'
:root {
  --bg: #ffffff;
  --text: #0f0f12;
  --card: rgba(255,255,255,0.6);
  --border: rgba(0,0,0,0.08);
  --accent1: #A100FF;
  --accent2: #FF007A;
  --accent3: #00F0FF;
}
:root[data-theme="dark"] {
  --bg: #0b0b12;
  --text: #f5f6fa;
  --card: rgba(16,16,24,0.5);
  --border: rgba(255,255,255,0.08);
}
* { box-sizing: border-box; }
html, body { padding: 0; margin: 0; background: var(--bg); color: var(--text); font-family: Inter, system-ui, Arial, sans-serif; }
.gradient-bg {
  position: fixed; inset: 0; z-index: -1;
  background: radial-gradient(1000px 600px at 20% 20%, var(--accent1) 0%, transparent 60%),
              radial-gradient(800px 500px at 80% 30%, var(--accent2) 0%, transparent 60%),
              radial-gradient(900px 700px at 50% 80%, var(--accent3) 0%, transparent 60%);
  filter: saturate(1.2) brightness(1);
  animation: hue 20s linear infinite;
}
@keyframes hue { 0%{ filter:hue-rotate(0deg)} 100%{ filter:hue-rotate(360deg)} }
.container { max-width: 1200px; margin: 0 auto; padding: 24px; }
.section { margin: 64px 0; }
.card {
  backdrop-filter: blur(12px);
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 24px;
  transition: transform .25s ease, box-shadow .25s ease;
}
.card:hover { transform: translateY(-4px); box-shadow: 0 10px 40px rgba(161,0,255,0.25); }
.btn {
  display:inline-flex; align-items:center; gap:10px;
  padding: 12px 18px; border-radius: 12px; border:1px solid var(--border);
  background: linear-gradient(135deg, var(--accent1), var(--accent2));
  color: white; cursor: pointer; text-decoration: none; font-weight: 600;
  box-shadow: 0 6px 20px rgba(161,0,255,.25);
}
.grid { display: grid; gap: 16px; }
.grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
@media (max-width: 900px) { .grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); } .grid-3 { grid-template-columns: 1fr 1fr;} }
@media (max-width: 600px) { .grid-4, .grid-3, .grid-2 { grid-template-columns: 1fr;} }
h1, h2 { font-family: "Playfair Display", serif; margin: 0 0 16px; }
.small { opacity: .75; font-size: 14px; }
.input, .textarea { width:100%; padding:12px 14px; border-radius:12px; border:1px solid var(--border); background: rgba(255,255,255,.5); }
:root[data-theme="dark"] .input, :root[data-theme="dark"] .textarea { background: rgba(0,0,0,.2); color: var(--text); }
.row { display:flex; gap: 12px; flex-wrap: wrap; }
label { font-size: 14px; display:block; margin: 10px 0 6px; }
EOF

cat > app/layout.tsx <<'EOF'
import './globals.css';
import { ThemeProvider } from '../components/ThemeProvider';
import { LangProvider } from '../components/i18n/LangProvider';

export const metadata = {
  title: 'Дизайн для маркетплейсов — Портфолио и услуги',
  description: 'Дизайн карточек, инфографика, брендинг, лендинги. RU/EN. Интерактивная 3D сцена и мини-игра.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body>
        <div className="gradient-bg" />
        <ThemeProvider>
          <LangProvider>
            {children}
          </LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
EOF

cat > app/page.tsx <<'EOF'
'use client';
import { useLang } from '../components/i18n/LangProvider';
import ThemeToggle from '../components/ThemeToggle';
import LangToggle from '../components/i18n/LangToggle';
import Hero3D from '../components/Hero3D';
import Portfolio from '../components/Portfolio';
import Services from '../components/Services';
import Pricing from '../components/Pricing';
import Socials from '../components/Socials';
import Reviews from '../components/Reviews';
import ContactForm from '../components/ContactForm';
import GameMillion from '../components/GameMillion';

export default function Home() {
  const { t } = useLang();
  return (
    <main className="container">
      <div className="row" style={{justifyContent:'space-between', alignItems:'center', marginTop: 8}}>
        <div style={{fontWeight:700}}>{t('brand')}</div>
        <div className="row">
          <LangToggle />
          <ThemeToggle />
        </div>
      </div>

      <section className="section">
        <div className="card" style={{overflow:'hidden'}}>
          <div className="row" style={{alignItems:'center'}}>
            <div style={{flex:1, minWidth: 280, paddingRight: 16}}>
              <h1>{t('hero.title')}</h1>
              <p className="small">{t('hero.subtitle')}</p>
              <div className="row" style={{marginTop:16}}>
                <a className="btn" href="#contact">{t('cta.start')}</a>
                <a className="btn" href="#game" style={{background:'linear-gradient(135deg, var(--accent2), var(--accent3))'}}>{t('cta.play')}</a>
              </div>
            </div>
            <div style={{flex:1, minHeight: 360}}>
              <Hero3D />
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="section">
        <h2>{t('sections.portfolio')}</h2>
        <Portfolio />
      </section>

      <section id="services" className="section">
        <h2>{t('sections.services')}</h2>
        <Services />
      </section>

      <section id="pricing" className="section">
        <h2>{t('sections.pricing')}</h2>
        <Pricing />
      </section>

      <section id="socials" className="section">
        <h2>{t('sections.socials')}</h2>
        <Socials />
      </section>

      <section id="reviews" className="section">
        <h2>{t('sections.reviews')}</h2>
        <Reviews />
      </section>

      <section id="game" className="section">
        <h2>{t('sections.game')}</h2>
        <div className="card"><GameMillion /></div>
      </section>

      <section id="contact" className="section">
        <h2>{t('sections.contact')}</h2>
        <ContactForm />
      </section>
    </main>
  );
}
EOF

mkdir -p app/api/contact
cat > app/api/contact/route.ts <<'EOF'
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, phone, email, msg } = body || {};
  if(!name || !phone || !email || !msg) return NextResponse.json({ok:false}, {status:400});

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if(!token || !chatId) return NextResponse.json({ok:false, error:'No telegram env'}, {status:500});

  const text = `
🆕 Новая заявка с сайта
👤 Имя: ${name}
📞 Телефон: ${phone}
✉️ Email: ${email}
📝 Задача: ${msg}
  `.trim();

  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  const res = await fetch(url, {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ chat_id: chatId, text, parse_mode:'HTML' })
  });

  if(!res.ok) return NextResponse.json({ok:false}, {status:500});
  return NextResponse.json({ok:true});
}
EOF

cat > components/ThemeProvider.tsx <<'EOF'
'use client';
import { createContext, useContext, useEffect, useState } from 'react';

const ThemeCtx = createContext({theme:'light', toggle:()=>{} as any});
export function ThemeProvider({children}:{children:React.ReactNode}){
  const [theme,setTheme]=useState<'light'|'dark'>('dark');
  useEffect(()=>{ const s=localStorage.getItem('theme') as any; if(s) setTheme(s); },[]);
  useEffect(()=>{ document.documentElement.setAttribute('data-theme', theme); localStorage.setItem('theme', theme); },[theme]);
  return <ThemeCtx.Provider value={{theme, toggle:()=>setTheme(p=>p==='dark'?'light':'dark')}}>{children}</ThemeCtx.Provider>
}
export const useTheme=()=>useContext(ThemeCtx);
EOF

cat > components/ThemeToggle.tsx <<'EOF'
'use client';
import { useTheme } from './ThemeProvider';
export default function ThemeToggle(){
  const { theme, toggle } = useTheme();
  return <button className="btn" onClick={toggle}>{theme==='dark'?'Light':'Dark'}</button>
}
EOF

mkdir -p components/i18n
cat > components/i18n/LangProvider.tsx <<'EOF'
'use client';
import { createContext, useContext, useMemo, useState } from 'react';
import { ru, en } from './dict';

type Lang = 'ru'|'en';
const Ctx = createContext({ lang: 'ru' as Lang, setLang: (l:Lang)=>{}, t: (k:string)=>k });

export function LangProvider({children}:{children:React.ReactNode}){
  const [lang,setLang]=useState<Lang>('ru');
  const dict = lang==='ru'?ru:en;
  const t = (k:string)=> dict[k] ?? k;
  const value = useMemo(()=>({lang, setLang, t}),[lang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
export const useLang=()=>useContext(Ctx);
EOF

cat > components/i18n/LangToggle.tsx <<'EOF'
'use client';
import { useLang } from './LangProvider';
export default function LangToggle(){
  const { lang, setLang } = useLang();
  return <button className="btn" onClick={()=>setLang(lang==='ru'?'en':'ru')}>{lang.toUpperCase()}</button>
}
EOF

cat > components/i18n/dict.ts <<'EOF'
export const ru = {
  brand: 'Оксана — Дизайн для маркетплейсов и веба',
  'hero.title': 'Делаю продающий дизайн: карточки, инфографика, лендинги',
  'hero.subtitle': '3D, сильные визуалы и акцент на конверсию. Мини‑игра внутри — проверьте свои знания!',
  'cta.start': 'Оставить заявку',
  'cta.play': 'Сыграть в игру',
  'sections.portfolio': 'Портфолио',
  'sections.pricing': 'Прайс',
  'sections.services': 'Услуги',
  'sections.socials': 'Соцсети',
  'sections.contact': 'Заявка на связь',
  'sections.reviews': 'Отзывы',
  'sections.game': 'Мини‑игра “Маркетплейс‑Миллион”',
  'form.name':'Имя', 'form.phone':'Телефон', 'form.email':'Почта', 'form.msg':'Коротко о задаче', 'form.agree':'Согласен на обработку данных', 'form.send':'Отправить',
  'form.ok':'Заявка отправлена! Я свяжусь с вами в Telegram.',
  'form.err':'Не удалось отправить. Попробуйте позже.',
};
export const en = {
  brand: 'Oksana — Marketplace & Web Design',
  'hero.title': 'Selling design: product cards, infographics, landing pages',
  'hero.subtitle': '3D, strong visuals and focus on conversion. Mini‑game inside!',
  'cta.start': 'Send request',
  'cta.play': 'Play the game',
  'sections.portfolio': 'Portfolio',
  'sections.pricing': 'Pricing',
  'sections.services': 'Services',
  'sections.socials': 'Socials',
  'sections.contact': 'Contact request',
  'sections.reviews': 'Reviews',
  'sections.game': 'Mini‑game “Marketplace Million”',
  'form.name':'Name', 'form.phone':'Phone', 'form.email':'Email', 'form.msg':'Brief about the task', 'form.agree':'I agree to data processing', 'form.send':'Send',
  'form.ok':'Request sent! I will contact you on Telegram.',
  'form.err':'Failed to send. Try later.',
};
EOF

cat > components/Hero3D.tsx <<'EOF'
'use client';
import { Canvas } from '@react-three/fiber';
import { Float, Environment, Html } from '@react-three/drei';
import * as THREE from 'three';
import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';

function BoxBag() {
  const ref = useRef<THREE.Mesh>(null);
  const [hover, setHover] = useState(false);
  useFrame((_, d)=> {
    if(!ref.current) return;
    ref.current.rotation.y += 0.3 * d;
  });
  return (
    <group>
      <mesh ref={ref} onPointerOver={()=>setHover(true)} onPointerOut={()=>setHover(false)}>
        <boxGeometry args={[1.4,1.8,0.6]} />
        <meshStandardMaterial color={hover?'#FF3EB5':'#7E2EFF'} metalness={0.3} roughness={0.2} />
      </mesh>
      <mesh position={[-0.5,1.2,0]}>
        <torusGeometry args={[0.35,0.03,16,64,Math.PI]} />
        <meshStandardMaterial color="#ffffff" emissive={hover?'#FF3EB5':'#000'} emissiveIntensity={hover?1.2:0} />
      </mesh>
      <mesh position={[0.5,1.2,0]} rotation={[0,Math.PI,0]}>
        <torusGeometry args={[0.35,0.03,16,64,Math.PI]} />
        <meshStandardMaterial color="#ffffff" emissive={hover?'#00F0FF':'#000'} emissiveIntensity={hover?1.2:0} />
      </mesh>
    </group>
  );
}

export default function Hero3D(){
  return (
    <Canvas camera={{position:[2.3,1.8,3.2], fov:40}}>
      <color attach="background" args={['transparent']} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[5,5,5]} intensity={1.2} />
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.8}>
        <BoxBag />
      </Float>
      <Environment preset="city" />
      <Html center distanceFactor={8}>
        <div style={{pointerEvents:'none', color:'white', textShadow:'0 0 20px rgba(161,0,255,.8)'}}>3D</div>
      </Html>
    </Canvas>
  );
}
EOF

cat > components/Portfolio.tsx <<'EOF'
'use client';
import Image from 'next/image';
import { DRIVE_IDS, driveThumb, driveSrc } from '../data/portfolio';
import { motion } from 'framer-motion';

export default function Portfolio(){
  return (
    <div className="grid grid-3">
      {DRIVE_IDS.map((id)=>(
        <a key={id} className="card" href={driveSrc(id)} target="_blank" rel="noreferrer">
          <motion.div whileHover={{scale:1.02, boxShadow:'0 12px 40px rgba(255,0,122,.25)'}} transition={{type:'spring', stiffness:200}}>
            <Image alt="work" src={driveThumb(id)} width={600} height={400} style={{width:'100%', height:'auto', borderRadius:12}} />
          </motion.div>
        </a>
      ))}
    </div>
  );
}
EOF

cat > components/Services.tsx <<'EOF'
'use client';
import { useLang } from './i18n/LangProvider';
const ru = [
  'Дизайн карточек и инфографики для маркетплейсов',
  'Брендинг: логотип, палитра, гайдлайн',
  'Дизайн лендингов/сайтов',
  'Баннеры и креативы для рекламы/SMM',
  '3D‑рендеры товара',
  'Упаковка и этикетки',
  'Фото‑ретушь и цветокоррекция',
  'Аудит карточек и витрин'
];
const en = [
  'Marketplace product cards & infographics',
  'Branding: logo, palette, guideline',
  'Landing page / website design',
  'Ads & social media creatives',
  '3D product renders',
  'Packaging & labels',
  'Photo retouch & color grading',
  'Storefront and listings audit'
];

export default function Services(){
  const { lang } = useLang();
  const list = lang==='ru'?ru:en;
  return (
    <div className="grid grid-2">
      {list.map((s,i)=>(
        <div key={i} className="card" style={{minHeight:100, display:'flex', alignItems:'center', justifyContent:'space-between', gap:12}}>
          <div>{s}</div>
          <span className="btn" style={{padding:'8px 12px'}}>→</span>
        </div>
      ))}
    </div>
  );
}
EOF

cat > components/Pricing.tsx <<'EOF'
'use client';
import { useLang } from './i18n/LangProvider';

const data = {
  ru: [
    { name:'Start', price:'9 900₽', feats:['1 карточка товара','3 инфо‑слайда','Базовая ретушь','Срок 2–3 дня'] },
    { name:'Growth', price:'19 900₽', feats:['1 карточка + до 6 слайдов','Иконки и УТП','Моб. адаптив','Срок 3–5 дней'] },
    { name:'Pro', price:'39 900₽', feats:['2 карточки + до 12 слайдов','A/B варианты главного','Пакет баннеров','Срок 5–7 дней'] },
    { name:'Brand+', price:'от 59 900₽', feats:['Мини‑брендбук','Оформление витрины/лендинга','Консультация','Инд. смета'] },
  ],
  en: [
    { name:'Start', price:'9,900₽', feats:['1 product card','3 info slides','Basic retouch','2–3 days'] },
    { name:'Growth', price:'19,900₽', feats:['1 card + up to 6 slides','Icons & USP','Mobile-ready','3–5 days'] },
    { name:'Pro', price:'39,900₽', feats:['2 cards + up to 12 slides','A/B main image','Banners pack','5–7 days'] },
    { name:'Brand+', price:'from 59,900₽', feats:['Mini brandbook','Storefront/landing setup','Consulting','Custom quote'] },
  ]
};

export default function Pricing(){
  const { lang } = useLang();
  return (
    <div className="grid grid-4">
      {data[lang].map(p=>(
        <div key={p.name} className="card">
          <h3 style={{margin:'0 0 8px'}}>{p.name}</h3>
          <div style={{fontSize:22, fontWeight:700, marginBottom:12}}>{p.price}</div>
          <ul style={{paddingLeft:18, margin:'0 0 16px'}}>
            {p.feats.map(f=><li key={f} style={{marginBottom:6}}>{f}</li>)}
          </ul>
          <a className="btn" href="#contact">{lang==='ru'?'Выбрать':'Choose'}</a>
        </div>
      ))}
    </div>
  );
}
EOF

cat > components/Socials.tsx <<'EOF'
export default function Socials(){
  return (
    <div className="grid grid-3">
      <a className="card" href="https://wa.me/79534592324" target="_blank" rel="noreferrer">WhatsApp: +7 953 459 23 24</a>
      <a className="card" href="https://t.me/ssyness" target="_blank" rel="noreferrer">Telegram: @ssyness</a>
      <a className="card" href="mailto:oksanakitaeva33954@gmail.com">Email: oksanakitaeva33954@gmail.com</a>
    </div>
  );
}
EOF

cat > components/Reviews.tsx <<'EOF'
export default function Reviews(){
  const items = [
    { name:'Анна', text:'Супер визуалы, CTR вырос заметно. Рекомендую!' },
    { name:'Игорь', text:'Быстро, аккуратно, в точности по ТЗ. Игру оценили всей командой.' },
    { name:'Мария', text:'Обновили карточки и баннеры — продажи пошли вверх.' },
  ];
  return (
    <div className="grid grid-3">
      {items.map((r,i)=>(
        <div key={i} className="card">
          <div style={{fontWeight:700, marginBottom:8}}>{r.name}</div>
          <div>{r.text}</div>
        </div>
      ))}
    </div>
  );
}
EOF

cat > components/ContactForm.tsx <<'EOF'
'use client';
import { useState } from 'react';
import { useLang } from './i18n/LangProvider';

export default function ContactForm(){
  const { t } = useLang();
  const [form, setForm]=useState({name:'', phone:'', email:'', msg:'', agree:false});
  const [status, setStatus]=useState<'idle'|'ok'|'err'|'loading'>('idle');

  const submit = async (e:React.FormEvent)=>{
    e.preventDefault();
    if(!form.agree) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/contact',{method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(form)});
      if(res.ok) setStatus('ok'); else setStatus('err');
    } catch { setStatus('err'); }
  };

  return (
    <form className="card" onSubmit={submit}>
      <div className="row">
        <div style={{flex:1}}>
          <label>{t('form.name')}</label>
          <input className="input" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
        </div>
        <div style={{flex:1}}>
          <label>{t('form.phone')}</label>
          <input className="input" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} required />
        </div>
      </div>
      <label>{t('form.email')}</label>
      <input className="input" type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
      <label>{t('form.msg')}</label>
      <textarea className="textarea" rows={4} value={form.msg} onChange={e=>setForm({...form, msg:e.target.value})} required />
      <label style={{display:'flex', alignItems:'center', gap:8}}>
        <input type="checkbox" checked={form.agree} onChange={e=>setForm({...form, agree:e.target.checked})} />
        {t('form.agree')}
      </label>
      <div className="row" style={{marginTop:12}}>
        <button className="btn" type="submit" disabled={status==='loading'}>{t('form.send')}</button>
        {status==='ok' && <div style={{color:'limegreen'}}>{t('form.ok')}</div>}
        {status==='err' && <div style={{color:'tomato'}}>{t('form.err')}</div>}
      </div>
      <div className="small" style={{marginTop:8}}>Заявки улетают в Telegram: @ssyness</div>
    </form>
  );
}
EOF

cat > components/GameMillion.tsx <<'EOF'
'use client';
import { useEffect, useMemo, useState } from 'react';
import { useLang } from './i18n/LangProvider';
import { QUESTIONS_RU, QUESTIONS_EN, Ladder } from '../data/questions';

type Q = { q:string, answers:string[], correct:number };

export default function GameMillion(){
  const { lang } = useLang();
  const qs:Q[] = lang==='ru'?QUESTIONS_RU:QUESTIONS_EN;
  const ladder = Ladder;
  const [index, setIndex] = useState(0);
  const [locked, setLocked] = useState(false);
  const [choice, setChoice] = useState<number|null>(null);
  const [lifelines, setLifelines] = useState({fifty:true, audience:true, swap:true});
  const [hidden, setHidden] = useState<number[]>([]);

  useEffect(()=>{ setHidden([]); setChoice(null); setLocked(false); },[index, lang]);

  const current = qs[index];
  const safeLevel = useMemo(()=> index>=10?10: index>=5?5:0, [index]); // несгораемые 5,10

  const select = (i:number)=>{
    if(locked) return;
    setChoice(i);
    setLocked(true);
    setTimeout(()=>{
      const ok = i===current.correct;
      if(ok){
        if(index===qs.length-1){ alert(lang==='ru'?'Вы победили!':'You won!'); return; }
        setIndex(index+1);
      } else {
        alert(lang==='ru'
          ? `Неверно. Ваш приз: ${ladder[safeLevel]}`
          : `Wrong. Your prize: ${ladder[safeLevel]}`);
        setIndex(0);
      }
      setLocked(false); setChoice(null); setHidden([]);
    }, 1200);
  };

  const fifty = ()=>{
    if(!lifelines.fifty) return;
    const wrongs = [0,1,2,3].filter(i=>i!==current.correct);
    const toHide: number[] = [];
    while(toHide.length<2){
      const r = wrongs[Math.floor(Math.random()*wrongs.length)];
      if(!toHide.includes(r)) toHide.push(r);
    }
    setHidden(toHide);
    setLifelines({...lifelines, fifty:false});
  };

  const audience = ()=>{
    if(!lifelines.audience) return;
    alert(lang==='ru'?'Подсказка аудитории: большинство за вариант, близкий к правильному.':'Audience: most picked the answer close to the correct one.');
    setLifelines({...lifelines, audience:false});
  };

  const swap = ()=>{
    if(!lifelines.swap) return;
    if(index < qs.length-1){
      setIndex(index+1);
      setLifelines({...lifelines, swap:false});
    }
  };

  return (
    <div>
      <div className="row" style={{justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
        <div style={{fontWeight:700}}>Q{index+1}/15</div>
        <div className="row">
          <button className="btn" onClick={fifty} disabled={!lifelines.fifty}>50:50</button>
          <button className="btn" onClick={audience} disabled={!lifelines.audience}>👥</button>
          <button className="btn" onClick={swap} disabled={!lifelines.swap}>⟳</button>
        </div>
      </div>
      <div className="card" style={{marginBottom:12, background:'linear-gradient(135deg, rgba(161,0,255,.2), rgba(255,0,122,.2))'}}>
        {current.q}
      </div>
      <div className="grid grid-2">
        {current.answers.map((a, i)=>(
          <button key={i}
            className="card"
            onClick={()=>select(i)}
            disabled={hidden.includes(i)}
            style={{
              cursor: hidden.includes(i)?'not-allowed':'pointer',
              border: (choice===i? '2px solid #FF007A':'1px solid var(--border)'),
              background: hidden.includes(i)?'rgba(128,128,128,.15)':undefined
            }}>
            <b>{String.fromCharCode(65+i)}.</b> {a}
          </button>
        ))}
      </div>
      <div className="small" style={{marginTop:10}}>
        Приз: {ladder[index]}
      </div>
    </div>
  );
}
EOF

cat > data/portfolio.ts <<'EOF'
export const DRIVE_IDS = [
  '1eWYFazSQkPlXNFz50TITcOpL8NfkVRVG',
  '19U1Q6C-tNcXCbLkX5ZzsKz_01Snp2_i6',
  '1wjUDAN5sQjM03fcXVb2KSALwd4K4MtxL',
  '1M-JvrBFzCmeiXss7uEpbiJ-ft8ob8UYj',
  '1L9J_LMN1ZBBTJf1SkTspAa_xQlbAkbhC',
  '1-7gaSYrEuaaCV70E1PVpCR9j8_iEp4Pv',
  '14zQqEZTdnAIwVHuFTli2nLWDynwKIWF5',
  '1b2OOPn1exTBfAiZRALd92KNM2Ha97338',
  '1TuS7HISdK6U7JzMk0biGwvMwbexZqGqW',
  '1MeAnIpojopGhjSe4u1IiW19QbDGaQLr8',
  '1oA4MCbX7OMUPkK1_ePUCId9yzZ9nyHS2',
  '1Q64nU6Gg3ne2d2IfGGH9_tP1pXPaQn5S',
  '1qldLbV7eazTogztnZB4mypKcDRqKkVX3',
  '1vu1lTUvobGzQfVL2sk-sHNDwEQ0TwABl',
  '1-GpYN1LFu6eAXlnp-Wnn6QIm1a58Ybff',
  '1xFzfVpQr-15v-9So4QD33N_UhaBEMr0Z',
  '14fDY9Xk2jIpOiLttPeFyevXglS9fL4-I'
];
export const driveThumb = (id:string)=> `https://drive.google.com/thumbnail?id=${id}&sz=w1200`;
export const driveSrc = (id:string)=> `https://drive.google.com/uc?export=view&id=${id}`;
EOF

cat > data/questions.ts <<'EOF'
export const Ladder = [
  '0', '1 000', '2 000', '3 000', '5 000',
  '10 000', '20 000', '40 000', '80 000', '160 000',
  '320 000', '640 000', '1 250 000', '2 500 000', '5 000 000'
];

export const QUESTIONS_RU = [
  { q:'Главное изображение товара — что чаще повышает конверсию?', answers:['Белый фон без текста','Градиентный фон с паттерном','Фон с интерьером','Много текста на баннере'], correct:0 },
  { q:'Сколько инфографических слайдов достаточно, чтобы не перегрузить?', answers:['2–3','4–5','8–10','12+'], correct:1 },
  { q:'Минимальный размер шрифта на слайдах для мобайла (читаемо)?', answers:['10 px','12 px','14 px','18 px'], correct:2 },
  { q:'Лучшая первая плашка инфографики:', answers:['Лонгрид о бренде','УТП + ключевая выгода','Инструкции по уходу','Таблица размеров'], correct:1 },
  { q:'Для сложного товара выбрать:', answers:['Только 3D‑рендер','Только живые фото','3D + живые фото в серии','Иконки без фото'], correct:2 },
  { q:'Контраст текста к фону по WCAG AA (обычный текст):', answers:['2.5:1','3:1','4.5:1','7:1'], correct:2 },
  { q:'Где размещать бейдж “хит/новинка”?', answers:['В центре','В верхнем углу','Внизу по центру','Поверх товара'], correct:1 },
  { q:'Что повышает CTR баннера категории?', answers:['Абстрактный арт','Ясный оффер + цифры выгоды','Длинный текст','Сложный фон'], correct:1 },
  { q:'Цветовые варианты товара в карточке:', answers:['Отдельные карточки без связки','Одна карточка с выбором цвета','Все цвета в одной картинке','Только текстом'], correct:1 },
  { q:'На первых 3 слайдах важнее:', answers:['Тех. детали без визуала','Визуальные выгоды/решение боли','История бренда','Отзывы мелким текстом'], correct:1 },
  { q:'Одежда: лучший ракурс главного фото:', answers:['Лежа, сверху','На модели фронтальный/¾','На вешалке','Крупный план шва'], correct:1 },
  { q:'Безопасная зона вокруг текста на мобайл:', answers:['4–8 px','12–16 px','24–32 px','Не важно'], correct:1 },
  { q:'“До/после” лучше делать:', answers:['Разные ракурсы','Один ракурс, одинаковый свет','Коллаж из 5 фото','Только текст'], correct:1 },
  { q:'Как отмечать комплектацию (набор)?', answers:['Списком в описании','Иконки с подписями на плашке','На главном фото мелко','Не отмечать'], correct:1 },
  { q:'Соц‑доказательство в карточке товара:', answers:['Длинная история','UGC/отзывы + фото покупателей','Только таблицы','Водяные знаки'], correct:1 },
];

export const QUESTIONS_EN = [
  { q:'Main product image — what typically boosts conversion?', answers:['White background, no text','Gradient pattern background','Interior background','Text-heavy banner'], correct:0 },
  { q:'How many infographic slides are enough without overload?', answers:['2–3','4–5','8–10','12+'], correct:1 },
  { q:'Minimum font size on slides for mobile readability?', answers:['10 px','12 px','14 px','18 px'], correct:2 },
  { q:'Best first slide content:', answers:['Brand longread','USP + key benefit','Care instructions','Size table'], correct:1 },
  { q:'For complex products choose:', answers:['Only 3D renders','Only live photos','3D + live photos series','Icons only'], correct:2 },
  { q:'Text-to-background contrast for WCAG AA (normal text):', answers:['2.5:1','3:1','4.5:1','7:1'], correct:2 },
  { q:'Where to place “bestseller/new” badge?', answers:['Center','Top corner','Bottom center','Over the product'], correct:1 },
  { q:'What increases category banner CTR?', answers:['Abstract art','Clear offer + numeric benefit','Long text','Complex background'], correct:1 },
  { q:'Color variants in a product card:', answers:['Separate cards unlinked','One card with clear color picker','All colors in one image','Text only'], correct:1 },
  { q:'What matters on the first 3 slides?', answers:['Technical details only','Visual benefits / pain solving','Brand story','Tiny-text reviews'], correct:1 },
  { q:'Clothing: best main photo angle:', answers:['Flat lay','On model, frontal/¾','On hanger','Seam close-up'], correct:1 },
  { q:'Safe padding around text for mobile:', answers:['4–8 px','12–16 px','24–32 px','Doesn’t matter'], correct:1 },
  { q:'Best “before/after” composition:', answers:['Different angles','Same angle & lighting','Collage of 5 photos','Text only'], correct:1 },
  { q:'How to show bundle contents?', answers:['List in description','Icons with captions on slide','Tiny on main image','Don’t show'], correct:1 },
  { q:'Social proof to add:', answers:['Long story','UGC/reviews + customer photos','Spec tables only','Watermarks'], correct:1 },
];
EOF

cat > .gitignore <<'EOF'
