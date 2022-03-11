import React from 'react';
import { Route, Switch } from 'react-router-dom';
import DashboardComponent from '../../features/dashboard/Dashboard';
import LoginForm from '../../features/login/login';
import RegisterComponent from '../../features/register/register';
import './App.css';



const App = () => {
  return <div>
    <Switch>
      <Route exact path='/' component={LoginForm} />
      <Route path='/dashboard' component={DashboardComponent} />
      <Route path='/register' component={RegisterComponent} />
    </Switch>
  </div>
}

export default App;