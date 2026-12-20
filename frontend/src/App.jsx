import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import { SettingsProvider } from "./contexts/SettingsContext";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import Posts from "./pages/Posts";
import PostDetail from "./pages/PostDetail";
import Search from "./pages/Search";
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
            <Route path="hoat-dong" element={<Posts key="news" kind="news" />} />
            <Route path="tuyen-dung" element={<Posts key="jobs" kind="jobs" />} />
            <Route path="bai-viet/:slug" element={<PostDetail />} />
            <Route path="tim-kiem" element={<Search />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SettingsProvider>
  );
}
