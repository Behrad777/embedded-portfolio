import Experience from './pages/Experience';
import Home from './pages/Home';
import Learning from './pages/Learning';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import __Layout from './Layout.jsx';


export const PAGES = {
    "Experience": Experience,
    "Home": Home,
    "Learning": Learning,
    "Projects": Projects,
    "Contact": Contact,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};