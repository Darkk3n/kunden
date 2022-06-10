import { createBrowserHistory } from 'history';
import 'react-datepicker/dist/react-datepicker.css';
import { createRoot } from 'react-dom/client';
import { Router } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.min.css';
import 'semantic-ui-css/semantic.min.css';
import App from './app/layout/App';
import { store, StoreContext } from './app/stores/store';
import reportWebVitals from './reportWebVitals';

export const history = createBrowserHistory();

const divRoot = document.querySelector('#root');
const root = createRoot(divRoot!);

root.render(<StoreContext.Provider value={store}>
  <Router history={history} >
    <App />
  </Router>
</StoreContext.Provider>)

reportWebVitals();


