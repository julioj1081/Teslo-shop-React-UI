import { getProductsActions } from "@/api/actions/get-products.actions"
import { useQuery } from "@tanstack/react-query"
import { useParams, useSearchParams } from "react-router"

export const useProducts = () => {
  //Mas logica de parametros
  const [searchParams] = useSearchParams();
  const limit = searchParams.get('limit') || 9;
  const page = searchParams.get('page') || 1;
  const sizes = searchParams.get('sizes') || '';
  const price = searchParams.get('price') || 'any';
  const query = searchParams.get('query') || '';
  const {gender} = useParams();
  
  let minprice = undefined;
  let maxprice = undefined;
  switch(price){
    case 'any':
      minprice = undefined;
      maxprice = undefined;
      break;
      case '0-50': 
      minprice = 0;
      maxprice = 50;
      break;
      
      case '50-100': 
      minprice = 50;
      maxprice = 100;
      break;
      
      case '100-200': 
      minprice = 100;
      maxprice = 200;
      break;
      
      case '200+': 
      minprice = 200;
      maxprice = undefined;
      break;
    }
    
  //console.log({sizes, gender, price, minprice, maxprice, query});

  const offset = (Number(page) - 1) * Number(limit);

  return useQuery({
    queryKey: ['products', {offset, limit, sizes, gender, minprice, maxprice, query}],
    queryFn: () => getProductsActions({
      limit: isNaN(Number(limit)) ? 9 : limit,
      offset: isNaN(Number(offset)) ? 0 : offset,
      sizes: sizes,
      gender: gender,
      minPrice: minprice,
      maxPrice: maxprice,
      q: query
    }),
    staleTime: 1000* 60 * 5 //5 minutos
  })
}
