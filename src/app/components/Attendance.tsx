import { useState } from "react";
import { Calendar, Check, X, Clock, Download } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const attendanceData = [
  {
    id: 1,
    name: "Emma Johnson",
    avatar: "EJ",
    studentId: "ST001",
    class: "10-A",
    status: "present",
    time: "08:45 AM",
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: "MC",
    studentId: "ST002",
    class: "11-B",
    status: "present",
    time: "08:42 AM",
  },
  {
    id: 3,
    name: "Sarah Williams",
    avatar: "SW",
    studentId: "ST003",
    class: "9-C",
    status: "present",
    time: "08:50 AM",
  },
  {
    id: 4,
    name: "James Brown",
    avatar: "JB",
    studentId: "ST004",
    class: "12-A",
    status: "absent",
    time: "-",
  },
  {
    id: 5,
    name: "Olivia Davis",
    avatar: "OD",
    studentId: "ST005",
    class: "10-B",
    status: "late",
    time: "09:15 AM",
  },
  {
    id: 6,
    name: "Lucas Martinez",
    avatar: "LM",
    studentId: "ST006",
    class: "11-A",
    status: "present",
    time: "08:38 AM",
  },
];

const stats = [
  {
    label: "Total Present",
    value: 1168,
    percentage: 94.5,
    color: "green",
  },
  {
    label: "Total Absent",
    value: 42,
    percentage: 3.4,
    color: "red",
  },
  {
    label: "Late Arrivals",
    value: 24,
    percentage: 2.1,
    color: "orange",
  },
];

export function Attendance() {
  const [selectedDate, setSelectedDate] = useState("today");
  const [selectedClass, setSelectedClass] = useState("all");

  const filteredData = attendanceData.filter((student) => {
    if (selectedClass === "all") return true;
    return student.class === selectedClass;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "present":
        return (
          <Badge className="bg-green-100 text-green-700" variant="secondary">
            <Check className="mr-1 h-3 w-3" />
            Present
          </Badge>
        );
      case "absent":
        return (
          <Badge className="bg-red-100 text-red-700" variant="secondary">
            <X className="mr-1 h-3 w-3" />
            Absent
          </Badge>
        );
      case "late":
        return (
          <Badge className="bg-orange-100 text-orange-700" variant="secondary">
            <Clock className="mr-1 h-3 w-3" />
            Late
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Attendance</h1>
          <p className="text-slate-600 mt-1">
            Track and manage student attendance
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Calendar className="h-4 w-4" />
            Mark Attendance
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => {
          const bgColor =
            stat.color === "green"
              ? "bg-green-100"
              : stat.color === "red"
              ? "bg-red-100"
              : "bg-orange-100";
          const textColor =
            stat.color === "green"
              ? "text-green-700"
              : stat.color === "red"
              ? "text-red-700"
              : "text-orange-700";

          return (
            <Card key={stat.label}>
              <CardContent className="p-6">
                <div className="space-y-2">
                  <p className="text-sm text-slate-600">{stat.label}</p>
                  <div className="flex items-end gap-2">
                    <p className="text-3xl font-semibold text-slate-900">
                      {stat.value}
                    </p>
                    <Badge className={`${bgColor} ${textColor} mb-1`}>
                      {stat.percentage}%
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-500">Today's attendance</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <Select value={selectedDate} onValueChange={setSelectedDate}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="yesterday">Yesterday</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedClass} onValueChange={setSelectedClass}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="All Classes" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Classes</SelectItem>
                <SelectItem value="9-C">9-C</SelectItem>
                <SelectItem value="10-A">10-A</SelectItem>
                <SelectItem value="10-B">10-B</SelectItem>
                <SelectItem value="11-A">11-A</SelectItem>
                <SelectItem value="11-B">11-B</SelectItem>
                <SelectItem value="12-A">12-A</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Attendance Table */}
      <Card>
        <CardHeader>
          <CardTitle>Attendance Records</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Student ID</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Check-in Time</TableHead>
                <TableHead className="w-[100px]">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src="" />
                        <AvatarFallback className="bg-blue-100 text-blue-700">
                          {student.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-slate-900">
                        {student.name}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-slate-600">{student.studentId}</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{student.class}</Badge>
                  </TableCell>
                  <TableCell>{getStatusBadge(student.status)}</TableCell>
                  <TableCell>
                    <span className="text-slate-600">{student.time}</span>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
