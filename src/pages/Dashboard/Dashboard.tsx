import StatCard from "../../components/dashboard/StatCard";

const Dashboard = () => {
  return (
    <div className="max-w-full">
      <h1 className="text-4xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <StatCard
          title="Employees"
          value={125}
          color="bg-blue-600"
        />

        <StatCard
          title="Departments"
          value={8}
          color="bg-green-600"
        />

        <StatCard
          title="Projects"
          value={26}
          color="bg-purple-600"
        />

        <StatCard
          title="Tasks"
          value={98}
          color="bg-orange-500"
        />

      </div>
    </div>
  );
};

export default Dashboard; 