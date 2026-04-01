import { RouterProvider } from "react-router-dom";
import { appRouter } from "./router";

const App = () => {
  return <RouterProvider router={appRouter} />;
};

export default App;
