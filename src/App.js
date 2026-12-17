import "./App.css";
import { Provider } from "react-redux";
import store from './redux/reducers/index';
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./components/Home";
import CreateCategory from "./components/CreateCategory";
import CategoryList from "./components/CategoryList";
import ProductList from "./components/ProductList";
import EditCategory from "./components/EditCategory";
import ResponsiveAppBar from "./components/ResponsiveAppBar";
import CategoryTable from "./components/CategoryTable";

const App = () => {
  return (
      <Provider store={store}>
          <BrowserRouter>
            <Routes>
                <Route path="/" element={<ResponsiveAppBar />}>
                    <Route index element={<Home />} />
                    <Route path="categories" element={<CategoryTable />}>
                      {/* <Route index element={<Outlet />} /> */}
                      <Route path="create" element={<CreateCategory  />} />
                      <Route path="edit/:id" element={<EditCategory />} />
                      <Route path="products" element={<ProductList />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    </Provider>
    );
};

export default App;
