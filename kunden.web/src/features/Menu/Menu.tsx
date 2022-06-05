import { useState } from 'react';
import { IconContext } from 'react-icons';
import * as AiIcons from 'react-icons/ai';
import * as FaIcons from 'react-icons/fa';
import * as FiIcons from 'react-icons/fi';
import { Link } from "react-router-dom";
import { Button } from 'semantic-ui-react';
import { useStore } from '../../app/stores/store';
import './Menu.css';

const Menu = () => {
   const [sidebar, setSidebar] = useState(false);
   const { authStore } = useStore();
   const { logout } = authStore;

   const showSidebar = () => setSidebar(!sidebar);

   interface MenuItem {
      title: string,
      path: string,
      icon: JSX.Element,
      cName: string
   }

   const menuData: MenuItem[] = [
      {
         title: 'Clientes',
         path: '/customers',
         icon: <FiIcons.FiUsers />,
         cName: 'nav-text'
      },
      {
         title: 'Buscador',
         path: '/search',
         icon: <FiIcons.FiSearch />,
         cName: 'nav-text'
      },
      // {
      //    title: 'Calificaciones',
      //    path: '/score',
      //    icon: <AiIcons.AiOutlineStar />,
      //    cName: 'nav-text'
      // },
      {
         title: 'Configuración',
         path: '/config',
         icon: <FiIcons.FiSettings />,
         cName: 'nav-text'
      }
   ]



   return (
      <>
         <IconContext.Provider value={{ color: '#fff' }}>
            <div className="navbar">
               <Link to='#' className="menu-bars">
                  <FaIcons.FaBars onClick={showSidebar} />
               </Link>
            </div>
            <nav className={sidebar ? 'nav-menu active' : 'nav-menu'}>
               <ul className='nav-menu-items' onClick={showSidebar}>
                  <li className="navbar-toogle">
                     <Link to='#' className='menu-bars'>
                        <AiIcons.AiOutlineClose />
                     </Link>
                  </li>
                  {
                     menuData.map((item: MenuItem, index: number) => {
                        return (
                           <li key={index} className={item.cName}>
                              <Link to={item.path}>
                                 {item.icon}
                                 <span>{item.title}</span>
                              </Link>
                           </li>
                        )
                     })
                  }
                  <li key={menuData.length + 1} className='nav-text'>
                     <Button inverted onClick={logout}>
                        <FaIcons.FaSignOutAlt />
                        <span>Cerrar Sesión</span>
                     </Button>
                  </li>
               </ul>
            </nav>
         </IconContext.Provider>
      </>
   )
}

export default Menu;