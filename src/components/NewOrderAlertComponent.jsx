import React, {useState} from "react";
import OrderTypeRadioGroup from "./OrderTypeRadioGroup";
import {useNavigate} from "react-router";
import {clearCart} from "../cartService";

const ORDER_OPTIONS = [
    {label: "Dine In", value: "dine_in"},
    {label: "Take Away", value: "take_away"},
];

function NewOrderAlertComponent({isShowNewOrderAlert, hideNewOrderAlert}) {
    const [orderType, setOrderType] = useState("");
    const [isDelivery, setIsDelivery] = useState(false);
    const navigate = useNavigate();

    const canDeliver = orderType === "take_away";

    function resetAndClose() {
        setOrderType("");
        setIsDelivery(false);
        hideNewOrderAlert();
    }

    function handleChangeOrderType(value) {
        setOrderType(value);
        if (value !== "take_away") setIsDelivery(false);
    }

    async function handleNext() {
        if (!orderType) return;

        let next;
        if (orderType === "dine_in") next = "/dine-in";
        else next = isDelivery ? "/delivery" : "/take-away";

        await clearCart();   // yangi buyurtma bo'sh savatdan boshlanadi
        resetAndClose();
        navigate(next);
    }

    if (!isShowNewOrderAlert) return null;

    return (
        <div
            className="fixed inset-0 z-20 flex justify-center items-center bg-gray-900/50"
            onClick={resetAndClose}>
            <form
                className="flex flex-col items-start justify-start h-auto w-1/4 bg-white p-6 gap-3"
                onClick={(e) => e.stopPropagation()}
                onSubmit={(e) => {
                    e.preventDefault();
                    handleNext();
                }}>
                <OrderTypeRadioGroup
                    options={ORDER_OPTIONS}
                    value={orderType}
                    onChange={(e) => handleChangeOrderType(e.target.value)}
                />

                <button
                    type="button"
                    disabled={!canDeliver}
                    aria-pressed={isDelivery}
                    onClick={() => setIsDelivery((prev) => !prev)}
                    className={`flex flex-row w-full justify-between items-center border-2 h-14 px-5 text-xl text-black transition
                        ${isDelivery ? "bg-orange-100 border-orange-300" : "bg-white border-gray-200"}
                        ${canDeliver ? "cursor-pointer" : "opacity-50 cursor-not-allowed"}`}>
                    Delivery
                </button>

                <div className="flex flex-row gap-3 items-center w-full mt-4">
                    <button
                        type="button"
                        onClick={resetAndClose}
                        className="w-1/2 h-14 text-orange-400 border-2 border-gray-400 text-lg font-bold">
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={!orderType}
                        className={`w-1/2 h-14 flex items-center justify-center text-lg font-bold transition
                            ${orderType
                            ? "bg-orange-500 text-black"
                            : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}>
                        Next
                    </button>
                </div>
            </form>
        </div>
    );
}

export default NewOrderAlertComponent;