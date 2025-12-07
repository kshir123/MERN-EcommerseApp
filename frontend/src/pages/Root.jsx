import { Outlet } from 'react-router-dom';

import NavBar from '../components/NavBar';

const RootLayout = () => {
	return (
		<div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[5vw]'>
			<NavBar />
			<Outlet />
		</div>
	);
};

export default RootLayout;
