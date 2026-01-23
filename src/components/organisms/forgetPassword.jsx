import React, { useEffect, useId, useState } from "react";
import Steps from "../molecules/steps";
import FormNavigateButtons from "../molecules/formNavigateButtons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { forgetPasswordFailedMessage, forgetPasswordFormDirtyInputMessage, forgetPasswordSuccessMessage } from "../../msgs/auth";
import { useForgetPasswordMutation } from "../../state/server/auth";
import { useNavigate } from "react-router";
import { forgetPasswordSchema } from "../../forms/schema/forgetPassword";
import TimerLock from "../atoms/timerLock";


const ForgetPasswordForm = ({ children }) => {

    const { t } = useTranslation();

    const goto = useNavigate();

    const [sendToEmail, { isSuccess, isLoading, isError, data}] = useForgetPasswordMutation();

    const totalSteps = (children && Array.isArray(children)) ? children.length : 1;

    const formId = useId();

    const [openTimer, setOpenTimer] = useState(false);

    const [step, setStep] = useState(1);
    
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(forgetPasswordSchema(t)),
        mode: "onChange",
        defaultValues: {
            email: '',
        }
    });

    useEffect(() => {
        if (isSuccess) {
            setOpenTimer(true);
            forgetPasswordSuccessMessage(t);
        } else if (isError) {
            forgetPasswordFailedMessage(t);
        }
    },[isSuccess, isError]);

    const onInvalid = (errors) => {  
        const errorMessages = Object.keys(errors).map((input) => t(`form.inputs.${input}`) + " " + errors[input].message).join("\n");
        forgetPasswordFormDirtyInputMessage(t, errorMessages);
    }

    const onSubmit = (data) => {
        sendToEmail(data);
    }

    return (
        <>
            <Steps current={ step } count={ totalSteps } />
            <section className="datainputcon w-100">
                <form id={formId} className="datainput" autoComplete="on" onSubmit={handleSubmit(onSubmit,onInvalid)}>
                    {
                        React.Children.map(children, (child, inx) =>{
                            return React.isValidElement(child) ?
                                React.cloneElement(child, { key: inx, show: inx == step - 1 ? true : false, register: register, errors: errors })
                                :
                                child;
                        })
                    }
                </form>
                { isSuccess && <><span>Send Password Reset Link After : </span><TimerLock count={ 30 } start={openTimer} onTimeOut={()=>setOpenTimer(false)} /><span>S</span></> }
                <FormNavigateButtons form={ formId } step={ step } totalSteps={ totalSteps } onNavigate={ setStep } disabled={ isSubmitting || openTimer } submitTitle={t(`forgetPassword.form.buttons.submit.title`)} />
            </section>
        </>
    )
};


export default ForgetPasswordForm;