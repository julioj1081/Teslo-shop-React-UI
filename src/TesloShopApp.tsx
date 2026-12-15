import { RouterProvider } from "react-router"
import { appRouter } from "./router/app-router"
import {QueryClient, QueryClientProvider, useQuery} from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import {Toaster} from 'sonner' //npm i sonner
import type { PropsWithChildren } from "react"
import { CustomFullScreenLoading } from "./components/Custom/CustomFullScreenLoading"
import { useAuthStore } from "./auth/store/auth.store"

const queryClient = new QueryClient();

const CustomProvider = ({children} : PropsWithChildren) => {
//para authenticacion
const {checkAuthStatus} = useAuthStore();

  const {data, isLoading} = useQuery({
    queryKey: ['auth'],
    queryFn: checkAuthStatus,
    retry: false,
    refetchInterval: 1000 * 60 * 1.5, // 1h y 30 min para que recarge el token
    refetchOnWindowFocus: true
  });

  //console.log(`Producto de la respuesta loading`, {data});

  if(isLoading){
    return <CustomFullScreenLoading />
  }

  return children;
}

export const TesloShopApp = () => {

  return (
    <div>
      <QueryClientProvider client={queryClient}>
          <Toaster />
          {/* Custom Provider */}
          <CustomProvider>
            <RouterProvider router={appRouter}></RouterProvider>
          </CustomProvider>

          <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </div>
  )
}
