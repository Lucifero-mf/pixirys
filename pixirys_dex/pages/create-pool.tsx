"use client";
import { useState } from "react";
import Layout from "@/components/Layout";
import { useSigner } from "wagmi";
import { ethers } from "ethers";
import { getRouterContract, getERC20, PIX_ADDRESS, WIRYS_ADDRESS, ROUTER_ADDRESS } from "@/lib/contracts";

export default function CreatePoolPage() {
  const { data: signer } = useSigner();
  const [amtA, setAmtA] = useState("");
  const [amtB, setAmtB] = useState("");

  async function addLiquidity() {
    if (!signer) return alert("Connect wallet");
    const router = getRouterContract(signer);
    const tokenA = getERC20(WIRYS_ADDRESS, signer);
    const tokenB = getERC20(PIX_ADDRESS, signer);
    const a = ethers.parseUnits(amtA || "0", 18);
    const b = ethers.parseUnits(amtB || "0", 18);

    await (await tokenA.approve(ROUTER_ADDRESS, a)).wait();
    await (await tokenB.approve(ROUTER_ADDRESS, b)).wait();

    const deadline = Math.floor(Date.now() / 1000) + 60 * 20;
    const tx = await router.addLiquidity(WIRYS_ADDRESS, PIX_ADDRESS, a, b, 0, 0, await signer.getAddress(), deadline);
    await tx.wait();
    alert("Liquidity added");
  }

  return (
    <Layout>
      <div className="max-w-md mx-auto">
        <h2 className="text-2xl mb-4 text-green-400">Add Liquidity (WIRYS / PIX)</h2>
        <input className="input mb-2" placeholder="WIRYS amount" value={amtA} onChange={(e)=>setAmtA(e.target.value)} />
        <input className="input mb-2" placeholder="PIX amount" value={amtB} onChange={(e)=>setAmtB(e.target.value)} />
        <button className="btn" onClick={addLiquidity}>Add Liquidity</button>
      </div>
    </Layout>
  )
}