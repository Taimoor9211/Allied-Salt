import BulkOrders from "../components/Product/BulkOrders"
import ProductBody from "../components/Product/ProductBody"
import ProductHeroSection from "../components/Product/ProductHeroSection"


const Products = () => {
  return (
    <div>
      <ProductHeroSection/>
      <ProductBody/>
      <BulkOrders/>
    </div>
  )
}

export default Products