type Props = {
  value: number;
  count: number;
};

export function Rating({ value, count }: Props) {
  const stars = Array.from(
    { length: 5 },
    (_, index) => index < Math.round(value)
  );

  return (
    <div className="flex items-center gap-2 text-sm text-slate-600">
      <div className="flex items-center gap-1">
        {stars.map((filled, index) => (
          <span
            key={`${filled}-${index}`}
            className={filled ? "text-ochre" : "text-slate-300"}
          >
            *
          </span>
        ))}
      </div>
      <span>
        {value.toFixed(1)} ({count} تقييم)
      </span>
    </div>
  );
}
