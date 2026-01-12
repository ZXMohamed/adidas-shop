import React, { useRef, useState } from 'react'
import { onLogin } from "../../../features/Auth/user";
import { useDispatch } from 'react-redux';
import { uiActions } from '../../../state/client/ui';
import { loginSchema } from '../../../forms/schema/login';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Button } from 'reactstrap';

function LoginForm() {

    const { t } = useTranslation();

    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
        resolver: zodResolver(loginSchema(t)), mode: 'onChange', defaultValues: {
            email: '',
            password: '',
            rememberMe: false,
        },
    });

    const [showPassword, setShowPassword] = useState(true);

    const dispatch = useDispatch();

    const onLoginAction = (data) => {
        onLogin(data.email, data.password, data.rememberMe, () => {
            dispatch(uiActions.ToggleLoginForm({ value: false }));
            reset()
        });
    }
    
    return (
        <form onSubmit={handleSubmit(onLoginAction)}>
            <input type="email" className="loginemail" placeholder={t(`home.login.form.inputs.email`)} autoComplete="email" { ...register('email') } disabled={ isSubmitting } />
            {errors.email && <p className="text-danger mb-2">{ errors.email.message }</p>}
            <section className="loginshowpass">{/*//$set as acomponent */ }
                <i onClick={ () => { setShowPassword(!showPassword) } }>{ showPassword ? <>&#xf070;</> : <>&#xf06e;</> }</i>
                <input type={ showPassword ? "password" : "text" } className="loginpassword" placeholder={t(`home.login.form.inputs.password`)} {...register('password')} disabled={isSubmitting}/>
            </section>
            {errors.password && <p className="text-danger mb-2">{ errors.password.message }</p>}
            <section className="loginbuttoncon justify-content-between">
                <label htmlFor="rememberme" className="text-white" style={ { fontSize: "16px" } }>
                <input type="checkbox" className="me-2" id="rememberme" {...register('rememberMe')} disabled={isSubmitting} />
                    {t(`home.login.form.inputs.rememberMe`)}
                </label>
                <Button className="loginbutton" type='submit' disabled={ isSubmitting } color='light'>{ t(`home.login.form.submit.title`)}</Button>
            </section>
        </form>
    )
}

export default LoginForm