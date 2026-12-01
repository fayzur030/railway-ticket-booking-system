'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserRound } from 'lucide-react'
import logo from '@/assets/Railway Ticket Booking Logo.png'
import ThemeToggle from './theme-toggle'
import MobileNav, { type NavLink } from './mobile-nav'

// Center navigation links (Routes/About/Help/Contact are placeholder
// pages that don't exist yet — they point to "#").
const navLinks: NavLink[] = [
  { name: 'Home', href: '/' },
  { name: 'Trains', href: '/trains' },
  { name: 'Routes', href: '#' },
  { name: 'About', href: '#' },
  { name: 'Help', href: '#' },
  { name: 'Contact', href: '#' },
]

/**
 * Navbar — transparent over the hero image on the home page.
 * Desktop: logo | center links | theme toggle + Login.
 * Mobile/tablet: logo + menu button (opens MobileNav sheet).
 * Active link is highlighted in Champagne Gold.
 */
function Navbar() {
  const pathname = usePathname()
  const isHome = pathname === '/'

  return (
    <header
      className={`relative z-50 w-full ${
        isHome
          ? 'bg-gradient-to-b from-[#101C2C]/85 via-[#101C2C]/35 to-transparent'
          : 'bg-[#101C2C]'
      }`}
    >
      <div className='mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8'>
        {/* Left: existing railway logo */}
        <Link href='/' className='flex shrink-0 items-center' aria-label='Railway Ticket Booking home'>
          <Image
            src={logo}
            alt='Railway Ticket Booking'
            priority
            className='h-14 w-auto [clip-path:inset(18%_5%_29%_5%)]'
          />
        </Link>

        {/* Center: navigation links (desktop only) */}
        <nav className='hidden items-center gap-1 lg:flex'>
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#D6B477] text-[#101C2C]'
                    : 'text-white/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            )
          })}
        </nav>

        {/* Right: theme toggle + Login (desktop) / menu button (mobile) */}
        <div className='flex items-center gap-2'>
          <div className='hidden items-center gap-2 lg:flex'>
            <ThemeToggle />
            <Link
              href='/login'
              className='flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-sm font-medium text-white transition-colors hover:border-[#D6B477]/70 hover:bg-[#D6B477]/15'
            >
              <UserRound className='size-4' />
              Login
            </Link>
          </div>
          <div className='lg:hidden'>
            <MobileNav links={navLinks} />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
