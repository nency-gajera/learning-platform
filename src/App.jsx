import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom"
import "bootstrap-icons/font/bootstrap-icons.css";
import Nav from "./Components/Nav";
import Index from "./Pages/Index";
import Footer from "./Components/Footer";
import SignIn from "./Pages/SignIn";
import About from "./Pages/About";
import Courses from "./Pages/Courses";
import Blog from "./Pages/Blog";
import Contact from "./Pages/Contact";

function App() {

  const location = useLocation();
  const isHome = location.pathname === "/"
  
  return (
    <>
      <div className={isHome ? "home-page" : ""}>
        <Nav />
        <Routes>
          <Route path="/" element={<Index />}></Route>
          <Route path="/signin" element={<SignIn />}></Route>
          <Route path="/About" element={<About />}></Route>
          <Route path="/Courses" element={<Courses />}></Route>
          <Route path="/Blog" element={<Blog />}></Route>
          <Route path="/Contact" element={<Contact />}></Route>
        </Routes>
        <Footer />
      </div>
    </>
  )
}

export default App
