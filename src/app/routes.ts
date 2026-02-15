import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { HomePage } from "./pages/HomePage";
import { ModulesPage } from "./pages/ModulesPage";
import { ModuleDetailPage } from "./pages/ModuleDetailPage";
import { LessonPage } from "./pages/LessonPage";
import { QuizPage } from "./pages/QuizPage";
import { ExamPage } from "./pages/ExamPage";
import { HistoryPage } from "./pages/HistoryPage";
import { CertificatesPage } from "./pages/CertificatesPage";
import { ProfilePage } from "./pages/ProfilePage";
import { AvailableModulesPage } from "./pages/AvailableModulesPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/register",
    Component: RegisterPage,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "modules", Component: ModulesPage },
      { path: "modules/:moduleId", Component: ModuleDetailPage },
      { path: "modules/:moduleId/lessons/:lessonId", Component: LessonPage },
      { path: "modules/:moduleId/lessons/:lessonId/quiz", Component: QuizPage },
      { path: "modules/:moduleId/exam", Component: ExamPage },
      { path: "history", Component: HistoryPage },
      { path: "certificates", Component: CertificatesPage },
      { path: "profile", Component: ProfilePage },
      { path: "available-modules", Component: AvailableModulesPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);