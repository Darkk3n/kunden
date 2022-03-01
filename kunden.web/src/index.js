import ReactDom from 'react-dom';
import App from './App';
import './index.css';

const divRoot = document.querySelector('#root');

ReactDom.render(<App />, divRoot);
