import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router';
import { uiActions } from '../../../state/client/ui';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import LoginForm from './loginForm';
import Button from '../../atoms/buttons/button';
import { cn } from '../../../lib/utils';

function Login() {

    const { t } = useTranslation();

    const goto = useNavigate();
    
    const ui = useSelector(store => store.ui);
    const dispatch = useDispatch();
    
    const closeLoginForm = () => {
        dispatch(uiActions.showLoginForm({ value: false }));
    }

    const goToForgetPassword = () => {
        closeLoginForm();
        goto("/forget_password");
    }

    return (
        <article className={cn("absolute top-0 animateSlow flex justify-center items-center h-full w-full transition-[opacity,backdrop-filter,visibility] ", ui.showLoginForm?"backdrop-blur-sm opacity-100 visible":"opacity-0 invisible")}>
            <section className={cn("w-[400px] overflow-x-hidden px-2 animateSlow transition-[scale] ", ui.showLoginForm?"scale-100":"scale-70")}>
                <section className="flex justify-between items-center">
                    <h2 className="text-[38px] text-white font-headers font-black">{ t(`home.hero.login.title`) }</h2>
                    <span  onClick={closeLoginForm}className="text-muted-text cursor-pointer"><X/></span>
                </section>
                <br />
                <br />
                <LoginForm />
                <section className="w-full flex justify-center items-center mt-10">
                    <Button onClick={ goToForgetPassword }>{ t(`home.hero.login.forgetPassword.title`) }</Button>
                </section>
                <section className="w-full flex justify-center items-center mt-8">
                    <Link to={"/signup"} onClick={closeLoginForm} className="underline text-[16px] cursor-pointer text-white hover:text-muted-text" >{ t(`home.hero.login.signUpLink.title`)}</Link>
                </section>
            </section>
        </article>
    )
}

export default Login