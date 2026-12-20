import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import { SettingsProvider } from "./contexts/SettingsContext";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <SettingsProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="khoa-hoc" element={<Courses />} />
            <Route path="khoa-hoc/:slug" element={<CourseDetail />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SettingsProvider>
  );
}
