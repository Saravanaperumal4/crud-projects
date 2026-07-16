const Navbar = () => {
  return (
    <header className="h-16 bg-blue-600 text-white flex items-center justify-between px-6 shadow">
      <h1 className="text-xl font-bold">Employee Management</h1>

      <div className="flex items-center gap-4">
        <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold">
          Admin
        </button>
      </div>
    </header>
  );
};

export default Navbar;