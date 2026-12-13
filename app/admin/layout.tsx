"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, CalendarDays, Users, Star, FileText, Settings, LogOut, Menu, X, Bell } from "lucide-react";
import { useEffect, useState } from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [badges, setBadges] = useState<Record<string, number>>({});

  // Counts of bookings waiting for confirmation and new leads, refreshed every minute.
  useEffect(() => {
    if (pathname === "/admin/login") return;
    const load = () =>
      fetch("/api/admin/stats", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => d?.ok && setBadges({ "/admin/appointments": d.pending, "/admin/leads": d.newLeads }))
        .catch(() => {});
    load();
    const t = setInterval(load, 60000);
    return () => clearInterval(t);
  }, [pathname]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const navItems = [
    { label: "Dashboard Overview", href: "/admin", icon: <LayoutDashboard size={18} /> },
    { label: "Consultations", href: "/admin/appointments", icon: <CalendarDays size={18} /> },
    { label: "Leads", href: "/admin/leads", icon: <Users size={18} /> },
    { label: "Reviews", href: "/admin/reviews", icon: <Star size={18} /> },
    { label: "Blog Content", href: "/admin/blogs", icon: <FileText size={18} /> },
    { label: "Booking Settings", href: "/admin/settings", icon: <Settings size={18} /> },
  ];

  return (
    <div className="-mt-24 -mb-[60px] md:mb-0 min-h-screen bg-primary-bg flex font-body">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`fixed lg:sticky top-0 left-0 w-64 h-full lg:h-screen lg:shrink-0 bg-surface border-r border-border-accent z-50 transform ${isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"} transition-transform duration-300 flex flex-col`}>
        <div className="p-6 border-b border-border-accent flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full border border-gold-primary/30 flex items-center justify-center bg-gold-primary/10">
               <span className="text-gold-primary font-bold font-display text-sm">A</span>
             </div>
             <div>
               <h2 className="text-white font-display font-bold tracking-wide">ALFA Admin</h2>
               <p className="text-[9px] text-gold-primary uppercase tracking-widest">Portal Access</p>
             </div>
          </Link>
          <button className="lg:hidden text-cream/60" onClick={() => setIsSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium text-sm ${isActive ? "bg-gold-primary text-[#FFFDF8] shadow-lg shadow-gold-primary/20" : "text-cream/60 hover:bg-black/5 hover:text-white"}`}
              >
                {item.icon} {item.label}
                {badges[item.href] > 0 && <span aria-label={`${badges[item.href]} new`} className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-[11px] font-bold text-white">{badges[item.href]}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border-accent">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-600 hover:bg-red-500/10 hover:text-red-600 transition-colors font-medium text-sm"
          >
            <LogOut size={18} /> Terminate Session
          </button>
        </div>
      </aside>

      {/* Main UI Area */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden relative">
        {/* Topbar */}
        <header className="h-16 lg:h-20 bg-surface backdrop-blur-md border-b border-border-accent flex items-center justify-between px-6 sticky top-0 z-30">
           <div className="flex items-center gap-4">
              <button 
                className="lg:hidden text-white hover:text-gold-primary transition"
                onClick={() => setIsSidebarOpen(true)}
              >
                <Menu size={24} />
              </button>
              <h1 className="text-white font-display font-semibold hidden sm:block">Welcome, Manjul Ji</h1>
           </div>

           <div className="flex items-center gap-6 text-cream/60">
              <button className="relative hover:text-white transition group">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full group-hover:animate-ping" />
              </button>
              <Link href="/" target="_blank" className="text-xs font-bold uppercase tracking-widest border border-border-accent px-4 py-2 rounded-full hover:border-gold-primary hover:text-gold-primary transition">
                View Live Site
              </Link>
           </div>
        </header>

        {/* Dashboard Content Injection */}
        <main className="flex-1 p-6 lg:p-10">
          {children}
        </main>
      </div>
    </div>
  );
}
