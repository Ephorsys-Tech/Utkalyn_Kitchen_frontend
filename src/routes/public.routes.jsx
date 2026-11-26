import { Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../web/pages/Home";
import Menu from "../web/pages/Menu";
import About from "../web/pages/About";
import Package from "../web/pages/Package";
import Contact from "../web/pages/Contact";

const PublicRoute = (
  <Route path="/" element={<MainLayout />}>
    <Route index element={<Home/>} />
    <Route path="/menu" element={<Menu/>} />
    <Route path="/about" element={<About/>} />
        <Route path="/packages" element={<Package/>} />
    <Route path="/contact" element={<Contact/>} />

  </Route>
);

export default PublicRoute;