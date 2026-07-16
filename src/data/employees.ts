import { type Employee } from "../types/employee";

export const initialEmployees: Employee[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john@gmail.com",
    department: "Frontend",                 
    salary: 45000,
    status: "Active",
  },
  {
    id: 2,
    name: "Alice Smith",
    email: "alice@gmail.com",
    department: "Backend",
    salary: 55000,
    status: "Active",
  },
  {
    id: 3,
    name: "David Lee",
    email: "david@gmail.com",
    department: "UI/UX",
    salary: 40000,
    status: "Inactive",
  },
];                                      