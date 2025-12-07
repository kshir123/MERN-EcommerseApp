import React, { useState } from 'react';
import { assets } from '../assets/frontend_assets/assets';
import { NavLink, Link } from 'react-router-dom';

const NavBar = () => {
	const [visible, setVisible] = useState(false);

	return (
		<div className='flex items-center justify-between py-5 font-medium'>
			{/* Site Logo */}
			<Link to='/'>
				{' '}
				<img
					className='w-36'
					src={assets.logo}
					alt='logo_img'
				/>
			</Link>

			{/* Nav menu */}
			<ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
				<NavLink
					className='flex flex-col items-center gap-1'
					to='/'
				>
					<p>HOME</p>
					<hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'></hr>
				</NavLink>
				<NavLink
					className='flex flex-col items-center gap-1'
					to='/collection'
				>
					<p>COLLECTION</p>
					<hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'></hr>
				</NavLink>
				<NavLink
					className='flex flex-col items-center gap-1'
					to='/about'
				>
					<p>ABOUT</p>
					<hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'></hr>
				</NavLink>
				<NavLink
					className='flex flex-col items-center gap-1'
					to='/contact'
				>
					<p>CONTACT</p>
					<hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden'></hr>
				</NavLink>
			</ul>

			<div className='flex items-center gap-6'>
				{/* Search Icon */}
				<img
					src={assets.search_icon}
					className='w-5 cursor-pointer'
					alt='search_img'
				/>
				{/* Profile Icon */}
				<div className='group relative'>
					<img
						className='w-5 cursor-pointer'
						src={assets.profile_icon}
						alt='profile_img'
					/>
					<div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
						<div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
							<p className='cursor-pointer hover:text-black'>My Profile</p>
							<p className='cursor-pointer hover:text-black'>Orders</p>
							<p className='cursor-pointer hover:text-black'>Logout</p>
						</div>
					</div>
				</div>
				{/* Cart Icon */}
				<Link
					className='relative'
					to='/cart'
				>
					<img
						className='w-5 min-w-5'
						src={assets.cart_icon}
						alt='cart_icon_img'
					/>
					<p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>
						10
					</p>
				</Link>
				{/* Mobile Menu */}
				<img
					className='w-5 cursor-pointer sm:hidden'
					src={assets.menu_icon}
					onClick={() => setVisible(true)}
				/>
			</div>
			{/** SideNav menu for small screen */}
			<div
				className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${
					visible ? 'w-full' : 'w-0'
				}`}
			>
				<div className='flex flex-col text-gray-600'>
					<div
						className='flex items-center gap-4 p-3 cursor-pointer'
						onClick={() => setVisible(false)}
					>
						<img
							className='h-4 rotate-180'
							src={assets.dropdown_icon}
							alt='dropdown_icon_img'
						/>
						<p>Back</p>
					</div>
					<NavLink
						className='py-2 pl-6 border'
						to='/'
						onClick={() => setVisible(false)}
					>
						Home
					</NavLink>
					<NavLink
						className='py-2 pl-6 border'
						to='/collection'
						onClick={() => setVisible(false)}
					>
						Collection
					</NavLink>
					<NavLink
						className='py-2 pl-6 border'
						to='/about'
						onClick={() => setVisible(false)}
					>
						About
					</NavLink>
					<NavLink
						className='py-2 pl-6 border'
						to='/contact'
						onClick={() => setVisible(false)}
					>
						Contact
					</NavLink>
				</div>
			</div>
		</div>
	);
};

export default NavBar;
