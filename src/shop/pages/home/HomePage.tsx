import { CustomPagination } from "@/components/Custom/CustomPagination"
import { useProducts } from "@/shop/hooks/useProducts"
import { CustomJumbotron } from "@/shop/components/CustomJumbotron"
import { ProductsGrid } from "@/shop/components/ProductsGrid"

export const HomePage = () => {

  const {data, isLoading, isError} = useProducts();


  return (
    <div>
      <CustomJumbotron title="Todos los productos" subTitle="Ropa minimalista y elegante inspirada en el diseño futurista de tesla."/>
      <ProductsGrid products={data?.products || []} />
      <CustomPagination totalPages={data?.pages || 0}/>
    </div>
  )
}

