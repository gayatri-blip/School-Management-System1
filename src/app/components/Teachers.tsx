import { useState } from "react";
import AddTeacherModal from "./AddTeacherModal";

import {
  Search,
  Plus,
  Mail,
  Phone,
  BookOpen,
  MoreVertical,
  Award,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

const teachers = [
  {
    id: 1,
    name: "Dr. Robert Smith",
    email: "robert.s@school.edu",
    phone: "+1 234 567 1001",
    avatar: "RS",
    subject: "Mathematics",
    classes: 5,
    students: 142,
    experience: "15 years",
    status: "active",
  },
  {
    id: 2,
    name: "Prof. Lisa Anderson",
    email: "lisa.a@school.edu",
    phone: "+1 234 567 1002",
    avatar: "LA",
    subject: "Physics",
    classes: 4,
    students: 96,
    experience: "12 years",
    status: "active",
  },
  {
    id: 3,
    name: "Dr. John Davis",
    email: "john.d@school.edu",
    phone: "+1 234 567 1003",
    avatar: "JD",
    subject: "Chemistry",
    classes: 6,
    students: 168,
    experience: "18 years",
    status: "active",
  },
  {
    id: 4,
    name: "Ms. Emily Wilson",
    email: "emily.w@school.edu",
    phone: "+1 234 567 1004",
    avatar: "EW",
    subject: "English",
    classes: 7,
    students: 189,
    experience: "10 years",
    status: "active",
  },
  {
    id: 5,
    name: "Mr. David Lee",
    email: "david.l@school.edu",
    phone: "+1 234 567 1005",
    avatar: "DL",
    subject: "Biology",
    classes: 5,
    students: 135,
    experience: "14 years",
    status: "active",
  },
  {
    id: 6,
    name: "Dr. Maria Garcia",
    email: "maria.g@school.edu",
    phone: "+1 234 567 1006",
    avatar: "MG",
    subject: "History",
    classes: 4,
    students: 108,
    experience: "20 years",
    status: "active",
  },
];

export function Teachers() {
  const [searchQuery, setSearchQuery] = useState("");
  const [open, setOpen] = useState(false);

  const filteredTeachers = teachers.filter((teacher) =>
    teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Teachers</h1>
          <p className="text-slate-600 mt-1">
            Manage faculty members and their schedules
          </p>
        </div>
        {/* { <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Teacher
        </Button> } */}
        <Button className="gap-2" onClick={() => setOpen(true)}>
     <Plus className="h-4 w-4" />
      Add Teacher
       </Button>
        
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-blue-100 p-3">
                <Award className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Total Teachers</p>
                <p className="text-2xl font-semibold text-slate-900">87</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-green-100 p-3">
                <BookOpen className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Total Classes</p>
                <p className="text-2xl font-semibold text-slate-900">234</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-purple-100 p-3">
                <Award className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Avg. Experience</p>
                <p className="text-2xl font-semibold text-slate-900">14 years</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Search teachers by name, subject, or email..."
              className="pl-9"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Teachers Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Teacher</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Classes</TableHead>
                <TableHead>Students</TableHead>
                <TableHead>Experience</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTeachers.map((teacher) => (
                <TableRow key={teacher.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src="" />
                        <AvatarFallback className="bg-blue-100 text-blue-700">
                          {teacher.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-slate-900">
                          {teacher.name}
                        </p>
                        <Badge variant="secondary" className="text-xs mt-1">
                          {teacher.status}
                        </Badge>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-slate-400" />
                      <span className="text-slate-900">{teacher.subject}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Mail className="h-3.5 w-3.5" />
                        {teacher.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Phone className="h-3.5 w-3.5" />
                        {teacher.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium text-slate-900">
                      {teacher.classes}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium text-slate-900">
                      {teacher.students}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-slate-600">{teacher.experience}</span>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Profile</DropdownMenuItem>
                        <DropdownMenuItem>Edit Details</DropdownMenuItem>
                        <DropdownMenuItem>View Schedule</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          Remove
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <AddTeacherModal open={open} setOpen={setOpen} />
    </div>
  );
}