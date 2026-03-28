'use client';

import React from 'react'
import Table from "@/components/Table";
import Header from "@/components/Header";
import { usePlayers } from "@/hooks/usePlayers";


const Page = () => {
  const { rankedUsers, columns, onClickHandler, getRowClassName } = usePlayers();

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,#f8fafc_0%,#e2e8f0_100%)] py-12 px-4">
      <div className="max-w-[1200px] mx-auto">
        <Header />

        <Table 
          data={rankedUsers} 
          columns={columns} 
          onRowClick={onClickHandler}
          rowClassName={getRowClassName}
          id="leaderboard"
        />
      </div>
    </main>
  );
}

export default Page