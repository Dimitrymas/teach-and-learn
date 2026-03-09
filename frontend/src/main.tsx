import {client} from "@/apollo/apolloClient.ts";
import {ThemeProvider} from "@/components/ThemeProvider";
import {AuthProvider} from "@/features/auth/AuthProvider.tsx";
import router from "@/routes";
import {store} from "@/store";
import {ApolloProvider} from "@apollo/client";
import {APIProvider} from "@vis.gl/react-google-maps";
import {createRoot} from 'react-dom/client'
import './index.css'
import {Toaster} from "react-hot-toast";
import {Provider} from "react-redux";
import {RouterProvider} from "react-router-dom";


createRoot(document.getElementById('root')!).render(
    <Provider store={store}>
        <Toaster position="top-center"/>
        <ApolloProvider client={client}>
            <AuthProvider>
                <ThemeProvider defaultTheme="system" storageKey="ui-theme">
                    <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY} libraries={['places']}>
                        <RouterProvider router={router}/>
                    </APIProvider>
                </ThemeProvider>

            </AuthProvider>
        </ApolloProvider>
    </Provider>
)
