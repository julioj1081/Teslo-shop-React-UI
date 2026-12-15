import type { ProductsResponse } from "@/interfaces/products.response";
import { tesloApi } from "../tesloApi"

interface Options{
    limit?: number | string,
    offset?: number | string,
    sizes?: string,
    gender?: string,
    minPrice?: number,
    maxPrice?: number,
    q?: string
}

export const getProductsActions = async (options: Options): Promise<ProductsResponse> => {
    const {limit, offset, sizes, gender, minPrice, maxPrice, q} = options;
    const {data} = await tesloApi.get<ProductsResponse>('/products', {
        params: {
            limit,
            offset,
            sizes,
            gender,
            minPrice,
            maxPrice,
            q
        }
    });
    

    const productsWithImageUrls = data.products.map(producto => ({
        ...producto,
        //url de imagen: http://localhost:3000/api/files/product/8529354-00-A_1.jpg
        images: producto.images.map((image) =>
            image.startsWith('http')
                ? image
                : `${import.meta.env.VITE_API_URL}/files/product/${image}`
            )
    }));

    return {
        ...data,
        products: productsWithImageUrls,
    };
}