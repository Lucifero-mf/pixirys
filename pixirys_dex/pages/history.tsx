"use client";
import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { usePublicClient } from "wagmi";
import { ROUTER_ADDRESS } from "@/lib/contracts";
import routerJson from "@/abis/Router.json";
import { decodeEventLog } from "viem";

export default function HistoryPage(){
  const client = usePublicClient();
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const logs = await client.getLogs({
          address: ROUTER_ADDRESS as `0x${string}`,
          fromBlock: 0n,
          toBlock: 'latest' as any
        });
        const decoded = logs.map(l => {
          try {
            const parsed = decodeEventLog({ abi: routerJson.abi, data: l.data, topics: l.topics });
            return { txHash: l.transactionHash, parsed };
          } catch(e) {
            return { txHash: l.transactionHash, raw: l };
          }
        });
        setEvents(decoded);
      } catch (e) {
        console.error(e);
      }
    }
    load();
  }, [client]);

  return (
    <Layout>
      <h2 className="text-2xl text-yellow-400 mb-4">Transaction History</h2>
      {events.length === 0 ? <p>No events yet</p> : (
        <div className="space-y-2">
          {events.map((ev, i) => (
            <pre key={i} className="bg-black/40 p-3 rounded text-xs overflow-auto">
              {JSON.stringify(ev, null, 2)}
            </pre>
          ))}
        </div>
      )}
    </Layout>
  )
}