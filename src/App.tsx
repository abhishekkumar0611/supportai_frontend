import { Toaster } from "react-hot-toast";

import AuthProvider from "./context/AuthContext.tsx";
import AppRoutes from "./routes/AppRoutes";
import OrganizationProvider from "./context/OrganizationContext.tsx";

export default function App() {
  return (
    <AuthProvider>
      <OrganizationProvider>
      <AppRoutes />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
        }}
      />
      </OrganizationProvider>
    </AuthProvider>
  );
}