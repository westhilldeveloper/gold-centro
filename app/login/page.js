'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useSyncExternalStore } from 'react';

const options = [
  {
    href: '/login/customer',
    label: 'Customer',
    desc: 'Sell your gold',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
  },
  // { href: '/login/agent', label: 'Agent', desc: 'Manage pickups', icon: ... },
  // { href: '/login/admin', label: 'Admin', desc: 'Operations dashboard', icon: ... },
];

// A store that reports false during SSR and true after hydration.
// Replaces the "mounted" flag that was previously set in an effect.
const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function LoginLanding() {
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black p-6">
      {/* Animated ambient glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-[36rem] h-[36rem] rounded-full bg-yellow-500/20 blur-[120px] animate-pulse" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 w-[36rem] h-[36rem] rounded-full bg-amber-600/20 blur-[120px] animate-pulse [animation-delay:1.5s]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_75%)]" />

      {/* Subtle grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #fbbf24 1px, transparent 1px), linear-gradient(to bottom, #fbbf24 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative w-full max-w-3xl">
        {/* Brand mark */}
        <div className="flex flex-col items-center mb-10">
          {/* White plate so the logo's black text is legible */}
          <div
            className={`mb-5 flex items-center justify-center rounded-2xl bg-white px-6 py-2 shadow-[0_0_40px_-5px_rgba(251,191,36,0.55)] ring-1 ring-yellow-400/40 transition-all duration-700 ${
              mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
          >
            <Image
              src="/images/gcentro_logo.png"
              alt="Gold Centro"
              width={220}
              height={80}
              priority
              className="h-20 w-auto object-contain"
            />
          </div>

          <p
            className={`mt-3 text-sm md:text-base text-gray-400 tracking-wide transition-all duration-700 delay-200 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            Sign in to continue
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {options.map((o, i) => (
            <Link
              key={o.href}
              href={o.href}
              style={{ transitionDelay: `${300 + i * 100}ms` }}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl transition-all duration-500 hover:border-yellow-400/40 hover:bg-white/[0.08] hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(251,191,36,0.35)] ${
                mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {/* Shine sweep */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-yellow-200/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

              <div className="relative flex items-start justify-between">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400/20 to-amber-600/10 border border-yellow-400/20 text-yellow-300 transition-colors duration-300 group-hover:text-yellow-200 group-hover:border-yellow-400/40">
                  {o.icon}
                </div>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-5 h-5 text-gray-500 transition-all duration-300 group-hover:text-yellow-300 group-hover:translate-x-1"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12l-7.5 7.5M21 12H3" />
                </svg>
              </div>

              <div className="relative mt-5">
                <p className="text-xl font-semibold text-white tracking-tight">{o.label}</p>
                <p className="text-sm text-gray-400 mt-1">{o.desc}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Footer */}
        <p
          className={`mt-10 text-center text-xs text-gray-600 transition-all duration-700 delay-500 ${
            mounted ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Secure sign-in · Gold Centro © {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
}