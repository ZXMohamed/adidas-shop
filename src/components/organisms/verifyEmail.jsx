import React, { useEffect, useId, useState } from "react";
import Steps from "../molecules/steps";
import FormNavigateButtons from "../molecules/formNavigateButtons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { verifyEmailFailedMessage, verifyEmailFormDirtyInputMessage, verifyEmailSuccessMessage } from "../../msgs/auth";
import { useVerifyEmailMutation } from "../../state/server/auth";
import TimerLock from "../atoms/timerLock";
import { verifyEmailSchema } from "../../forms/schema/verifyEmail";
import { useSelector } from "react-redux";


const VerifyEmailForm = ({ children }) => {

    const { t } = useTranslation();

    const user = useSelector(state => state.user);

    const [sendToEmail, { isSuccess, isLoading, isError, data}] = useVerifyEmailMutation();

    const totalSteps = (children && Array.isArray(children)) ? children.length : 1;

    const formId = useId();

    const [openTimer, setOpenTimer] = useState(false);

    const [step, setStep] = useState(1);
    
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(verifyEmailSchema(t)),
        mode: "onChange",
        defaultValues: {
            email: user.email,
        }
    });

    useEffect(() => {
        if (isSuccess) {
            setOpenTimer(true);
            verifyEmailSuccessMessage(t);
        } else if (isError) {
            verifyEmailFailedMessage(t);
        }
    },[isSuccess, isError]);

    const onInvalid = (errors) => {  
        const errorMessages = Object.keys(errors).map((input) => t(`form.inputs.${input}`) + " " + errors[input].message).join("\n");
        verifyEmailFormDirtyInputMessage(t, errorMessages);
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
                { isSuccess && <><span>Send Verify Email Link After : </span><TimerLock count={ 30 } start={openTimer} onTimeOut={()=>setOpenTimer(false)} /><span>S</span></> }
                <FormNavigateButtons form={ formId } step={ step } totalSteps={ totalSteps } onNavigate={ setStep } disabled={ isSubmitting || openTimer } submitTitle={t(`verifyEmail.form.buttons.submit.title`)} />
            </section>
        </>
    )
};


export default VerifyEmailForm;