import '~/styles.css'
import { createRootRoute, Outlet, ScrollRestoration } from '@tanstack/react-router'
import { LanguageProvider } from '~/lib/i18n'
import { Navbar } from '~/components/Navbar'
import { AdSlot } from '~/components/AdSlot'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700&family=Cairo:wght@400;700&family=Inter:wght@400;600;700&display=swap' },
    ],
  }),
  component: () => (
    <LanguageProvider>
      <div className="min-h-screen bg-[#020617] text-[#f8fafc] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-[20%] -left-[10%] w-[80vw] h-[80vw] rounded-full bg-gradient-to-br from-cyan-400/20 via-indigo-500/10 to-emerald-400/20 blur-3xl" />
        </div>
        <AdSlot slot="header" />
        <Navbar />
      <main className="min-h-screen bg-[#020617] text-[#f8fafc] relative z-10">
        <Outlet />
      </main>
      <AdSlot slot="footer" />
      <ScrollRestoration />
      </div>
    </LanguageProvider>
  ),
})
