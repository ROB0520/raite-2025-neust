import React, { useState } from "react";

type Props = {
  pendingType: string;
  setPendingType: (v: string) => void;
  pendingCategory: string;
  setPendingCategory: (v: string) => void;
  pendingText: string;
  setPendingText: (v: string) => void;
  isLoading: boolean;
  onApply: () => void;
  onReset: () => void;
};

export const TransactionsFilters = ({
  pendingType,
  setPendingType,
  pendingCategory,
  setPendingCategory,
  pendingText,
  setPendingText,
  isLoading,
  onApply,
  onReset,
}: Props) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4">
      {/* Mobile toggle: visible only on small screens */}
      <div className="md:hidden mb-2 flex justify-end">
        <button
          className="btn btn-outline btn-sm"
          aria-expanded={open}
          aria-controls="transactions-filters"
          onClick={() => setOpen(v => !v)}
        >
          {open ? "Hide filters" : "Show filters"}
        </button>
      </div>

      <div id="transactions-filters" className={`${open ? "block" : "hidden"} md:block`}>
        <div className="flex flex-col md:flex-row md:items-center md:gap-3 gap-2">
          <select
            aria-label="Filter by type"
            className="select w-full md:w-48"
            value={pendingType}
            onChange={e => setPendingType(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
            <option value="Incoming">Incoming</option>
            <option value="Transfer">Transfer</option>
          </select>

          <input
            aria-label="Filter category"
            className="input w-full md:w-48"
            placeholder="Filter category"
            value={pendingCategory}
            onChange={e => setPendingCategory(e.target.value)}
          />

          <input
            aria-label="Search"
            className="input w-full md:flex-1"
            placeholder="Search hash, category or description"
            value={pendingText}
            onChange={e => setPendingText(e.target.value)}
          />

          <div className="flex w-full md:w-auto md:flex-row flex-col gap-2 md:justify-end">
            <button className="btn btn-primary w-full md:w-auto" disabled={isLoading} onClick={onApply}>
              Search
            </button>
            <button className="btn btn-error w-full md:w-auto" disabled={isLoading} onClick={onReset}>
              Reset Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionsFilters;
