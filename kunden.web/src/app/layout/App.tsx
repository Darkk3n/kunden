import React from 'react';
import { Route } from 'react-router-dom';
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
        </>
      )} />
  </div>
}

export default App;