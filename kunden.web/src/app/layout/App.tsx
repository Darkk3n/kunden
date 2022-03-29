import React from 'react';
import { Route, Switch } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Company from '../../features/company/Company';
import ConfigComponent from '../../features/configuration/ConfigComponent';
import customersComponent from '../../features/customers/customersComponent';
import Finder from '../../features/finder/Finder';
import LoginForm from '../../features/login/login';
import Menu from '../../features/Menu/Menu';
import RegisterComponent from '../../features/register/register';
import './App.css';

const App = () => {
  return <div>
    <ToastContainer position='bottom-right' hideProgressBar />
    <Route exact path='/' component={LoginForm} />
    <Route exact path='/register' component={RegisterComponent} />
    <Route path={'/(.+)'}
      render={() => (
        <>
          <Menu />
          <Switch>
            {/* <Route path='/dashboard' component={DashboardComponent} /> */}
            <Route path='/company' component={Company} />
            <Route path='/customers' component={customersComponent} />
            <Route path='/search' component={Finder} />
            <Route path='/config' component={ConfigComponent} />
          </Switch>
        </>
      )}
    />
  </div>
}

export default App;