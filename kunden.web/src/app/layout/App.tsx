import React from 'react';
import { Route } from 'react-router-dom';
import DashboardComponenet from '../../features/dashboard/Dashboard';
import LoginForm from '../../features/login/login';
import RegisterComponent from '../../features/register/register';
import './App.css';



const App = () => {
  return <div>
    <Route exact path='/' component={LoginForm} />
    <Route path={'/(.+)'}
      render={() => (
        <>
          <Route path='/register' component={RegisterComponent} />
          <Route path='/dashboard' component={DashboardComponenet} />
        </>
      )} />
  </div>
}

export default App;