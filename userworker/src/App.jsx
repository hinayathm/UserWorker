import React from 'react'
import { Route, Router, Routes } from 'react-router-dom';
import Login from './assets/Componets/Login';
import UserRegistertion from './assets/Componets/User/UserRegisteration';
import UserHome from './assets/Componets/User/UserHome';
import WorkerHome from './assets/Componets/Worker/WorkerHome';
import WorkerRegistertion from './assets/Componets/Worker/WorkerRegistration';
import UserProfile from './assets/Componets/User/UserProfile';
import UserProfileUpdate from './assets/Componets/User/UserProfileUpdate';
import UserViewApplication from './assets/Componets/User/UserViewApplication';
import AdminHome from './assets/Componets/Admin/AdminHome';
import ViewUser from './assets/Componets/Admin/ViewUser';
import ViewWorker from './assets/Componets/Admin/ViewWorker';
import Completed from './assets/Componets/Admin/Completed';
import Pending from './assets/Componets/Admin/Pending';
import Cancelled from './assets/Componets/Admin/Cancelled';
import WorkerProfile from './assets/Componets/Worker/WorkerProfile';
import WorkerProfileUpdate from './assets/Componets/Worker/WorkerProfileUpdate';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path='/userreg' element={<UserRegistertion></UserRegistertion>}></Route>
      <Route path="/userhome" element={<UserHome />} />
      <Route path="/workerhome" element={<WorkerHome />} />
      <Route path='/workerreg' element={<WorkerRegistertion/>}/>
      <Route path='/userprofile' element={<UserProfile/>}/>
      <Route path='/userprofileupdate' element={<UserProfileUpdate/>}></Route>
      <Route path="/viewapplication" element={<UserViewApplication/>}/>
      <Route path='/adminhome' element={<AdminHome/>}/>
      <Route path='/viewusers' element={<ViewUser/>}/>
      <Route path='/ViewWorker' element={<ViewWorker/>}/>
      <Route path='/completed' element={<Completed/>}/>
      <Route path='/pending' element={<Pending/>}/>
      <Route path='/cancelled' element={<Cancelled/>}/>
      <Route path='/workerprofile' element={<WorkerProfile/>}/>
      <Route path='/workerprofileupdate' element={<WorkerProfileUpdate/>}/>
      <Route path='/completed' element={<Completed/>}/>
      <Route path='/pending' element={<Pending/>}/>
      <Route path='/cancelled' element={<Cancelled/>}/>


    </Routes>
  )
}

export default App