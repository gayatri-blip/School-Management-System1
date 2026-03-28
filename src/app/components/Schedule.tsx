import { useState } from "react";
import { Calendar, Clock, MapPin, Users, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

const scheduleData = [
  {
    id: 1,
    day: "Monday",
    classes: [
      {
        time: "09:00 - 10:30",
        subject: "Mathematics 101",
        teacher: "Dr. Robert Smith",
        room: "Room 204",
        students: 28,
        color: "blue",
      },
      {
        time: "11:00 - 12:30",
        subject: "English Literature",
        teacher: "Ms. Emily Wilson",
        room: "Room 301",
        students: 27,
        color: "purple",
      },
      {
        time: "14:00 - 15:30",
        subject: "Chemistry Basics",
        teacher: "Dr. John Davis",
        room: "Room 105",
        students: 30,
        color: "green",
      },
    ],
  },
  {
    id: 2,
    day: "Tuesday",
    classes: [
      {
        time: "09:00 - 10:30",
        subject: "World History",
        teacher: "Dr. Maria Garcia",
        room: "Room 202",
        students: 26,
        color: "orange",
      },
      {
        time: "11:00 - 12:30",
        subject: "Physics Advanced",
        teacher: "Prof. Lisa Anderson",
        room: "Lab 3",
        students: 24,
        color: "red",
      },
      {
        time: "13:00 - 14:30",
        subject: "Biology Advanced",
        teacher: "Mr. David Lee",
        room: "Lab 2",
        students: 25,
        color: "teal",
      },
    ],
  },
  {
    id: 3,
    day: "Wednesday",
    classes: [
      {
        time: "09:00 - 10:30",
        subject: "Mathematics 101",
        teacher: "Dr. Robert Smith",
        room: "Room 204",
        students: 28,
        color: "blue",
      },
      {
        time: "10:00 - 11:30",
        subject: "English Literature",
        teacher: "Ms. Emily Wilson",
        room: "Room 301",
        students: 27,
        color: "purple",
      },
      {
        time: "14:00 - 15:30",
        subject: "Chemistry Basics",
        teacher: "Dr. John Davis",
        room: "Room 105",
        students: 30,
        color: "green",
      },
    ],
  },
  {
    id: 4,
    day: "Thursday",
    classes: [
      {
        time: "11:00 - 12:30",
        subject: "Physics Advanced",
        teacher: "Prof. Lisa Anderson",
        room: "Lab 3",
        students: 24,
        color: "red",
      },
      {
        time: "13:00 - 14:30",
        subject: "Biology Advanced",
        teacher: "Mr. David Lee",
        room: "Lab 2",
        students: 25,
        color: "teal",
      },
    ],
  },
  {
    id: 5,
    day: "Friday",
    classes: [
      {
        time: "09:00 - 10:30",
        subject: "Mathematics 101",
        teacher: "Dr. Robert Smith",
        room: "Room 204",
        students: 28,
        color: "blue",
      },
      {
        time: "11:00 - 12:30",
        subject: "World History",
        teacher: "Dr. Maria Garcia",
        room: "Room 202",
        students: 26,
        color: "orange",
      },
    ],
  },
];

const upcomingEvents = [
  {
    id: 1,
    title: "Parent-Teacher Meeting",
    date: "March 28, 2026",
    time: "02:00 PM - 05:00 PM",
    type: "meeting",
  },
  {
    id: 2,
    title: "Spring Break",
    date: "April 1-5, 2026",
    time: "All Day",
    type: "holiday",
  },
  {
    id: 3,
    title: "Final Exams Begin",
    date: "May 15, 2026",
    time: "09:00 AM",
    type: "exam",
  },
];

export function Schedule() {
  const [currentWeek, setCurrentWeek] = useState("March 24-28, 2026");

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      blue: "bg-blue-100 border-blue-300 text-blue-900",
      purple: "bg-purple-100 border-purple-300 text-purple-900",
      green: "bg-green-100 border-green-300 text-green-900",
      orange: "bg-orange-100 border-orange-300 text-orange-900",
      red: "bg-red-100 border-red-300 text-red-900",
      teal: "bg-teal-100 border-teal-300 text-teal-900",
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Schedule</h1>
          <p className="text-slate-600 mt-1">
            View and manage class schedules
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="px-4 py-2 bg-slate-100 rounded-lg">
            <p className="text-sm font-medium text-slate-900">{currentWeek}</p>
          </div>
          <Button variant="outline" size="icon">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="weekly">
        <TabsList>
          <TabsTrigger value="weekly">Weekly View</TabsTrigger>
          <TabsTrigger value="events">Upcoming Events</TabsTrigger>
        </TabsList>

        {/* Weekly Schedule */}
        <TabsContent value="weekly" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-5">
            {scheduleData.map((day) => (
              <Card key={day.id}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">{day.day}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {day.classes.map((classItem, index) => (
                    <div
                      key={index}
                      className={`rounded-lg border-l-4 p-3 ${getColorClasses(
                        classItem.color
                      )}`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <Clock className="h-4 w-4 mt-0.5 flex-shrink-0" />
                          <p className="text-xs font-medium">
                            {classItem.time}
                          </p>
                        </div>
                        <h4 className="font-semibold text-sm">
                          {classItem.subject}
                        </h4>
                        <p className="text-xs opacity-90">
                          {classItem.teacher}
                        </p>
                        <div className="flex items-center justify-between pt-2 border-t border-current/20">
                          <div className="flex items-center gap-1 text-xs">
                            <MapPin className="h-3 w-3" />
                            {classItem.room}
                          </div>
                          <div className="flex items-center gap-1 text-xs">
                            <Users className="h-3 w-3" />
                            {classItem.students}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  {day.classes.length === 0 && (
                    <p className="text-center text-sm text-slate-500 py-4">
                      No classes scheduled
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Upcoming Events */}
        <TabsContent value="events" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event) => {
              const eventColors =
                event.type === "meeting"
                  ? "bg-blue-50 border-blue-200"
                  : event.type === "holiday"
                  ? "bg-green-50 border-green-200"
                  : "bg-orange-50 border-orange-200";

              const badgeColors =
                event.type === "meeting"
                  ? "bg-blue-100 text-blue-700"
                  : event.type === "holiday"
                  ? "bg-green-100 text-green-700"
                  : "bg-orange-100 text-orange-700";

              return (
                <Card key={event.id} className={eventColors}>
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <Badge className={badgeColors} variant="secondary">
                        {event.type}
                      </Badge>
                      <h3 className="font-semibold text-slate-900">
                        {event.title}
                      </h3>
                      <div className="space-y-2 text-sm text-slate-600">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          {event.date}
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          {event.time}
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="w-full mt-2">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
