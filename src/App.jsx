import { useEffect, useRef, useState } from 'react'

// ---------- Images ----------
import Me from './assets/images/Me.jpg'
import basc from './assets/images/basc.png'
import nub from './assets/images/NUB.png'
import vrshs from './assets/images/VRSHS.png'
import cbes from './assets/images/cbes.png'
import ipv4 from './assets/images/IPV4-cert.png'
import nubcert from './assets/images/NUB-cert.png'
import bsaucert from './assets/images/BSAU-cert.jpeg'
import vlan from './assets/images/VLan Fundamentals.png'
import Net from './assets/images/Networking.jpeg'
import ipv6 from './assets/images/IPv6.jpeg'
import outskill from './assets/images/Outskill.png'
import gsdc from './assets/images/GSDC.png'

// ---------- Project screenshots (save these files in src/assets/images/) ----------
import hmsLogin from './assets/images/hms-login.png'
import hmsDashboard from './assets/images/hms-dashboard.png'
import hmsRooms from './assets/images/hms-rooms.png'

import fildrOrganize from './assets/images/fildr-organize.png'
import fildrAuto from './assets/images/fildr-automanage.png'
import fildrTools from './assets/images/fildr-tools.png'
import fildrSettings from './assets/images/fildr-settings.png'
import fildrHelp from './assets/images/fildr-help.png'

import kuha1 from './assets/images/Kuha1.png'
import kuha2 from './assets/images/Kuha2.png'

import galleryHero from './assets/images/gallery-hero.png'
import galleryGrid from './assets/images/gallery-grid.png'
import galleryView from './assets/images/gallery-lightbox.png'

// ---------- Edit your details here ----------
const PROFILE = {
  name: 'Lee Andrei',
  fullName: 'Lee Andrei Liwanag',
  email: 'ganawilandreilee@gmail.com',
  github: 'https://github.com/Ganawil60',
}

const PROJECTS = [
  {
    tag: 'Capstone project',
    title: 'Hostel Management System with LMS Integration',
    tagline: '',
    images: [
      { src: hmsLogin, caption: 'Login page' },
      { src: hmsDashboard, caption: 'Admin dashboard' },
      { src: hmsRooms, caption: 'Front desk: Rooms' },
    ],
    desc: "Served as the Lead Front-End Developer for an enterprise-scale platform combining a Hostel Management System, Inventory, and an LMS for the Institute of Management. Built the first version of the user interfaces and interactive UI logic from scratch using Vanilla JavaScript, HTML5, and CSS3, then used AI-assisted development to refine the design, optimize performance, fix errors, and build out additional front-end features, ensuring seamless integration with the backend developer’s architecture.",
    role: 'Lead Front-End Developer',
    stack: ['HTML5', 'CSS3', 'Vanilla JavaScript'],
    extraLabel: 'Modules',
    extra: ['Hostel Management', 'Inventory', 'LMS'],
    links: [],
  },
  {
    tag: 'Side project',
    title: 'Fildr',
    tagline: 'Fill. Folder. Done.',
    images: [
      { src: fildrOrganize, caption: 'Organize' },
      { src: fildrAuto, caption: 'Auto-manage' },
      { src: fildrTools, caption: 'Tools' },
      { src: fildrSettings, caption: 'Settings' },
      { src: fildrHelp, caption: 'Help' },
    ],
    desc: 'Stop sorting files by hand. Fildr is a free Windows app that previews where every file will go, sorts them into folders like Pictures, Videos, and Docs, and can watch a folder in the background to sort new files as they arrive. Includes Undo, a duplicate finder, and an activity log. Built with Python and CustomTkinter, packaged with PyInstaller and Inno Setup as a Windows installer.',
    role: 'Solo Developer',
    stack: ['Python', 'customtkinter', 'PyInstaller'],
    extraLabel: 'Platform',
    extra: ['Windows only'],
    links: [
      { label: 'GitHub', href: 'https://github.com/Ganawil60/Fildr' },
      { label: 'Watch demo', href: 'https://youtu.be/3WlPHS4oxso' },
      { label: 'Download', href: 'https://ganawil60.github.io/Fildr-Website/' },
    ],
  },
  {
    tag: 'Side project',
    title: 'Kuha',
    tagline: 'Paste a link. Kuha it.',
    images: [
      { src: kuha1, caption: 'Kuha' },
      { src: kuha2, caption: 'Kuha' },
    ],
    desc: 'A personal side project for downloading videos. Paste a link, check the preview, then save it as MP4 video or MP3/M4A audio. Downloads land in your Windows Downloads folder, neatly split into Videos, Music, and Images folders, so nothing ends up scattered. Built with Python for Windows 10 and 11.',
    role: 'Solo Developer',
    stack: ['Python', 'customtkinter', 'PyInstaller'],
    extraLabel: 'Platform',
    extra: ['Windows only'],
    links: [
      { label: 'GitHub', href: 'https://github.com/Ganawil60/Kuha' },
    ],
  },
  {
    tag: 'Side project',
    title: 'Liwanag-Gallery',
    tagline: '',
    images: [
      { src: galleryHero, caption: 'Hero' },
      { src: galleryGrid, caption: 'Photo grid' },
      { src: galleryView, caption: 'Full-size viewer' },
    ],
    desc: "A home for my favorite photography. Liwanag Gallery is a gallery website where I share my best shots, built around a clean layout that lets the photos take center stage. Images are hosted on Cloudinary, which handles storage, resizing, and fast delivery. Designed and built by me as a personal side project.",
    role: 'Solo Developer',
    stack: ['Tailwind CSS', 'Next.js', 'React'],
    extraLabel: 'Image library',
    extra: ['Cloudinary'],
    links: [
      { label: 'Visit', href: 'https://liwanag-gallery.vercel.app/' },
    ],
  },
]

const NAV = [
  ['Home', '#home'],
  ['Skills', '#skills'],
  ['Projects', '#proj'],
  ['Certificates', '#cert'],
  ['Education', '#educ'],
  ['Contact', '#contact'],
]

const SKILL_GROUPS = [
  { title: 'Front-End', skills: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3'] },
  { title: 'Back-End', skills: ['PHP', 'Laravel', 'Java', 'Python'] },
  { title: 'Database', skills: ['MySQL'] },
]

const DESIGN_SKILLS = ['UI/UX Design', 'Wireframing', 'Prototyping', 'Responsive Layouts']

const CERTS = [
  { img: bsaucert, title: 'BSAU Certificate', desc: '1st Semester of Academic Year 2023-2024. Certificate of Appreciation / Academic Excellence Award.' },
  { img: nubcert, title: 'NUB Certificate', desc: 'Certificate of Attendance "THE END IS JUST THE START", 05/20/2022.' },
  { img: ipv4, title: 'IPv4 Fundamentals', desc: 'Certificate of Course Completion for IPv4 Fundamentals.' },
  { img: vlan, title: 'VLAN Fundamentals', desc: 'Certificate of Course Completion for VLAN Fundamentals.' },
  { img: Net, title: 'Networking Basics', desc: 'Certificate of Course Completion for Basic Networking.' },
  { img: ipv6, title: 'IPv6 Fundamentals', desc: 'Certificate of Course Completion for IPv6 Fundamentals.' },
  { img: outskill, title: 'OutSkill Certificate', desc: 'Certificate of Course Completion for Generative AI Mastermind.' },
  { img: gsdc, title: 'Google Developer Student Club', desc: 'Certificate of Membership, Google Developer Student Club, National University Baliwag, School Year 2022-2023.' },
]

// Leave desc as '' to hide it. Fill in whatever you like.
const EDUCATION = [
  { logo: basc, school: 'Bulacan State Agricultural University', years: '2023 - 2027', desc: 'Bachelor of Science in Information Technology.' },
  { logo: nub, school: 'National University Baliwag', years: '2021 - 2023', desc: 'Bachelor of Science in Information Technology.' },
  { logo: vrshs, school: 'Vedasto R. Santiago Highschool', years: '2016 - 2021', desc: 'STEM' },
  { logo: cbes, school: 'Cuayan Bugtong Elementary School', years: '2009 - 2016', desc: '' },
]

// ---------- Design tokens (Vercel-inspired) ----------
// Stacked shadows with an inset-style hairline ring, never a single heavy drop.
const SHADOW_1 = 'shadow-[0_0_0_1px_rgba(0,0,0,0.08)]'
const SHADOW_3 = 'shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_2px_2px_rgba(0,0,0,0.04),0_8px_8px_-8px_rgba(0,0,0,0.04)]'
const SHADOW_4 = 'shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_2px_2px_rgba(0,0,0,0.04),0_8px_16px_-4px_rgba(0,0,0,0.04)]'
const SHADOW_5 = 'shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_1px_rgba(0,0,0,0.02),0_8px_16px_-4px_rgba(0,0,0,0.04),0_24px_32px_-8px_rgba(0,0,0,0.06)]'

const MESH =
  'radial-gradient(40% 55% at 18% 35%, #007cf0 0%, transparent 70%),' +
  'radial-gradient(35% 50% at 40% 15%, #00dfd8 0%, transparent 70%),' +
  'radial-gradient(40% 55% at 65% 30%, #7928ca 0%, transparent 70%),' +
  'radial-gradient(35% 50% at 82% 40%, #ff0080 0%, transparent 70%),' +
  'radial-gradient(30% 45% at 95% 65%, #f9cb28 0%, transparent 70%),' +
  'radial-gradient(30% 45% at 5% 70%, #ff4d4d 0%, transparent 70%)'

const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap');
html { scroll-behavior: smooth; }
.lee-mono { font-family: 'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, monospace; }
`

// ---------- Small helpers ----------
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

function SectionTitle({ eyebrow, title }) {
  return (
    <div className="mb-12 text-center md:mb-16">
      <p className="lee-mono mb-3 text-xs uppercase tracking-[0.12em] text-[#888]">{eyebrow}</p>
      <h2 className="text-[28px] font-semibold leading-10 tracking-[-1.28px] text-[#171717] sm:text-[32px]">{title}</h2>
    </div>
  )
}

function Chip({ children }) {
  return (
    <span
      className={`cursor-default select-none rounded-md bg-white px-3 py-1.5 text-sm font-medium tracking-[-0.28px] text-[#171717] transition-colors duration-200 hover:bg-[#f5f5f5] ${SHADOW_1}`}
    >
      {children}
    </span>
  )
}

// ---------- Navbar ----------
function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open ? 'border-b border-[#ebebeb] bg-white/80 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5">
        <a href="#home" className="rounded-lg border-2 border-[#171717] px-2.5 py-0.5 text-lg font-extrabold tracking-widest text-[#171717] transition-colors hover:bg-[#171717] hover:text-white">
          LEE
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="rounded-full px-3 py-2 text-sm tracking-[-0.28px] text-[#4d4d4d] transition-colors hover:bg-black/5 hover:text-[#171717]">
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className={`flex h-7 items-center rounded-md bg-white px-2.5 text-sm font-medium tracking-[-0.28px] text-[#171717] transition-colors hover:bg-[#fafafa] ${SHADOW_1}`}>
            GitHub
          </a>
          <a href="#contact" className="flex h-7 items-center rounded-md bg-[#171717] px-2.5 text-sm font-medium tracking-[-0.28px] text-white transition-colors hover:bg-[#383838]">
            Contact
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className={`flex h-9 w-9 items-center justify-center rounded-md bg-white text-[#171717] md:hidden ${SHADOW_1}`}
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <ul className="flex flex-col px-5 pb-4 md:hidden">
          {NAV.map(([label, href]) => (
            <li key={href} className="border-t border-[#ebebeb] first:border-t-0">
              <a
                href={href}
                onClick={() => setOpen(false)}
                className="block py-3 text-[15px] font-medium text-[#171717]"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

// ---------- Hero ----------
function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen scroll-mt-16 items-center overflow-hidden bg-white px-5 pb-24 pt-32">
      {/* Mesh gradient: the one decorative element, kept at hero scale */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[75%] opacity-[0.38] blur-3xl"
        style={{
          backgroundImage: MESH,
          WebkitMaskImage: 'linear-gradient(to bottom, #000 35%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, #000 35%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <img
          src={Me}
          alt={PROFILE.fullName}
          className={`mb-8 h-24 w-24 rounded-full border-4 border-white object-cover ${SHADOW_4}`}
        />

        <span className={`lee-mono mb-6 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-xs text-[#4d4d4d] backdrop-blur ${SHADOW_1}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-[#0070f3]" />
          Hi, I&apos;m {PROFILE.name} · open to internships
        </span>

        <h1 className="text-[40px] font-semibold leading-[1.05] tracking-[-2.4px] text-[#171717] sm:text-5xl lg:text-[64px] lg:tracking-[-3px]">
          Front-end developer.
        </h1>
        <p className="mt-4 text-xl font-medium tracking-[-0.6px] text-[#888] sm:text-2xl">Software developer · IT student</p>

        <p className="mt-6 max-w-xl text-[17px] leading-7 text-[#4d4d4d]">
          I&apos;m a 4th-year BS Information Technology student specializing in front-end development. I build clean, responsive interfaces with HTML, CSS, JavaScript, and React, and I care about layouts that are simple to use and easy to maintain. Currently looking for an internship where I can contribute to real projects and keep learning.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <a href="#proj" className="flex h-12 items-center justify-center rounded-full bg-[#171717] px-6 text-base font-medium text-white transition-colors hover:bg-[#383838]">
            View projects
          </a>
          <a href="#skills" className={`flex h-12 items-center justify-center rounded-full bg-white px-6 text-base font-medium text-[#171717] transition-colors hover:bg-[#fafafa] ${SHADOW_1}`}>
            View more ↓
          </a>
        </div>

        <p className="lee-mono mt-10 text-xs text-[#888]">&quot;Have any project in mind? Let&apos;s create it!&quot;</p>
      </div>
    </section>
  )
}

// ---------- Skills ----------
function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 bg-[#fafafa] px-5 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionTitle eyebrow="What I use" title="My toolbox." />

        <Reveal className={`rounded-xl bg-white p-6 sm:p-10 ${SHADOW_4}`}>
          <div className="grid gap-10 md:grid-cols-5">
            <div className="flex flex-col gap-7 md:col-span-3">
              <h3 className="lee-mono text-xs uppercase tracking-[0.12em] text-[#888]">Development &amp; languages</h3>
              {SKILL_GROUPS.map((group) => (
                <div key={group.title}>
                  <p className="mb-3 text-sm font-medium tracking-[-0.28px] text-[#171717]">{group.title}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4 border-t border-[#ebebeb] pt-8 md:col-span-2 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              <h3 className="lee-mono text-xs uppercase tracking-[0.12em] text-[#888]">UI/UX &amp; design</h3>
              <div className="flex flex-wrap gap-2">
                {DESIGN_SKILLS.map((s) => (
                  <Chip key={s}>{s}</Chip>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ---------- Projects ----------
// Screenshot carousel: arrows, dots, swipe on touch, and left/right keys when focused.
// Slightly darkened until hovered. Clicking a slide opens it full size in the lightbox.
function Carousel({ images, title, onOpen }) {
  const [index, setIndex] = useState(0)
  const touchStart = useRef(null)
  const count = images.length

  if (!count) return null

  const go = (n) => setIndex((n + count) % count)

  const onTouchEnd = (e) => {
    if (touchStart.current === null) return
    const dx = e.changedTouches[0].clientX - touchStart.current
    touchStart.current = null
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') go(index - 1)
    if (e.key === 'ArrowRight') go(index + 1)
  }

  const arrow =
    'absolute top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-lg leading-none text-[#171717] shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_2px_4px_rgba(0,0,0,0.12)] transition-all hover:bg-white lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100'

  return (
    <div
      className={`group relative overflow-hidden rounded-lg bg-white outline-none focus-visible:ring-2 focus-visible:ring-[#0070f3] ${SHADOW_1}`}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
      role="group"
      aria-roledescription="carousel"
      aria-label={`${title} screenshots`}
    >
      <div className="relative overflow-hidden bg-[#171717]">
        {/* Slides */}
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => onOpen({ img: img.src, title: `${title}: ${img.caption}` })}
              className="aspect-[16/10] w-full shrink-0 cursor-zoom-in"
              aria-hidden={i !== index}
              tabIndex={i === index ? 0 : -1}
            >
              <img
                src={img.src}
                alt={`${title}: ${img.caption}`}
                loading="lazy"
                draggable="false"
                className="h-full w-full object-cover object-top"
              />
            </button>
          ))}
        </div>

        {count > 1 && (
          <>
            <button type="button" onClick={() => go(index - 1)} aria-label="Previous screenshot" className={`${arrow} left-2`}>
              ‹
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label="Next screenshot" className={`${arrow} right-2`}>
              ›
            </button>
          </>
        )}

        {/* Slight darkening that fades away on hover/focus */}
        <div className="pointer-events-none absolute inset-0 bg-black/40 transition-opacity duration-300 group-hover:opacity-0 group-focus-within:opacity-0" />
      </div>

      {/* Caption + dots */}
      <div className="flex items-center justify-between gap-3 border-t border-[#ebebeb] px-4 py-3">
        <p className="lee-mono truncate text-xs text-[#888]">{images[index].caption}</p>
        {count > 1 && (
          <div className="flex shrink-0 items-center gap-1.5">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to screenshot ${i + 1}`}
                aria-current={i === index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? 'w-5 bg-[#171717]' : 'w-1.5 bg-black/15 hover:bg-black/30'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function Projects({ onOpen }) {
  return (
    <section id="proj" className="scroll-mt-16 bg-[#fafafa] px-5 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionTitle eyebrow="My work" title="Projects." />

        <div className="flex flex-col gap-8">
          {PROJECTS.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 80}
              className={`grid gap-8 rounded-xl bg-white p-6 transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(0,0,0,0.12),0_2px_2px_rgba(0,0,0,0.04),0_8px_16px_-4px_rgba(0,0,0,0.08)] sm:p-8 lg:grid-cols-5 ${SHADOW_4}`}
            >
              <div className="lg:col-span-3">
                <span className="lee-mono inline-block rounded-full bg-[#fafafa] px-2.5 py-1 text-xs text-[#4d4d4d] shadow-[0_0_0_1px_rgba(0,0,0,0.08)]">
                  {p.tag}
                </span>
                <h3 className="mt-4 text-2xl font-semibold leading-8 tracking-[-0.96px] text-[#171717] sm:text-[28px] sm:leading-9">{p.title}</h3>
                {p.tagline && <p className="lee-mono mt-1.5 text-sm text-[#0070f3]">{p.tagline}</p>}
                <p className="mt-4 leading-7 text-[#4d4d4d] sm:text-justify">{p.desc}</p>

                {p.links.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {p.links.map((l, idx) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className={
                          idx === 0
                            ? 'flex h-9 items-center rounded-full bg-[#171717] px-4 text-sm font-medium text-white transition-colors hover:bg-[#383838]'
                            : `flex h-9 items-center rounded-full bg-white px-4 text-sm font-medium text-[#171717] transition-colors hover:bg-[#fafafa] ${SHADOW_1}`
                        }
                      >
                        {l.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="min-w-0 lg:col-span-2">
                <div className="flex flex-col gap-6 rounded-lg bg-[#fafafa] p-5 shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">
                  <div>
                    <p className="lee-mono mb-1.5 text-xs uppercase tracking-[0.12em] text-[#888]">Role</p>
                    <p className="text-[15px] font-medium tracking-[-0.3px] text-[#171717]">{p.role}</p>
                  </div>
                  <div>
                    <p className="lee-mono mb-2 text-xs uppercase tracking-[0.12em] text-[#888]">Tech stack</p>
                    <div className="flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <span key={s} className={`lee-mono rounded-md bg-white px-2.5 py-1 text-xs text-[#171717] ${SHADOW_1}`}>{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="lee-mono mb-2 text-xs uppercase tracking-[0.12em] text-[#888]">{p.extraLabel}</p>
                    <div className="flex flex-wrap gap-2">
                      {p.extra.map((m) => (
                        <span key={m} className="rounded-full bg-[#d3e5ff] px-2.5 py-1 text-xs font-medium text-[#0761d1]">{m}</span>
                      ))}
                    </div>
                  </div>

                  <Carousel images={p.images} title={p.title} onOpen={onOpen} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------- Certificates ----------
function Certificates({ onOpen }) {
  return (
    <section id="cert" className="scroll-mt-16 bg-white px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Achievements" title="Certificates." />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CERTS.map((c, i) => (
            <Reveal key={c.title} delay={(i % 4) * 80} className="h-full">
              <button
                onClick={() => onOpen(c)}
                className={`group flex h-full w-full cursor-zoom-in flex-col overflow-hidden rounded-lg bg-white text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(0,0,0,0.12),0_2px_2px_rgba(0,0,0,0.04),0_8px_16px_-4px_rgba(0,0,0,0.08)] ${SHADOW_3}`}
              >
                <div className="overflow-hidden border-b border-[#ebebeb] bg-[#fafafa]">
                  <img src={c.img} alt={c.title} className="h-44 w-full shrink-0 object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <div className="flex grow flex-col p-4">
                  <h3 className="text-[15px] font-semibold tracking-[-0.3px] text-[#171717]">{c.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-5 text-[#666]">{c.desc}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------- Education ----------
function Education() {
  return (
    <section id="educ" className="scroll-mt-16 bg-[#fafafa] px-5 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionTitle eyebrow="Background" title="Education." />

        <div className="relative flex flex-col gap-5 sm:border-l sm:border-[#ebebeb] sm:pl-10">
          {EDUCATION.map((e, i) => (
            <Reveal key={e.school} delay={i * 80}>
              <div className={`relative flex flex-col items-center gap-5 rounded-lg bg-white p-5 text-center sm:flex-row sm:text-left ${SHADOW_3}`}>
                <span className="absolute -left-[3.05rem] top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 border-[#fafafa] bg-[#171717] sm:block" />
                <img src={e.logo} alt={`${e.school} logo`} className="h-20 w-20 shrink-0 rounded-lg bg-[#fafafa] object-contain p-2" />
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.4px] text-[#171717] sm:text-xl">{e.school}</h3>
                  <p className="lee-mono mt-1 text-xs text-[#888]">{e.years}</p>
                  {e.desc && <p className="mt-2 text-sm text-[#4d4d4d]">{e.desc}</p>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ---------- Contact (dark polarity-flipped band, ends the page) ----------
function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-16 overflow-hidden bg-[#171717] px-5 py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-25 blur-3xl"
        style={{
          backgroundImage: MESH,
          WebkitMaskImage: 'linear-gradient(to top, #000 20%, transparent 100%)',
          maskImage: 'linear-gradient(to top, #000 20%, transparent 100%)',
        }}
      />
      <Reveal className="relative mx-auto max-w-2xl text-center">
        <p className="lee-mono mb-3 text-xs uppercase tracking-[0.12em] text-[#a1a1a1]">Get in touch</p>
        <h2 className="text-[32px] font-semibold leading-10 tracking-[-1.28px] text-white sm:text-5xl sm:leading-[1.05] sm:tracking-[-2.4px]">
          Have a project in mind?
        </h2>
        <p className="mx-auto mt-5 max-w-md leading-7 text-[#a1a1a1]">
          I&apos;m open to internships and collaborations. Let&apos;s build something great together.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={`mailto:${PROFILE.email}`} className="flex h-12 items-center justify-center rounded-full bg-white px-6 text-base font-medium text-[#171717] transition-colors hover:bg-[#ebebeb]">
            Email me
          </a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="flex h-12 items-center justify-center rounded-full px-6 text-base font-medium text-white shadow-[0_0_0_1px_rgba(255,255,255,0.2)] transition-colors hover:bg-white/10">
            GitHub
          </a>
        </div>
      </Reveal>
    </section>
  )
}

// ---------- Lightbox ----------
function Lightbox({ cert, onClose }) {
  useEffect(() => {
    if (!cert) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [cert, onClose])

  if (!cert) return null

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div className={`relative max-h-[90vh] max-w-4xl overflow-hidden rounded-xl bg-white p-2 ${SHADOW_5}`}>
        <img
          src={cert.img}
          alt={cert.title}
          onClick={(e) => e.stopPropagation()}
          className="max-h-[80vh] max-w-full rounded-lg object-contain"
        />
        <p className="px-2 pb-1 pt-2 text-center text-sm tracking-[-0.28px] text-[#4d4d4d]">{cert.title}</p>
        <button
          onClick={onClose}
          aria-label="Close"
          className={`absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-base text-[#171717] transition-colors hover:bg-[#f5f5f5] ${SHADOW_1}`}
        >
          ✕
        </button>
      </div>
    </div>
  )
}

// ---------- App ----------
function App() {
  const [activeCert, setActiveCert] = useState(null)

  return (
    <div
      className="min-h-screen bg-[#fafafa] text-[#171717] antialiased selection:bg-[#171717] selection:text-[#f2f2f2]"
      style={{ fontFamily: "Geist, Inter, system-ui, -apple-system, 'Segoe UI', sans-serif" }}
    >
      <style>{GLOBAL_CSS}</style>
      <Navbar />
      <Hero />
      <Skills />
      <Projects onOpen={setActiveCert} />
      <Certificates onOpen={setActiveCert} />
      <Education />
      <Contact />
      <Lightbox cert={activeCert} onClose={() => setActiveCert(null)} />
    </div>
  )
}

export default App
