const Sidebar = () => {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-5">
      <h2 className="text-2xl font-bold mb-8">CRUD App</h2>

      <ul className="space-y-4">
        <li className="hover:text-cyan-400 cursor-pointer">Dashboard</li>
        <li className="hover:text-cyan-400 cursor-pointer">Employees</li>
        <li className="hover:text-cyan-400 cursor-pointer">Departments</li>
        <li className="hover:text-cyan-400 cursor-pointer">Reports</li>
        <li className="hover:text-cyan-400 cursor-pointer">Settings</li>
      </ul>
    </aside>
  );
};

export default Sidebar;