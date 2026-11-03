type StatCardProps={
    value:string;
    label:string;
} 

export const StatCard = ({ value, label }: StatCardProps) => {
  return (
    <div className="flex flex-col bg-white rounded-2xl shadow-md p-4 m-4 ">
      <p className="text-3xl font-bold">{value}</p>
      <p className="text-lg font-semibold">{label}</p>
    </div>
  );
};
