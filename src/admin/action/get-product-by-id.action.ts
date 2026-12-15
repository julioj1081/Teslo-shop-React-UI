import { tesloApi } from "@/api/tesloApi";
import type { Product } from "@/interfaces/product.interface";

export const GetProductbyIdAction = async (id: string): Promise<Product> => {
    if(!id) throw new Error('Id is required')
    if(id === 'new'){
        return {
            id: '00b73066-710a-41fa-bfb8-6afbcbeca643',
            title: '',
            price: 0,
            description: '',
            slug: '',
            sizes: [],
            tags: [],
            gender: 'men',
            images: [],
            stock : 0, 
        } as unknown as Product
    }

    const {data} = await tesloApi.get<Product>(`/products/${id}`);
    //console.log(`Data al editar: ${data}`);

    const imagenes = data.images.map(image => {
        if(image.includes('http')) return image;
        else{
            return `${import.meta.env.VITE_API_URL}/files/product/${image}`;
        }
    })

    return {
        ...data,
        images: imagenes
    }
}

