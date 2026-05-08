import { Outlet } from 'react-router-dom';

import NavBar from '../components/NavBar';
import Footer from "../components/Footer";

const RootLayout = () => {
	return (
		<div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw]'>
			<NavBar />
			<Outlet />
			<Footer />
		</div>
	);
};

export default RootLayout;
