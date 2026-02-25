import MotionEffect from "../Ui/MotionEffect";
import Container from "../Ui/Container";
import { useLocation, useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getSearchResults } from "../Services/productApi";
import { Link } from "react-router";
import Loader from "../Ui/Loader";
import ProductItems from "../Components/ProductItems";

export default function SearchResults() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q");

    const { data: searchResults, isLoading } = useQuery({
        queryKey: ['search-results', query.trim()],
        queryFn: () => getSearchResults(query.trim()),
        enabled: !!query, // this means that the query is not undefined or null
    })

    console.log(searchResults);
    if (isLoading) return <Loader />

    if (!searchResults?.products || searchResults.products.length === 0) 
    return <div className="flex flex-col items-center  mt-14 gap-8">
    <h3 className="font-bold text-2xl text-center md:text-4xl">
        Unfortunately, There are no items related to your search 😔
    </h3>
    <Link to='/' className="btn py-2 px-4 text-xl md:text-2xl">Continue Shopping!!</Link>
</div>

    return (
        <MotionEffect>
            <Container>
            <div className='my-10'>
                    <h3 className="capitalize h3">Search Results for: <span className="font-light">{query}</span></h3>
            
                    <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {searchResults.products.map((product) => (
                        <ProductItems key={product.id} product={product} />
                    ))}
                </div>
                </div>
            </Container>
        </MotionEffect>
    )
}
