

function Tabs({active,setActive}) {





  return (
    <div className= "flex justify-center w-67 mx-auto my-5 gap-7 bg-white rounded-full px-2 py-2 shadow-sm border border-slate-200 " >
        <button className={`border rounded-2xl p-2 active:scale-[90%] ${active === "products" ? 'bg-blue-600' : ""}`} onClick={
          ()=> setActive("products")
        }>Products</button>
        <button className={`border rounded-2xl p-2 active:scale-[90%] ${active === "users" ? 'bg-blue-600' : ""}`} onClick={
          ()=> setActive("users")
        }>Users</button>
        <button className={`border rounded-2xl p-2 active:scale-[90%] ${active === "posts" ? 'bg-blue-600' : ""}`} onClick={
          ()=> setActive("posts")
        }>Posts</button>
    </div>
  );
}

export default Tabs;
