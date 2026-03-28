import React, { useMemo } from "react";
import Image from "next/image";
import { users } from "@/data/users";
import { Player } from "@/types/players";
import { Column } from "@/components/Table";

export const usePlayers = () => {
  const rankedUsers = useMemo(() => {
    const sorted = [...users].sort((a, b) => b.score - a.score);
    return sorted.map((user) => ({
      ...user,
      rank: sorted.findIndex(u => u.score === user.score) + 1
    }));
  }, []);

  const columns: Column<Player>[] = [
    {
      key: "avatarUrl",
      header: "Avatar",
      render: (player) => (
        <div className="flex items-center gap-4">
          <Image 
            src={player.avatarUrl} 
            alt={player.name} 
            className="w-11 h-11 rounded-xl object-cover border-2 border-slate-200 shadow-sm transition-transform duration-200 group-hover:scale-110" 
            width={44} 
            height={44}
          />
        </div>
      ),
    },
    {
      key: "name",
      header: "Name",
      sortable: true,
    },
    {
      key: "score",
      header: "Score",
      sortable: true,
      align: "center",
      render: (player) => (
        <span className="font-bold text-blue-500 text-[1.1rem]">
          {player.score.toLocaleString()}
        </span>
      ),
    },
    {
      key: "rank",
      header: "Rank",
      sortable: true,
      align: "center",
      render: (player) => (
        <div className="flex justify-center items-center">
          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-extrabold text-[0.875rem] border transition-transform duration-200
            ${player.rank === 1 ? 'bg-linear-to-br from-amber-400 to-yellow-400 text-black border-amber-600 shadow-[0_2px_4px_rgba(184,134,11,0.3)]' :
              player.rank === 2 ? 'bg-linear-to-br from-slate-300 to-slate-400 text-black border-slate-500 shadow-[0_2px_4px_rgba(71,85,105,0.3)]' :
              player.rank === 3 ? 'bg-linear-to-br from-amber-600 to-amber-700 text-white border-amber-800 shadow-[0_2px_4px_rgba(146,64,14,0.3)]' :
              'bg-slate-100 text-slate-500 border-slate-200'}`}
          >
            {player.rank}
          </span>
        </div>
      ),
    }
  ];

  const onClickHandler = (player: Player) => {
    alert(`player information ${JSON.stringify(player, null, 2)}`)
  };

  const getRowClassName = (player: Player) => {
    if (player.rank === 1) return "bg-linear-to-r from-amber-400/10 to-transparent relative after:content-[''] after:absolute after:left-0 after:top-0 after:bottom-0 after:w-1.5 after:bg-amber-400 after:shadow-[2px_0_4px_rgba(251,191,36,0.3)] [&_td:first-child]:font-extrabold [&_td:first-child]:text-amber-700";
    if (player.rank === 2) return "bg-linear-to-r from-slate-400/10 to-transparent relative after:content-[''] after:absolute after:left-0 after:top-0 after:bottom-0 after:w-1.5 after:bg-slate-400 after:shadow-[2px_0_4px_rgba(148,163,184,0.3)] [&_td:first-child]:font-bold [&_td:first-child]:text-slate-600";
    if (player.rank === 3) return "bg-linear-to-r from-amber-700/10 to-transparent relative after:content-[''] after:absolute after:left-0 after:top-0 after:bottom-0 after:w-1.5 after:bg-amber-700 after:shadow-[2px_0_4px_rgba(180,83,9,0.3)] [&_td:first-child]:font-bold [&_td:first-child]:text-amber-900";
    return "";
  };

  return {
    rankedUsers,
    columns,
    onClickHandler,
    getRowClassName,
  };
};
