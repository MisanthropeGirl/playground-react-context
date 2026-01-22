import "./App.css";
import Parent from "./components/Parent/Parent";
import Child from "./components/Child/Child";
import Grandchild from "./components/Grandchild/Grandchild";

function App() {
  return (
    <Parent>
      <Child>
        <Grandchild></Grandchild>
      </Child>
    </Parent>
  );
}

export default App;
