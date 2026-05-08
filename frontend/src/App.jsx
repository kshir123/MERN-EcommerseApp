import { RouterProvider, createBrowserRouter } from "react-router-dom";

import RootLayout from "./pages/RootLayout";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import PlaceOrder from "./pages/PlaceOrder";
import Orders from "./pages/Orders";

const router = createBrowserRouter([
	{
		path: "/",
		element: <RootLayout />,
		children: [
			{
				index: true,
				path: "",
				element: <Home />,
			},
			{
				path: "collection",
				element: <Collection />,
			},
			{
				path: "about",
				element: <About />,
			},
			{
				path: "contact",
				element: <Contact />,
			},
			{
				path: "product/:productId",
				element: <Product />,
			},
			{
				path: "cart",
				element: <Cart />,
			},
			{
				path: "login",
				element: <Login />,
			},
			{
				path: "place-order",
				element: <PlaceOrder />,
			},
			{
				path: "orders",
				element: <Orders />,
			},
		],
	},
]);

const App = () => {
	return (
		<>
			<RouterProvider router={router}></RouterProvider>
		</>
	);
};

export default App;
