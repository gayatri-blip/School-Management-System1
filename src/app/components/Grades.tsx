import { useState } from "react";
import { Award, TrendingUp, TrendingDown, Minus } from "lucide-react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

const gradeData = [
  {
    id: 1,
    name: "Emma Johnson",
    avatar: "EJ",
    class: "10-A",
    math: 92,
    physics: 88,
    chemistry: 90,
    english: 95,
    gpa: 3.8,
    trend: "up",
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: "MC",
    class: "11-B",
    math: 85,
    physics: 90,
    chemistry: 87,
    english: 82,
    gpa: 3.6,
    trend: "up",
  },
  {
    id: 3,
    name: "Sarah Williams",
    avatar: "SW",
    class: "9-C",
    math: 95,
    physics: 93,
    chemistry: 94,
    english: 96,
    gpa: 3.9,
    trend: "up",
  },
  {
    id: 4,
    name: "James Brown",
    avatar: "JB",
    class: "12-A",
    math: 78,
    physics: 82,
    chemistry: 80,
    english: 85,
    gpa: 3.5,
    trend: "down",
  },
  {
    id: 5,
    name: "Olivia Davis",
    avatar: "OD",
    class: "10-B",
    math: 88,
    physics: 86,
    chemistry: 89,
    english: 91,
    gpa: 3.7,
    trend: "stable",
  },
];

const classAverages = [
  { subject: "Mathematics", average: 87.6, trend: "up" },
  { subject: "Physics", average: 85.8, trend: "up" },
  { subject: "Chemistry", average: 88.0, trend: "stable" },
  { subject: "English", average: 89.8, trend: "down" },
];

export function Grades() {
  const [selectedClass, setSelectedClass] = useState("all");

  const getGradeColor = (grade: number) => {
    if (grade >= 90) return "text-green-600";
    if (grade >= 80) return "text-blue-600";
    if (grade >= 70) return "text-orange-600";
    return "text-red-600";
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-green-600" />;
      case "down":
        return <TrendingDown className="h-4 w-4 text-red-600" />;
      default:
        return <Minus className="h-4 w-4 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">
          Grades & Performance
        </h1>
        <p className="text-slate-600 mt-1">
          Monitor student academic performance
        </p>
      </div>

      {/* Overall Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-green-100 p-3">
                <Award className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Class Average</p>
                <p className="text-2xl font-semibold text-slate-900">87.8%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-100 p-3">
                <TrendingUp className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Above 90%</p>
                <p className="text-2xl font-semibold text-slate-900">342</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-purple-100 p-3">
                <Award className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Avg. GPA</p>
                <p className="text-2xl font-semibold text-slate-900">3.6</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-orange-100 p-3">
                <TrendingDown className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Below 70%</p>
                <p className="text-2xl font-semibold text-slate-900">28</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="students">
        <TabsList>
          <TabsTrigger value="students">Student Grades</TabsTrigger>
          <TabsTrigger value="subjects">Subject Averages</TabsTrigger>
        </TabsList>

        {/* Student Grades Tab */}
        <TabsContent value="students" className="space-y-4">
          <Card>
            <CardContent className="p-4">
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
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead className="text-center">Math</TableHead>
                    <TableHead className="text-center">Physics</TableHead>
                    <TableHead className="text-center">Chemistry</TableHead>
                    <TableHead className="text-center">English</TableHead>
                    <TableHead className="text-center">GPA</TableHead>
                    <TableHead className="text-center">Trend</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {gradeData.map((student) => (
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
                        <Badge variant="outline">{student.class}</Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <span
                          className={`font-semibold ${getGradeColor(
                            student.math
                          )}`}
                        >
                          {student.math}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span
                          className={`font-semibold ${getGradeColor(
                            student.physics
                          )}`}
                        >
                          {student.physics}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span
                          className={`font-semibold ${getGradeColor(
                            student.chemistry
                          )}`}
                        >
                          {student.chemistry}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span
                          className={`font-semibold ${getGradeColor(
                            student.english
                          )}`}
                        >
                          {student.english}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className="bg-blue-100 text-blue-700">
                          {student.gpa}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        {getTrendIcon(student.trend)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Subject Averages Tab */}
        <TabsContent value="subjects" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {classAverages.map((subject) => (
              <Card key={subject.subject}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">
                      {subject.subject}
                    </CardTitle>
                    {getTrendIcon(subject.trend)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-3xl font-semibold text-slate-900">
                      {subject.average}%
                    </p>
                    <p className="text-sm text-slate-600">Class Average</p>
                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                      <div>
                        <p className="text-xs text-slate-500">Highest</p>
                        <p className="text-lg font-semibold text-green-600">
                          96%
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Median</p>
                        <p className="text-lg font-semibold text-blue-600">
                          {subject.average}%
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Lowest</p>
                        <p className="text-lg font-semibold text-orange-600">
                          72%
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
