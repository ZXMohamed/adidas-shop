import React, { useEffect, useState } from 'react';
import { Link,NavLink, useLocation, useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../../theme/theme';
import { uiActions } from '../../state/client/ui';
import { useTranslation } from 'react-i18next';
import UserProfileButton from '../atoms/userProfileButton';
import { Coins, Languages, LogOut, Palette, User, UserPlus, X, MenuIcon, ShoppingCart, Home, Store, HeartIcon, Package } from 'lucide-react';
import { useLogoutMutation } from '../../state/server/auth';
import CircleButton from '../atoms/buttons/circleButton';
import Search from '../molecules/search/search';
import ContentOptions from '../molecules/contentOptions';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import useUser from '../../hooks/useUser';
import Spinner from '../atoms/spinner';
import { logoutFailedMessage } from '../../msgs/auth';

function Navbar() {
  
  return (
    <>
      <Disclosure as="nav" className="relative bg-secondary">
        <section className="mx-auto max-w-420 px-2 sm:px-2 min-[1100px]:px-4">
          <section className="flex h-16 items-center justify-between">
            <Link to={ "/" } className='font-brand! text-[26px] text-primary-text!'>adidas</Link>
            <div className="min-[1100px]:flex hidden mt-4 gap-x-3.5 2xl:gap-x-6 min-[1100px]:mt-0 flex-col min-[1100px]:flex-row min-[1100px]:items-center">
              <NavItems />
            </div>
            <div className="inset-y-0 flex items-center min-[1100px]:hidden">
              <DisclosureButton className="group inline-flex items-center justify-center rounded-md p-2 hover:text-white focus:outline-none text-primary-text">
                <MenuIcon aria-hidden="true" className="block size-6 group-data-open:hidden" />
                <X aria-hidden="true" className="hidden size-6 group-data-open:block" />
              </DisclosureButton>
            </div>
          </section>
        </section>
        <DisclosurePanel className="min-[1100px]:hidden">
          <div className="flex flex-col gap-y-10 min-[1100px]:gap-y-0 py-5 px-5">
            <NavItems />
          </div>
        </DisclosurePanel>
      </Disclosure>
    </>
  );
}

export default Navbar;


function NavItems() {
    
  const { t } = useTranslation();

  const location = useLocation();

  return (
    <>
      <Search/>
      <NavLink to="/" className={"navBarLink" }><Home strokeWidth={2}/>{ t(`nav.routes.home`) }</NavLink>
      <NavLink to="/store" className={"navBarLink" }><Store strokeWidth={2}/>{ t(`nav.routes.store`) }</NavLink>
      <NavLink to="/loved" state={{prev:location.pathname}} className={"navBarLink" }><HeartIcon strokeWidth={2}/>{ t(`nav.routes.loved`) }</NavLink>
      <NavLink to="/orders" state={{prev:location.pathname}} className={"navBarLink" }><Package strokeWidth={2}/>{ t(`nav.routes.orders`) }</NavLink>
      <ContentOptionsState/>
      <CircleButton className="bg-primary p-0 text-primary-text max-[1100px]:w-10 max-[1100px]:h-10" onClick={ () => { toggleTheme() } } aria-label="theme"><Palette size={ 16 } strokeWidth={ 3 } className="text-primary-text"/></CircleButton>
      <AuthState/>
    </>
  )
}

function ContentOptionsState() {

  const { i18n } = useTranslation();

  const { selected: selectedCurrency } = useSelector(state => state.currency);
  
  const [openContentOptions, setOpenContentOptions] = useState(false);

  return (
    <>
      <div onClick={ () => setOpenContentOptions(!openContentOptions) } className='gap-2.5 cursor-pointer flex text-primary-text'>
        <span className="contentOptionButton" ><Languages strokeWidth={3} /> { i18n.language.toUpperCase() }</span>
        <span className="contentOptionButton" ><Coins strokeWidth={3} /> { selectedCurrency.toUpperCase() }</span>
      </div>
      <ContentOptions open={openContentOptions} onClose={ () => setOpenContentOptions(false) } />
    </>
  )
}

function AuthState() {

  const goto = useNavigate();

  const location = useLocation();

  const [logout, { isError: logoutError, isLoading: logoutLoading }] = useLogoutMutation();

  const { user } = useUser();

  const dispatch = useDispatch();

  useEffect(() => {
    if (logoutError) {
      logoutFailedMessage()
    }
  },[logoutError])


  const goToLogin = () => {
    goto("/");
    dispatch(uiActions.showLoginForm({ value: true }));
  }

  const goToSignup = () => {
    dispatch(uiActions.showLoginForm({ value: false }));
    goto("/signup", { state: { from: location } });
  }
  const goToCart = () => {
    dispatch(uiActions.showLoginForm({ value: false }));
    goto("/cart", { state: { from: location } });
  }

  return (
    <div className='flex items-center gap-2 text-primary-text!'>
      {
        !user.id ?
          <>
            <CircleButton className='navBarAuthButton animateFast glassHover' onClick={ goToLogin } aria-label="login"><User size={16} strokeWidth={3} /></CircleButton>
            <CircleButton className='navBarAuthButton animateFast glassHover' onClick={ goToSignup } aria-label="signup"><UserPlus size={16} strokeWidth={3} /></CircleButton>
          </>
          :
          <>
            <UserProfileButton user={ user } />
            <CircleButton className='navBarAuthButton animateFast glassHover' onClick={ ()=>goToCart() } aria-label="cart">{ logoutLoading ? <Spinner color='secondary' /> : <ShoppingCart size={16} strokeWidth={3}/>}</CircleButton>
            <CircleButton className='navBarAuthButton animateFast glassHover' onClick={ ()=>logout() } aria-label="logout">{ logoutLoading ? <Spinner color='secondary' /> : <LogOut size={ 16 } strokeWidth={ 3 } />}</CircleButton>
          </>
      }
    </div>
  )
}