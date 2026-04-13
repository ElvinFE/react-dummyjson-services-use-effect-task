import { useEffect, useState } from "react";
import { getProducts } from "../../services";

function Products({ active }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const data = await getProducts();
      setProducts(data);
    };
    if (active === "products" && products.length === 0) getData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return (
    <div
      className={`${active === "products" ? "flex" : "hidden"} flex-wrap justify-center gap-5 bg-slate-100 rounded-3xl shadow-xl overflow-hidden border border-slate-100 `}
    >
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-2xl p-4 shadow-sm flex flex-col gap-2 basis-62.5"
        >
          <img
            src={product.thumbnail}
            className="rounded-xl w-full h-48 object-cover"
          />
          <h2 className="font-bold text-slate-900 text-lg">{product.title}</h2>
          <p className="text-slate-500 text-sm">{product.brand}</p>
          <div className="flex justify-between items-center mt-auto">
            <span className="font-semibold text-blue-600">
              ${product.price}
            </span>
            <span className="text-xs text-slate-400">
              Stock: {product.stock}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Products;
