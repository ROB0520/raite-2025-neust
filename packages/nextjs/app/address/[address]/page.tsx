"use client";

import { useEffect, useState } from "react";
import type { NextPage } from "next";
import type { Address, Block } from "viem";
import { useFetchBlocks, useTargetNetwork } from "~~/hooks/scaffold-eth";
import { PaginationButton, TransactionsTablePublic } from "../../blockexplorer/_components";
import { Address as AddressComponent } from "~~/components/scaffold-eth";

type PageProps = {
  params: {
    address: Address;
  };
};

const AddressPage: NextPage<PageProps> = ({ params }) => {
  const address = params.address as string;
  const { blocks, transactionReceipts } = useFetchBlocks();
  const { targetNetwork } = useTargetNetwork();
  const [localPage, setLocalPage] = useState<number>(0);
  const PAGE_SIZE = 20;

  useEffect(() => {
    // noop for now; kept to ensure targetNetwork is available client-side
  }, [targetNetwork.id]);

  // filter blocks to only those that have transactions to/from the address
  const filteredBlocks = blocks.filter(block =>
    (block.transactions as any[]).some(tx => {
      if (!tx || typeof tx === "string") return false;
      return (
        (tx.from && tx.from.toLowerCase() === address.toLowerCase()) ||
        (tx.to && tx.to.toLowerCase() === address.toLowerCase())
      );
    }),
  );

  // flatten filtered transactions for pagination
  const flattened = filteredBlocks.flatMap(block =>
    (block.transactions as any[]).map(tx => ({ tx, block, receipt: transactionReceipts[tx.hash] })),
  );

  const totalTxs = flattened.length;
  const paged = flattened.slice(localPage * PAGE_SIZE, (localPage + 1) * PAGE_SIZE);

  // rebuild blocks array from paged items (group by block number)
  const pagedBlocks = Object.values(
    paged.reduce((acc: Record<string, Block & { transactions: any[] }>, item: any) => {
      const key = item.block.number?.toString() ?? "-";
      if (!acc[key]) {
        acc[key] = { ...(item.block as Block), transactions: [] } as Block & { transactions: any[] };
      }
      acc[key].transactions.push(item.tx);
      return acc;
    }, {} as Record<string, Block & { transactions: any[] }>),
  ) as Block[];

  return (
    <div className="container mx-auto my-10">
      <div className="mb-4 flex flex-col md:flex-row items-center gap-2">
        <h2 className="text-3xl font-bold">Transactions for Address:</h2>
        <AddressComponent address={address} />
      </div>
      <TransactionsTablePublic blocks={pagedBlocks} transactionReceipts={transactionReceipts} />
      <PaginationButton currentPage={localPage} totalItems={Number(totalTxs)} setCurrentPage={setLocalPage} />
    </div>
  );
};

export default AddressPage;
