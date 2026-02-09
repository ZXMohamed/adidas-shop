import React, { useState } from 'react';
import { Link,NavLink, useLocation, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../../theme/theme';
import { uiActions } from '../../state/client/ui';
import { useTranslation } from 'react-i18next';
import UserProfileButton from '../atoms/userProfileButton';
import { Coins, Languages, LogOut, Palette, User, UserPlus, X, MenuIcon } from 'lucide-react';
import { useLogoutMutation } from '../../state/server/auth';
import CircleButton from '../atoms/buttons/circleButton';
import Search from '../molecules/search/search';
import ContentOptions from '../molecules/contentOptions';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';

function Navbar() {
    
    return (
        <>
          <Disclosure as="nav" className="relative bg-secondary">
            <section className="mx-auto max-w-380 px-2 sm:px-2 lg:px-4">
              <section className="flex h-16 items-center justify-between">
                <Link to={ "/" } className='font-brand! text-[26px] text-primary-text!'>adidas</Link>
                <div className="lg:flex hidden mt-4 gap-x-3 lg:mt-0 flex-col lg:flex-row lg:items-center">
                  <NavItems />
                </div>
                <div className="inset-y-0 flex items-center lg:hidden">
                  <DisclosureButton className="group inline-flex items-center justify-center rounded-md p-2 hover:text-white focus:outline-none text-primary-text">
                    <MenuIcon aria-hidden="true" className="block size-6 group-data-open:hidden" />
                    <X aria-hidden="true" className="hidden size-6 group-data-open:block" />
                  </DisclosureButton>
                </div>
              </section>
            </section>
            <DisclosurePanel className="lg:hidden">
              <div className="flex flex-col gap-y-5 lg:gap-y-0 py-5 px-5">
                <NavItems />
              </div>
            </DisclosurePanel>
          </Disclosure>
        </>
    );
}

export default Navbar;


function NavItems() {
    
    const { t, i18n } = useTranslation();
    const [logout, { isSuccess, isError, isLoading }] = useLogoutMutation();
    const [openContentOptions, setOpenContentOptions] = useState(false);
    const { selected : selectedCurrency } = useSelector(state => state.currency);

    const user = useSelector(state => state.user);
    const dispatch = useDispatch();

        const goto = useNavigate();
    const location = useLocation();
    const login = () => {
        goto("/");
        //$trigger animation
        dispatch(uiActions.showLoginForm({ value: true }));
    }
    const signup = () => {
        dispatch(uiActions.showLoginForm({ value: false }));
        //$trigger animation
        goto("/signup")
    }
    const onLogout = () => {
        logout();
    }
    return (
        <>
          <Search/>
          <NavLink to="/" state={ { from: location } } className={"px-3 xl:px-7.5 text-primary-text!"}>{ t(`nav.routes.home`) }</NavLink>
          <NavLink to="/store" state={ { from: location } } className={"px-3 xl:px-7.5 text-primary-text!"}>{ t(`nav.routes.store`) }</NavLink>
          <NavLink to="/about" state={ { from: location } } className={"px-3 xl:px-7.5 text-primary-text!"}>{ t(`nav.routes.about`) }</NavLink>
          <div onClick={ () => setOpenContentOptions(!openContentOptions) } className='gap-2.5 cursor-pointer flex text-primary-text!'>
              <span className="flex items-center gap-2 bg-accent p-1 px-2 rounded-md text-[14px]" ><Languages size={16} strokeWidth={3} /> { i18n.language.toUpperCase() }</span>
              <span className="flex items-center gap-2 bg-accent p-1 px-2 rounded-md text-[14px]" ><Coins size={16} strokeWidth={3} /> { selectedCurrency.toUpperCase() }</span>
          </div>
          <CircleButton className="bg-primary p-0 text-primary-text!" onClick={ () => { toggleTheme() } }>
              <Palette size={ 16 } strokeWidth={ 3 } className="text-primary-text"/>
          </CircleButton>
          <div className='flex items-center gap-2 text-primary-text!'>
            {
              !user.id ?
                <>
                  <CircleButton className='bg-muted! animateFast glassHover p-0' onClick={ login }><User size={16} strokeWidth={3}/></CircleButton>
                  <CircleButton className='bg-muted! animateFast glassHover p-0' onClick={ signup }><UserPlus size={16} strokeWidth={3} /></CircleButton>
                </>
                :
                <>
                  <UserProfileButton user={ user } />
                  <CircleButton className='bg-muted! animateFast glassHover p-0' onClick={ onLogout }><LogOut size={16} strokeWidth={3} /></CircleButton>
                </>
            }
          </div>
          <ContentOptions open={openContentOptions} onClose={ () => setOpenContentOptions(false) } />
        </>
    )
}