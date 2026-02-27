import { Routes , Route } from  'react-router-dom'
import Home from "./pages/Home.jsx"
import About from './pages/About.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import SignIn from './pages/SignIn.jsx'
import PageNotFound from './pages/PageNotFound.jsx'
import ContactUs from "./pages/ContactUs.jsx"
import AppLayout from './layouts/AppLayout.jsx'
import AdminDashboard from "./pages/admin/AdminDashboard.jsx"
import TeacherDashboard from "./pages/teachers/TeacherDashboard.jsx"
import StudentsDashboard from "./pages/students/StudentDashboard.jsx"
import AddUser from './pages/admin/AddUser.jsx'
import { useContext, useEffect } from "react"
import { useState } from "react"
import AuthContext from './context/AuthContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import UsersList from './pages/admin/UsersList.jsx'

const AppRouter = () => {
const { user } = useContext(AuthContext)

  const adminRoutes = [
    {link:"/admin", linkText: "Dashboard"},
    {link:"/admin/teachers", linkText: "Teachers"},
    {link:"/admin/students", linkText: "Students"},
    {link:"/admin/classes", linkText: "Classes"},
    {link:"/admin/account", linkText: user?.username },
  ]
  const teacherRoutes = [
    {link:"/teacher", linkText: "Dashboard"},
    {link:"/teacher/generateqr", linkText: "GenerateQR"},
    {link:"/teacher/students", linkText: "Students"},
    {link:"/teacher/classes", linkText: "Classes"},
    {link:"/teacher/account", linkText: user?.username},
  ]
  const studentRoutes = [
    {link:"/student", linkText: "Dashboard"},
    {link:"/student/mark-attendance", linkText: "Mark Attendance"},
    {link:"/student/my-attendance", linkText: "My-Attendance"},
    {link:"/student/account", linkText: user?.username},
  ]



  return (
    <>
    <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/contact-us" element={<ContactUs />}></Route>
        <Route path="/privacy-policy" element={<PrivacyPolicy />}></Route>
        <Route path="/sign-in" element={<SignIn />}></Route>
        {/* <Route path="/*" element={<PageNotFound />}></Route> */}
    
    {/* admin routes*/}
     <Route element={<ProtectedRoute allowRoutes={["admin"]} />}>
      <Route path='/admin' element={<AppLayout routes={adminRoutes}/>}>
        <Route index element={<AdminDashboard />}></Route>
        <Route path='add-user' element={<AddUser />}></Route>
        <Route path='users-list' element={<UsersList />}></Route>
      </Route> 
      </Route>
    
    {/* teacher routes*/}
    <Route element={<ProtectedRoute allowRoutes={["teacher"]} />}>
      <Route path='/teacher' element={<AppLayout routes={teacherRoutes} />}>
        <Route index element={<TeacherDashboard />}></Route>
      </Route> 
      </Route>
    
     {/* student routes*/}
      <Route element={<ProtectedRoute allowRoutes={["student"]} />}>
      <Route path='/student' element={<AppLayout routes={studentRoutes} />}>
        <Route index element={<StudentsDashboard />}></Route>
      </Route> 
      </Route>
    </Routes>
    </>

  )
}

export default AppRouter




// we  need some data before rendering the data.
//json.PARSE FOR OBJECT

// PASSING DATA DEEPLY WITH CONTEXT
// WHYA IS PROPS DRILLING? DIRECT ACCEX AT CHILD LEVEL
