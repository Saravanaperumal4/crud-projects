import type { Employee } from "../../types/employee";

type EmployeeTableProps = {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
};

const EmployeeTable = ({ employees, onEdit, onDelete }: EmployeeTableProps) => {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm border border-slate-200">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-5 py-3 text-left font-medium text-slate-500">Name</th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">Email</th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">Department</th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">Salary</th>
              <th className="px-5 py-3 text-center font-medium text-slate-500">Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-slate-400">
                  No employees found.
                </td>
              </tr>
            )}

            {employees.map((employee, i) => (
              <tr
                key={employee.id}
                style={{ animationDelay: `${i * 30}ms` }}
                className="border-b border-slate-50 last:border-0 hover:bg-indigo-50/40 transition-colors animate-slideDown"
              >
                <td className="px-5 py-3 font-medium text-slate-700">{employee.name}</td>
                <td className="px-5 py-3 text-slate-500">{employee.email}</td>
                <td className="px-5 py-3 text-slate-500">{employee.department}</td>
                <td className="px-5 py-3 text-slate-700">₹ {employee.salary.toLocaleString()}</td>

                <td className="px-5 py-3">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => onEdit(employee)}
                      className="rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-600 hover:bg-amber-100 active:scale-95 transition-all"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => onDelete(employee)}
                      className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-100 active:scale-95 transition-all"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeTable;