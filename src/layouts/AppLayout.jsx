//  import { Container } from 'lucide-react'
import React from 'react'

import Container from '../components/layout/Container'
import { Outlet } from 'react-router'
import Navbar from '../components/global/Navbar'

const AppLayout = ({routes}) => {
  return (
    <>
    <Navbar routes={routes}/>
      <Container>
        <Outlet />
      </Container>
    </>
  )
}

export default AppLayout