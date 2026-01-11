import { AppBar, Button,  Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
        <AppBar>
            <Toolbar>
                <Link to ="/add">
                <Button variant="contained" color="success">Add</Button>
                </Link>
                &nbsp;
                <Link to ="/view">
                <Button variant="contained" color="success">View</Button>
                </Link>


                </Toolbar>
        </AppBar>

    </div>
  )
}

export default NavBar