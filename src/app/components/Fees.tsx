import { useState } from "react";
import {
  Search,
  Filter,
  Download,
  Plus,
  MoreVertical,
  DollarSign,
  CheckCircle,
  Clock,
  AlertCircle,
  Trash2,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Label } from "./ui/label";

interface FeeItem {
  id: number;
  feeType: string;
  amount: string;
}

const feeTypes = ["TUITION", "TRANSPORT", "ADMISSION", "EXAM", "LIBRARY", "OTHER"];

const feesData = [
  {
    id: 1,
    studentName: "Emma Johnson",
    studentEmail: "emma.j@school.edu",
    grade: "10th Grade",
    class: "10-A",
    avatar: "EJ",
    totalFees: 2500,
    paid: 2500,
    dueDate: "2026-03-15",
    status: "paid",
  },
  {
    id: 2,
    studentName: "Michael Chen",
    studentEmail: "michael.c@school.edu",
    grade: "11th Grade",
    class: "11-B",
    avatar: "MC",
    totalFees: 2500,
    paid: 1250,
    dueDate: "2026-03-20",
    status: "partial",
  },
  {
    id: 3,
    studentName: "Sarah Williams",
    studentEmail: "sarah.w@school.edu",
    grade: "9th Grade",
    class: "9-C",
    avatar: "SW",
    totalFees: 2200,
    paid: 0,
    dueDate: "2026-03-10",
    status: "unpaid",
  },
  {
    id: 4,
    studentName: "James Brown",
    studentEmail: "james.b@school.edu",
    grade: "12th Grade",
    class: "12-A",
    avatar: "JB",
    totalFees: 2800,
    paid: 2800,
    dueDate: "2026-03-01",
    status: "paid",
  },
  {
    id: 5,
    studentName: "Olivia Davis",
    studentEmail: "olivia.d@school.edu",
    grade: "10th Grade",
    class: "10-B",
    avatar: "OD",
    totalFees: 2500,
    paid: 1800,
    dueDate: "2026-03-25",
    status: "partial",
  },
  {
    id: 6,
    studentName: "Lucas Martinez",
    studentEmail: "lucas.m@school.edu",
    grade: "11th Grade",
    class: "11-A",
    avatar: "LM",
    totalFees: 2500,
    paid: 0,
    dueDate: "2026-03-18",
    status: "unpaid",
  },
];

export function Fees() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Define Fees Structure State
  const [standard, setStandard] = useState("");
  const [academicYear, setAcademicYear] = useState("");
  const [paymentCycle, setPaymentCycle] = useState("");
  const [feeItems, setFeeItems] = useState<FeeItem[]>([
    { id: 1, feeType: "", amount: "" },
  ]);

  const totalAmount = feeItems.reduce((sum, item) => {
    const amount = parseFloat(item.amount) || 0;
    return sum + amount;
  }, 0);

  const installmentAmount = paymentCycle === "SEMESTER" ? totalAmount / 2 : 0;

  const handleAddFeeItem = () => {
    const newId = feeItems.length > 0 ? Math.max(...feeItems.map((f) => f.id)) + 1 : 1;
    setFeeItems([...feeItems, { id: newId, feeType: "", amount: "" }]);
  };

  const handleRemoveFeeItem = (id: number) => {
    if (feeItems.length > 1) {
      setFeeItems(feeItems.filter((item) => item.id !== id));
    }
  };

  const handleFeeItemChange = (id: number, field: keyof FeeItem, value: string) => {
    setFeeItems(
      feeItems.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const isFormValid = () => {
    return (
      standard !== "" &&
      academicYear !== "" &&
      paymentCycle !== "" &&
      feeItems.every((item) => item.feeType !== "" && item.amount !== "" && parseFloat(item.amount) > 0)
    );
  };

  // Get available fee types for a specific row (excluding already selected ones in other rows)
  const getAvailableFeeTypes = (currentItemId: number) => {
    const selectedTypes = feeItems
      .filter((item) => item.id !== currentItemId)
      .map((item) => item.feeType)
      .filter((type) => type !== "");
    return feeTypes.filter((type) => !selectedTypes.includes(type));
  };

  const handleSubmit = () => {
    if (isFormValid()) {
      console.log({
        standard,
        academicYear,
        paymentCycle,
        feeItems,
        totalAmount,
        installmentAmount,
      });
      alert("Fees Structure defined successfully!");
    }
  };

  const filteredFees = feesData.filter((fee) => {
    const matchesSearch =
      fee.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fee.studentEmail.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || fee.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "paid":
        return (
          <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
            <CheckCircle className="mr-1 h-3 w-3" />
            Paid
          </Badge>
        );
      case "partial":
        return (
          <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
            <Clock className="mr-1 h-3 w-3" />
            Partial
          </Badge>
        );
      case "unpaid":
        return (
          <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
            <AlertCircle className="mr-1 h-3 w-3" />
            Unpaid
          </Badge>
        );
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">
            Fees Management
          </h1>
          <p className="text-slate-600 mt-1">
            Track and manage student fee payments
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Define Fees Structure
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto scrollbar-hide">
            <DialogHeader>
              <DialogTitle>Define Fees Structure</DialogTitle>
              <DialogDescription>
                Enter the fee structure details below
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              {/* Header Section */}
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="standard">Standard <span className="text-red-500">*</span></Label>
                  <Select value={standard} onValueChange={setStandard}>
                    <SelectTrigger id="standard">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="academicYear">Academic Year <span className="text-red-500">*</span></Label>
                  <Select value={academicYear} onValueChange={setAcademicYear}>
                    <SelectTrigger id="academicYear">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024-25">2024-25</SelectItem>
                      <SelectItem value="2025-26">2025-26</SelectItem>
                      <SelectItem value="2026-27">2026-27</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paymentCycle">Payment Cycle <span className="text-red-500">*</span></Label>
                  <Select value={paymentCycle} onValueChange={setPaymentCycle}>
                    <SelectTrigger id="paymentCycle">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ANNUAL">ANNUAL</SelectItem>
                      <SelectItem value="SEMESTER">SEMESTER</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Fees Breakdown */}
              <div className="space-y-3">
                <Label>Fees Breakdown <span className="text-red-500">*</span></Label>
                {feeItems.map((item, index) => {
                  const availableTypes = getAvailableFeeTypes(item.id);
                  return (
                  <div key={item.id} className="flex items-start gap-3">
                    <div className="flex-1">
                      <Select
                        value={item.feeType}
                        onValueChange={(value) => handleFeeItemChange(item.id, "feeType", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select Fee Type" />
                        </SelectTrigger>
                        <SelectContent>
                          {availableTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex-1">
                      <Input
                        type="number"
                        placeholder="Amount"
                        value={item.amount}
                        onChange={(e) => handleFeeItemChange(item.id, "amount", e.target.value)}
                        min="0"
                        step="0.01"
                      />
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveFeeItem(item.id)}
                      disabled={feeItems.length === 1}
                      className="h-10 w-10 text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                );
                })}
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleAddFeeItem}
                  className="gap-2"
                >
                  <Plus className="h-4 w-4" />
                  Add Fee
                </Button>
              </div>

              {/* Total Amount */}
              <div className="flex items-center justify-between rounded-lg bg-slate-100 p-4">
                <span className="text-sm font-medium text-slate-700">Total Amount</span>
                <span className="text-xl font-semibold text-slate-900">
                  ₹{totalAmount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>

              {/* Installment UI - Only for SEMESTER */}
              {paymentCycle === "SEMESTER" && (
                <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-800">Installment Amount</p>
                      <p className="text-xs text-blue-600">2 installments per year</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-blue-700">
                        ₹{installmentAmount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                      <p className="text-xs text-blue-600">per semester</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline">Cancel</Button>
              <Button onClick={handleSubmit} disabled={!isFormValid()}>
                Save Fee Structure
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Total Fees</p>
                <p className="text-2xl font-semibold text-slate-900">₹15,000</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <DollarSign className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Collected</p>
                <p className="text-2xl font-semibold text-green-600">₹8,350</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Pending</p>
                <p className="text-2xl font-semibold text-yellow-600">₹3,050</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Overdue</p>
                <p className="text-2xl font-semibold text-red-600">₹3,600</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
                <AlertCircle className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Search by name or email..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="partial">Partial</SelectItem>
                <SelectItem value="unpaid">Unpaid</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              More Filters
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Fees Table */}
      <Card>
        <CardHeader>
          <CardTitle>Fee Records</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">
                    Student
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">
                    Grade/Class
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">
                    Total Fees
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">
                    Paid
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">
                    Due Date
                  </th>
                  <th className="pb-3 text-left text-sm font-medium text-slate-600">
                    Status
                  </th>
                  <th className="pb-3 text-right text-sm font-medium text-slate-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredFees.map((fee) => (
                  <tr
                    key={fee.id}
                    className="border-b border-slate-100 last:border-0"
                  >
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="" />
                          <AvatarFallback className="bg-blue-100 text-blue-700">
                            {fee.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-slate-900">
                            {fee.studentName}
                          </p>
                          <p className="text-sm text-slate-500">
                            {fee.studentEmail}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <p className="text-slate-900">{fee.grade}</p>
                      <p className="text-sm text-slate-500">{fee.class}</p>
                    </td>
                    <td className="py-4">
                      <span className="font-medium text-slate-900">
                        ₹{fee.totalFees.toLocaleString("en-IN")}
                      </span>
                    </td>
                    <td className="py-4">
                      <span className="font-medium text-slate-900">
                        ₹{fee.paid.toLocaleString("en-IN")}
                      </span>
                    </td>
                    <td className="py-4">
                      <span className="text-slate-600">{fee.dueDate}</span>
                    </td>
                    <td className="py-4">{getStatusBadge(fee.status)}</td>
                    <td className="py-4">
                      <div className="flex items-center justify-end">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>Record Payment</DropdownMenuItem>
                            <DropdownMenuItem>Send Reminder</DropdownMenuItem>
                            <DropdownMenuItem>Generate Invoice</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
