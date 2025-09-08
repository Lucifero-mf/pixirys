import { Chain } from 'wagmi'

export const irysTestnet: Chain = {
  id: 1270,
  name: 'Irys Testnet',
  network: 'irys-testnet',
  nativeCurrency: { name: 'Irys', symbol: 'IRYS', decimals: 18 },
  rpcUrls: {
    default: { http: ['https://testnet-rpc.irys.xyz/v1/execution-rpc'] },
    public: { http: ['https://testnet-rpc.irys.xyz/v1/execution-rpc'] },
  },
  blockExplorers: { default: { name: 'Irys Explorer', url: 'https://testnet-explorer.irys.xyz' } },
  testnet: true,
}