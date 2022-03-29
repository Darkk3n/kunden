import { observer } from 'mobx-react-lite';
import React from 'react';
import { Route, Switch } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Company from '../../features/company/Company';
import ConfigComponent from '../../features/configuration/ConfigComponent';
import customersComponent from '../../features/customers/customersComponent';
import DashboardComponent from '../../features/dashboard/Dashboard';
import Finder from '../../features/finder/Finder';
import HomePage from '../../features/home/HomePage';
import Menu from '../../features/Menu/Menu';
import ModalContainer from '../common/modals/ModalContainer';
import './App.css';

const App = () => {
  return <div>
    <ToastContainer position='bottom-right' hideProgressBar />
    <ModalContainer />
    <Route exact path='/' component={HomePage} />
    <Route path={'/(.+)'}
      render={() => (
        <>
          <Menu />
          <Switch>
            <Route path='/dashboard' component={DashboardComponent} />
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

export default observer(App);