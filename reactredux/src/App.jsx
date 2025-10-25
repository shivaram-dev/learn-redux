import './App.css';
import PizzaBox from './components/PizzaBox';
import { Provider } from 'react-redux';
import store from './components/redux/store.js';
// import HookContainer from './components/HookContainer.jsx';
import BurgerBox from './components/BurgerBox.jsx';
import CustomerChoice from './components/CustomerChoice.jsx';
import ProductsContainer from './components/ProductsContainer.jsx';


function App() {

  return (
    <>
      <Provider store={store}>
        {/* <PizzaBox />
        <BurgerBox /> */}
        {/* <HookContainer /> */}
        {/* <CustomerChoice /> */}
        <ProductsContainer />
      </Provider>
    </>
  );
}

export default App;
