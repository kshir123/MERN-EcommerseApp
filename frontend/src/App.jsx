import {
	Routes,
	Route,
	RouterProvider,
	createBrowserRouter,
} from 'react-router-dom';

import RootLayout from './pages/Root';
import HomePage from './pages/Home';
import CollectionPage from './pages/Collection';
import AboutPage from './pages/About';
import ContactPage from './pages/Contact';
import ProductPage from './pages/Product';
import CartPage from './pages/Cart';
import LoginPage from './pages/Login';
import PlaceOrderPage from './pages/PlaceOrder';
import OrderPage from './pages/Order';

const router = createBrowserRouter([
	{
		path: '/',
		element: <RootLayout />,
		children: [
			{
				index: true,
				path: '',
				element: <HomePage />,
			},
			{
				path: 'collection',
				element: <CollectionPage />,
			},
			{
				path: 'about',
				element: <AboutPage />,
			},
			{
				path: 'contact',
				element: <ContactPage />,
			},
			{
				path: 'product/:productId',
				element: <ProductPage />,
			},
			{
				path: 'cart',
				element: <CartPage />,
			},
			{
				path: 'login',
				element: <LoginPage />,
			},
			{
				path: 'place-order',
				element: <PlaceOrderPage />,
			},
			{
				path: 'orders',
				element: <OrderPage />,
			},
		],
	},
]);

export default function App() {
	return (
		<>
			<RouterProvider router={router}></RouterProvider>
		</>
	);
}
