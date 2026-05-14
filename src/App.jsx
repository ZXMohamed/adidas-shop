import { Suspense } from "react";
import { BrowserRouter } from "react-router";
import PageLayout from "./components/templates/pageLayout";
import { useGetCurrencyRatesQuery } from "./state/server/currencyInfo";
import Wait from "./components/organisms/wait";
import PageRoutes from "./routes/routes";


function App() {

  useGetCurrencyRatesQuery({ base: import.meta.env.VITE_CURRENCY });

  return (
    <BrowserRouter>
      <Suspense fallback={<Wait/>}>
        <PageLayout>
          <PageRoutes/>
        </PageLayout>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;