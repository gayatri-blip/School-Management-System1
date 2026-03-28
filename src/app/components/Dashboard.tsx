import {
  Users,
  GraduationCap,
  BookOpen,
  TrendingUp,
  Calendar,
  Clock,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

const stats = [
  {
    name: "Total Students",
    value: "1,234",
    change: "+12%",
    trend: "up",
    icon: Users,
    color: "blue",
  },
  {
    name: "Total Teachers",
    value: "87",
    change: "+3%",
    trend: "up",
    icon: GraduationCap,
    color: "green",
  },
  {
    name: "Total Classes",
    value: "42",
    change: "+5%",
    trend: "up",
    icon: BookOpen,
    color: "purple",
  },
  {
    name: "Avg. Attendance",
    value: "94.5%",
    change: "+2.1%",
    trend: "up",
    icon: TrendingUp,
    color: "orange",
  },
];

const recentActivities = [
  {
    id: 1,
    student: "Emma Johnson",
    activity: "Enrolled in Mathematics 101",
    time: "5 minutes ago",
    avatar: "EJ",
  },
  {
    id: 2,
    student: "Michael Chen",
    activity: "Submitted Physics assignment",
    time: "15 minutes ago",
    avatar: "MC",
  },
  {
    id: 3,
    student: "Sarah Williams",
    activity: "Marked present in Biology class",
    time: "1 hour ago",
    avatar: "SW",
  },
  {
    id: 4,
    student: "James Brown",
    activity: "Grade updated for Chemistry exam",
    time: "2 hours ago",
    avatar: "JB",
  },
];

const upcomingClasses = [
  {
    id: 1,
    name: "Mathematics 101",
    teacher: "Dr. Robert Smith",
    time: "09:00 AM - 10:30 AM",
    room: "Room 204",
    students: 28,
  },
  {
    id: 2,
    name: "Physics Advanced",
    teacher: "Prof. Lisa Anderson",
    time: "11:00 AM - 12:30 PM",
    room: "Lab 3",
    students: 24,
  },
  {
    id: 3,
    name: "Chemistry Basics",
    teacher: "Dr. John Davis",
    time: "02:00 PM - 03:30 PM",
    room: "Room 105",
    students: 30,
  },
];

const alerts = [
  {
    id: 1,
    message: "Parent-Teacher meeting scheduled for March 28",
    type: "info",
  },
  {
    id: 2,
    message: "5 students have attendance below 75%",
    type: "warning",
  },
  {
    id: 3,
    message: "Final exam registrations close in 3 days",
    type: "urgent",
  },
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Dashboard</h1>
        <p className="text-slate-600 mt-1">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const bgColor =
            stat.color === "blue"
              ? "bg-blue-100"
              : stat.color === "green"
              ? "bg-green-100"
              : stat.color === "purple"
              ? "bg-purple-100"
              : "bg-orange-100";
          const iconColor =
            stat.color === "blue"
              ? "text-blue-600"
              : stat.color === "green"
              ? "text-green-600"
              : stat.color === "purple"
              ? "text-purple-600"
              : "text-orange-600";

          return (
            <Card key={stat.name}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-slate-600">{stat.name}</p>
                    <p className="text-3xl font-semibold text-slate-900">
                      {stat.value}
                    </p>
                    <p className="text-sm text-green-600">{stat.change} from last month</p>
                  </div>
                  <div className={`rounded-lg p-3 ${bgColor}`}>
                    <Icon className={`h-6 w-6 ${iconColor}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Upcoming Classes */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Today's Classes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingClasses.map((classItem) => (
                <div
                  key={classItem.id}
                  className="flex items-start justify-between rounded-lg border border-slate-200 p-4"
                >
                  <div className="space-y-1">
                    <h4 className="font-medium text-slate-900">
                      {classItem.name}
                    </h4>
                    <p className="text-sm text-slate-600">
                      {classItem.teacher}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {classItem.time}
                      </span>
                      <span>{classItem.room}</span>
                    </div>
                  </div>
                  <Badge variant="secondary">
                    {classItem.students} students
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="" />
                    <AvatarFallback className="bg-blue-100 text-blue-700 text-xs">
                      {activity.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium text-slate-900">
                      {activity.student}
                    </p>
                    <p className="text-sm text-slate-600">{activity.activity}</p>
                    <p className="text-xs text-slate-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5" />
            Important Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`flex items-start gap-3 rounded-lg p-4 ${
                  alert.type === "urgent"
                    ? "bg-red-50 border border-red-200"
                    : alert.type === "warning"
                    ? "bg-yellow-50 border border-yellow-200"
                    : "bg-blue-50 border border-blue-200"
                }`}
              >
                <AlertCircle
                  className={`h-5 w-5 mt-0.5 ${
                    alert.type === "urgent"
                      ? "text-red-600"
                      : alert.type === "warning"
                      ? "text-yellow-600"
                      : "text-blue-600"
                  }`}
                />
                <p
                  className={`flex-1 text-sm ${
                    alert.type === "urgent"
                      ? "text-red-900"
                      : alert.type === "warning"
                      ? "text-yellow-900"
                      : "text-blue-900"
                  }`}
                >
                  {alert.message}
                </p>
                <Button variant="ghost" size="sm">
                  View
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
