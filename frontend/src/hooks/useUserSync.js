import { useAuth, useUser } from '@clerk/react';     // useAuth hook - daje informacije o tome da li je korisnik ulogovan    // useUser hook - daje informacije o samom korisniku
import { useMutation } from '@tanstack/react-query'; // služi za slanje zahteva koji menjaju podatke ili prave sporedne efekte na serveru, pokrećeš ga ručno kad korisnik nešto uradi
import { useEffect } from 'react'
import { syncUser } from '../lib/api';  // fja koja salje podatke backendu 
  
// hook koji ce da sinhronizuje korisnika sa backendom kada se uloguje tj. 
// pošalje podatke prijavljenog korisnika backendu, da backend može da ga upiše ili ažurira u svojoj bazi.
function useUserSync() { 
    const { isSignedIn } = useAuth(); // iz useAuth hook-a uzmes podatke da li je korisnik ulogovan
    const { user } = useUser(); // uzimas Clerk objekat korisnika

        // POST - useMutation()
        // Fetch data - useQuery()    
    const { mutate: syncUserMutation, isPending, isSuccess, isError } = useMutation({ // mutate - f-ja koja pokrece operaciju  //  mutate: syncUserMutation - joj daje ime koje objašnjava šta radi mutacija
        mutationFn: syncUser    // pri pokretanju se poziva f-ja syncUser
    });

    useEffect(() => {
        if (isSignedIn && user && !isPending && !isSuccess && !isError) {
            syncUserMutation({  // pokrece mutaciju i prosledjuje sledece podatke
                email: user.primaryEmailAddress?.emailAddress, //  email adresa. ?. sprečava grešku ako primaryEmailAddress ne postoji; vrednost tada može biti undefined
                name: user.fullName || user.firstName,
                imageUrl: user.imageUrl,
            });
        }
    }, [isSignedIn, user, syncUserMutation, isPending, isSuccess, isError]);

    return { isSynced: isSuccess };
}

export default useUserSync;