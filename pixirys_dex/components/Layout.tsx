"use client";
import Link from 'next/link'
import { ConnectButton } from '@rainbow-me/rainbowkit'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between p-4 bg-black/30 backdrop-blur border-b border-white/5">
        <h1 className="text-cyan-300 font-bold">PixIrys DEX</h1>
        <nav className="flex gap-6">
          <Link href="/swap">Swap</Link>
          <Link href="/pools">Pools</Link>
          <Link href="/create-pool">Create Pool</Link>
          <Link href="/history">History</Link>
        </nav>
        <ConnectButton />
      </header>
      <main className="p-8 container">{children}</main>
    </div>
  )
}