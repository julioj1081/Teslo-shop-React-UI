import { AdminTitle } from "@/admin/components/AdminTitle"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import placeholderImage from "@/assets/product-black-backpack.jpg"
import placeholderImage2 from "@/assets/product-black-jacket.jpg"
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { CustomPagination } from "@/components/Custom/CustomPagination";
import { PencilIcon, PlusIcon } from "lucide-react";
import { useProducts } from "@/shop/hooks/useProducts";
import { CustomFullScreenLoading } from "@/components/Custom/CustomFullScreenLoading";
import { currencyFormatter } from "@/lib/currency-formatter";
// const userInfo = [
//   //{ label: "Full Name", value: "John Doe" },
//   {
//     id: 1, imagen: placeholderImage, nombre: 'product 1', precio: '12', categoria: 'sm', inventario: '12', tallas: 'xs, xl, xxl'
//   },
//   {
//     id: 2, imagen: placeholderImage2, nombre: 'product 2', precio: '12', categoria: 'sm', inventario: '12', tallas: 'xs, xl, xxl'
//   }
// ];

export const AdminProductsPage = () => {

  const {data, isLoading} = useProducts();

  if(isLoading){
    return <CustomFullScreenLoading />
  }

  return (
    <div>
      <div className="flex justify-between items-center">
        <AdminTitle title="Productos" subtitle="Productos que puedes ver y administrar tus productos"/>

        <div className="flex justify-end mb-10 gap-4">
          <Link to={'/admin/products/new'}>
            <Button className="mt-5 mb-5">
              <PlusIcon />
              Añadir nuevo producto
            </Button>
          </Link>
        </div>
      </div>
      <Table className="bg-white p-10 shadow-xs border border-gray-200 mb-10">
      <TableHeader>
        <TableRow>
          <TableHead>Imagen</TableHead>
          <TableHead>Nombre</TableHead>
          <TableHead>Precio</TableHead>
          <TableHead>Categoria</TableHead>
          <TableHead>Inventario</TableHead>
          <TableHead>Tallas</TableHead>
          <TableHead>Acciones</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data?.products.map((info) => (
          <TableRow key={info.id}>
            <TableCell>
              <Link to={`/admin/products/${info.id}`}>
                <img src={info.images[1]} className="w-20 h-20 object-cover rounded-md"/>
              </Link>
            </TableCell>
            <TableCell>{info.title}</TableCell>
            <TableCell>{currencyFormatter(info.price)}</TableCell>
            <TableCell>{info.gender}</TableCell>
            <TableCell>{info.stock}</TableCell>
            <TableCell>{info.sizes.join(', ')}</TableCell>
           <TableCell>
              <Link
                to={`/admin/products/${info.id}`}
                className="inline-flex items-center gap-1 text-black-500 hover:underline"
              >
                <PencilIcon className="h-4 w-4" />
                <span>Editar</span>
              </Link>
            </TableCell>

          </TableRow>
        ))}
      </TableBody>
    </Table>

    <CustomPagination totalPages={data?.pages || 0}/>
    </div>
  )
}

