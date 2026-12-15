import { CustomPagination } from "@/components/Custom/CustomPagination"
import { useProducts } from "@/shop/hooks/useProducts"
import { CustomJumbotron } from "@/shop/components/CustomJumbotron"
import { ProductsGrid } from "@/shop/components/ProductsGrid"
import { useParams } from "react-router"

export const GenderPage = () => {
  const {gender} = useParams();
  const genderLabel = gender === 'men' ? 'Hombres' : gender === 'women' ? 'Mujeres' : 'Niños' 
  const {data} = useProducts();
  return (
    <div>
       <CustomJumbotron title={`Todos los productos para ${genderLabel}`} subTitle="Ropa minimalista y elegante inspirada en el diseño futurista de tesla."/>
       <ProductsGrid products={data?.products || []} />
       <CustomPagination totalPages={data?.pages || 0}/>
    </div>
  )
}

