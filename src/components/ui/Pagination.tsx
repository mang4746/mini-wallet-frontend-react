import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { ImNext2, ImPrevious2 } from "react-icons/im";
import type { PaginationType } from "@/types";

interface Props {
  pagination: PaginationType
  onPageChange: (page: number) => void
  onPerPageChange: (perPage: number) => void
  perPageOptions?: number[]
}

export default function Pagination({ 
  pagination, 
  onPageChange,
  onPerPageChange,
  perPageOptions = [5, 10, 25, 50]
}: Props) {
  const {
    current_page,
    total_pages,
    total_count,
    per_page,
  } = pagination;

  const from = (current_page - 1) * per_page + 1;
  const to = Math.min(current_page * per_page, total_count);

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">

      {/* Selector per page */}
      <div className="flex items-center gap-1">
        <span className="text-sm text-base-content/60">Mostrar</span>
        <select
          className="
            select select-sm select-bordered min-w-15
            text-base-content/60 
            border-b-3 border-t-base-100 border-l-base-100 border-r-base-100
            focus-within:ring-0
            focus-within:ring-offset-0
            focus-within:outline-none
            focus-within:border-b-secondary
          "
          value={per_page}
          onChange={(e) => onPerPageChange(Number(e.target.value))}
        >
          {perPageOptions.map((option) => (
            <option key={option} value={option} className="hover:font-semibold active:text-base-content active:font-semibold active:bg-base-200">
              {option}
            </option>
          ))}
        </select>
      </div>

      {/* Navegación */}
      <div className="join items-center">
        <div className="join-item font-medium text-base-content/60 min-w-30 text-center">
          {from} - {to} de {total_count}
        </div>

        <button
          disabled={current_page === 1}
          onClick={() => onPageChange(1)}
          className="join-item btn btn-link text-base-content/60 p-2 hover:text-primary hover:bg-primary/10 p-2 rounded-full disabled:opacity-30"
        >
          <ImPrevious2 size={18} />
        </button>

        <button
          disabled={current_page === 1}
          onClick={() => onPageChange(current_page - 1)}
          className="join-item btn btn-link text-base-content/60 p-2 hover:text-primary hover:bg-primary/10 p-2 rounded-full disabled:opacity-30"
        >
          <IoIosArrowBack size={18} />
        </button>

        <button
          disabled={current_page === total_pages || total_pages === 0}
          onClick={() => onPageChange(current_page + 1)}
          className="join-item btn btn-link text-base-content/60 p-2 hover:text-primary hover:bg-primary/10 p-2 rounded-full disabled:opacity-30"
        >
          <IoIosArrowForward size={18} />
        </button>

        <button
          disabled={current_page === total_pages || total_pages === 0}
          onClick={() => onPageChange(total_pages)}
          className="join-item btn btn-link text-base-content/60 p-2 hover:text-primary hover:bg-primary/10 p-2 rounded-full disabled:opacity-30"
        >
          <ImNext2 size={18} />
        </button>
      </div>
    </div>
  );
}