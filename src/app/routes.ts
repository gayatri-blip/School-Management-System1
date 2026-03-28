import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./components/Dashboard";
import { Students } from "./components/Students";
import { Teachers } from "./components/Teachers";
import { Classes } from "./components/Classes";
import { Attendance } from "./components/Attendance";
import { Grades } from "./components/Grades";
import { Schedule } from "./components/Schedule";
import { Fees } from "./components/Fees"; // ✅ ADD THIS

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "students", Component: Students },
      { path: "teachers", Component: Teachers },
      { path: "classes", Component: Classes },
      { path: "attendance", Component: Attendance },
      { path: "grades", Component: Grades },
      { path: "schedule", Component: Schedule },

      { path: "fees", Component: Fees }, // ✅ ADD THIS
    ],
  },
]);