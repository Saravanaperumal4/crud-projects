import { useState } from "react";
import EmployeeTable from "../../components/employee/EmployeeTable";
import EmployeeForm from "../../components/employee/EmployeeForm";
import EmployeeModal from "../../components/employee/EmployeeModal";
import type { Employee } from "../../types/employee";
import { initialEmployees } from "../../data/employees";
import DeleteEmployeeModal from "../../components/employee/DeleteEmployeeModal";
import SearchBar from "../../components/employee/SearchBar";
import DepartmentFilter from "../../components/employee/DepartmentFilter";
import Pagination from "../../components/employee/Pagination";

const Employees = () => {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(null);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const employeesPerPage = 10;

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(search.toLowerCase()) ||
      employee.email.toLowerCase().includes(search.toLowerCase());
    const matchesDepartment = department === "All" || employee.department === department;
    return matchesSearch && matchesDepartment;
  });

  const indexOfLastEmployee = currentPage * employeesPerPage;
  const indexOfFirstEmployee = indexOfLastEmployee - employeesPerPage;
  const currentEmployees = filteredEmployees.slice(indexOfFirstEmployee, indexOfLastEmployee);
  const totalPages = Math.ceil(filteredEmployees.length / employeesPerPage);

  const openAddModal = () => {
    setSelectedEmployee(null);
    setIsEditing(false);
    setOpenModal(true);
  };

  const editEmployee = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsEditing(true);
    setOpenModal(true);
  };

  const updateEmployee = (updatedEmployee: Employee) => {
    setEmployees((prev) =>
      prev.map((employee) => (employee.id === updatedEmployee.id ? updatedEmployee : employee))
    );
    setOpenModal(false);
    setIsEditing(false);
    setSelectedEmployee(null);
  };

  const addEmployee = (employee: Employee) => {
    const updatedEmployees = [...employees, { ...employee, id: Date.now() }];
    setEmployees(updatedEmployees);
    setCurrentPage(Math.ceil(updatedEmployees.length / employeesPerPage));
    setOpenModal(false);
  };

  const handleDeleteClick = (employee: Employee) => {
    setEmployeeToDelete(employee);
    setDeleteModal(true);
  };

  const confirmDelete = () => {
    if (!employeeToDelete) return;
    setEmployees((prev) => prev.filter((emp) => emp.id !== employeeToDelete.id));
    setDeleteModal(false);
    setEmployeeToDelete(null);
  };

  return (
  <div className="min-h-screen w-full bg-slate-50 px-6 py-4">
    <div className="w-full space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-3xl font-bold text-slate-800">Employee Management</p>

        <button
          onClick={openAddModal}
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm shadow-indigo-200 transition-all duration-150 hover:bg-indigo-700 active:scale-95"
        >
          + Add Employee
        </button>
      </div>

      {/* Filters */}
      <div className="grid gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm sm:grid-cols-2">
        <SearchBar search={search} setSearch={setSearch} />
        <DepartmentFilter value={department} onChange={setDepartment} />
      </div>

      {/* Table */}
      <EmployeeTable employees={currentEmployees} onEdit={editEmployee} onDelete={handleDeleteClick} />

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />

      {/* Add / Edit Modal */}
      <EmployeeModal
        isOpen={openModal}
        title={isEditing ? "Edit Employee" : "Add Employee"}
        onClose={() => setOpenModal(false)}
      >
        <EmployeeForm
          employee={selectedEmployee}
          isEditing={isEditing}
          onAddEmployee={addEmployee}
          onUpdateEmployee={updateEmployee}
        />
      </EmployeeModal>

      {/* Delete Modal */}
      <DeleteEmployeeModal
        isOpen={deleteModal}
        employeeName={employeeToDelete?.name || ""}
        onCancel={() => {
          setDeleteModal(false);
          setEmployeeToDelete(null);
        }}
        onConfirm={confirmDelete}
      />
    </div>
  </div>
);
};

export default Employees;