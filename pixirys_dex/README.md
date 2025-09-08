# PixIrys DEX - Ready-to-deploy frontend + contracts

This repository contains a full-stack scaffold for a decentralized exchange (DEX) targeting **Irys Testnet (IrysVM)**.
It includes:
- Next.js frontend with RainbowKit + wagmi
- Hardhat contracts: WIRYS, PixIrysFactory, PixIrysRouter, minimal pair
- Scripts and instructions for deployment

**Deployed addresses (you provided):**
- PIX: 0xB45ac9B469f7D1aDFa2ECb5E3707f1Aca9C0166B
- WIRYS: 0x1C29C7165Cce9Cf9447BF572A5e80B32eAA014B9
- Router: 0x5f34643Cf57Cf22850458fEA1b10DC438D7Ce0f4
- Factory: 0xB2070c7B551779A67Cf820eDDB5045a2cdAabeCd

---

## Quick start (Replit)

1. Create a new Replit Node project and upload the files from this archive.
2. In Replit shell, run:
   ```
   npm install
   npm run dev
   ```
3. Open the Replit URL.

## Hardhat deploy (optional)
Set your deployer private key in Replit secrets or environment variable:
```
DEPLOYER_PRIVATE_KEY=0x...
```
Then run:
```
npx hardhat compile
npx hardhat run scripts/deploy.js --network irysTestnet
```

> Note: You already have deployed Router/Factory/Tokens — deploy scripts are included if you want to re-deploy.

## How to use the frontend
- Connect wallet using the RainbowKit button (it will propose Irys Testnet).
- Use **Swap** to call `swapIrysToPix` or `swapPixToIrys`.
- Use **Create Pool** to `addLiquidity`.
- Use **History** to view events (raw logs).

## Replace ABIs
For robust decoding and full features, replace the minimal ABIs in `/abis` with the actual JSON artifacts from your Hardhat build (artifacts/contracts/.../*.json).

## Security & production notes
- Do **not** expose private keys. Use environment secrets in Replit or CI.
- Audit smart contracts before mainnet deployment.
- The Pair & Factory implementations here are simplified for demo — production DEX requires robust pair math, invariant checks, fee handling, and security.