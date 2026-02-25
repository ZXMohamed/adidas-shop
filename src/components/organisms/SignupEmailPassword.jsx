import React, { useEffect, useId, useState } from "react";
import Steps from "../molecules/steps";
import Wait from "./wait";
import FormNavigateButtons from "../molecules/formNavigateButtons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { signupSchema } from "../../forms/schema/signup";
import { signUpFailedMessage, signUpFormDirtyInputMessage } from "../../msgs/auth";
import { useEmailPasswordSignUpMutation } from "../../state/server/auth";
import { useNavigate } from "react-router";


export const SignupEmailPassword = ({ children }) => {

    const { t } = useTranslation();

    const goto = useNavigate();

    const [signUp, { isSuccess: signUpSuccess, isLoading: signUpLoading, isError: signUpError }] = useEmailPasswordSignUpMutation();

    const totalSteps = (children && Array.isArray(children)) ? children.length : 1;

    const [step, setStep] = useState(1);

    const formId = useId();
    
    const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(signupSchema(t)),
        mode: "onChange",
        defaultValues: {
            firstName:'',
            lastName: '',
            age: undefined,
            gender: undefined,
            country: undefined,
            state: undefined,
            email: '',
            password: '',
            confirmPassword: '',
            photo: undefined
        }
    });

    useEffect(() => {
        if (signUpSuccess) {
            goto("/", { replace: true });
        } else if (signUpError) {
            signUpFailedMessage(t);
        }
    },[signUpSuccess, signUpError]);

    const onInvalid = () => {     
        const errorMessages = Object.keys(errors).map((input) => t(`form.inputs.${input}`) + " " + errors[input].message).join("\n");
        signUpFormDirtyInputMessage(t, errorMessages);
    }

    const onSubmit = (data) => {
        signUp(data);
    }

    return (
        <>
            { signUpLoading && <Wait /> }
            <section className="w-full px-2 lg:px-10 pt-8 lg:pt-15 pb-10 flex flex-col gap-5 lg:gap-10">
                <Steps current={ step } count={ totalSteps } />
                <form id={formId} className="relative flex items-center flex-col w-full min-h-[300px] lg:min-h-[400px] 2xl:px-10 overflow-hidden " autoComplete="on" onSubmit={handleSubmit(onSubmit, onInvalid)}>
                    {
                        React.Children.map(children, (child, inx) =>{
                            return React.isValidElement(child) ?
                                React.cloneElement(child, { key: inx, show: (inx == step - 1 ? true : false), register: register, errors: errors, setFormValue: setValue })
                                :
                                child;
                        })
                    }
                </form>
                <FormNavigateButtons form={ formId } step={ step } totalSteps={ totalSteps } onNavigate={ setStep } disabled={ isSubmitting } submitTitle={ t(`signUp.form.buttons.submit.title`) } className={"xl:px-[20px] 2xl:px-[50px]"}/>
            </section>
                
        </>
    )
};