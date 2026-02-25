import { RiShoppingCartLine } from 'react-icons/ri';
import { LuHeart, LuMinus } from 'react-icons/lu';
import { VscShare } from 'react-icons/vsc';
import { GoPlus } from 'react-icons/go';

import Loader from '../Ui/Loader';
import { renderStars } from '../Services/helpers';
import { Link } from 'react-router';
import { useCart } from '../Store/cartStore';
import toast from 'react-hot-toast';
import { useWishList } from '../Store/wishListStore';

export default function ProductItems({ product }) {
  const addToCart = useCart((state) => state.addToCart);
  const incrementCart = useCart((state) => state.increaseQuantity);
  const decrementCart = useCart((state) => state.decreaseQuantity);
  const isInCart = useCart((state) =>
    state.cartItems.some((item) => item.id === product.id)
  );


  const addToWishList = useWishList((state) => state.addToWishList)
  const isInWishList = useWishList((state) => state.wishListItems.some((item) => item.id === product.id))

  const { images, price, title, rating, id } = product || {};


  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product);
    toast.custom(() => (
      <div
        className={`flex w-auto flex-col gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-lg md:w-2/12`}
      >
        {/* Product name */}
        <span className="truncate text-lg font-semibold text-gray-700">
          {product.title}
        </span>
        {/* Message */}

        <p className="text-sm">Added to cart successfully! ✔</p>
        <Link to={"/cart"} className='btn text-xs py-1 px-2 mt-1.5 w-full text-center'>Check the cart</Link>

      </div>
    ));
  };

  function handleAddToWishList() {
    addToWishList(product);
    isInWishList ? toast.error('Item Removed from WishList!') : toast.success('Item Added to WishList')
  }

  return (
    <div className="group relative my-6 overflow-hidden rounded-lg border border-gray-200 p-4 transition-all duration-300 hover:border hover:border-gray-400 hover:shadow-lg">
      <Link to={`/products/${id}`}>
        <div className="relative  aspect-square overflow-hidden">
          <img
            src={images?.[0]}
            alt={title}
            className="transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <h5 className="my-2 truncate">{title}</h5>
        <div className="my-2 flex text-xl text-amber-200">
          {renderStars(rating)}
        </div>
        <h4 className="text-3xl font-semibold">${price}</h4>
      </Link>

      <div className="text-secondary absolute top-8 right-2 space-y-5 text-3xl transition-all duration-300 md:-right-16 md:group-hover:right-2">
        {isInCart ? (
          <div className="flex md:text-sm text-xl">
            <GoPlus
              className="hover:cursor-pointer hover:text-gray-900"
              onClick={() => incrementCart(id)}
            />
            <LuMinus
              className="hover:cursor-pointer hover:text-gray-900"
              onClick={() => decrementCart(id)}
            />
          </div>
        ) : (
          <RiShoppingCartLine
            className="p-1.5 hover:cursor-pointer hover:text-gray-900"
            onClick={handleAddToCart}
          />
        )}
          <LuHeart className={`p-1.5 hover:cursor-pointer  ${isInWishList ? 'fill-red-700 text-red-700 hover:text-red-300' : ''}`}
          onClick={handleAddToWishList} />
          <VscShare className="p-1.5 hover:cursor-pointer hover:text-gray-900" />
      </div>
    </div>
  );
}
