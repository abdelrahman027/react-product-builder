import ProductCard from "./components/ProductCard"
import { productList } from "./data"
import type { IProduct } from "./Interfaces"


function App() {

  const renderProductList =()=>{
   return  productList.map((product)=><ProductCard key={product.id} product={product}/>)
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 p-4 gap-4">
        {renderProductList()}
      </div>
    </>
  )
}

export default App
