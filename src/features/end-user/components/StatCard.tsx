type StatCardProps={
    value:string;
    label:string;
} 

export const StatCard = ({ value, label }: StatCardProps) => {
  return (
    <div className="flex flex-col gap-1 rounded-2xl border border-accent/30 bg-surface p-3 shadow-sm sm:px-4 sm:py-3">
      <p className="text-2xl font-bold text-primary">{value}</p>
      <p className="text-xs font-semibold text-dark sm:text-sm">{label}</p>
    </div>
  );
};
