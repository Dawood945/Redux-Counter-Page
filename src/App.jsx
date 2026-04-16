import './App.css'
import Dummy from './components/Dummy'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment, incrementByAmount, multiplication, divide } from './redux/counter/counterSlice.js'

function App() {
  const count = useSelector((state) => state.count.value)
  const dispatch = useDispatch();
  return (
    <>
    <Dummy count={count}/>
    <button
          onClick={() => dispatch(divide(2))}
        >/</button>
    <button
          onClick={() => dispatch(decrement())}
        >-</button>
    This is a counter value: {count}
      <button
          onClick={() => dispatch(increment())}
        >+</button>
      <button
          onClick={() => dispatch(multiplication(2))}
        >*</button>
    </>
  )
}

export default App
