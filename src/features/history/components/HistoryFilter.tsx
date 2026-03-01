import { EXCHANGE_STATUS_CONFIG, type ExchangeStatus } from "@/features/exchange/constants";
import { IoClose } from "react-icons/io5";

interface Props {
  value: ExchangeStatus | "";
  onChange: (status: ExchangeStatus | "") => void;
}

export default function HistoryFilter({ value, onChange }: Props) {

  const STATUS_OPTIONS = Object.entries(EXCHANGE_STATUS_CONFIG);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value as ExchangeStatus | "");
  };

  const handleClear = () => {
    onChange("");
  };

  return (
    <div className="flex items-center gap-0">
      <select
        value={value}
        onChange={handleChange}
        className="
            select select-bordered min-w-44
            border-b-3 border-t-base-100 border-l-base-100 border-r-base-100
            focus-within:ring-0
            focus-within:ring-offset-0
            focus-within:outline-none
            focus-within:border-b-secondary
        "
      >
        <option value="" disabled>Estado</option>
        {STATUS_OPTIONS.map(([status, config]) => (
            <option key={status} value={status} className="hover:font-semibold active:text-base-content active:font-semibold active:bg-base-200">
            {config.label}
            </option>
        ))}
      </select>

      {value && (
        <button
          onClick={handleClear}
          className="btn btn-link text-base-content no-underline btn-sm btn-circle hover:bg-base-200/50"
        >
          <IoClose size={18} />
        </button>
      )}
    </div>
  );
}