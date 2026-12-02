'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { ChevronDown, LayoutDashboard, LogOut, UserRound } from 'lucide-react'
import logo from '@/assets/Railway Ticket Booking Logo.png'
import { signOut, useSession } from '@/lib/auth-client'
import ThemeToggle from './theme-toggle'
import MobileNav, { type NavLink } from './mobile-nav'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

// Center navigation links (Routes/About/Help/Contact are placeholder pages).
const navLinks: NavLink[] = [
  { name: 'Home', href: '/' },
  { name: 'Trains', href: '/trains' },
  { name: 'Routes', href: '#' },
  { name: 'About', href: '#' },
  { name: 'Help', href: '#' },
  { name: 'Contact', href: '#' },
]

/** Navbar — transparent over the hero; Login or Account dropdown by session. */
function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { data: session } = useSession()
  const user = session?.user
  const isHome = pathname === '/'

  const handleLogout = async () => {
    await signOut()
    toast.success('You have been signed out.')
    router.push('/')
    router.refresh()
  }

  return (
    <header
      className={`relative z-50 w-full ${
        isHome
          ? 'bg-gradient-to-b from-[#101C2C]/85 via-[#101C2C]/35 to-transparent'
          : 'bg-[#101C2C]'
      }`}
    >
      <div className='mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8'>
        <Link href='/' className='flex shrink-0 items-center' aria-label='Railway Ticket Booking home'>
          <Image src={logo} alt='Railway Ticket Booking' priority className='h-14 w-auto [clip-path:inset(18%_5%_29%_5%)]' />
        </Link>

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

        <div className='flex items-center gap-2'>
          <div className='hidden items-center gap-2 lg:flex'>
            <ThemeToggle />
            {!user ? (
              <Link
                href='/login'
                className='flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-sm font-medium text-white transition-colors hover:border-[#D6B477]/70 hover:bg-[#D6B477]/15'
              >
                <UserRound className='size-4' />
                Login
              </Link>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <button
                      type='button'
                      className='flex items-center gap-2 rounded-full border border-white/25 bg-white/10 py-1.5 pr-3 pl-1.5 text-sm font-medium text-white transition-colors hover:border-[#D6B477]/70 hover:bg-[#D6B477]/15'
                    >
                      <span className='flex size-7 items-center justify-center rounded-full bg-[#D6B477] text-xs font-bold text-[#101C2C]'>
                        {(user.name ?? user.email ?? 'U').charAt(0).toUpperCase()}
                      </span>
                      <span className='max-w-28 truncate'>{user.name ?? 'Account'}</span>
                      <ChevronDown className='size-4' />
                    </button>
                  }
                />
                <DropdownMenuContent align='end' className='min-w-48 border-[#D6B477]/20'>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>
                      <span className='block truncate text-sm font-medium'>{user.name ?? 'Account'}</span>
                      <span className='block truncate text-xs font-normal text-muted-foreground'>{user.email}</span>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => router.push('/dashboard')}>
                      <LayoutDashboard className='size-4' />
                      Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem variant='destructive' onClick={handleLogout}>
                      <LogOut className='size-4' />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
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
