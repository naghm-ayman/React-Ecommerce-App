import { Route, Routes } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Toaster } from 'react-hot-toast';

import Header from './Components/Header';
import Home from './Pages/Home';
import Container from './Ui/Container';
import ProductDetails from './Pages/ProductDetails';
import PageNotFound from './Pages/PageNotFound';
import Cart from './Pages/Cart';
import ScrollToTop from './Ui/ScrollToTop';
import MotionEffect from './Ui/MotionEffect';
import CategoryItems from './Pages/CategoryItems';
import WishList from './Pages/WishList';
import SearchResults from './Pages/SearchResults';
import Login from './Pages/Login';
import ProtectedRoutes from './Components/ProtectedRoutes';
import Checkout from './Pages/Checkout';
import SignUp from './Pages/SignUp';
import Placeholder from './Pages/Placeholder';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      <ScrollToTop />
      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={8}
        containerClassName=""
        containerStyle={{}}
        toasterId="default"
        toastOptions={{
          // Define default options
          className: '',
          duration: 4000,
          removeDelay: 1000,
          style: {
            background: '#FFF',
            color: '#484848',
          },

          // Default options for specific types
          success: {
            duration: 2000,
            iconTheme: {
              primary: 'green',
              secondary: 'white',
            },
          },
        }}
      />
      <Header />

      <Routes>
        <Route index element={<Home />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/wishList' element={<WishList />} />
        <Route path='/category/:category' element={<CategoryItems />} />
        <Route path='/search' element={<SearchResults />} />
        <Route path='/checkout' element={<ProtectedRoutes><Checkout /></ProtectedRoutes>} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/placeholder' element={<Placeholder />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>

    </QueryClientProvider>
  );
}

export default App;
