import { Route, Routes } from 'react-router-dom';
import Layout from './Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Catalog from './pages/Catalog.jsx';
import CourseDetail from './pages/CourseDetail.jsx';
import RouterLab from './pages/RouterLab.jsx';
import Settings, {
  SettingsProfile,
  SettingsAppearance,
  SettingsNotifications,
} from './pages/Settings.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

function App() {
  return (
    <Routes>
      {/* One layout route: NavBar and Footer persist across every page. */}
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:id" element={<ProjectDetail />} />
        <Route path="courses" element={<Catalog />} />
        <Route path="courses/:code" element={<CourseDetail />} />
        <Route path="lab" element={<RouterLab />} />
        {/* Nested routes exercise: the parent owns the tabs, children fill the outlet. */}
        <Route path="lab/settings" element={<Settings />}>
          <Route index element={<SettingsProfile />} />
          <Route path="appearance" element={<SettingsAppearance />} />
          <Route path="notifications" element={<SettingsNotifications />} />
        </Route>
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
