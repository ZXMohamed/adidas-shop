import React, { useEffect, useId, useState } from "react";
import Steps from "../molecules/steps";
import FormNavigateButtons from "../molecules/formNavigateButtons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { cartSchema } from "../../forms/schema/cart";
import { useGetUserPrivateDataByIdQuery } from "../../state/server/user";
import { useSelector } from "react-redux";
import { cartFailedMessage, cartFormDirtyInputMessage, cartSuccessMessage } from "../../msgs/cart";
import { useSendOrderMutation } from "../../state/server/order";
import Wait from "./wait";


const CartForm = ({ children }) => {

    const { t } = useTranslation();

    const goto = useNavigate();

    const user = useSelector((state) => state.user );

    const order = useSelector(state => state.order);

    const [sendOrder, { isSuccess, isLoading, isError, data}] = useSendOrderMutation();

    const totalSteps = (children && Array.isArray(children)) ? children.length : 1;

    const [step, setStep] = useState(1);

    const formId = useId();
    
    const { register, handleSubmit, setValue, getValues, watch, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(cartSchema(t)),
        mode: "onChange",
        defaultValues: {
            pinCode: '',
            phone: '',
            address: '',
            country: undefined,
            state: undefined,
        }
    });

    useEffect(() => {
        if (isSuccess) {
            cartSuccessMessage(t);
            goto("/orders");
        } else if (isError) {
            cartFailedMessage(t);
        }
    },[isSuccess, isError]);

    const onInvalid = (errors) => {  
        const errorMessages = Object.keys(errors).map((input) => t(`form.inputs.${input}`) + " " + errors[input].message).join("\n");
        cartFormDirtyInputMessage(t, errorMessages);
    }

    const onSubmit = (data) => {
        sendOrder({ user:user.id, order:order.order, orderInfo: data });
    }
    return (
        <>
            {isLoading && <Wait/>}
            <section className="w-full px-2 lg:px-10 pt-8 lg:pt-15 pb-10 flex flex-col items-center gap-5 lg:gap-10">
                <Steps current={ step } count={ totalSteps } />
                <form id={formId} className="relative flex items-center flex-col w-full min-h-[300px] lg:min-h-[400px] 2xl:px-10 overflow-hidden " autoComplete="on" onSubmit={handleSubmit(onSubmit,onInvalid)}>
                    {
                        React.Children.map(children, (child, inx) =>{
                            return React.isValidElement(child) ?
                                React.cloneElement(child, { key: inx, show: (inx == step - 1 ? true : false), register, errors, setValue, getValues, watch })
                                :
                                child;
                        })
                    }
                </form>
                <FormNavigateButtons form={ formId } step={ step } totalSteps={ totalSteps } onNavigate={ setStep } disabled={ isSubmitting || isLoading } submitTitle={ t(`cart.form.buttons.submit.title`) }/>
            </section>
        </>
    )
};


export default CartForm;