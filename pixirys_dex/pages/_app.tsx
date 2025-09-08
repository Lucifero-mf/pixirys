import '../styles/globals.css'
import '@rainbow-me/rainbowkit/styles.css'
import type { AppProps } from 'next/app'
import { getDefaultWallets, RainbowKitProvider } from '@rainbow-me/rainbowkit'
import { configureChains, createConfig, WagmiConfig } from 'wagmi'
import { jsonRpcProvider } from 'wagmi/providers/jsonRpc'
import { irysTestnet } from '@/lib/chains'

const { chains, publicClient } = configureChains(
  [irysTestnet],
  [jsonRpcProvider({ rpc: (c) => ({ http: c.rpcUrls.default.http[0] }) })]
)

const { connectors } = getDefaultWallets({
  appName: 'PixIrys DEX',
  projectId: '5151f441c72221a1eddc2acb62ad45e3',
  chains
})

const wagmiConfig = createConfig({
  autoConnect: true,
  connectors,
  publicClient
})

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <WagmiConfig config={wagmiConfig}>
      <RainbowKitProvider chains={chains}>
        <Component {...pageProps} />
      </RainbowKitProvider>
    </WagmiConfig>
  )
}