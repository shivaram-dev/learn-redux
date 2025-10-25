import { useSelector, useDispatch } from "react-redux";
import { orderPizza } from "./redux";

const HookContainer = () => {
    const pizzaBase = useSelector((state) => state.pizzaBase);
    const dispatch = useDispatch();
    return (
        <div className='container'>
            <h2>Number of Pizza Base available - {pizzaBase}</h2>
            <button className='btn' onClick={() => dispatch(orderPizza())}>Order Pizza</button>
        </div>
    );
};

export default HookContainer;