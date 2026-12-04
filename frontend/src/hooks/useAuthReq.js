import { useAuth, useUser } from '@clerk/react';    // useAuth hook - daje informacije o tome da li je korisnik ulogovan    // useUser hook - daje informacije o samom korisniku
import { useEffect } from "react";  // useEffect hook - da reagujes na promene u auth-u i da sinhronizujes korisnika sa backendom
import api from "../lib/axios";

let isInterceptorRegistered = false;

// hook koji priprema svaki zahtev ka backendu tako što mu dodaje Clerk token.
function useAuthReq() {
    const { isSignedIn, getToken, isLoaded } = useAuth(); // da li je korisnik ulogovan | f-ja koja vraca token | da li je Clerk ucitan

    // include the token to the request headers
    useEffect(() => {
        if (isInterceptorRegistered) return;
        isInterceptorRegistered = true;
        
        // prolazi svaki HTTP zahtev pre nego što napusti aplikaciju i ode na server. 
        // ovde mu je uloga da automatski ubaci autentifikacioni token u  (header) svakog zahteva ka backendu, bez potrebe da to pišeš ručno pri svakom pozivu.
        const interceptor = api.interceptors.request.use(async (config) => {    // pre bilo kakvog requesta izvrsi ovu funkciju
            if (isSignedIn) {                       
                const token = await getToken();     // ako je ulogovan uzmi njegov token iz Clerk-a 
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;   // i ubaci ga u header zahteva
                }
            }
            return config;      // vratis izmenjeni config da bi axios mogao da nastavi sa slanjem zahteva ka backendu
        });

        return () => { // clean up metoda
            api.interceptors.request.eject(interceptor);
            isInterceptorRegistered = false;
        };
    }, [isSignedIn, getToken]);

    return { isSignedIn, isClerkLoaded: isLoaded }; // isClerkLoaded: isLoaded - je zapravo promena imena varijable
}

export default useAuthReq;