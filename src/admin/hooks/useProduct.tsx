import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { GetProductbyIdAction } from "../action/get-product-by-id.action";
import type { Product } from "@/interfaces/product.interface";
import { CreateUpdateProductAction } from "../action/create-update-product.action";

export const useProduct = (id: string) => {

  //Esto sirve para invalidar la peticion del query actual y volver lo a actualizar
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['product', id],
    queryFn: () => GetProductbyIdAction(id),
    retry: false,
    staleTime: 1000 * 60 * 5,
    enabled: !!id
  });


  //Mutacion para agregar
  const mutation = useMutation({
    mutationFn: CreateUpdateProductAction,
    onSuccess: (product: Product) => {
      //Invalidar listado de productos
      queryClient.invalidateQueries({ queryKey: ['products'] });
      //Actualizar cache del producto
      queryClient.invalidateQueries({ queryKey: ['product', product.id] });
      queryClient.setQueryData(['product', product.id], product);
    }
  })


  //Mutacion para eliminar
  // const handleSubmitForm = async (productLike: Partial<Product>) => {
  //   console.log({productLike});
  // }

  return {
    ...query,
    mutation
  };
}
