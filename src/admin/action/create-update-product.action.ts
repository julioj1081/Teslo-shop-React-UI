import { tesloApi } from "@/api/tesloApi";
import type { Product } from "@/interfaces/product.interface";
import { sleep } from "@/lib/sleep";

export const CreateUpdateProductAction = async (productLike: Partial<Product> & { files?: File[]} ) : Promise<Product> => {

    await sleep(1500);

    const {id, user, images= [], files = [], ...rest} = productLike;
    const isCreating = id === 'new'; //esta creando si no esta modificando

    rest.stock = Number(rest.stock) ?? 0;
    rest.price = Number(rest.price) ?? 0;

    //Preparar las imagenes
    if(files.length > 0){
       const newImageNames = await uploadFiles(files);
       images.push(...newImageNames);
    }

    const {data} = await tesloApi<Product>({
        url: isCreating ? '/products' : `/products/${id}`,
        method: isCreating ? 'POST' : 'PATCH',
        data: {
            ...rest,
            images
        }
    })

    return {
        ...data,
        images: data.images.map(image => {
            if(image.includes('http')) return image;
            return `${import.meta.env.VITE_API_URL}/files/product/${image}`
        })
    }
}


export interface FileUpdloadResponse{
    secureUrl: string,
    fileName: string
}

const uploadFiles = async (files: File[]) => {
    const uploadPromises = files.map(async file => {
        const formData = new FormData();
        formData.append('file', file);
        var {data} = await tesloApi.post<FileUpdloadResponse>(`/files/product`, formData);
        return data.fileName;
    });

    return await Promise.all(uploadPromises)
}