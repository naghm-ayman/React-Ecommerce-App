import { Link, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { getProductByCategory } from '../Services/productApi'
import Loader from '../Ui/Loader'
import Container from '../Ui/Container'
import MotionEffect from '../Ui/MotionEffect'
import ProductItems from '../Components/ProductItems'

export default function CategoryItems() {
    const { category } = useParams()


    const { data: categoryData, isLoading } = useQuery({
        queryKey: ["category-products", category],
        queryFn: () => getProductByCategory(category)
    })

    // console.log(categoryData.products);

    if (isLoading) return <Loader />
    if (!categoryData?.products || categoryData.products.length === 0) return <div className="flex flex-col items-center mt-10 gap-8">
        <h3 className="font-bold text-3xl text-center md:text-4xl">Unfortunatly, There are no items in this Category😔
            <div>Come Back Later!!</div>
        </h3>
        <Link to='/' className="btn py-2 px-4 text-2xl ">Continoue Shopping!!</Link>
    </div>



    return (
        <MotionEffect>
            <Container>
                <div className='my-10'>
                    <h3 className="capitalize h3">{category.replace('-', ' ')}</h3>
                    <p className="border-b border-gray-300 pb-8">
                        All {category.replace('-', ' ')} You need in one place only
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {categoryData.products.map((product) => (
                        <ProductItems key={product.id} product={product} />
                    ))}
                </div>
                </div>
            </Container>
        </MotionEffect>
    )
}
