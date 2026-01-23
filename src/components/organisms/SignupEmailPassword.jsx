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


const SignupEmailPasswordForm = ({ children }) => {

    const { t } = useTranslation();

    const goto = useNavigate();

    const [signUp, { isSuccess, isLoading, isError, data}] = useEmailPasswordSignUpMutation();

    const totalSteps = (children && Array.isArray(children)) ? children.length : 1;

    const formId = useId();

    const [step, setStep] = useState(1);
    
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
        if (isSuccess) {
            goto("/", { replace: true });
        } else if (isError) {
            signUpFailedMessage(t);
        }
    },[isSuccess, isError]);

    const onInvalid = () => {     
        const errorMessages = Object.keys(errors).map((input) => t(`signUp.form.inputs.${input}`) + " " + errors[input].message).join("\n");
        signUpFormDirtyInputMessage(t, errorMessages);
    }

    const onSubmit = (data) => {
        signUp(data);
    }

    return (
        <>
            { isLoading && <Wait/> }
            <Steps current={ step } count={ totalSteps } />
            <section className="datainputcon w-100">
                <form id={formId} className="datainput" autoComplete="on" onSubmit={handleSubmit(onSubmit,onInvalid)}>
                    {
                        React.Children.map(children, (child, inx) =>{
                            return React.isValidElement(child) ?
                                React.cloneElement(child, { key: inx, show: inx == step - 1 ? true : false, register: register, errors: errors, setFormValue:setValue })
                                :
                                child;
                        })
                    }
                </form>
                <FormNavigateButtons form={ formId } step={ step } totalSteps={ totalSteps } onNavigate={ setStep } disabled={ isSubmitting } submitTitle={t(`signUp.form.buttons.submit.title`)} />
            </section>
        </>
    )
};

export default SignupEmailPasswordForm;