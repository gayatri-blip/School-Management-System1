import ClassForm from "./ClassForm";

import { useState } from "react";
import { BookOpen, Users, Clock, Calendar, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Progress } from "./ui/progress";

const classes = [
  {
    id: 1,
    name: "Mathematics 101",
    code: "MATH101",
    teacher: "Dr. Robert Smith",
    teacherAvatar: "RS",
    students: 28,
    capacity: 30,
    schedule: "Mon, Wed, Fri - 09:00 AM",
    room: "Room 204",
    grade: "10th Grade",
    semester: "Spring 2026",
    status: "active",
  },
  {
    id: 2,
    name: "Physics Advanced",
    code: "PHYS201",
    teacher: "Prof. Lisa Anderson",
    teacherAvatar: "LA",
    students: 24,
    capacity: 25,
    schedule: "Tue, Thu - 11:00 AM",
    room: "Lab 3",
    grade: "11th Grade",
    semester: "Spring 2026",
    status: "active",
  },
  {
    id: 3,
    name: "Chemistry Basics",
    code: "CHEM101",
    teacher: "Dr. John Davis",
    teacherAvatar: "JD",
    students: 30,
    capacity: 30,
    schedule: "Mon, Wed - 02:00 PM",
    room: "Room 105",
    grade: "9th Grade",
    semester: "Spring 2026",
    status: "full",
  },
  {
    id: 4,
    name: "English Literature",
    code: "ENG301",
    teacher: "Ms. Emily Wilson",
    teacherAvatar: "EW",
    students: 27,
    capacity: 30,
    schedule: "Mon, Wed, Fri - 10:00 AM",
    room: "Room 301",
    grade: "12th Grade",
    semester: "Spring 2026",
    status: "active",
  },
  {
    id: 5,
    name: "Biology Advanced",
    code: "BIO201",
    teacher: "Mr. David Lee",
    teacherAvatar: "DL",
    students: 25,
    capacity: 28,
    schedule: "Tue, Thu - 01:00 PM",
    room: "Lab 2",
    grade: "11th Grade",
    semester: "Spring 2026",
    status: "active",
  },
  {
    id: 6,
    name: "World History",
    code: "HIST101",
    teacher: "Dr. Maria Garcia",
    teacherAvatar: "MG",
    students: 26,
    capacity: 30,
    schedule: "Mon, Wed, Fri - 11:00 AM",
    room: "Room 202",
    grade: "10th Grade",
    semester: "Spring 2026",
    status: "active",
  },
];

export function Classes() {
  const [openForm, setOpenForm] = useState(false);
  const [selectedTab, setSelectedTab] = useState("all");

  // ✅ ONLY ADD
  const [classesData, setClassesData] = useState(classes);

  // ✅ ONLY CHANGE (classes → classesData)
  const filteredClasses = classesData.filter((cls) => {
    if (selectedTab === "all") return true;
    if (selectedTab === "active") return cls.status === "active";
    if (selectedTab === "full") return cls.status === "full";
    return true;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700";
      case "full":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Classes</h1>
          <p className="text-slate-600 mt-1">
            Manage courses and class schedules
          </p>
        </div>
        <Button className="gap-2" onClick={() => setOpenForm(true)}>
          <Plus className="h-4 w-4" />
          Create Class
        </Button>
      </div>

      {/* ✅ SAME 4 BOXES (UNCHANGED) */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-100 p-3">
                <BookOpen className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Total Classes</p>
                <p className="text-2xl font-semibold text-slate-900">42</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-green-100 p-3">
                <Users className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Total Students</p>
                <p className="text-2xl font-semibold text-slate-900">1,234</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-purple-100 p-3">
                <Calendar className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">This Semester</p>
                <p className="text-2xl font-semibold text-slate-900">38</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-orange-100 p-3">
                <BookOpen className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Avg. Class Size</p>
                <p className="text-2xl font-semibold text-slate-900">27</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="all">All Classes</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="full">Full</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedTab} className="mt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredClasses.map((cls) => {
              const occupancyPercentage = (cls.students / cls.capacity) * 100;

              return (
                <Card key={cls.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">{cls.name}</CardTitle>
                        <p className="text-sm text-slate-600">
                    Section {cls.code?.slice(-1)}
                      </p>
                      </div>
                      <Badge
                        className={getStatusColor(cls.status)}
                        variant="secondary"
                      >
                        {cls.status}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src="" />
                        <AvatarFallback className="bg-blue-100 text-blue-700 text-xs">
                          {cls.teacherAvatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {cls.teacher}
                        </p>
                        <p className="text-xs text-slate-600">Instructor</p>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Clock className="h-4 w-4" />
                        {cls.schedule}
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <BookOpen className="h-4 w-4" />
                        {cls.room} • Section {cls.code?.slice(-1)}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Capacity</span>
                        <span className="font-medium text-slate-900">
                          {cls.students}/{cls.capacity}
                        </span>
                      </div>
                      <Progress value={occupancyPercentage} />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      {/* ✅ ONLY ADD THIS */}
      {openForm && (
        <ClassForm
          onClose={() => setOpenForm(false)}
          onSave={(data: any) => {
            const totalStudents =
              Number(data.boys) + Number(data.girls);

         const newClass = {
  id: classesData.length + 1,

  name: "Class " + data.std, // ✅ D काढला
  code: data.std + data.division,

  teacher: data.teacher,
  teacherAvatar: data.teacher?.[0] || "T",

  room: data.room, // ✅ add केलं

  students: totalStudents,
  capacity: totalStudents,
  schedule: "Not set",
  grade: data.std,
  semester: "Current",
  status: "active",
};

            setClassesData([...classesData, newClass]);
          }}
        />
      )}
    </div>
  );
}