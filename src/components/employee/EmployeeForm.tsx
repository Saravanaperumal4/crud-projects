import { useEffect, useState } from "react";
import type { Employee } from "../../types/employee";

type EmployeeFormProps = {
  employee: Employee | null;
  isEditing: boolean;
  onAddEmployee: (employee: Employee) => void;
  onUpdateEmployee: (employee: Employee) => void;
};

const inputClass =
  "w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100";

const labelClass = "mb-1.5 block text-sm font-medium text-slate-600";

const EmployeeForm = ({ employee, isEditing, onAddEmployee, onUpdateEmployee }: EmployeeFormProps) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    salary: "",
    status: "Active",
  });

  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name,
        email: employee.email,
        department: employee.department,
        salary: employee.salary.toString(),
        status: employee.status,
      });
    } else {
      setFormData({ name: "", email: "", department: "", salary: "", status: "Active" });
    }
  }, [employee]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const employeeData: Employee = {
      id: employee?.id ?? 0,
      name: formData.name,
      email: formData.email,
      department: formData.department,
      salary: Number(formData.salary),
      status: formData.status as "Active" | "Inactive",
    };

    if (isEditing) {
      onUpdateEmployee(employeeData);
    } else {
      onAddEmployee(employeeData);
    }

    setFormData({ name: "", email: "", department: "", salary: "", status: "Active" });
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className={labelClass}>Employee Name</label>
        <input type="text" name="name" placeholder="Enter employee name" value={formData.name} onChange={handleChange} className={inputClass} required />
      </div>

      <div>
        <label className={labelClass}>Email</label>
        <input type="email" name="email" placeholder="Enter email" value={formData.email} onChange={handleChange} className={inputClass} required />
      </div>

      <div>
        <label className={labelClass}>Department</label>
        <input type="text" name="department" placeholder="Enter department" value={formData.department} onChange={handleChange} className={inputClass} required />
      </div>

      <div>
        <label className={labelClass}>Salary</label>
        <input type="number" name="salary" placeholder="Enter salary" value={formData.salary} onChange={handleChange} className={inputClass} required />
      </div>

      <div>
        <label className={labelClass}>Status</label>
        <select name="status" value={formData.status} onChange={handleChange} className={inputClass}>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="flex items-end">
        <button
          type="submit"
          className={`w-full rounded-lg py-2.5 text-sm font-semibold text-white transition-all active:scale-95 ${
            isEditing ? "bg-amber-500 hover:bg-amber-600" : "bg-indigo-600 hover:bg-indigo-700"
          }`}
        >
          {isEditing ? "Update Employee" : "Save Employee"}
        </button>
      </div>
    </form>
  );
};

export default EmployeeForm;