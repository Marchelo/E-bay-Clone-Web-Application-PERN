import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'; // useQuery hook-a koji čita podatke i obično se pokreće automatski
import { createProduct, deleteProduct, getAllProducts, getMyProducts, getProductById } from '../lib/api';

export const useProducts = () => {
    // queryKey:["products"] - nesto poput reference koju mozes koristiti u razlicitim delovima koda da pozoves ovaj query ponovo koristeci samo queryKey - products !
    const result = useQuery({ queryKey:["products"], queryFn:getAllProducts});  
    return result;
}

export const useCreateProduct = () => {
    return useMutation({ mutationFn:createProduct });
}

export const useProduct = (id) => {
    return useQuery({
        queryKey: ["product", id],
        queryFn: () => getProductById(id),
        enabled: !!id       // double bang operator - uzima string vrednost od id i pretvara je u boolean vrednost true ili false
    });
};

export const useDeleteProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({ 
        mutationFn: deleteProduct,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["myProducts"]});
        }
    });
}

export const useMyProducts = () => {
    return useQuery({ queryKey: ["myProducts"], queryFn: getMyProducts });
};