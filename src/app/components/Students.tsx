import AddStudentModal from "./AddStudentModal";
import { useState } from "react";
import {
  Search,
  Filter,
  Download,
  Plus,
  MoreVertical,
  Mail,
  Phone,
  Eye,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent } from "./ui/card";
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

const students = [
  {
    id: 1,
    name: "Emma Johnson",
    email: "emma.j@school.edu",
    phone: "+1 234 567 8901",
    grade: "10th Grade",
    class: "10-A",
    avatar: "EJ",
    attendance: 96,
    gpa: 3.8,
    status: "active",
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "michael.c@school.edu",
    phone: "+1 234 567 8902",
    grade: "11th Grade",
    class: "11-B",
    avatar: "MC",
    attendance: 92,
    gpa: 3.6,
    status: "active",
  },
  {
    id: 3,
    name: "Sarah Williams",
    email: "sarah.w@school.edu",
    phone: "+1 234 567 8903",
    grade: "9th Grade",
    class: "9-C",
    avatar: "SW",
    attendance: 98,
    gpa: 3.9,
    status: "active",
  },
  {
    id: 4,
    name: "James Brown",
    email: "james.b@school.edu",
    phone: "+1 234 567 8904",
    grade: "12th Grade",
    class: "12-A",
    avatar: "JB",
    attendance: 89,
    gpa: 3.5,
    status: "active",
  },
  {
    id: 5,
    name: "Olivia Davis",
    email: "olivia.d@school.edu",
    phone: "+1 234 567 8905",
    grade: "10th Grade",
    class: "10-B",
    avatar: "OD",
    attendance: 94,
    gpa: 3.7,
    status: "active",
  },
  {
    id: 6,
    name: "Lucas Martinez",
    email: "lucas.m@school.edu",
    phone: "+1 234 567 8906",
    grade: "11th Grade",
    class: "11-A",
    avatar: "LM",
    attendance: 91,
    gpa: 3.4,
    status: "active",
  },
];

export function Students() {
  const [openStudent, setOpenStudent] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [gradeFilter, setGradeFilter] = useState("all");

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesGrade =
      gradeFilter === "all" || student.grade === gradeFilter;

    return matchesSearch && matchesGrade;
  });

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Students</h1>
          <p className="text-slate-600 mt-1">
            Manage and track all student information
          </p>
        </div>

        {/* ✅ ONLY CHANGE */}
        <Button className="gap-2" onClick={() => setOpenStudent(true)}>
          <Plus className="h-4 w-4" />
          Add Student
        </Button>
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
            <Select value={gradeFilter} onValueChange={setGradeFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by grade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Grades</SelectItem>
                <SelectItem value="9th Grade">9th Grade</SelectItem>
                <SelectItem value="10th Grade">10th Grade</SelectItem>
                <SelectItem value="11th Grade">11th Grade</SelectItem>
                <SelectItem value="12th Grade">12th Grade</SelectItem>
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

      {/* Cards (UNCHANGED 🔥) */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredStudents.map((student) => (
          <Card key={student.id} className="overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-blue-100 text-blue-700">
                      {student.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-1">
                    <h3 className="font-semibold text-slate-900">
                      {student.name}
                    </h3>
                    <p className="text-sm text-slate-600">{student.class}</p>
                    <Badge variant="secondary" className="text-xs">
                      {student.grade}
                    </Badge>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="mr-2 h-4 w-4" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Mail className="mr-2 h-4 w-4" />
                      Send Email
                    </DropdownMenuItem>
                    <DropdownMenuItem>Edit</DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      Remove
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Mail className="h-4 w-4" />
                  {student.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Phone className="h-4 w-4" />
                  {student.phone}
                </div>

                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-100">
                  <div>
                    <p className="text-xs text-slate-500">Attendance</p>
                    <p className="text-lg font-semibold text-slate-900">
                      {student.attendance}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">GPA</p>
                    <p className="text-lg font-semibold text-slate-900">
                      {student.gpa}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* ✅ Modal */}
      <AddStudentModal open={openStudent} setOpen={setOpenStudent} />

    </div>
  );
}