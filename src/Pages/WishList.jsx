import ProductItems from "../Components/ProductItems";
import { useWishList } from "../Store/wishListStore";
import Container from "../Ui/Container";
import MotionEffect from "../Ui/MotionEffect";

export default function WishList() {
    const wishListItems = useWishList((state)=>state.wishListItems)    

    return (
        <MotionEffect>
            <Container>
            <div className='my-10'>
                    <h3 className="capitalize h3">My WishList</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
                    {wishListItems?.map((product) => (
                        <ProductItems key={product.id} product={product} />
                    ))}
                </div>
            </div>
            </Container>
        </MotionEffect>
    )
}
