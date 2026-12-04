import { useMutation, useQuery } from '@tanstack/react-query'; // useQuery hook-a koji čita podatke i obično se pokreće automatski
import { createProduct, getAllProducts } from '../lib/api';

export const useProducts = () => {
    // queryKey:["products"] - nesto poput reference koju mozes koristiti u razlicitim delovima koda da pozoves ovaj query ponovo koristeci samo queryKey - products !
    const result = useQuery({ queryKey:["products"], queryFn:getAllProducts});  
    return result;
}

export const useCreateProduct = () => {
    return useMutation({ mutationFn:createProduct });
}

