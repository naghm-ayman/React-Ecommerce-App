import { Link, NavLink } from 'react-router';

import { RiShoppingCartLine } from 'react-icons/ri';
import { LuHeart } from 'react-icons/lu';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { IoIosArrowDown } from 'react-icons/io';
import { MdLogin } from 'react-icons/md';
import { MdLogout } from 'react-icons/md';
import { VscPersonAdd } from 'react-icons/vsc';

import { useEffect, useState, useRef } from 'react';
import Container from '../Ui/Container';
import SearchBar from './SearchBar';
import { useCart } from '../Store/cartStore';
import { useWishList } from '../Store/wishListStore';
import { useAuth } from '../Store/authStore';
import toast from 'react-hot-toast';

export default function Header() {
  const [categories, setCategories] = useState([]);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const listRef = useRef(null);
  const navItems = [
    { path: './', label: 'Home' },
    { path: '/placeholder', label: 'About' },
    { path: '/placeholder', label: 'Gift Cards' },
    { path: '/placeholder', label: 'Deals' },
    { path: '/placeholder', label: 'Contact Us' },
  ];

  const cartLength = useCart((state) =>
    state.cartItems.reduce(
      (acc, item) => acc + item.quantity,
      0
    ));
  const wishListItems = useWishList((state) => state.wishListItems);
  const isAuth = useAuth((state) => state.isAuth);
  const logout = useAuth((state) => state.logout);
  const user = useAuth((state) => state.user);




  useEffect(function () {
    async function fetchCategories() {
      const res = await fetch('https://dummyjson.com/products/categories');
      const data = await res.json();
      setCategories(data);
    }
    fetchCategories();
  }, []);

  useEffect(
    function () {
      if (!isCategoriesOpen) return;
      function handler(e) {
        if (listRef.current && !listRef.current.contains(e.target))
          setIsCategoriesOpen(false);
      }
      document.addEventListener('mousedown', handler);
      return () => document.removeEventListener('mousedown', handler);
    },
    [isCategoriesOpen]
  );

  function handleLogout() {
    logout();
    toast.success("You logged out successfully")
  }
  return (
    <div className="sticky top-0 z-50">
      <Container>
        <div className="flex items-center justify-between gap-4 bg-white py-6 ">
          <Link to="/" className="max-w-15">
            <img src="/images/icon.png" alt="logo" />
          </Link>

          <SearchBar />

          <div className="flex flex-col items-center gap-4 md:flex-row pr-4">
            <Link to='/wishList' className="relative flex cursor-pointer">
              <LuHeart className="text-xl md:text-2xl" />
              <span className="absolute bottom-3 left-4 rounded-full bg-black px-1 text-center text-xs text-white">
                {wishListItems.length}
              </span>
            </Link>
            <Link to="/cart" className="relative flex cursor-pointer">
              <RiShoppingCartLine className="text-xl md:text-2xl" />
              <span className="absolute bottom-3 left-4 rounded-full bg-black px-1 text-center text-xs text-white">
                {cartLength}
              </span>
            </Link>
          </div>
        </div>
      </Container>

      <div className="bg-black">
        <Container>
          <div className="flex flex-wrap items-center justify-center py-2 font-light text-white md:justify-between">
            <ul className="flex items-center gap-4 text-sm md:gap-6 md:text-[16px]">
              {navItems.map((item) => (
                <li key={item.label}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `transition-colors duration-200 hover:text-gray-300 ${isActive ? 'font-medium text-white' : 'text-gray-400'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="flex w-2xs items-center justify-between gap-4 py-2 md:py-0">
              <div
                className="relative flex cursor-pointer items-center"
                onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                ref={listRef}
              >
                <BsThreeDotsVertical />
                <div>Categories</div>
                <IoIosArrowDown className="mt-1 ml-1 text-sm" />
                <div
                  className={`custom-scrollbar absolute top-full z-50 mt-2 max-h-96 w-44 overflow-y-auto bg-black ${!isCategoriesOpen ? 'hidden' : ''}`}
                >
                  {categories.map((item) => (
                    <li
                      key={item.slug}
                      className="cursor-pointer border-b border-gray-500 py-3 pr-6 pl-3 text-gray-400 transition-colors duration-200 hover:text-gray-300"
                    >
                      <Link to={`category/${item.slug}`}>{item.name}</Link>
                    </li>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-6 text-2xl text-white">

                {isAuth ? (
                  <div className="flex items-center ">

                    {/* USER INFO */}
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full">
                      <img
                        src={user?.image}
                        alt="user"
                        className="w-8 h-8 rounded-full object-cover border border-white"
                      />
                      <span className="text-xs text-white font-medium">
                        Hi,{user?.firstName }
                      </span>
                    </div>


                    {/* LOGOUT */}
                    <div className="group relative flex flex-col items-center">
                      <MdLogout
                        className="cursor-pointer text-2xl transition-all duration-300 group-hover:-translate-y-1 group-hover:text-gray-400"
                        onClick={handleLogout}
                      />

                      <div className="absolute bottom-full mb-2 hidden group-hover:flex flex-col items-center">
                        <span className="p-2 text-xs text-white bg-gray-800 rounded-md">
                          Logout
                        </span>
                      </div>
                    </div>



                  </div>
                ) : (
                  <div className="flex items-center gap-4 text-2xl text-white">

                    {/* Login Tooltip */}
                    <div className="group relative flex flex-col items-center">
                      <Link to="/login">
                        <MdLogin
                          className="cursor-pointer text-2xl transition-all duration-300 group-hover:-translate-y-1 group-hover:text-gray-400"
                        />
                      </Link>

                      <div className="absolute bottom-full mb-2 hidden group-hover:flex flex-col items-center">
                        <span className="p-2 text-xs text-white bg-gray-800 rounded-md">
                          Login
                        </span>
                      </div>
                    </div>

                    {/* Signin Tooltip */}
                    <div className="group relative flex flex-col items-center">
                      <Link to="/signup">
                        <VscPersonAdd
                          className="cursor-pointer text-2xl transition-all duration-300 group-hover:-translate-y-1 group-hover:text-gray-400"
                          />
                          </Link>
             

                      <div className="absolute bottom-full mb-2 hidden group-hover:flex flex-col items-center">
                        <span className="p-2 text-xs text-white bg-gray-800 rounded-md">
                          Signin
                        </span>
                      </div>
                    </div>

                  </div>
                )}

              </div>
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}
