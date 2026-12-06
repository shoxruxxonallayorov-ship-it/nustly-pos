import React, {useEffect, useState} from 'react';
import DeleteIcon from "./icons/DeleteIcon";
import {collection, doc, getDocs, updateDoc, deleteDoc} from "firebase/firestore";
import {firebaseCloudFirestoreDB} from "../firebase_config";
import Receipt from "./Receipt";


function CartListComponent({items, onChangeQty, onDelete}) {
    return (
        <ul className="flex flex-col gap-3 w-full h-1/2 overflow-y-auto">
            {items.map((product) => (
                <li key={product.id} className="flex flex-col w-full items-start px-5 pb-5">
                    <div className="flex flex-row justify-between items-end w-full text-black text-2xl">
                        <p>{product.name}</p>
                        <p className="text-amber-500">${product.price}</p>
                    </div>
                    <hr className="my-2 w-full border-gray-400"/>
                    <div className="flex flex-row gap-4 justify-between h-12 items-end w-full">
                        <div className="flex flex-row items-center text-black font-bold text-2xl h-10 gap-2">
                            <button
                                onClick={() =>
                                    product.qty <= 1
                                        ? onDelete(product.id)
                                        : onChangeQty(product.id, product.qty - 1)
                                }
                                className="font-medium text-black h-full w-12 bg-amber-400">-
                            </button>
                            <p className="w-12 h-full flex justify-center items-center bg-gray-300">
                                {product.qty}
                            </p>
                            <button
                                onClick={() => onChangeQty(product.id, product.qty + 1)}
                                className="font-medium text-black h-full w-12 bg-amber-400">+
                            </button>
                        </div>
                        <button
                            onClick={() => onDelete(product.id)}
                            className="flex flex-col gap-1 border border-gray-400 rounded-full p-2"
                            aria-label="Delete item">
                            <DeleteIcon/>
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    );
}

function CartComponent({isShowCartComponent, onHandleHideCartComponent, onHandleShowCart}) {
    const [items, setItems] = useState([]);
    // state
    const [fiscal, setFiscal] = useState(null);

// Print tugmasi: avval kassadan fiskal ma'lumot olinadi, keyin chop etiladi
    async function handlePrint() {
        try {
            // TODO: kassa / virtual kassa API chaqiruvi
            // const data = await sendToCashRegister(items, totalPrice);
            // setFiscal({receiptNo: data.receiptNo, fmNumber: data.fmNumber,
            //            fiscalSign: data.fiscalSign, qrUrl: data.qrUrl});
            setTimeout(() => window.print(), 100); // render tugashini kutish
        } catch (error) {
            console.error("Fiscal error:", error);
        }
    }

    useEffect(() => {
        async function fetchDocs() {
            try {
                const snap = await getDocs(collection(firebaseCloudFirestoreDB, "nustly-cart"));
                setItems(snap.docs.map((d) => ({id: d.id, ...d.data()})));
            } catch (error) {
                console.error("Error getting documents:", error);
            }
        }
        fetchDocs();
    }, []);

    async function changeQty(docId, newValue) {
        const oldItems = items;
        setItems(prev => prev.map(i => i.id === docId ? {...i, qty: newValue} : i)); // darhol
        try {
            await updateDoc(doc(firebaseCloudFirestoreDB, "nustly-cart", docId), {qty: newValue});
        } catch (error) {
            console.error("Error updating qty:", error);
            setItems(oldItems); // xato bo'lsa orqaga qaytaradi
        }
    }

    async function deleteItem(itemId) {
        const oldItems = items;
        setItems(prev => prev.filter(i => i.id !== itemId)); // darhol
        try {
            await deleteDoc(doc(firebaseCloudFirestoreDB, "nustly-cart", itemId));
        } catch (error) {
            console.error("Error removing document:", error);
            setItems(oldItems);
        }
    }

    const totalPrice = items.reduce((acc, i) => acc + i.price * i.qty, 0);
    const totalCount = items.reduce((acc, i) => acc + i.qty, 0);

    return (
        <div className={`${isShowCartComponent ? "flex flex-row" : "hidden"} w-full h-screen absolute z-30 bg-gray-900/50 top-0 left-0 justify-end items-center`}>
            <div className="w-full h-full" onClick={onHandleHideCartComponent}></div>
            <aside className="w-2/7 h-full bg-white flex flex-col gap-3">
                <div className="w-full p-5">
                    <h1 className="text-black font-bold text-4xl mt-4">Checkout</h1>
                    <p className="text-black">Please confirm the order below to complete payment</p>
                    <hr className="my-4 border-gray-400"/>
                </div>

                <CartListComponent items={items} onChangeQty={changeQty} onDelete={deleteItem}/>

                <hr className="my-4 border-black w-full"/>
                <div className="flex flex-col items-start w-full gap-3 px-5">
                    <p className="text-black text-xl">Total Items</p>
                    <div className="flex flex-row justify-between w-full">
                        <p>{totalCount} ta buyum</p>
                        <p className="text-amber-500 text-xl">${totalPrice.toFixed(2)}</p>
                    </div>
                    <div className="flex flex-row justify-between w-full gap-5 h-15">
                        <button onClick={handlePrint} className="...">Print invoice</button>

                        {/* return ichida, istalgan joyda */}
                        <Receipt
                            items={items}
                            shop={{name: "Nustly", address: "Toshkent sh.", inn: "123456789"}}
                            fiscal={fiscal}
                            paymentType="Naqd"
                            widthMm={80}
                        />
                        <button
                            className="flex-1 font-medium text-black bg-amber-500"
                            onClick={onHandleShowCart}>Confirm
                        </button>
                    </div>
                </div>
            </aside>
        </div>
    );
}

export default CartComponent;