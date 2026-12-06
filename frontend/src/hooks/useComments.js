import { createComment, deleteComment } from "../lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useCreateComment = () =>{
    const queryClient = useQueryClient();

    return useMutation({ 
        mutationFn: createComment, 
        onSuccess: (_,variables) => {
            queryClient.invalidateQueries({ queryKey: ["product", variables.productId]});
        } // nadji query key i pozovi taj query ponovo, tj kada se doda novi komentar ili obrise postojeci pozove se query za product i azuriraju se podaci odmah
    });
};
export const useDeleteComment = (productId) =>{
    const queryClient = useQueryClient();

    return useMutation({ 
        mutationFn: deleteComment,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["product", productId]});
        }
    });
};