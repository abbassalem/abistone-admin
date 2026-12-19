import "./App.css";
import { Provider } from "react-redux";
import store from './redux/store';
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./components/Home";
import ResponsiveAppBar from "./components/ResponsiveAppBar";
import CategoryList from "./components/CategoryList";
import ProductList from "./components/ProductList";

const App = () => {
  return (
      <Provider store={store}>
          <BrowserRouter>
            <Routes>
                <Route path="/" element={<ResponsiveAppBar />}>
                    <Route index element={<Home />} />
                    <Route path="categories" element={<CategoryList />} />
                    <Route path="products/:selectedCategoryId" element={<ProductList />} />
                      {/* <Route index element={<Outlet />} /> */}
                      {/* <Route path="create" element={<CreateCategory  />} /> */}
                      {/* <Route path="edit/:id" element={<EditCategory />} /> */}
                      {/* <Route path="products" element={<ProductList />} /> */}
                    </Route>
            </Routes>
        </BrowserRouter>
    </Provider>
    );
};

export default App;
