import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { uiActions } from '../../../state/client/ui';
import { loginSchema } from '../../../forms/schema/login';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Button, Spinner } from 'reactstrap';
import { loginFailedMessage } from '../../../msgs/auth';
import { useEmailPasswordLoginMutation } from '../../../state/server/auth';
import { Eye, EyeClosed } from 'lucide-react';

function LoginForm() {

    const { t, i18n } = useTranslation();

    const [login, { isSuccess, isLoading, isError, data }] = useEmailPasswordLoginMutation();

    const { register, handleSubmit, formState: { errors, isSubmitting, isDirty, dirtyFields }, reset, trigger, resetField } = useForm({
        resolver: zodResolver(loginSchema(t)),
        mode: 'onChange',
        defaultValues: {
            email: '',
            password: '',
            rememberMe: false,
        }
    });

    const [showPassword, setShowPassword] = useState(true);

    const ui = useSelector(store => store.ui);

    const dispatch = useDispatch();

    useEffect(() => {
        !ui.showLoginForm && resetField("email")
        !ui.showLoginForm && resetField("password")
        !ui.showLoginForm && resetField("rememberMe")
    }, [ui.showLoginForm]);
    
    useEffect(() => {
        isDirty && trigger(Object.keys(dirtyFields).filter((key) => { if (dirtyFields[key]) return key }));
    }, [i18n.language]);
    
    useEffect(() => {
        if (isSuccess) {
            reset();
            dispatch(uiActions.showLoginForm({ value: false }));
        }
        else if (isError) {
            loginFailedMessage(t);
        }
    }, [isSuccess, isError]);
    
    const onSubmit = (data) => {
        login({ email: data.email, password: data.password, remember: data.rememberMe });
    }
    
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input type="email" className="loginemail" placeholder={t(`home.login.form.inputs.email`)} autoComplete="email" { ...register('email') } disabled={ isSubmitting } />
            {errors.email && <p className="text-danger mb-2">{ errors.email.message }</p>}
            <section className="loginshowpass">{/*//$set as acomponent */ }
                <i onClick={ () => { setShowPassword(!showPassword) } }>{ showPassword ? <EyeClosed size={20}/> : <Eye size={20}/> }</i>
                <input type={ showPassword ? "password" : "text" } className="loginpassword" placeholder={t(`home.login.form.inputs.password`)} {...register('password')} disabled={isSubmitting}/>
            </section>
            {errors.password && <p className="text-danger mb-2">{ errors.password.message }</p>}
            <section className="loginbuttoncon justify-content-between">
                <label htmlFor="rememberme" className="text-white" style={ { fontSize: "16px" } }>
                <input type="checkbox" className="me-2" id="rememberme" {...register('rememberMe')} disabled={isSubmitting} />
                    {t(`home.login.form.inputs.rememberMe`)}
                </label>
                <Button className="loginbutton" type='submit' disabled={ isSubmitting || isLoading } color='light'>
                    {
                        (isSubmitting || isLoading) ?
                            <Spinner size={"sm"} color="secondary">Loading...</Spinner>
                            :
                            t(`home.login.form.submit.title`)
                    }
                </Button>
            </section>
        </form>
    )
}

export default LoginForm;