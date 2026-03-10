import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { uiActions } from '../../../state/client/ui';
import { loginSchema } from '../../../forms/schema/login';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { loginFailedMessage } from '../../../msgs/auth';
import { useEmailPasswordLoginMutation } from '../../../state/server/auth';
import Button from '../../atoms/buttons/button';
import Input from '../../atoms/inputs/input';
import PasswordInput from '../../atoms/inputs/passwordInput';
import Spinner from '../../atoms/spinner';

function LoginForm() {

    const { t, i18n } = useTranslation();

    const ui = useSelector(store => store.ui);

    const dispatch = useDispatch();

    const [login, { isSuccess: loginSuccess, isLoading: loginLoading, isError: loginError }] = useEmailPasswordLoginMutation();

    const { register, handleSubmit, formState: { errors, isSubmitting, isDirty, dirtyFields }, trigger, resetField } = useForm({
        resolver: zodResolver(loginSchema(t)),
        mode: 'onChange',
        defaultValues: {
            email: '',
            password: '',
            rememberMe: false,
        }
    });

    useEffect(() => {
        !ui.showLoginForm && resetField("email");
        !ui.showLoginForm && resetField("password");
        !ui.showLoginForm && resetField("rememberMe");
    }, [ui.showLoginForm]);
    
    useEffect(() => {
        isDirty && trigger(Object.keys(dirtyFields).filter((key) => { if (dirtyFields[key]) return key }));
    }, [i18n.language]);
    
    useEffect(() => {
        if (loginSuccess) {
            dispatch(uiActions.showLoginForm({ value: false }));
        }
        else if (loginError) {
            loginFailedMessage(t);
        }
    }, [loginSuccess, loginError]);
    
    const onSubmit = (data) => {
        login({ email: data.email, password: data.password, remember: data.rememberMe });
    }
    
    return (
        <form onSubmit={ handleSubmit(onSubmit) }>
            
            <Input type="email" placeholder={ t(`home.hero.login.form.inputs.email`) } autoComplete="email" { ...register('email') } disabled={ isSubmitting } />
            { errors.email && <p className="text-error mb-2">{ errors.email.message }</p> }
            
            <PasswordInput placeholder={t(`home.hero.login.form.inputs.password`)} autoComplete="current-password" {...register('password')} disabled={isSubmitting}/>
            { errors.password && <p className="text-error mb-2">{ errors.password.message }</p> }
            
            <section className="w-full h-[65px] flex justify-between items-center mb-[5%]">

                <label htmlFor="rememberMe" className="text-white text-[16px]">
                    <input type="checkbox" className="me-2" id="rememberMe" {...register('rememberMe')} disabled={isSubmitting} />
                    {t(`home.hero.login.form.inputs.rememberMe`)}
                </label>
                
                <Button type='submit' disabled={ isSubmitting || loginLoading }>
                    {
                        (isSubmitting || loginLoading) ?
                            <Spinner color="text-primary"/>
                            :
                            t(`home.hero.login.form.submit.title`)
                    }
                </Button>
            
            </section>

        </form>
    )
}

export default LoginForm;