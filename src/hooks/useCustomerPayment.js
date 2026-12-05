
import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

import {
    createCustomerPaymentOrder,
    verifyCustomerPayment,
    fetchCustomerSubscriptions,
    fetchCustomerPaymentHistory,
} from "../redux/features/customerSubscription/customerSubscriptionThunk";

// Load Razorpay SDK
const loadRazorpayScript = () => {
    return new Promise((resolve) => {
        if (window.Razorpay) {
            resolve(true);
            return;
        }

        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";

        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);

        document.body.appendChild(script);
    });
};

const useCustomerPayment = () => {
    const dispatch = useDispatch();

    const [processingSubscriptionId, setProcessingSubscriptionId] =
        useState(null);

    // Prevent multiple clicks before React updates
    const processingRef = useRef(false);

    const startSubscriptionPayment = async (subscription, onSuccess) => {
        if (processingRef.current) return;

        if (
            subscription?.status !== "pending" ||
            subscription?.paymentStatus !== "pending"
        ) {
            toast.error("This subscription is not eligible for payment.");
            return;
        }

        processingRef.current = true;
        setProcessingSubscriptionId(subscription._id);

        try {
            // 1. Load Razorpay SDK
            const isLoaded = await loadRazorpayScript();

            if (!isLoaded) {
                throw new Error("Unable to load Razorpay. Please try again.");
            }

            // 2. Create payment order for EXISTING subscription
            const orderResponse = await dispatch(
                createCustomerPaymentOrder(subscription._id)
            ).unwrap();

            const razorpayDetails = orderResponse?.data?.razorpay;

            if (
                !razorpayDetails?.key ||
                !razorpayDetails?.orderId ||
                !razorpayDetails?.amount
            ) {
                throw new Error("Invalid payment order response.");
            }

            // 3. Open Razorpay Checkout
            const options = {
                key: razorpayDetails.key,
                amount: razorpayDetails.amount,
                currency: razorpayDetails.currency || "INR",
                name: "Utkalyn Kitchen",
                description: "Complete Subscription Payment",
                order_id: razorpayDetails.orderId,

                handler: async (response) => {
                    try {
                        // 4. Verify payment on backend
                        await dispatch(
                            verifyCustomerPayment({
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature,
                            })
                        ).unwrap();

                        toast.success("Payment completed successfully!");

                        // 5. Refresh subscription and payment history
                        await dispatch(fetchCustomerSubscriptions()).unwrap();
                        await dispatch(fetchCustomerPaymentHistory()).unwrap();

                        if (onSuccess) {
                            await onSuccess();
                        }
                    } catch (error) {
                        toast.error(
                            typeof error === "string"
                                ? error
                                : error?.message || "Payment verification failed."
                        );
                    } finally {
                        processingRef.current = false;
                        setProcessingSubscriptionId(null);
                    }
                },

                modal: {
                    ondismiss: () => {
                        processingRef.current = false;
                        setProcessingSubscriptionId(null);
                        toast("Payment was not completed.");
                    },
                },

                theme: {
                    color: "#15803d",
                },
            };

            const razorpay = new window.Razorpay(options);

            razorpay.on("payment.failed", (response) => {
                processingRef.current = false;
                setProcessingSubscriptionId(null);

                toast.error(
                    response?.error?.description || "Payment failed. Please try again."
                );
            });

            razorpay.open();
        } catch (error) {
            processingRef.current = false;
            setProcessingSubscriptionId(null);

            toast.error(
                typeof error === "string"
                    ? error
                    : error?.message || "Unable to start payment."
            );
        }
    };

    return {
        startSubscriptionPayment,
        processingSubscriptionId,
    };
};

export default useCustomerPayment;
