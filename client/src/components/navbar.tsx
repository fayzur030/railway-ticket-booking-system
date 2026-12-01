'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { TrainFront } from 'lucide-react'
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
 * Navbar — Midnight Navy bar with subtle transparency.
 * Desktop: logo | center links | theme toggle + Login.
 * Mobile/tablet: logo + menu button (opens MobileNav sheet).
 * Active link is highlighted in Champagne Gold.
 */
function Navbar() {
  const pathname = usePathname()

  return (
    <header className='sticky top-0 z-50 border-b border-white/10 bg-[#101C2C]/85 backdrop-blur-md'>
      <div className='mx-auto flex h-16 max-w-7xl items-center justify-between px-4'>
        {/* Left: logo + brand */}
        <Link href='/' className='flex items-center gap-2.5'>
          <span className='flex size-9 items-center justify-center rounded-lg bg-[#D6B477]/15'>
            <TrainFront className='h-5 w-5 text-[#D6B477]' />
          </span>
          <span className='flex flex-col leading-tight'>
            <span className='text-base font-bold text-white'>Railway</span>
            <span className='text-[11px] font-medium tracking-wide text-[#D6B477]'>
              Ticket Booking
            </span>
          </span>
        </Link>

        {/* Center: navigation links (desktop only) */}
        <nav className='hidden items-center gap-1 lg:flex'>
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#D6B477]/15 text-[#D6B477]'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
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
              className='flex items-center gap-1.5 rounded-lg border border-[#D6B477]/60 px-4 py-2 text-sm font-medium text-[#D6B477] transition-colors hover:bg-[#D6B477]/15'
            >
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
