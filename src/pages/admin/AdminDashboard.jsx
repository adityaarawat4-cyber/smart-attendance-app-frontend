



import { Link } from "react-router"

const AdminDashboard = () => {
  return (
    <div className="py-5">
      <div className="mb-3">
            <h3 className="text-3xl mb-3  ">Quick Links</h3>
      </div>
      <div className="flex gap-3 items-center">
        <Link to = "/admin/add-user" className="bg-teal-800 text-white px-5 py-2 rounded-full font-bold text-2xl">Add User</Link>
        <Link to = "/admin/users-list" className="bg-teal-800 text-white px-5 py-2 rounded-full font-bold text-2xl">Users List</Link>
      </div>
    </div>
  )
}

export default AdminDashboard