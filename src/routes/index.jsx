
import { Routes } from "react-router-dom";

import PublicRoutes from "./public.routes";
import AdminRoutes from "./admin.routes";

const AppContent = () => {
 
  return (
    <>
      <Routes>
        {PublicRoutes}
        {AdminRoutes}
      </Routes>
    </>
  );
};

const AppRoutes = () => {
  return <AppContent />;
};

export default AppRoutes;
