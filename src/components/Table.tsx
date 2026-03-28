"use client";

import React, { useState, useMemo, useId } from "react";


export interface Column<T> {
  key: keyof T;
  header: string;
  sortable?: boolean;
  align?: "left" | "center" | "right";
  render?: (item: T) => React.ReactNode;
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  title?: string;
  onRowClick?: (item: T) => void;
  rowClassName?: (item: T) => string;
  id?: string;
}

type SortOrder = "asc" | "desc" | null;

export default function Table<T>({ data, columns, title, onRowClick, rowClassName, id }: TableProps<T>) {
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>(null);

  const internalId = useId();
  const tableId = id || internalId.replace(/:/g, "");

  const handleSort = (key: keyof T) => {
    if (sortKey === key) {
      if (sortOrder === "asc") {
        setSortOrder("desc");
      } else if (sortOrder === "desc") {
        setSortOrder(null);
        setSortKey(null);
      } else {
        setSortOrder("asc");
      }
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  const sortedData = useMemo(() => {
    if (!sortKey || !sortOrder) return data;

    return [...data].sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];

      if (aValue === bValue) return 0;

      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortOrder === "asc" ? aValue - bValue : bValue - aValue;
      }

      const aString = String(aValue).toLowerCase();
      const bString = String(bValue).toLowerCase();

      if (sortOrder === "asc") {
        return aString.localeCompare(bString);
      } else {
        return bString.localeCompare(aString);
      }
    });
  }, [data, sortKey, sortOrder]);

  const renderSortIcon = (key: keyof T) => {
    if (sortKey !== key) {
      return (
        <svg
          className="w-4 h-4 opacity-30 transition-all duration-200 ease-in-out"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="m7 15 5 5 5-5" />
          <path d="m7 9 5-5 5 5" />
        </svg>
      );
    }

    return (
      <svg
        className={`w-4 h-4 opacity-100 text-blue-500 transition-all duration-200 ease-in-out ${sortOrder === 'desc' ? 'rotate-180' : ''}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="m18 15-6-6-6 6" />
      </svg>
    );
  };

  return (
    <div className="w-full max-w-[1200px] my-8 mx-auto p-4 font-sans" id={`${tableId}-container`}>
      {title && <h2 id={`${tableId}-title`} className="text-[1.75rem] font-extrabold text-slate-900 mb-8 tracking-tight text-center">{title}</h2>}
      <div 
        className="bg-white rounded-2xl border border-slate-200 shadow-md overflow-auto max-h-[clamp(400px,70vh,800px)] transition-all duration-200 ease-in-out outline-none relative [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-white hover:[&::-webkit-scrollbar-thumb]:bg-slate-400" 
        role="region" 
        aria-labelledby={title ? `${tableId}-title` : undefined} 
        tabIndex={0}
      >
        <table className="w-full border-separate border-spacing-0 text-left" aria-describedby={title ? `${tableId}-title` : undefined}>
          <thead className="bg-slate-50 sticky top-0 z-10 transition-colors duration-200">
            <tr>
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  className={`p-0 text-[0.75rem] font-bold text-slate-500 uppercase tracking-widest border-b-2 border-slate-200 whitespace-nowrap backdrop-blur-md bg-slate-50/95 sticky top-0 z-20 first:pl-8`}
                  scope="col"
                  aria-sort={sortKey === column.key ? (sortOrder === "asc" ? "ascending" : sortOrder === "desc" ? "descending" : "none") : undefined}
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      className="w-full py-5 px-6 text-inherit font-inherit bg-transparent border-none cursor-pointer block transition-all duration-200 outline-none hover:bg-slate-100 focus-visible:bg-slate-100 hover:text-slate-900 focus-visible:text-slate-900 focus-visible:ring-inset focus-visible:ring-2 focus-visible:ring-blue-500"
                      onClick={() => handleSort(column.key)}
                      aria-label={`Sort by ${column.header}${sortKey === column.key ? ` (currently ${sortOrder === 'asc' ? 'ascending' : 'descending'})` : ''}`}
                    >
                      <div className={`flex items-center gap-2 ${
                        column.align === 'center' ? 'justify-center' : 
                        column.align === 'right' ? 'justify-end' : 'justify-start'
                      }`}>
                        {column.header}
                        {renderSortIcon(column.key)}
                      </div>
                    </button>
                  ) : (
                    <div className={`py-5 px-6 flex items-center gap-2 cursor-default ${
                      column.align === 'center' ? 'justify-center' : 
                      column.align === 'right' ? 'justify-end' : 'justify-start'
                    }`}>
                      {column.header}
                    </div>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white">
            {sortedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-12 text-slate-500 italic">No data available</td>
              </tr>
            ) : (
              sortedData.map((item, index) => (
                <tr 
                  key={index} 
                  onClick={() => onRowClick?.(item)}
                  className={`group transition-all duration-200 hover:bg-slate-50 hover:scale-[1.002] animate-fade-in ${onRowClick ? "cursor-pointer" : ""} ${rowClassName ? rowClassName(item) : ""}`}
                  tabIndex={onRowClick ? 0 : undefined}
                  onKeyDown={(e) => {
                    if (onRowClick && (e.key === 'Enter' || e.key === ' ')) {
                      onRowClick(item);
                    }
                  }}
                >
                  {columns.map((column) => (
                    <td 
                      key={String(column.key)} 
                      data-label={column.header}
                      className={`py-5 px-6 text-[0.9375rem] text-slate-900 border-b border-slate-200 transition-all duration-200 first:pl-8 last:border-b-1 ${
                        column.align === 'center' ? 'text-center' : 
                        column.align === 'right' ? 'text-right' : 'text-left'
                      }`}
                    >
                      {column.render ? column.render(item) : String(item[column.key])}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
