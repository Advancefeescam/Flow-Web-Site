import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Github, Moon, Sun, Copy, Check } from 'lucide-react'
import { MotionConfig } from 'framer-motion'
import { Hero } from '@/components/sections/Hero'
import { Features } from '@/components/sections/Features'
import { NeuroEngine } from '@/components/sections/NeuroEngine'
import { Section } from '@/components/layout/Section'
import { FadeIn } from '@/components/ui/TextReveal'
import { Button } from '@/components/ui/Button'

const repo = 'https://github.com/Advancefeescam/Flow-Web'
const docs = repo + '/blob/feat/web-runtime/docs/WEB.md'
const command = 'git clone --branch feat/web-runtime ' + repo + '.git\ncd Flow-Web\nexport FLOW_WEB_ORIGIN=http://127.0.0.1:8780\nread -r -s -p "Password (16+ characters): " FLOW_WEB_PASSWORD; echo\nexport FLOW_WEB_PASSWORD\ndocker compose -f compose.web.yml up --build'
const questions = [
 ['Is this the official Flow app?', 'No. Flow Web is an independent, GPL-licensed web port of Flow Desktop. The Android and desktop applications are maintained by the original Flow project.'],
 ['Can I watch videos on this website?', 'No. This is the product website. Install the Flow Web server on your own machine and open that instance in your browser.'],
 ['Does it work on iPad and iPhone?', 'Flow Web is designed for modern mobile browsers. Safari, iPadOS and PWA behavior are still being verified.'],
 ['Where is my data stored?', 'Your library, settings and recommendation state are stored in SQLite on the Flow Web server you use. Requests still go to YouTube and any optional services you enable.'],
 ['Does it support Flow Sync?', 'Flow Sync, multiple profiles and complete backup/restore are still in development. See the parity tracker for details.'],
 ['How do I update?', 'Pull the updated Flow Web source and rebuild your instance, keeping the persistent data directory or container volume.']
]

function App() {
 const [dark,setDark] = useState(() => document.documentElement.classList.contains('dark'))
 const [copied,setCopied] = useState(false)
 const toggle = () => { const next = !dark; setDark(next); document.documentElement.classList.toggle('dark',next); try { localStorage.setItem('flow-web-site-theme', next?'dark':'light') } catch {} }
 const copy = async () => { try { await navigator.clipboard.writeText(command); setCopied(true); window.setTimeout(()=>setCopied(false),2000) } catch { setCopied(false) } }
 return <MotionConfig reducedMotion="user"><div className="min-h-screen bg-bg-primary text-text-primary">
   <header className="sticky top-0 z-50 border-b border-border-subtle bg-bg-primary">
     <div className="max-w-7xl mx-auto px-4 md:px-8 h-[68px] flex items-center justify-between gap-4">
       <a href="#hero" className="flex items-center gap-2 font-display font-semibold text-xl tracking-tight shrink-0"><img src={import.meta.env.BASE_URL+'flow-web.svg'} alt="" className="w-8 h-8"/>Flow Web</a>
       <nav aria-label="Main navigation" className="hidden md:flex gap-7 text-sm font-medium text-text-secondary"><a href="#features">Features</a><a href="#neuro-engine">FlowNeuro</a><a href="#get-flow-web">Installation</a><a href="#faq">FAQ</a></nav>
       <div className="flex items-center gap-3"><a href={repo} aria-label="GitHub" className="hidden sm:block"><Github size={20}/></a><button type="button" onClick={toggle} aria-label={dark?'Use light theme':'Use dark theme'} className="p-2 rounded-lg hover:bg-bg-elevated">{dark?<Sun size={20}/>:<Moon size={20}/>}</button><a href="#get-flow-web" className="bg-text-primary text-bg-primary rounded-xl px-4 py-2.5 text-sm font-semibold">Get Flow Web</a></div>
     </div>
   </header>
   <main><Hero/><Features/><NeuroEngine/>
     <Section id="get-flow-web" fullHeight={false} className="tone-inverse py-24 md:py-32 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-12 items-start">
       <FadeIn><p className="kicker mb-4">04 · Installation</p><h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.035em] mb-6">Get Flow Web.<br/><span className="font-serif italic font-normal text-text-muted">Make it yours.</span></h2><p className="text-lg text-text-secondary leading-relaxed mb-6">Run the headless Rust server on your own computer, home server or NAS. The browser handles media playback. No desktop app is required on the viewing device.</p><div className="flex flex-wrap gap-3"><Button href={repo+'/tree/feat/web-runtime'} icon={<Github size={16}/>}>Get the source</Button><Button href={docs} variant="outline" icon={<ArrowUpRight size={16}/>}>Documentation</Button></div><p className="text-sm text-text-secondary mt-6">Experimental source builds. Linux x64 and ARM64 are container targets; ARM64 deployment is not yet verified.</p></FadeIn>
       <FadeIn delay={0.1}><div className="rounded-2xl border border-border-subtle bg-bg-card overflow-hidden"><div className="flex justify-between items-center px-5 py-4 border-b border-border-subtle"><span className="kicker">Docker / Podman</span><button type="button" onClick={copy} className="flex items-center gap-2 text-sm" aria-label="Copy install command">{copied?<Check size={16}/>:<Copy size={16}/>} {copied?'Copied':'Copy'}</button></div><pre className="p-5 overflow-x-auto text-xs md:text-sm leading-7 font-mono">{command}</pre></div><p className="mt-4 text-sm text-text-secondary">For Podman replace <code>docker compose</code> with <code>podman compose</code>. Open <code>http://127.0.0.1:8780</code> on the host. Sign in as <code>flow</code> with your chosen password. Remote access requires a trusted HTTPS reverse proxy.</p></FadeIn>
      </div>
     </Section>
     <Section id="faq" fullHeight={false} className="py-24 md:py-32 bg-bg-primary border-b border-border-subtle"><div className="max-w-5xl mx-auto px-4 md:px-8"><FadeIn><p className="kicker mb-4">05 · FAQ</p><h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-10">Good to know.</h2></FadeIn>{questions.map(([q,a])=><details key={q} className="border-t border-border-subtle py-6"><summary className="cursor-pointer font-display text-xl font-semibold">{q}</summary><p className="mt-3 text-text-secondary leading-relaxed max-w-3xl">{a}</p></details>)}</div></Section>
     <Section id="support" fullHeight={false} className="bg-bg-secondary py-24 md:py-32 border-b border-border-subtle"><div className="max-w-7xl mx-auto px-4 md:px-8"><FadeIn><p className="kicker mb-4">06 · Open source</p><h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">Built on Flow.</h2><p className="text-lg text-text-secondary max-w-2xl mb-8">Flow Web is based on the work of A-EDev and the original Flow contributors. Support the upstream project that makes the web edition possible.</p><div className="flex flex-wrap gap-3"><Button href="https://opencollective.com/flow-tube" icon={<ArrowUpRight size={16}/>}>Open Collective</Button><Button variant="outline" href="https://patreon.com/A_EDev" icon={<ArrowUpRight size={16}/>}>Patreon</Button></div></FadeIn></div></Section>
   </main>
   <footer className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid gap-8 md:grid-cols-3 text-sm text-text-secondary"><div><p className="font-display font-semibold text-xl text-text-primary mb-3">Flow Web</p><p>Independent and unofficial. GPL-3.0.</p></div><div className="flex flex-col gap-3"><a href={repo}>Source code</a><a href={repo+'/issues'}>Report an issue</a><a href={docs}>Documentation & compatibility</a></div><div className="flex flex-col gap-3"><a href="https://flow-tube.org">Original Flow website</a><a href="https://github.com/Flow-Tube/Flow-Desktop">Flow Desktop</a><a href="https://github.com/Flow-Tube/Flow">Flow for Android</a><a href="https://github.com/Flow-Tube/Flow-Website">Website design by the Flow contributors</a></div></footer>
 </div></MotionConfig>
}
export default App
