import { useEffect, useMemo, useReducer, useState } from "react";
import UserPopup from "../../components/UserPopup";

//action is an object with 2 properties - {type:"string", payload: payload data (optional)}

const reducer = (state, action) => {
    switch(action.type){
        case "view": return {isOpen: true, popUpType: "view", data: action.payload }; 
        case "edit": return {isOpen: true, popUpType: "edit", data: action.payload };
        case "delete": return {isOpen: true, popUpType: "delete", data: action.payload };
        case "reset": return {isOpen: false, popUpType: null, data: null }; 
        default: return state
    }
}

const UsersList = () => {
    const [users, setUsers] = useState([]);
    const [roleValue, setRoleValue] = useState("all");
    const [searchText , setSearchText]= useState("");


    const [state, dispatch] = useReducer(reducer, {isOpen:false, popUpType:null, data: null});


    const fetchUserList = async () => {
        const response = await fetch("http://localhost:5001/users", { method: "GET"})
        const users = await response.json();
        setUsers(users);
    }       

    useEffect(() =>{
        fetchUserList();
    },[])

    const filteredUsers = useMemo(() =>{           //usememo-hook
          return users && users.filter((item) => (
            roleValue === "all" ? true : item.role === roleValue
          )).filter((item) => (item.username.includes(searchText)))
    }, [users, roleValue, searchText])

  return (
    <div>
        <h2>User List</h2>
        <div className="flex justify-between items-center py-5">
            <input type="search" className="border border-white" onChange={(e)=>{setSearchText(e.target.value)}}/>
            <select onChange={(e)=>{setRoleValue(e.target.value)}}>
                <option value="all">All</option>
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
            </select>
        </div>
        <div className="bg-gray-900  rounded-xl">
        <table className="w-full px-2 text-left border-collapse">
            <thead className="bg-gray-800 text-gray-300 uppercase text-sm">
                <tr>
                    <th className="px-6 py-3">ID</th>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3">Role</th>
                    <th className="px-6 py-3">Email</th>
                    <th className="px-6 py-3">Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    filteredUsers &&
                    filteredUsers.map((user) => (
                        <tr key={user.id}>
                            <td className="px-6 py-4">{user.id}</td>
                            <td className="px-6 py-4">{user.username}</td>
                            <td className="px-6 py-4">{user.role}</td>
                            <td className="px-6 py-4">{user.email}</td>
                            <td className="px-6 py-4 ">
                                <button onClick={() => {dispatch({
                                    type:"view", payload: user
                                }) }} className="px-2 py-1 bg-blue-500 text-white text-sm transition rounded-md">View</button>
                                <button onClick={() => {dispatch({
                                    type:"edit", payload: user
                                }) }} className="px-2 py-1 bg-blue-500 text-white text-sm transition rounded-md">Edit</button>
                                <button onClick={() => {dispatch({
                                    type:"delete", payload: user
                                }) }} className="px-2 py-1 bg-blue-500 text-white text-sm transition rounded-md">Delete</button>
                            </td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
        </div>
        {
            state.isOpen &&
            <UserPopup state={state} onClose={dispatch} fetchUserList={fetchUserList}/>
        }   
    </div>
  )
}

export default UsersList