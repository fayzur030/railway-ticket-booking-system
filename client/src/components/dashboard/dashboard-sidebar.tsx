'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { toast } from 'sonner'
import {
  BarChart3,
  Bell,
  CalendarClock,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Map,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Ticket,
  TrainFront,
  Undo2,
  UserRound,
  UsersRound,
  Wrench,
} from 'lucide-react'
import logo from '@/assets/Railway Ticket Booking Logo.png'
import { signOut } from '@/lib/auth-client'
import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

export type DashboardRole = 'passenger' | 'operator' | 'admin'

type SideLink = { name: string; href: string; icon: typeof LayoutDashboard }

const passengerLinks: SideLink[] = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Search Trains', href: '/trains', icon: TrainFront },
  { name: 'My Bookings', href: '#', icon: Ticket },
  { name: 'My Tickets', href: '#', icon: CalendarClock },
  { name: 'Cancellations & Refunds', href: '#', icon: Undo2 },
  { name: 'Notifications', href: '#', icon: Bell },
  { name: 'My Profile', href: '#', icon: UserRound },
]

const operatorLinks: SideLink[] = [
  { name: 'Overview', href: '/dashboard/operator', icon: LayoutDashboard },
  {
    name: 'Manage Trains',
    href: '/dashboard/operator/manage-trains',
    icon: TrainFront,
  },
  { name: 'Manage Stations', href: '#', icon: Map },
  { name: 'Manage Routes', href: '#', icon: Map },
  { name: 'Manage Schedules', href: '#', icon: CalendarClock },
  { name: 'Manage Coaches & Seats', href: '#', icon: Wrench },
  { name: 'Bookings', href: '#', icon: Ticket },
  { name: 'My Profile', href: '#', icon: UserRound },
]

const adminLinks: SideLink[] = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Manage Users', href: '#', icon: UsersRound },
  { name: 'Manage Operators', href: '#', icon: UserRound },
  {
    name: 'Manage Trains',
    href: '/dashboard/admin/manage-trains',
    icon: TrainFront,
  },
  { name: 'Manage Stations', href: '#', icon: Map },
  { name: 'Manage Routes', href: '#', icon: Map },
  { name: 'Manage Schedules', href: '#', icon: CalendarClock },
  { name: 'Manage Bookings', href: '#', icon: Ticket },
  { name: 'Manage Payments', href: '#', icon: CreditCard },
  { name: 'Reports & Analytics', href: '#', icon: BarChart3 },
  { name: 'System Settings', href: '#', icon: Settings },
  { name: 'My Profile', href: '#', icon: UserRound },
]

/** Role-based navigation links. */
export function getDashboardLinks(role: DashboardRole): SideLink[] {
  if (role === 'operator') return operatorLinks
  if (role === 'admin') return adminLinks
  return passengerLinks
}

const STORAGE_KEY = 'dashboard-sidebar-collapsed'

/** Shared sidebar body used by the desktop sidebar and the mobile Sheet. */
function SidebarBody({
  role,
  collapsed = false,
  onToggle,
  onNavigate,
}: {
  role: DashboardRole
  collapsed?: boolean
  onToggle?: () => void
  onNavigate?: () => void
}) {
  const pathname = usePathname()
  const router = useRouter()
  const links = getDashboardLinks(role)

  const handleLogout = async () => {
    await signOut()
    onNavigate?.()
    toast.success('You have been signed out.')
    router.push('/')
    router.refresh()
  }

  return (
    <TooltipProvider>
      <div className='flex h-full flex-col bg-[#101C2C] text-[#F8F6F1]'>
        {/* Brand + collapse toggle */}
        <Link href={'/'}>
          <div
            className={`flex items-center border-b border-[rgba(255,255,255,0.08)] px-4 py-4 ${
              collapsed ? 'justify-center' : 'justify-between gap-2'
            }`}
          >
            {collapsed ? (
              <span className='flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#D6B477]'>
                <TrainFront className='size-5 text-[#101C2C]' />
              </span>
            ) : (
              <Image
                src={logo}
                alt='Railway Ticket Booking'
                className='h-9 w-auto shrink-0 [clip-path:inset(18%_5%_29%_5%)]'
              />
            )}
            {!collapsed && (
              <span className='text-sm leading-tight font-semibold'>
                Railway <span className='text-[#D6B477]'>Ticket Booking</span>
              </span>
            )}
            {onToggle && !collapsed && (
              <button
                type='button'
                onClick={onToggle}
                aria-label='Collapse sidebar'
                className='rounded-lg p-1.5 text-[#AAB5C2] transition-colors hover:bg-[#172A40] hover:text-[#F8F6F1]'
              >
                <PanelLeftClose className='size-4' />
              </button>
            )}
          </div>
        </Link>

        {onToggle && collapsed && (
          <div className='flex justify-center pt-3'>
            <button
              type='button'
              onClick={onToggle}
              aria-label='Expand sidebar'
              className='rounded-lg p-1.5 text-[#AAB5C2] transition-colors hover:bg-[#172A40] hover:text-[#F8F6F1]'
            >
              <PanelLeftOpen className='size-4' />
            </button>
          </div>
        )}

        <p
          className={`px-5 pt-5 text-[10px] font-semibold tracking-wider text-[#AAB5C2] uppercase ${
            collapsed ? 'sr-only' : ''
          }`}
        >
          {role} workspace
        </p>

        <nav
          className={`mt-2 flex flex-col gap-1 overflow-y-auto pb-4 ${collapsed ? 'px-2' : 'px-3'}`}
        >
          {links.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href
            const item = (
              <Link
                href={link.href}
                onClick={onNavigate}
                title={collapsed ? link.name : undefined}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center rounded-xl py-2.5 text-sm font-medium transition-colors ${
                  collapsed ? 'justify-center px-2' : 'gap-3 px-3'
                } ${
                  isActive
                    ? 'bg-[#D6B477] text-[#101C2C] shadow-sm'
                    : 'text-[#AAB5C2] hover:bg-[#172A40] hover:text-[#F8F6F1]'
                }`}
              >
                <Icon className='size-4 shrink-0' />
                {!collapsed && (
                  <span className='min-w-0 truncate'>{link.name}</span>
                )}
              </Link>
            )

            return collapsed ? (
              <Tooltip key={link.name}>
                <TooltipTrigger render={item} />
                <TooltipContent side='right'>{link.name}</TooltipContent>
              </Tooltip>
            ) : (
              <div key={link.name}>{item}</div>
            )
          })}
        </nav>

        <div className='mt-auto space-y-1 border-t border-[rgba(255,255,255,0.08)] p-3'>
          <Button
            variant='ghost'
            title={collapsed ? 'Settings' : undefined}
            className={`w-full text-[#AAB5C2] hover:bg-[#172A40] hover:text-[#F8F6F1] ${
              collapsed ? 'justify-center px-2' : 'justify-start'
            }`}
            onClick={() => toast.info('Settings are coming soon.')}
          >
            <Settings className='size-4' />
            {!collapsed && 'Settings'}
          </Button>
          <Button
            variant='ghost'
            title={collapsed ? 'Logout' : undefined}
            className={`w-full text-[#AAB5C2] hover:bg-[#172A40] hover:text-[#F8F6F1] ${
              collapsed ? 'justify-center px-2' : 'justify-start'
            }`}
            onClick={handleLogout}
          >
            <LogOut className='size-4' />
            {!collapsed && 'Logout'}
          </Button>
        </div>
      </div>
    </TooltipProvider>
  )
}

/** Desktop collapsible sidebar. State is saved in localStorage. */
export function DashboardSidebar({ role }: { role: DashboardRole }) {
  const [collapsed, setCollapsed] = useState<boolean | null>(null)

  useEffect(() => {
    // Read after the first paint so server and client render the same HTML.
    const timer = window.setTimeout(() => {
      const saved = localStorage.getItem(STORAGE_KEY)
      // Tablets start collapsed if there is no saved preference.
      setCollapsed(saved !== null ? saved === 'true' : window.innerWidth < 1280)
    }, 0)
    return () => window.clearTimeout(timer)
  }, [])

  const toggle = () => {
    const next = !collapsed
    setCollapsed(next)
    localStorage.setItem(STORAGE_KEY, String(next))
  }

  const isCollapsed = collapsed === true

  return (
    <aside
      className={`sticky top-0 hidden h-screen shrink-0 overflow-visible border-r border-[rgba(255,255,255,0.08)] bg-[#101C2C] transition-[width] duration-300 ease-in-out lg:block ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      <SidebarBody role={role} collapsed={isCollapsed} onToggle={toggle} />
    </aside>
  )
}

/** Mobile sidebar using the existing shadcn/ui Sheet. */
export function MobileDashboardSidebar({ role }: { role: DashboardRole }) {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant='ghost'
            size='icon'
            aria-label='Open dashboard menu'
            className='text-[#F8F6F1] hover:bg-[#172A40]'
          >
            <Menu className='size-5' />
          </Button>
        }
      />
      <SheetContent
        side='left'
        className='w-72 border-[rgba(255,255,255,0.08)] bg-[#101C2C] p-0 text-[#F8F6F1]'
      >
        <SheetHeader className='sr-only'>
          <SheetTitle>Dashboard menu</SheetTitle>
          <SheetDescription>Role-based navigation</SheetDescription>
        </SheetHeader>
        <SidebarBody role={role} onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  )
}
