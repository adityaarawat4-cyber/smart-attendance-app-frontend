import React, { useContext } from 'react'
import Container from '../layout/Container'

import logo from "../../assets/images/logo.png"
import { Link, NavLink } from 'react-router'
import AuthContext from '../../context/AuthContext'

const Navbar = ({routes}) => {
  const { logout } =useContext(AuthContext);
  return (
    <div className='bg-teal-800 text-white py-2'> 
    <Container>
        <div className='flex justify-between'>
            <div className='p-2'>
                <img  className="w-11" src={logo} alt="logo" />
            </div>
            <div className='flex gap-2 items-center'>
                {
                  routes.map((route, index)=>(
                      <NavLink  key={index} className={({ isActive }) => (
                    'font-bold  py-1 text-lg ${isActive ? "border-b-2 border-b-white" : ""}'
                 )} to={route.link}>{route.linkText}</NavLink>
                  ))

                }
              <button onClick={logout} className='font-bold  py-1 text-lg'>LOGOUT</button>
 
            </div>
        </div>
    </Container>
    </div>
  )
}

export default Navbar


