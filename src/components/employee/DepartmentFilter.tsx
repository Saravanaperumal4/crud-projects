type DepartmentFilterProps = {
  value: string;
  onChange: (value: string) => void;
};

const departments = ["All", "Frontend", "Backend", "UI/UX", "Testing", "HR"];

const DepartmentFilter = ({ value, onChange }: DepartmentFilterProps) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none transition-colors focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
    >
      {departments.map((department) => (
        <option key={department} value={department}>
          {department}
        </option>
      ))}
    </select>
  );
};

export default DepartmentFilter;