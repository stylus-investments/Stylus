'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { useTheme } from 'next-themes'
import { ArrowDown, ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { HeroPreview } from './hero-preview'
import { WalletPreview } from './wallet-preview'

const sections = [
  { id: 'home', label: 'Overview' },
  { id: 'possibilities', label: 'Features' },
  { id: 'ecosystem', label: 'Our ecosystem' },
  { id: 'journey', label: 'Get started' },
]
const tokens = [
  { name: 'SAVE', image: 'save.svg', category: 'The Savern connection', title: 'At the heart of it all.', description: 'Meet the token connecting the Savern experience. Explore SAVE and its role in the Stylus staking ecosystem.', tags: ['Savern ecosystem', 'Liquid staking'], number: '01' },
  { name: 'sPHP', image: 'sphp.svg', category: 'A local perspective', title: 'Familiar roots. New reach.', description: 'Discover peso-denominated access to the ecosystem. Explore sPHP and the conversion options available in Stylus.', tags: ['Peso-denominated', 'Asset conversion'], number: '02' },
  { name: 'USDC', image: 'usdc.png', category: 'A digital dollar', title: 'A connection to open finance.', description: 'Explore USDC on Base. Send, receive, and discover how a dollar-denominated digital asset connects with the wider ecosystem.', tags: ['On Base', 'Send & receive'], number: '03' },
]
const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background '
const muted = 'text-muted-foreground '
const container = 'mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-20'
const button = `group inline-flex min-h-12 items-center justify-center gap-7 rounded-full bg-primary py-3 pl-6 pr-3 text-sm font-medium text-black transition hover:bg-primary/90 ${focus}`

function Brand({ large = false }: { large?: boolean }) {
  return <span className={`inline-flex items-center gap-2.5 font-semibold tracking-[-.06em] ${large ? 'text-3xl' : 'text-[25px]'}`}><Image src="/icons/logo/logo.svg" alt="" width={30} height={30} />stylus<span className="-ml-2 text-primary">.</span></span>
}
function Eyebrow({ number, children }: { number: string; children: React.ReactNode }) {
  return <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[.08em] ${muted}`}><span className="text-primary ">{number}</span><span className="h-px w-7 bg-border/50 " />{children}</p>
}
function CTA({ children = 'Launch app' }: { children?: React.ReactNode }) {
  return <a href="https://stylus.fund/connect" className={button}>{children}<span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition group-hover:rotate-45 dark:bg-black/10"><ArrowUpRight size={16} /></span></a>
}

export default function Portfolio() {
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [selected, setSelected] = useState(0)
  const { resolvedTheme, setTheme } = useTheme()
  const menuButton = useRef<HTMLButtonElement>(null)
  const token = tokens[selected]

  useEffect(() => {
    setMounted(true)
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const marker = window.innerHeight * .4
        let current = sections[0].id
        for (const { id } of sections) {
          if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= marker) current = id
        }
        setActive(current)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setMenuOpen(false); menuButton.current?.focus() } }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [menuOpen])

  function navigate(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault()
    setMenuOpen(false)
    window.history.replaceState(null, '', `#${id}`)
    const target = document.getElementById(id)
    target?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    target?.focus({ preventScroll: true })
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-background font-sans antialiased text-foreground selection:bg-primary/30 selection:text-foreground ">
      <a href="#main-content" className={`fixed left-4 top-4 z-[80] -translate-y-24 rounded-full bg-primary px-5 py-3 text-sm text-foreground focus:translate-y-0 ${focus}`}>Skip to content</a>
      <header className="sticky top-3 z-50 mx-auto mt-3 w-[calc(100%-1.5rem)] max-w-[1240px] rounded-2xl border border-border/40 bg-background/90 shadow-sm shadow-foreground/5 backdrop-blur-xl md:top-5 md:mt-5 md:w-[calc(100%-5rem)]">
        <div className="flex h-16 items-center justify-between gap-1 px-2 sm:gap-2 sm:px-6 md:h-[72px] lg:px-8">
          <a href="#home" onClick={e => navigate(e, 'home')} aria-label="Stylus home" className={`${focus} shrink-0 max-[380px]:[&>span]:gap-1.5 max-[380px]:[&>span]:text-xl max-[380px]:[&_img]:h-6 max-[380px]:[&_img]:w-6`}><Brand /></a>
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {sections.slice(0, 3).map(({ id, label }) => <a key={id} href={`#${id}`} onClick={e => navigate(e, id)} aria-current={active === id ? 'location' : undefined} className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${focus} ${active === id ? 'bg-primary/10 text-foreground' : 'text-muted-foreground hover:bg-secondary/30 hover:text-foreground'}`}><span className={`h-1 w-1 rounded-full transition ${active === id ? 'bg-primary ' : 'bg-transparent'}`} />{label}</a>)}
          </nav>
          <div className="flex shrink-0 items-center gap-0 sm:gap-3">
            <button type="button" aria-label={mounted && resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')} className={`flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5 sm:h-11 sm:w-11 dark:hover:bg-white/5 ${focus}`}>{mounted && resolvedTheme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}</button>
            <a href="https://stylus.fund/connect" className={`hidden min-h-11 shrink-0 items-center gap-1.5 lg:inline-flex whitespace-nowrap rounded-full border border-border/40 px-2.5 text-xs sm:px-4 font-medium transition hover:bg-secondary/40 ${focus}`}>Launch app <ArrowUpRight size={14} /></a>
            <button ref={menuButton} type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)} className={`flex h-10 w-10 items-center justify-center rounded-full lg:hidden ${focus}`}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
        {menuOpen && <nav id="mobile-navigation" aria-label="Mobile navigation" className="absolute left-0 right-0 top-[calc(100%+0.75rem)] rounded-2xl border border-border/40 bg-background/95 px-6 py-3 shadow-xl shadow-foreground/10 backdrop-blur-xl lg:hidden">{sections.map(({ id, label }, i) => <a key={id} href={`#${id}`} onClick={e => navigate(e, id)} className={`flex items-center justify-between border-b border-border/40 py-4 text-base last:border-0 ${focus}`}><span><span className="mr-5 font-mono text-xs text-primary">0{i + 1}</span>{label}</span><ArrowUpRight size={16} /></a>)}
          <a href="https://stylus.fund/connect" onClick={() => setMenuOpen(false)} className={`my-3 flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-black transition hover:bg-primary/90 ${focus}`}>Launch app <ArrowUpRight size={16} /></a>
        </nav>}
      </header>

      <main id="main-content">
        <section id="home" tabIndex={-1} aria-labelledby="hero-heading" className={`${container} relative scroll-mt-28 pb-6 pt-10 outline-none md:pt-16`}>
          <div className="flex items-center justify-between gap-4"><Eyebrow number="01">Your DeFi hub on Base</Eyebrow><span className={`hidden font-mono text-[10px] uppercase tracking-[.12em] sm:inline ${muted}`}>Built on <span className="text-muted-foreground ">Base ↗</span></span></div>
          <div className="relative grid items-center gap-0 lg:min-h-[580px] lg:grid-cols-[1.08fr_1fr]">
            <div className="relative z-10 pt-12 lg:pb-12 lg:pt-8">
              <h1 id="hero-heading" className="text-[clamp(2.75rem,5.5vw,5rem)] font-bold leading-[1.08] tracking-[-.04em]">Your assets.<br /><span className="text-primary">More options.</span></h1>
              <p className={`mt-7 max-w-[355px] text-base leading-7 ${muted}`}>Manage digital assets, send and receive funds, and explore liquid staking — all from one app on Base.</p>
              <div className="mt-8 flex flex-wrap items-center gap-6"><CTA>Launch app</CTA><a href="#possibilities" onClick={e => navigate(e, 'possibilities')} className={`group flex min-h-11 items-center gap-3 text-xs font-medium ${focus}`}>Explore features <ArrowDown size={14} className="transition group-hover:translate-y-1" /></a></div>
              <p className={`mt-8 flex items-center gap-2 text-[10px] ${muted}`}><span className="h-1.5 w-1.5 rounded-full bg-primary" />A simpler way into the world of DeFi.</p>
            </div>
            <HeroPreview />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-6 border-t border-border/40 py-7 ">
            <p className={`text-[10px] uppercase leading-5 tracking-[.14em] ${muted}`}>Connected to<br />the ecosystem.</p>
            <div className="flex flex-wrap items-center gap-7 sm:gap-14"><span className="flex items-center gap-2 text-xl font-semibold tracking-tight"><span className="h-5 w-5 rounded-full bg-blue-600" />Base</span><span className="flex items-center gap-2 text-xl font-medium tracking-tight"><Image src="/icons/token/usdc.png" alt="" width={22} height={22} />USDC</span><span className="flex items-center gap-2 text-xl font-medium tracking-tight"><Image src="/icons/token/save.svg" alt="" width={23} height={23} />Savern</span></div>
            <span className={`hidden font-mono text-[10px] lg:block ${muted}`}>SCROLL TO EXPLORE <ArrowDown size={12} className="ml-3 inline" /></span>
          </div>
        </section>

        <section id="possibilities" tabIndex={-1} aria-labelledby="experience-heading" className="scroll-mt-28 border-y border-border/40 bg-card/50 py-16 outline-none md:py-24">
          <div className={container}>
            <Eyebrow number="02">Wallet, staking & rewards</Eyebrow>
            <div className="mb-10 mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end"><h2 id="experience-heading" className="text-[32px] font-bold leading-[1.15] tracking-[-.03em] sm:text-[40px] lg:text-5xl">One app.<br /><span className="text-primary ">Everyday DeFi.</span></h2><p className={`max-w-[300px] text-sm leading-6 ${muted}`}>Manage your wallet, explore staking plans, and track your rewards in one place.</p></div>
            <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
              <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border/40 bg-background lg:row-span-2">
                <div className="p-7 sm:p-9"><div className="flex justify-between"><span className={`text-xs font-semibold uppercase tracking-[.08em] ${muted}`}>01 / Your wallet</span><ArrowUpRight size={18} className="text-primary" /></div><h3 className="mt-7 text-2xl font-semibold tracking-[-.025em]">Your assets at a glance.</h3><p className={`mt-3 max-w-[310px] text-sm leading-6 ${muted}`}>A clear view of your assets. Send, receive, and follow your activity from one place.</p></div>
                <div className="mx-4 mb-6 mt-auto sm:mx-8 sm:mb-8">
                  <WalletPreview />
                </div>
              </article>
              <article className="group relative min-h-[270px] overflow-hidden rounded-2xl border border-border/40 bg-primary/10 p-7 sm:p-9">
                <span className="text-xs font-semibold uppercase tracking-[.08em] text-muted-foreground ">02 / Staking & plans</span>
                <div className="relative z-10 mt-8 max-w-[260px]"><h3 className="text-2xl font-semibold tracking-[-.025em]">Explore liquid<br />staking.</h3><p className="mt-3 max-w-[210px] text-sm leading-6 text-muted-foreground ">Explore liquid staking and discover the plans available to you.</p></div>
                <div aria-hidden="true" className="absolute -bottom-7 -right-5 flex h-[180px] w-[180px] items-end gap-3 -rotate-12 opacity-60 transition duration-500 group-hover:-translate-y-3 sm:right-2">{['h-[35%]', 'h-[52%]', 'h-[72%]', 'h-full'].map((height, i) => <div key={i} className={`${height} flex-1 rounded-t-lg border border-border/40 bg-gradient-to-r from-primary/40 via-primary to-primary/60 shadow-lg`} />)}</div>
              </article>
              <article className="group relative min-h-[250px] overflow-hidden rounded-2xl border border-border/40 bg-secondary/30 p-7 sm:p-9">
                <span className="text-xs font-semibold uppercase tracking-[.08em] text-muted-foreground ">03 / Shared growth</span>
                <div className="relative z-10 mt-8 max-w-[255px]"><h3 className="text-2xl font-semibold tracking-[-.025em]">Track your rewards.</h3><p className="mt-3 max-w-[215px] text-sm leading-6 text-muted-foreground ">Follow rewards and snapshots. Be part of a connected referral community.</p></div>
                <div aria-hidden="true" className="absolute -right-14 bottom-0 h-56 w-56 opacity-50 transition duration-700 group-hover:rotate-12"><div className="absolute inset-0 rounded-full border border-border/40" /><div className="absolute inset-8 rounded-full border border-border/40" /><div className="absolute inset-16 rounded-full border border-border/40" /><span className="absolute left-6 top-7 h-12 w-12 rounded-full border border-border/40 bg-primary/30 shadow-lg " /><span className="absolute bottom-14 left-10 h-8 w-8 rounded-full border border-border/40 bg-primary/15 " /><span className="absolute right-16 top-24 h-9 w-9 rounded-full bg-primary" /></div>
              </article>
            </div>
            <p className={`mt-4 text-right text-[9px] ${muted}`}>Product illustration. Explore the app for available features and plans.</p>
          </div>
        </section>

        <section id="ecosystem" tabIndex={-1} aria-labelledby="ecosystem-heading" className={`${container} scroll-mt-28 py-16 outline-none md:py-24`}>
          <Eyebrow number="03">Explore supported assets</Eyebrow>
          <div className="mt-7 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
            <div><h2 id="ecosystem-heading" className="text-[32px] font-bold leading-[1.15] tracking-[-.03em] sm:text-[40px] lg:text-5xl">Three assets.<br /><span className="text-primary ">One ecosystem.</span></h2><p className={`mb-9 mt-6 max-w-[340px] text-sm leading-7 ${muted}`}>Explore SAVE, sPHP, and USDC, and see how each fits into the Stylus ecosystem.</p>
              <div role="tablist" aria-orientation="vertical" aria-label="Explore ecosystem tokens" className="flex flex-col">{tokens.map(({ name, category, image }, i) => <button key={name} id={`tab-${name}`} role="tab" aria-selected={selected === i} aria-controls="token-panel" tabIndex={selected === i ? 0 : -1} onClick={() => setSelected(i)} onKeyDown={e => { let next = i; if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % tokens.length; else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i + tokens.length - 1) % tokens.length; else if (e.key === 'Home') next = 0; else if (e.key === 'End') next = tokens.length - 1; else return; e.preventDefault(); setSelected(next); document.getElementById(`tab-${tokens[next].name}`)?.focus() }} className={`group flex min-h-20 items-center gap-4 border-b border-border/40 px-4 text-left transition ${selected === i ? 'rounded-xl border-transparent bg-secondary/40 dark:border-transparent ' : 'hover:bg-secondary/40 '} ${focus}`}><Image src={`/icons/token/${image}`} alt="" width={34} height={34} /><span><span className="block text-sm font-semibold">{name}</span><span className={`mt-1 block text-[10px] ${muted}`}>{category}</span></span><ArrowUpRight size={17} className={`ml-auto transition ${selected === i ? 'text-primary' : 'text-muted-foreground group-hover:text-primary'}`} /></button>)}</div>
            </div>
            <div id="token-panel" role="tabpanel" tabIndex={0} aria-labelledby={`tab-${token.name}`} className={`relative flex min-h-[490px] flex-col overflow-hidden rounded-2xl border border-border/40 bg-card p-7 sm:p-10 ${focus}`}>
              <div className="flex justify-between"><span className={`font-mono text-[9px] uppercase tracking-[.13em] ${muted}`}>Asset spotlight / {token.number}</span><span className="flex items-center gap-1.5 text-[10px] text-muted-foreground "><span className="h-2 w-2 rounded-full bg-blue-600" /> Base</span></div>
              <div className="relative my-8 flex h-44 items-center justify-center"><span className="absolute h-44 w-44 rounded-full border border-border/40 " /><span className="absolute h-60 w-60 rounded-full border border-border/40 " /><span className="absolute h-32 w-32 rounded-full bg-primary/15 blur-2xl " /><Image key={token.name} src={`/icons/token/${token.image}`} alt={`${token.name} token`} width={112} height={112} className="relative h-28 w-28 rounded-full shadow-xl shadow-primary/10 motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-500" /></div>
              <div className="relative mt-auto" key={token.title}><h3 className="text-2xl font-semibold leading-tight tracking-[-.025em]">{token.title}</h3><p className={`mt-4 max-w-sm text-sm leading-6 ${muted}`}>{token.description}</p><div className="mt-6 flex flex-wrap gap-2">{token.tags.map(tag => <span key={tag} className="rounded-full border border-border/40 px-3 py-1.5 text-[9px] text-muted-foreground ">{tag}</span>)}</div></div>
            </div>
          </div>
        </section>

        <section id="journey" tabIndex={-1} aria-labelledby="journey-heading" className={`${container} scroll-mt-28 pb-16 outline-none md:pb-24`}>
          <div className="relative overflow-hidden rounded-2xl bg-card px-7 py-12 text-foreground sm:px-12 sm:py-16 lg:px-16">
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-52 h-[600px] w-[600px] rounded-full border border-border/40"><div className="absolute inset-14 rounded-full border border-border/40" /><div className="absolute inset-28 rounded-full border border-border/40" /></div>
            <p className="relative flex items-center gap-3 text-xs font-semibold uppercase tracking-[.08em] text-muted-foreground"><span className="text-primary">04</span><span className="h-px w-7 bg-border/50" />Get started with Stylus</p>
            <div className="relative mt-7 grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20"><div><h2 id="journey-heading" className="text-[32px] font-bold leading-[1.15] tracking-[-.03em] sm:text-5xl">Your next move.<br /><span className="text-primary">Starts here.</span></h2><p className="mb-8 mt-6 max-w-[320px] text-sm leading-7 text-muted-foreground">Connect to Stylus to view your wallet, explore supported assets, and review available staking plans.</p><a href="https://stylus.fund/connect" className={`group inline-flex items-center gap-8 rounded-full bg-primary py-3 pl-6 pr-3 text-sm font-medium text-black transition hover:bg-primary/90 ${focus}`}>Launch app <span className="flex h-8 w-8 items-center justify-center rounded-full bg-card/10 transition group-hover:rotate-45"><ArrowUpRight size={16} /></span></a></div>
              <ol className="flex flex-col justify-center">{[{ title: 'Connect', text: 'Sign in to Stylus to access your wallet.' }, { title: 'Explore', text: 'Get to know your wallet, assets, and available plans.' }, { title: 'Choose a plan', text: 'Review available staking plans and their details.' }].map(({ title, text }, i) => <li key={title} className="flex gap-5 border-b border-border/40 py-6 first:pt-0 last:border-0"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border/40 font-mono text-[9px] text-primary">0{i + 1}</span><div><h3 className="text-base font-medium tracking-tight">{title}</h3><p className="mt-2 text-xs leading-6 text-muted-foreground">{text}</p></div></li>)}</ol>
            </div>
          </div>
        </section>
      </main>

      <footer className={`${container} pb-24 xl:pb-8`}>
        <div className="flex flex-col justify-between gap-8 border-t border-border/40 py-8 sm:flex-row sm:items-center">
          <div>
            <a href="#home" onClick={e => navigate(e, 'home')} aria-label="Stylus home" className={focus}><Brand /></a>
            <p className="mt-3 text-xs text-muted-foreground">Your DeFi hub on Base.</p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-4 text-xs text-muted-foreground">
            <a href="#possibilities" onClick={e => navigate(e, 'possibilities')} className={`transition hover:text-foreground ${focus}`}>Features</a>
            <a href="#ecosystem" onClick={e => navigate(e, 'ecosystem')} className={`transition hover:text-foreground ${focus}`}>Ecosystem</a>
            <a href="https://stylus.fund/connect" className={`inline-flex items-center gap-2 text-foreground ${focus}`}>Launch app <ArrowUpRight size={14} /></a>
          </nav>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-border/20 pt-5 text-[11px] text-muted-foreground">
          <span>© {new Date().getFullYear()} Stylus</span>
          <a href="#home" onClick={e => navigate(e, 'home')} className={`inline-flex items-center gap-2 ${focus}`}>Back to top <ArrowUpRight size={13} /></a>
        </div>
      </footer>

      <nav aria-label="Section pagination" className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-border/40 bg-background/95 p-1.5 shadow-lg shadow-black/5 backdrop-blur xl:bottom-auto xl:left-auto xl:right-3 xl:top-1/2 xl:-translate-y-1/2 xl:translate-x-0 xl:flex-col">
        {sections.map(({ id, label }, i) => <a key={id} href={`#${id}`} onClick={e => navigate(e, id)} aria-label={`${i + 1}: ${label}`} aria-current={active === id ? 'location' : undefined} className={`group relative flex h-10 w-10 items-center justify-center rounded-full font-mono text-[10px] transition ${active === id ? 'bg-primary text-black ' : 'text-muted-foreground hover:bg-secondary/40 '} ${focus}`}><span>0{i + 1}</span><span className="pointer-events-none absolute right-full mr-4 hidden whitespace-nowrap rounded-full bg-popover px-3 py-2 font-sans text-[10px] text-popover-foreground opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100 xl:block">{label}</span></a>)}
      </nav>
    </div>
  )
}
