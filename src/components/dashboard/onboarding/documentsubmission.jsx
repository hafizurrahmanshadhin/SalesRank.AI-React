import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CheckCircle, XCircle } from "lucide-react";
import { useState } from "react";

const documentData = [
  {
    name: "Olivia Smith",
    documents: { id: true, contract: true, tax: true },
    dueDate: "Oct 25, 2030",
    status: "Reviewed",
  },
  {
    name: "Laura Smith",
    documents: { id: true, contract: true, tax: false },
    dueDate: "Oct 24, 2030",
    status: "Pending",
  },
  {
    name: "Michael Johnson",
    documents: { id: true, contract: false, tax: true },
    dueDate: "Oct 22, 2030",
    status: "Overdue",
  },
  {
    name: "Derek Hughes",
    documents: { id: true, contract: true, tax: true },
    dueDate: "Oct 26, 2030",
    status: "Reviewed",
  },
  {
    name: "Anna Lee",
    documents: { id: false, contract: true, tax: false },
    dueDate: "Oct 23, 2030",
    status: "Pending",
  },
];

const statusColors = {
  Reviewed: "bg-indigo-100 text-indigo-600",
  Pending: "bg-red-100 text-red-600",
  Overdue: "bg-yellow-100 text-yellow-600",
};

export default function DocumentSubmissionTable() {
  const [department, setDepartment] = useState("Marketing");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredData =
    statusFilter === "All"
      ? documentData
      : documentData.filter((item) => item.status === statusFilter);

  return (
    <div className="">
      {/* Header Controls */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">
          Document Submission
        </h2>
        <div className="flex gap-3">
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="border border-gray-300 rounded px-3 py-1 text-sm"
          >
            <option>Marketing</option>
            <option>Engineering</option>
            <option>HR</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded px-3 py-1 text-sm"
          >
            <option>All</option>
            <option>Reviewed</option>
            <option>Pending</option>
            <option>Overdue</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-100">
              <TableHead>New Hires Name</TableHead>
              <TableHead className="text-center" colSpan={3}>
                Required Documents
              </TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
            <TableRow className="bg-gray-50">
              <TableHead />
              <TableHead className="text-center">ID Verification</TableHead>
              <TableHead className="text-center">Contract</TableHead>
              <TableHead className="text-center">Tax Form</TableHead>
              <TableHead />
              <TableHead />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.map((item, i) => (
              <TableRow key={i} className="hover:bg-gray-50">
                <TableCell className="font-medium">{item.name}</TableCell>
                {["id", "contract", "tax"].map((doc) => (
                  <TableCell key={doc} className="text-center">
                    {item.documents[doc] ? (
                      <CheckCircle
                        className="text-yellow-500 mx-auto"
                        size={18}
                      />
                    ) : (
                      <XCircle className="text-red-500 mx-auto" size={18} />
                    )}
                  </TableCell>
                ))}
                <TableCell>{item.dueDate}</TableCell>
                <TableCell>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      statusColors[item.status]
                    }`}
                  >
                    {item.status}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
