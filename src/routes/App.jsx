import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import Footer from '../components/Footer'
import Form from '../components/Form'
import { useState } from 'react'
import Postlist from '../components/Postlist'
import PostListProvider from '../store/postlist-store'
import { Outlet } from 'react-router-dom'
function App() {
  return (
    <>
      <PostListProvider>
        <div className='parent'>
          <Sidebar></Sidebar>
          <div className='wrapper'>
            <Header></Header>
            <Outlet></Outlet>
            <Footer></Footer>
          </div>
        </div>
      </PostListProvider>
    </>
  )
}

export default App
