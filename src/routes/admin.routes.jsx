import { Route } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";

const PublicRoute = (
  <Route path="/admin" >
      <Route element={<AdminLayout />}>
           {/* <Route path="/" element={} />
           <Route path="/menu" element={} />
           <Route path="/about" element={} /> */}
      </Route>
  </Route>
);

export default PublicRoute;