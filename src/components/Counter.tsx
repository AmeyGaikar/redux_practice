import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../state/store";
import {
  decrement,
  increment,
  incrementAsync,
  incrementByAmt,
} from "../state/counter/counterSlice";

const Counter = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <>
      <h1> {count} </h1>
      <div>
        <div>
          <button onClick={() => dispatch(increment())}>Increment</button>
        </div>

        <div>
          <button onClick={() => dispatch(decrement())}>Decrement</button>
        </div>

        <div>
          <button onClick={() => dispatch(incrementByAmt(10))}>
            Increment By 10
          </button>
        </div>

        <div>
          <button onClick={() => dispatch(incrementAsync(10))}>
            Increment Async
          </button>
        </div>
      </div>
    </>
  );
};

export default Counter;
