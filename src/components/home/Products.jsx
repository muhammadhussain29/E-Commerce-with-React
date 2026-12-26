import ProductCard from './ProductCard'
import { productsList } from '../../data/content'


const Products = ({ addToCart }) => {
  return (
    <div className='md:mx-20 mx-7 my-10 flex flex-col justify-center'>
        <h2 className='text-5xl text-orange-500 capitalize font-bold text-center '>Shop the Hottest Styles</h2>
        <h5 className='text-zinc-700 capitalize text-center text-lg mt-1'>Elevate your wardrobe with these popular, iconic fashion pieces.</h5>
        <div className='flex justify-evenly items-center pt-14 flex-wrap gap-10'>
            {productsList.map((elem,index)=>{
                return <ProductCard key={index} data={elem} onBuy={() => addToCart(elem)} />
            })}
        </div>
        <button className="py-4 px-7 bg-orange-500 hover:bg-orange-700 text-white mt-10 rounded-full uppercase mx-auto ">View Catalog</button>
    </div>
  )
}

export default Products
