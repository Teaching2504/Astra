import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./components/layout/Layout";
import { SettingsProvider } from "./contexts/SettingsContext";
import { AuthProvider } from "./contexts/AuthContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import Posts from "./pages/Posts";
import Careers from "./pages/Careers";
import PostDetail from "./pages/PostDetail";
import Contact from "./pages/Contact";
import Search from "./pages/Search";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  return (
    <SettingsProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="dang-nhap" element={<Login />} />
            <Route path="dang-ky" element={<Register />} />
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="ve-astra" element={<About />} />
              <Route path="khoa-hoc" element={<Courses />} />
              <Route path="khoa-hoc/:slug" element={<CourseDetail />} />
              <Route path="hoat-dong" element={<Posts />} />
              <Route path="tuyen-dung" element={<Careers />} />
              <Route path="bai-viet/:slug" element={<PostDetail />} />
              <Route path="lien-he" element={<Contact />} />
              <Route path="tim-kiem" element={<Search />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </SettingsProvider>
  );
}
