import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router';
import { MdOutlineArrowRight } from 'react-icons/md';
import { getProductDetails } from '../Services/productApi';
import { renderStars } from '../Services/helpers';

import Loader from '../Ui/Loader';
import Container from '../Ui/Container';
import SectionSlider from '../Components/SectionSlider';
import { LuHeart, LuMinus } from 'react-icons/lu';
import { VscShare } from 'react-icons/vsc';
import { GoPlus } from 'react-icons/go';
import { FiTrash } from "react-icons/fi";

import { useCart } from '../Store/cartStore';
import toast from 'react-hot-toast';
import MotionEffect from '../Ui/MotionEffect';
import { useWishList } from '../Store/wishListStore';

export default function ProductDetails() {
  const { id } = useParams();

  const { data: productdetails, isLoading } = useQuery({
    queryKey: ['product-details', id],
    queryFn: () => getProductDetails(id),
  });

  const addToCart = useCart((state) => state.addToCart);
  const incrementCart = useCart((state) => state.increaseQuantity);
  const decrementCart = useCart((state) => state.decreaseQuantity);
  const cartItems = useCart((state) => state.cartItems);
  const quantity = useCart((state) => {
    const item = state.cartItems.find(
      (item) => item.id === productdetails?.id
    );
    return item ? item.quantity : 0;
  });
  const removeItem = useCart((state)=> state.removeFromCart)

  const addToWishList = useWishList((state)=>state.addToWishList)
  const wishListItems = useWishList((state)=>state.wishListItems)
  
  
  
  if (isLoading || !productdetails) return <Loader />;
  
  const isInCart = cartItems.some((item) => item.id === productdetails.id);
  const isInWishList = wishListItems.some((item)=> item.id === productdetails.id)

  const {
    category,
    brand,
    images,
    title,
    rating,
    price,
    availabilityStatus,
    stock,
    description,
    id: productId,
  } = productdetails || {};
  

  function handleAddToCart() {
    addToCart(productdetails);
    toast.success('Successfully Added to Cart!');
  }
  function handleIncrementCart() {
    incrementCart(productId);
    toast.success('Successfully Incremented item Qunatity!');
  }
  function handleDecrementCart() {
    decrementCart(productId);
    toast.success('Successfully Decremented item Qunatity!');
  }
  function handleRemoveItem(){
    removeItem(productId);
    toast.success(`${title} Removed From Cart!`);
  }

  function handleAddToWishList() {
    addToWishList(productdetails);
    isInWishList? toast.error('Item Removed from WishList!'): toast.success('Item Added to WishList')
  }
  return (
    <MotionEffect>
      <Container>
      <div className="mt-6 flex items-center text-black">
        <span className="capitalize">{category.replace('-', ' ')}</span>
        <MdOutlineArrowRight
          className={`mt-1.5 text-2xl ${!brand ? 'hidden' : ''}`}
        />{' '}
        {brand}
      </div>
      <div className="flex flex-col items-center gap-6 md:my-10 md:flex-row md:gap-16">
        <div className="w-full space-y-4 md:flex-1">
          <div className="w-full">
            <img
              src={images?.[0]}
              alt={title}
              id="main-img"
              className="mx-auto h-[300px] w-full object-contain md:h-[420px]"
            />
          </div>

          {images?.length > 1 && (
            <div className="flex gap-3">
              {images.map((image, index) => (
                <div key={index} className="w-20">
                  <img
                    src={image}
                    alt={`${title}-${index}`}
                    className="h-16 w-full object-contain transition duration-300 hover:scale-95 hover:cursor-pointer"
                    onClick={() =>
                      (document.getElementById('main-img').src = image)
                    }
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="w-full space-y-3 md:flex-2 md:space-y-6">
          <h3 className="text-xl font-semibold md:w-3/4 md:text-4xl">
            {title}
          </h3>
          <div className="flex text-2xl text-amber-200">
            {renderStars(rating)}
          </div>
          <h4 className="text-3xl font-medium opacity-90">${price}</h4>
          <h5>
            Availability{' '}
            <span className="font-semibold text-black">
              {availabilityStatus}
            </span>
          </h5>
          <div className="text-lg text-gray-800">
            About this Item{' '}
            <p className="mt-1 text-sm md:w-3/4">{description}</p>
          </div>
          {stock <= 10 && (
            <div className="text-lg text-red-600 md:text-2xl">
              Only {stock} Left in stock, Hurry Up!
            </div>
          )}
          
          
            <div className='flex'>

            <div>
              <button onClick={handleAddToCart} disabled={!productdetails} className='btn py-1.5 px-3'>
                {isInCart ? <Link to="/cart">Check the Cart</Link> :"Add to cart"}
              </button>
              {isInCart && <p className='text-xs pt-2'>You have {quantity} of this item in Cart</p>}
            </div>


            {isInCart ? (
              <div className="flex flex-col gap-1 text-lg text-gray-700">
                <GoPlus
                  className="hover:cursor-pointer hover:text-gray-900"
                  onClick={handleIncrementCart}
                />
                <LuMinus
                  className="hover:cursor-pointer hover:text-gray-900"
                  onClick={handleDecrementCart}
                  />
              </div>
            ) : (
              ''
            )}
            {isInCart && <FiTrash className='text-lg text-gray-700 mt-2 ml-2 hover:text-red-600 hover:cursor-pointer' onClick={handleRemoveItem}/>
          }
            </div>

            

          <div className=" text-secondary  flex gap-2 text-4xl transition-all duration-300">
            <LuHeart className={`p-1.5 hover:cursor-pointer  hover:text-gray-900 ${isInWishList ? 'fill-red-700 text-red-700 hover:text-red-300' : ''}`}
            onClick={handleAddToWishList} />
            <VscShare className="p-1.5 hover:cursor-pointer hover:text-gray-900" />
          </div>
        </div>
      </div>

      <SectionSlider category={category} />
    </Container>
    </MotionEffect>
    
  );
}
