import { AppProps } from "next/app";
import { usePathname } from "next/navigation";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from "~/redux/store";
import RootLayout from "./layout";

const App = ({ Component, pageProps }: AppProps) => {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith('/admin');
  console.log("🚀 ~ App ~ isAdminRoute:", isAdminRoute)
  return (
    <RootLayout renderNavbar={!isAdminRoute}>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <Component {...pageProps} />
        </PersistGate>
      </Provider>
    </RootLayout>
  );
};

export default App;
