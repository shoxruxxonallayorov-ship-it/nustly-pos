import React, {useEffect, useState} from 'react';
import {cartList} from "../assets/MockData";
import CartComponent from "./CartComponent";
import SuccessIcon from "./icons/successIcon";
import {collection, getDocs} from "firebase/firestore";
import {firebaseCloudFirestoreDB} from "../firebase_config";
import {useNavigate} from "react-router-dom";

const TAX_RATE = 0.039; // YANGI: soliq foizi (3.9%), o'zingizga moslab o'zgartiring

function Checkout({onClose}) {

    const [paymentClassOpen, setPaymentClassOpen] = useState(false);
    const [completedMethodOpen, setCompletedMethodOpen] = useState(false);
    const [selectedPayment, setSelectedPayment] = useState(null);
    const [cartItems, setCartItems] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchCartItems() {
            try {
                const snap = await getDocs(collection(firebaseCloudFirestoreDB, "nustly-cart"));
                setCartItems(snap.docs.map((d) => ({id: d.id, ...d.data()})));
            } catch (error) {
                console.error("Error getting documents:", error);
            }
        }
        fetchCartItems();
    }, []);

    const totalPrice = cartItems.reduce((acc, i) => acc + i.price * i.qty, 0);
    const totalCount = cartItems.reduce((acc, i) => acc + i.qty, 0);
    const totalTax = totalPrice * TAX_RATE;          // YANGI
    const grandTotal = totalPrice + totalTax;        // YANGI

    function handleCompClose() {
        setCompletedMethodOpen(false);
    }
    function handleFinish() {
        setCompletedMethodOpen(false);
        setPaymentClassOpen(false);
        setSelectedPayment(null);
        if (onClose) onClose();
        navigate("/"); // asosiy oyna yo'li
    }

    function handleComplete() {
        setCompletedMethodOpen(!completedMethodOpen);
        setCompletedMethodOpen(true)}

    function handleClose() {
        setPaymentClassOpen(false);
    }

    function handlePaymentClass() {
        setPaymentClassOpen(!paymentClassOpen);
        setPaymentClassOpen(true);
    }

    function CompletedMethod (props) {
        return(
            <div className={"fixed inset-0 bg-black/50 flex items-center justify-center z-50"}>
                <div className={"bg-white rounded-4xl flex flex-col justify-between w-220 h-140 p-8"}>
                    <div className="flex flex-col items-center justify-center">
                        <h1 className={"text-2xl"}>Order confirmation</h1>
                        <h1 className={"text-gray-400"}>Please confirm the order bellow to completed payment</h1>
                    </div>

                    <div className={"flex flex-col items-center justify-center"}>
                        <SuccessIcon/>
                    </div >

                    <div className={"flex flex-row gap-5 items-center justify-center"}>
                        <button onClick={()=>handleCompClose()} className={"flex w-25 h-13 rounded-lg" +
                            "text-amber-500 border-amber-500 border-2 justify-center items-center"}>cancel</button>
                        <button onClick={()=>handleFinish()} className={"flex w-25 h-13 rounded-lg justify-center items-center bg-amber-500"}>confirm</button>
                    </div>
                </div>
            </div>
        );
    }

    function PaymentClass (items,selectedPaymentMethod) {
        return(
            <div className={"fixed inset-0 bg-black/50 flex items-center justify-center z-50"}>
                <CartComponent items={items}
                               selectedPaymentMethod={selectedPaymentMethod}
                />
                <div className={"bg-white rounded-4xl flex flex-col w-220 h-auto p-8"}>
                    <div className="flex flex-col items-center justify-center">
                        <h1 className={"text-2xl font-semibold"}>Order confirmation</h1>
                        <h1 className={"text-gray-400"}>Please confirm the order bellow to completed payment</h1>
                    </div>

                    {/* O'ZGARDI: jadval ko'rinishidagi invoice */}
                    <div className={"flex flex-col w-full mt-6"}>
                        {/* Jadval sarlavhasi */}
                        <div className={"grid grid-cols-[2fr_1fr_1fr_1fr_1fr] text-xs text-gray-400 uppercase pb-3 border-b border-gray-300"}>
                            <p>Item name</p>
                            <p className={"text-center"}>Qty</p>
                            <p className={"text-right"}>Price</p>
                            <p className={"text-right"}>Tax</p>
                            <p className={"text-right"}>Subtotal</p>
                        </div>

                        {/* Buyumlar */}
                        <div className={"flex flex-col max-h-48 overflow-y-auto border-b border-gray-300"}>
                            {cartItems.map((product) => {
                                const rowSubtotal = product.price * product.qty;
                                const rowTax = rowSubtotal * TAX_RATE;
                                return (
                                    <div key={product.id} className={"grid grid-cols-[2fr_1fr_1fr_1fr_1fr] py-3 text-sm"}>
                                        <p>{product.name}</p>
                                        <p className={"text-center"}>{product.qty}</p>
                                        <p className={"text-right"}>$ {Number(product.price).toFixed(2)}</p>
                                        <p className={"text-right"}>$ {rowTax.toFixed(2)}</p>
                                        <p className={"text-right"}>$ {(rowSubtotal + rowTax).toFixed(2)}</p>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Jami qismi */}
                        <div className={"flex flex-col gap-2 py-4 text-sm border-b border-gray-300"}>
                            <div className={"flex flex-row justify-between"}>
                                <p className={"text-gray-400 uppercase"}>Subtotal</p>
                                <p>${totalPrice.toFixed(2)}</p>
                            </div>
                            <div className={"flex flex-row justify-between"}>
                                <p className={"text-gray-400 uppercase"}>Tax</p>
                                <p>${totalTax.toFixed(2)}</p>
                            </div>
                            <div className={"flex flex-row justify-between font-medium"}>
                                <p>Total</p>
                                <p className={"text-amber-500"}>${grandTotal.toFixed(2)}</p>
                            </div>
                        </div>
                    </div >

                    <div className={"flex flex-row justify-between items-center w-full mt-5"}>
                        <div className={"flex flex-col items-start justify-center gap-1"}>
                            <h1 className={"text-gray-400 text-sm"}>Payment method</h1>
                            <h1>{selectedPayment}</h1>
                        </div>

                        <div className={"flex flex-row gap-5 items-center justify-center"}>
                            <button onClick={()=> handleClose()} className={"flex w-30 h-13 rounded-lg text-amber-500 border-amber-500 border-2 justify-center items-center font-medium"}>cancel</button>
                            <button onClick={()=> handleComplete()} className={"flex w-30 h-13 rounded-lg justify-center items-center bg-amber-500 font-medium"}>confirm</button>
                        </div>
                        {completedMethodOpen && <CompletedMethod/>}
                    </div>
                </div>
            </div>
        );
    }
    return (
        <div className={"flex flex-row mt-15"}>
            <div className="flex flex-col mt-3 ml-3 relative border-r border-gray-300 h-screen w-60">
                {/* Vertical line */}
                <div className="absolute left-[15px] h-35 top-0 bottom-0 w-[2px] bg-gray-300"></div>

                {/* Step */}
                <div className="flex items-center mb-6 relative">
                    <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold z-10">1</div>
                    <div className="ml-4 text-gray-700">Choose a Table</div>
                </div>

                <div className="flex items-center mb-6 relative">
                    <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold z-10">2</div>
                    <div className="ml-4 text-gray-700">Select Menu</div>
                </div>

                <div className="flex items-center relative">
                    <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold z-10">3</div>
                    <div className="ml-4 text-gray-700">Checkout</div>
                </div>
            </div>


            <div className={"flex flex-col"}>

                <h1 className={"flex px-5 items-center text-4xl w-470 h-20 font-bold border-gray-300 border-b-2"}>Payment Method</h1>

                <ul className={"flex flex-col px-3 py-3 gap-5"}>
                    <label className="border p-4 flex justify-between items-center cursor-pointer w-80 h-15">
                        <div className="flex items-center gap-3">
                            <span>Paynet</span>
                        </div>

                        <input type="radio" name="payment" className="accent-orange-500 w-7 h-7"
                               checked={selectedPayment === "Paynet"}
                               onChange={() => setSelectedPayment("Paynet")}/>
                    </label>

                    <label className="border p-4 flex justify-between items-center cursor-pointer w-80 h-15">
                        <div className="flex items-center gap-3">
                            <span>Click</span>
                        </div>

                        <input type="radio" name="payment" className="accent-orange-500 w-7 h-7"
                               checked={selectedPayment === "Click"}
                               onChange={() => setSelectedPayment("Click")}/>
                    </label>

                    <label className="border p-4 flex justify-between items-center cursor-pointer w-80 h-15">
                        <div className="flex items-center gap-3">
                            <span>Payme</span>
                        </div>

                        <input type="radio" name="payment" className="accent-orange-500 w-7 h-7"
                               checked={selectedPayment === "Payme"}
                               onChange={() => setSelectedPayment("Payme")}/>
                    </label>

                    <label className="border p-4 flex justify-between items-center cursor-pointer w-80 h-15">
                        <div className="flex items-center gap-3">
                            <span>Uzum bank</span>
                        </div>

                        <input type="radio" name="payment" className="accent-orange-500 w-7 h-7"
                               checked={selectedPayment === "Uzum bank"}
                               onChange={() => setSelectedPayment("Uzum bank")}/>
                    </label>

                    <label className="border p-4 flex justify-between items-center cursor-pointer w-80 h-15">
                        <div className="flex items-center gap-3">
                            <span>Uzcart</span>
                        </div>

                        <input type="radio" name="payment" className="accent-orange-500 w-7 h-7"
                               checked={selectedPayment === "Uzcart"}
                               onChange={() => setSelectedPayment("Uzcart")}/>
                    </label>

                    <label className="border p-4 flex justify-between items-center cursor-pointer w-80 h-15">
                        <div className="flex items-center gap-3">
                            <span>Humo</span>
                        </div>

                        <input type="radio" name="payment" className="accent-orange-500 w-7 h-7"
                               checked={selectedPayment === "Humo"}
                               onChange={() => setSelectedPayment("Humo")}/>
                    </label>
                    <button onClick={()=>handlePaymentClass()} disabled={!selectedPayment} className={"flex bg-amber-500 justify-center items-center w-80 h-13"}>Confirm</button>
                </ul>
                {paymentClassOpen && <PaymentClass/>}
            </div>
        </div>
    );
}

export default Checkout;