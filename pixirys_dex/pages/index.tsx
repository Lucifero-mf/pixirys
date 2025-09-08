import Layout from '@/components/Layout'
import Link from 'next/link'

export default function Home() {
  return (
    <Layout>
      <div className="text-center">
        <h2 className="text-3xl text-cyan-400">Welcome to PixIrys DEX</h2>
        <p className="mt-4 text-gray-300">Swap PIX ↔ WIRYS, provide liquidity and view transaction history on Irys Testnet.</p>
        <div className="mt-6"><Link href="/swap" className="btn">Go to Swap</Link></div>
      </div>
    </Layout>
  )
}