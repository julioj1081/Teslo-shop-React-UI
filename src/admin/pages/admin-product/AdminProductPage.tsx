// https://github.com/Klerith/bolt-product-editor

import { Navigate, useNavigate, useParams } from 'react-router';

import { useProduct } from '@/admin/hooks/useProduct';
import { CustomFullScreenLoading } from '@/components/Custom/CustomFullScreenLoading';
import { ProductForm } from './ui/ProductForm';
import type { Product } from '@/interfaces/product.interface';
import { toast } from 'sonner';

export const AdminProductPage = () => {
  const { id } = useParams();
  const { data, isLoading, isError, mutation } = useProduct(id || '');
  const navigate = useNavigate();


  const handleSubmit = async(productLike: Partial<Product> & {files?: File[]}) => {

    await mutation.mutateAsync(productLike, {
      onSuccess: (data) => {
        toast.success('Producto actualizado', {
          position: 'top-right'
        });
        navigate(`/admin/products/${data.id}`);
      },
      onError: (error) => {
        console.log(error);
        toast.error('Error al actualizar el producto');
      }
    })
  } 

  if (isError) {
    return <Navigate to="/admin/products" />;
  }
  if (isLoading) {
    return <CustomFullScreenLoading />;
  }

  if(!data){
    return <Navigate to={'/admin/products'}/>
  }



  const productTitle = id === 'new' ? 'Nuevo producto' : 'Editar producto';
  const productSubtitle =
        id === 'new'
        ? 'Aquí puedes crear un nuevo producto.'
        : 'Aquí puedes editar el producto.';
  return <ProductForm title={`${productTitle}`} subTitle={productSubtitle} product={data!!} onSubmit={handleSubmit} enableButton={mutation.isPending}/>
};