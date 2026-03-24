import { FiscalItem } from "@/data/shiga";
import { formatJPYShort, formatPerCapitaMan } from "@/lib/format";

type Props = {
  label: string;
  items: FiscalItem[];
  population: number;
  color: "teal" | "indigo";
};

function totalAmount(items: FiscalItem[]): number {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

export function SummaryCard({ label, items, population, color }: Props) {
  const total = totalAmount(items);
  const perPerson = Math.round((total * 1_000_000) / population / 10000); // 万円/人

  const colorMap = {
    teal: {
      bg: "bg-teal-50",
      border: "border-teal-200",
      label: "text-teal-700",
      value: "text-teal-900",
      badge: "bg-teal-100 text-teal-700",
    },
    indigo: {
      bg: "bg-indigo-50",
      border: "border-indigo-200",
      label: "text-indigo-700",
      value: "text-indigo-900",
      badge: "bg-indigo-100 text-indigo-700",
    },
  };
  const c = colorMap[color];

  return (
    <div className={`rounded-2xl border ${c.bg} ${c.border} p-6`}>
      <p className={`text-sm font-medium ${c.label} mb-1`}>{label}</p>
      <p className={`text-3xl font-bold ${c.value}`}>
        {formatJPYShort(total)}
      </p>
      <p className={`mt-2 inline-block text-xs px-2 py-1 rounded-full ${c.badge}`}>
        1人あたり {formatPerCapitaMan(total, population)}/年
      </p>
    </div>
  );
}
