import './App.css'
import BurgerView from './features/burger/BurgerView';
import PizzaView from './features/pizza/pizzaView';
import ProductView from './features/products/ProductView';

function App() {

  return (
    <>
      <PizzaView />
      <BurgerView />
      <ProductView />
    </>
  )
}

export default App
