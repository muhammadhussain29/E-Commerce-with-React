import { ImCancelCircle } from "react-icons/im";
import { FaCartShopping } from "react-icons/fa6";
import CartItem from './CartItem';

const Cart = (props) => {

    const { items, subtotal, changeQuantity, remove } = props.cart
    const delivery = items.length > 0 ? 200 : 0

    const closeCart = () => {
        props.setShowCart(false)
    }

    return (
        <div className={`${props.showCart ? 'block' : 'hidden'} flex flex-col justify-between md:gap-4 gap-2 roboto z-[60] bg-white lg:w-[320px] md:w-[280px] w-[250px] h-[95vh] fixed top-5 md:right-5 right-2 rounded-3xl px-2 py-3`}>
            {/* Header */}
            <div className='flex justify-between items-center'>
                <button aria-label='Close cart' onClick={closeCart} className='p-2 md:text-xl text-lg text-orange-500'> <ImCancelCircle /></button>
                <h4 className='md:text-2xl text-lg text-orange-500 font-semibold capitalize'>Your Cart</h4>
                <div className='p-2 md:text-xl text-lg text-orange-500'><FaCartShopping /></div>
            </div>

            {/* Item Cards */}
            <div className='h-[70%] overflow-y-scroll mx-3 scrollbar-hide'>
                {items.length === 0 && <p className='mt-6 text-center text-zinc-700'>Your cart is empty.</p>}
                {items.map((elem) => (
                    <CartItem key={elem.image} elem={elem} changeQuantity={changeQuantity} remove={remove} />
                ))}
            </div>

            {/* bottom */}
            <div className='flex flex-col gap-2'>
                <p className='md:leading-3 leading-2 text-right px-3 md:text-base text-sm capitalize text-zinc-700'>subtotal : <span className='w-20 inline-block'>{subtotal} Rs</span></p>
                <p className='md:leading-3 leading-2 text-right px-3 md:text-base text-sm capitalize text-zinc-700'>delivery : <span className='w-20 inline-block'>{delivery} Rs</span></p>
                <p className='md:leading-3 leading-2 text-right px-3 md:text-base text-sm capitalize text-zinc-700'>Grand total : <span className='w-20 inline-block'>{subtotal + delivery} Rs</span></p>
                <button onClick={closeCart} className='button px-5 md:py-3 py-2 md:mt-3 mt-1'>Continue Shopping</button>
                <button className='gray-bg-button rounded-full text-white px-5 md:py-3 py-2'>Proceed</button>
            </div>
        </div>
    )
}

export default Cart
