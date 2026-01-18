import React, { useState } from 'react';
import { Link,NavLink, useLocation, useNavigate } from 'react-router';
import { Collapse, Navbar as NavbarComponent, NavbarToggler, NavbarBrand, Nav, NavItem, Badge } from 'reactstrap';
import { useDispatch, useSelector } from 'react-redux';
import { Ntheme } from '../../theme/theme';
import { uiActions } from '../../state/client/ui';
import ContentOptions from '../molecules/contentOptions';
import { useTranslation } from 'react-i18next';
import Search from '../molecules/search/search';
import UserProfileButton from '../atoms/buttons/userProfileButton';
import { Coins, Languages, LogOut, Palette, User, UserPlus } from 'lucide-react';
import { useLogoutMutation } from '../../state/server/auth';

function Navbar() {

    const { t, i18n } = useTranslation();

    const [logout, { isSuccess, isError, isLoading }] = useLogoutMutation();

    const { selected : selectedCurrency } = useSelector(state => state.currency);
    const user = useSelector(state => state.user);

    const dispatch = useDispatch();

    const [openMenu, setOpenMenu] = useState(false);

    const [openContentOptions, setOpenContentOptions] = useState(false);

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
            <NavbarComponent expand={ "xxl" } container>
                <NavbarBrand tag={ "section" }>
                    <Link to={ "/" }>adidas</Link>
                </NavbarBrand>
                <NavbarToggler onClick={ () => setOpenMenu(!openMenu) } />
                <Collapse isOpen={ openMenu } navbar className='navcoll'>
                    <Nav className="me-auto w-100" navbar>
                        <Search />
                        <NavItem><NavLink to="/" state={ { from: location } }>{ t(`nav.routes.home`) }</NavLink></NavItem>
                        <NavItem><NavLink to="/store" state={ { from: location } }>{ t(`nav.routes.store`) }</NavLink></NavItem>
                        <NavItem><NavLink to="/about" state={ { from: location } }>{ t(`nav.routes.about`) }</NavLink></NavItem>
                        <NavItem onClick={ () => setOpenContentOptions(!openContentOptions) } style={ { gap: 10, cursor:"pointer" } }>
                            <Badge className="text-dark" color="light"><Languages size={16} strokeWidth={3} /> { i18n.language.toUpperCase() }</Badge>
                            <Badge className="text-dark" color="light"><Coins size={16} strokeWidth={3} /> { selectedCurrency.toUpperCase() }</Badge>
                        </NavItem>
                        <NavItem className='nav-item-mode'>
                            <button type="button" className='btn navmode' onClick={ () => { Ntheme.next() } }>
                                <Palette size={ 16 } strokeWidth={ 3 } />
                            </button>
                        </NavItem>
                        <NavItem className='logsignsec'>
                            {
                                !user.id ?
                                    <>
                                        <button type="button" className='btn login' onClick={ login }><User size={16} strokeWidth={3} /></button>
                                        <button type="button" className='btn signup' onClick={ signup }><UserPlus size={16} strokeWidth={3} /></button>
                                    </>
                                    :
                                    <>
                                        <UserProfileButton user={ user } />
                                        <button type="button" className='btn logout' onClick={ onLogout }><LogOut size={16} strokeWidth={3} /></button>
                                    </>
                            }
                        </NavItem>
                    </Nav>
                </Collapse>
            </NavbarComponent>
            <ContentOptions open={ openContentOptions } onClose={ () => setOpenContentOptions(false) } />
        </>
    );
}

export default Navbar;
