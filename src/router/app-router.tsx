import { createBrowserRouter, createHashRouter, Navigate } from "react-router";
import { ShopLayout } from "../shop/layouts/ShopLayout";
import { HomePage } from "../shop/pages/home/HomePage";
import { ProductPage } from "../shop/pages/product/ProductPage";
import { GenderPage } from "../shop/pages/gender/GenderPage";
import { LoginPage } from "../auth/pages/login/LoginPage";
import { RegisterPage } from "../auth/pages/register/RegisterPage";
import { DashboardPage } from "../admin/pages/dashboard/DashboardPage";
import { AdminProductsPage } from "../admin/pages/admin-products/AdminProductsPage";
import { AdminProductPage } from "../admin/pages/admin-product/AdminProductPage";
import { AdminRoute, NotAuthenticatedRoutes } from "@/components/ProtectedRoutes";
import { lazy } from "react";

const AuthComponentLazy = lazy(() => import('../auth/layouts/AuthLayout'));
const AuthAdminComponentLazy = lazy(() => import('../admin/layouts/AdminLayout'));

//export const appRouter = createBrowserRouter([
export const appRouter = createHashRouter([
    //Public routes
    {
        path: '/',
        element: <ShopLayout />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: 'product/:idProduct',
                element: <ProductPage />
            },
            {
                path: 'gender/:gender',
                element: <GenderPage />
            }
        ]
    },
    //Auth routes
    {
        path: '/auth',
        element:
            <NotAuthenticatedRoutes>
                <AuthComponentLazy />
            </NotAuthenticatedRoutes>
        ,
        children: [
            {
                index: true,
                element: <Navigate to={'/auth/login'} />
            },
            {
                path: 'login',
                element: <LoginPage />
            },
            {
                path: 'register',
                element: <RegisterPage />
            }
        ]
    },
    //Admin Routes
    {
        path: '/admin',
        element: 
            <AdminRoute>
                <AuthAdminComponentLazy />
            </AdminRoute>
        ,
        children:[
            {
                index: true,
                element: <DashboardPage />
            },
            {
                path: 'products',
                element: <AdminProductsPage />
            },
            {
                path: 'products/:id',
                element: <AdminProductPage />
            },
        ]
    },
    //Default route
    {
        path: '*',
        element: <Navigate to={'/'}/>
    }
])