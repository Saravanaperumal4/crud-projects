type StatCardProps = {
  title: string;
  value: number;
  color: string;
};

const StatCard = ({ title, value, color }: StatCardProps) => {
  return (
    <div
      className={`rounded-xl p-6 shadow-lg text-white ${color} transition-transform duration-300 hover:scale-105`}
    >
      <h3 className="text-lg font-medium">{title}</h3>

      <p className="text-4xl font-bold mt-3">{value}</p>
    </div>
  );
};

export default StatCard;