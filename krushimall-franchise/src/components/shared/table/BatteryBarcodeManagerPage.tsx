import { useEffect } from "react";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { Table } from "@tanstack/react-table";

const PAGE_SIZES = [10, 20, 30, 40, 50, 100];

const getPageNumbers = (current: number, total: number): (number | "...")[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 4) return [1, 2, 3, 4, 5, "...", total];
  if (current >= total - 3) {
    return [1, "...", total - 4, total - 3, total - 2, total - 1, total];
  }
  return [1, "...", current - 1, current, current + 1, "...", total];
};

const arrowClass =
  "dark:hover:bg-dark-700 inline-flex size-8 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-transparent dark:text-gray-400";

export function BarcodePagination<T>({ table }: { table: Table<T> }) {
  const { pageIndex, pageSize } = table.getState().pagination;
  const total = table.getFilteredRowModel().rows.length;
  const pageCount = table.getPageCount();

  // e.g. the last item on the last page moves to the other tab
  useEffect(() => {
    if (pageCount > 0 && pageIndex >= pageCount) {
      table.setPageIndex(pageCount - 1);
    }
  }, [table, pageIndex, pageCount]);

  if (total === 0) return null;

  return (
    <div className="dark:border-dark-700 mt-2 flex flex-col gap-4 border-t border-gray-200 pt-4 md:flex-row md:items-center">
      <div className="flex items-center justify-center gap-2 text-sm text-gray-600 md:w-1/3 md:justify-start dark:text-gray-400">
        <span>Show</span>
        <Menu as="div" className="relative inline-block w-20 text-left">
          <MenuButton className="dark:border-dark-600 dark:bg-dark-700 flex w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-700 shadow-sm focus:outline-none dark:text-gray-200">
            <span>{pageSize}</span>
            <ChevronDownIcon className="ml-2 size-4" />
          </MenuButton>
          <MenuItems
            anchor="bottom start"
            className="dark:bg-dark-700 dark:border-dark-600 z-[200] w-20 space-y-0.5 rounded-lg border border-gray-200 bg-white p-1 shadow-xl [--anchor-gap:6px] focus:outline-none"
          >
            {PAGE_SIZES.map((size) => (
              <MenuItem key={size}>
                <button
                  type="button"
                  onClick={() =>
                    table.setPagination({ pageIndex: 0, pageSize: size })
                  }
                  className={`flex w-full rounded-md px-3 py-1.5 text-sm font-medium ${
                    size === pageSize
                      ? "bg-primary-500 text-white"
                      : "dark:data-focus:bg-dark-600 text-gray-700 data-focus:bg-gray-100 dark:text-gray-200"
                  }`}
                >
                  {size}
                </button>
              </MenuItem>
            ))}
          </MenuItems>
        </Menu>
        <span>entries</span>
      </div>

      <div className="flex justify-center md:w-1/3">
        <div className="dark:border-dark-700 dark:bg-dark-800 inline-flex items-center space-x-1 rounded-lg border border-gray-200 bg-white p-1 shadow-sm">
          <button
            type="button"
            aria-label="Previous page"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className={arrowClass}
          >
            <ChevronLeftIcon className="size-4" />
          </button>
          {getPageNumbers(pageIndex + 1, pageCount).map((page, idx) =>
            page === "..." ? (
              <span
                key={`dots-${idx}`}
                className="inline-flex size-8 items-center justify-center text-sm font-medium text-gray-400"
              >
                ...
              </span>
            ) : (
              <button
                key={page}
                type="button"
                onClick={() => table.setPageIndex(page - 1)}
                className={`inline-flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors ${
                  page === pageIndex + 1
                    ? "bg-primary-500 text-white"
                    : "dark:hover:bg-dark-700 text-gray-600 hover:bg-gray-100 dark:text-gray-300"
                }`}
              >
                {page}
              </button>
            ),
          )}
          <button
            type="button"
            aria-label="Next page"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className={arrowClass}
          >
            <ChevronRightIcon className="size-4" />
          </button>
        </div>
      </div>

      <div className="flex justify-center text-sm text-gray-500 md:w-1/3 md:justify-end dark:text-gray-400">
        {pageIndex * pageSize + 1} -{" "}
        {Math.min((pageIndex + 1) * pageSize, total)} of {total} entries
      </div>
    </div>
  );
}
