import React from 'react';
import { Container } from 'semantic-ui-react';
import './App.css';
import LoginForm from './features/login/login';



const App = () => {
  return <div>
    <Container style={{ marginTop: '15em' }}>
      <LoginForm />
    </Container>
  </div>
}

export default App;