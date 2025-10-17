import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type PaginationButtonProps = {
  currentPage: number;
  totalItems: number;
  setCurrentPage: (page: number) => void;
};

const ITEMS_PER_PAGE = 20;

export const PaginationButton = ({ currentPage, totalItems, setCurrentPage }: PaginationButtonProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // compute number of pages (1-based count)
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
  const isPrevButtonDisabled = currentPage <= 0;
  const isNextButtonDisabled = currentPage >= Math.max(0, totalPages - 1);

  const [pageInput, setPageInput] = useState<string>(String(currentPage + 1));

  useEffect(() => {
    setPageInput(String(currentPage + 1));
  }, [currentPage]);

  if (isNextButtonDisabled && isPrevButtonDisabled) return null;

  const updatePageInUrl = (page: number) => {
    try {
      const params = new URLSearchParams(Array.from(searchParams.entries()));
      // store page as 1-based in the URL (page=1 means first page)
      params.set("page", String(page + 1));
      const url = `${pathname}?${params.toString()}`;
      if (typeof window !== "undefined" && window.history && window.history.pushState) {
        // update URL without triggering scroll
        window.history.pushState({}, "", url);
      } else {
        router.push(url);
      }
    } catch {
      // fallback: do nothing
    }
  };

  const setPageFromInput = (value?: string) => {
    const raw = value ?? pageInput;
    const n = parseInt(raw, 10);
    if (Number.isNaN(n)) {
      // reset input to current
      setPageInput(String(currentPage + 1));
      return;
    }
    let clamped = n;
    if (clamped < 1) clamped = 1;
    if (totalPages > 0 && clamped > totalPages) clamped = totalPages;
    // convert to 0-based
    const zeroBased = clamped - 1;
    if (zeroBased !== currentPage) {
      setCurrentPage(zeroBased);
      updatePageInUrl(zeroBased);
    }
    setPageInput(String(clamped));
  };

  return (
    <div className="mt-5 join justify-end flex px-4">
      <button
        className="join-item btn"
        disabled={isPrevButtonDisabled}
        onClick={() => {
          const next = currentPage - 1;
          setCurrentPage(next);
          updatePageInUrl(next);
        }}
      >
        «
      </button>
      <div className="join-item btn flex items-center gap-2">
        <span>Page</span>
        <input
          aria-label="Page number"
          className="input input-xs w-10 text-center"
          value={pageInput}
          onChange={e => setPageInput(e.target.value)}
          onBlur={() => setPageFromInput()}
          onKeyDown={e => {
            if (e.key === "Enter") {
              e.preventDefault();
              setPageFromInput();
            }
          }}
        />
        <span>/ {totalPages}</span>
      </div>
      <button
        className="join-item btn"
        disabled={isNextButtonDisabled}
        onClick={() => {
          const next = currentPage + 1;
          setCurrentPage(next);
          updatePageInUrl(next);
        }}
      >
        »
      </button>
    </div>
  );
};
