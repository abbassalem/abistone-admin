import "./App.css";
import { Provider } from "react-redux";
import store from "./redux/store";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./components/Home";
import ResponsiveAppBar from "./components/ResponsiveAppBar";
import CategoryList from "./components/CategoryList";
import ProductList from "./components/ProductList";
import AuthCheck from "./components/AuthCheck";
import Signup from "./components/Signup";
import Login from "./components/Login";
import CategoryTabs from "./components/CategoryTabs";

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ResponsiveAppBar />}>
            <Route index element={<Home />} />
            <Route
              path="/"
              element={
                <AuthCheck>
                  <Home />
                </AuthCheck>
              }
            />
            <Route path="signup" element={<Signup />} />
            <Route path="login" element={<Login />} />
            <Route path="categories" element={<AuthCheck> <CategoryList /> </AuthCheck>} />
            <Route
              path="products/:selectedCategoryId"
              element={<AuthCheck> <ProductList /> </AuthCheck>}
            />
            <Route path="categoryTabs" element={<AuthCheck> <CategoryTabs /> </AuthCheck>} />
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
