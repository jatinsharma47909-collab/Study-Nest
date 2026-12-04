import { createBrowserRouter, Navigate } from "react-router-dom";

import Layout from "../components/Layout";
import AdminLayout from "../components/AdminLayout";
import ProtectedRoute from "../components/ProtectedRoute";

import Login from "./Login";
import Register from "./Register";
import AdminRegister from "./AdminRegister";
import ForgotPassword from "./ForgotPassword";

import Home from "./Home";
import Courses from "./Courses";
import CourseDetails from "./CourseDetails";
import TopicDetails from "./TopicDetails";
import Categories from "./Categories";
import About from "./About";
import MyLearning from "./MyLearning";
import MCQ from "./MCQ";
import Profile from "./Profile";

import AdminDashboard from "./AdminDashboard";
import AdminUsers from "./AdminUsers";
import AdminMaterial from "./AdminMaterial";
import AdminMCQ from "./AdminMCQ";
import AdminScore from "./AdminScore";

const router = createBrowserRouter([
  // DEFAULT LOGIN PAGE
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },

  // LOGIN
  {
    path: "/login",
    element: <Login />,
  },

  // FORGOT PASSWORD
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },

  // USER REGISTER
  {
    path: "/register",
    element: <Register />,
  },

  // ADMIN REGISTER
  {
    path: "/admin-register",
    element: <AdminRegister />,
  },

  // PROTECTED USER ROUTES
  {
    element: (
      <ProtectedRoute role="USER">
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "/home",
        element: <Home />,
      },
      {
        path: "/courses",
        element: <Courses />,
      },
      {
        path: "/courses/:id",
        element: <CourseDetails />,
      },
      {
        path: "/courses/:id/topic/:topicIndex",
        element: <TopicDetails />,
      },
      {
        path: "/categories",
        element: <Categories />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/my-learning",
        element: <MyLearning />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },

      // MCQ PRACTICE
      {
        path: "/mcq",
        element: <MCQ />,
      },

      // TOPIC WISE MCQ
      {
        path: "/mcq/:topicName",
        element: <MCQ />,
      },
    ],
  },

  // PROTECTED ADMIN ROUTES
  {
    path: "/admin",
    element: (
      <ProtectedRoute role="ADMIN">
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/admin/dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <AdminDashboard />,
      },
      {
        path: "users",
        element: <AdminUsers />,
      },
      {
        path: "material",
        element: <AdminMaterial />,
      },
      {
        path: "mcq",
        element: <AdminMCQ />,
      },
      {
        path: "scores",
        element: <AdminScore />,
      },
    ],
  },

  // UNKNOWN URL
  {
    path: "*",
    element: <Navigate to="/login" replace />,
  },
]);

export default router;
