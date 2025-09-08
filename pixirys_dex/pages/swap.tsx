"use client";
import { useState } from "react";
import Layout from "@/components/Layout";
import { useAccount, useSigner } from "wagmi";
import { ethers } from "ethers";
import { getRouterContract, getERC20, PIX_ADDRESS, WIRYS_ADDRESS, ROUTER_ADDRESS } from "@/lib/contracts";

export default function SwapPage() {
  const { address } = useAccount();
  const { data: signer } = useSigner();
  const [amount, setAmount] = useState("");

  async function swapIrysToPix() {
    if (!signer) return alert("Connect wallet");
    const router = getRouterContract(signer);
    const amt = ethers.parseUnits(amount || "0", 18);
    const tx = await router.swapIrysToPix(amt);
    await tx.wait();
    alert("Swap done");
  }

  async function swapPixToIrys() {
    if (!signer) return alert("Connect wallet");
    const pix = getERC20(PIX_ADDRESS, signer);
    const router = getRouterContract(signer);
    const amt = ethers.parseUnits(amount || "0", 18);
    await (await pix.approve(ROUTER_ADDRESS, amt)).wait();
    const tx = await router.swapPixToIrys(amt);
    await tx.wait();
    alert("Swap done");
  }

  return (
    <Layout>
      <div className="max-w-md mx-auto">
        <h2 className="text-2xl mb-4 text-cyan-400">Swap</h2>

        <input className="input mb-3" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount (18 decimals assumed)" />

        <div className="flex gap-2">
          <button className="btn" onClick={swapIrysToPix}>IRYS → PIX</button>
          <button className="btn" onClick={swapPixToIrys}>PIX → IRYS</button>
        </div>
      </div>
    </Layout>
  )
}