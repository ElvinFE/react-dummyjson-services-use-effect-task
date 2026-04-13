import { useState } from "react";
import Dashboard from "./component/dashboard";
import Posts from "./component/posts";
import Products from "./component/products";
import Tabs from "./component/tabs";
import Users from "./component/users";

function App() {

  const [active, setActive] = useState("products")

  return (
    <div className="min-h-screen w-[75%] max-w-285 mx-auto px-6 py-16 gap-10">
      <Dashboard />
      <Tabs active={active} setActive={setActive} />
      <Users active={active} />
      <Products active={active} />
      <Posts active={active} />
    </div>
  );
}

export default App;
