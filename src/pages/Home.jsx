import React from 'react'
import Container from '../components/layout/Container'
import { Link  } from 'react-router'
import logo from "../assets/images/logo.png"

const Home = () => {
  return (
    <Container>
       <div className='h-screen flex flex-col items-center justify-center gap-6'>
          <img src={logo} alt="SMART-ATTENDANCE-APP"/>
          <h1 className='text-4xl font-bold'> Smart Attendance App</h1>
          <Link to="/sign-in" className='bg-teal-800 text-white px-5 py-2 rounded-full font-bold'>SignIn</Link>
       </div>
    </Container>
  )
}

export default Home