import { useAuthStore } from "@/auth/store/auth.store";
import type { PropsWithChildren } from "react"
import { CustomFullScreenLoading } from "./Custom/CustomFullScreenLoading";
import { Navigate } from "react-router";

export const NotAuthenticatedRoutes = ({ children }: PropsWithChildren) => {
  const { authStatus } = useAuthStore();
  if (authStatus === "checking") return <CustomFullScreenLoading />;
  if (authStatus === "authenticated") return <Navigate to="/" replace />;
  return children;
};

export const AdminRoute = ({ children }: PropsWithChildren) => {
  const { authStatus, isAdmin } = useAuthStore();
  if (authStatus === "checking") return <CustomFullScreenLoading />;
  if (authStatus === "not-autheenticated") return <Navigate to="/auth/login" replace />;
  if (!isAdmin()) return <Navigate to="/" replace />;
  return children;
};