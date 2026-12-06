import React, {useEffect, useState} from "react";
import {doc, getDoc, setDoc, deleteDoc} from "firebase/firestore";
import {firebaseCloudFirestoreDB} from "../firebase_config";

function MenuItemComponent({item}) {
    const [itemQty, setItemQty] = useState(0);
    const [isSaving, setIsSaving] = useState(false);

    // Firestore'dagi savat hujjatiga yo'l
    const getCartDocRef = () =>
        doc(firebaseCloudFirestoreDB, "nustly-cart", String(item.id));

    // Komponent ochilganda savatdagi sonni yuklash
    useEffect(() => {
        let cancelled = false;

        async function loadQty() {
            try {
                const snap = await getDoc(getCartDocRef());
                if (!cancelled && snap.exists()) {
                    setItemQty(snap.data().qty ?? 0);
                }
            } catch (error) {
                console.error("Error loading qty: ", error);
            }
        }

        loadQty();
        return () => {
            cancelled = true;
        };
    }, [item.id]);

    // Sonni o'zgartirish va darhol Firestore bilan sinxronlash
    async function changeQty(newQty) {
        if (newQty < 0 || isSaving) return;

        const prevQty = itemQty;
        setItemQty(newQty);
        setIsSaving(true);

        try {
            if (newQty === 0) {
                await deleteDoc(getCartDocRef());
            } else {
                await setDoc(getCartDocRef(), {
                    name: item.title,
                    price: item.price,
                    qty: newQty,
                });
            }
        } catch (error) {
            console.error("Error syncing cart: ", error);
            setItemQty(prevQty); // xato bo'lsa orqaga qaytarish
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <div className="flex flex-col text-black">
            <div className="w-full h-44 bg-red-300"></div>
            <div className="flex flex-col gap-2 px-4 py-2 bg-white">
                <h2 className="text-black font-bold text-2xl">{item.title}</h2>
                <div className="flex flex-row gap-4 justify-between">
                    <div className="flex flex-col gap-1">
                        <p>Price</p>
                        <p className="text-2xl box-border font-bold text-amber-300">$ {item.price}</p>
                    </div>
                    <div className="flex flex-row items-center justify-end text-black font-bold text-2xl">
                        {itemQty === 0 ? (
                            <button
                                disabled={isSaving}
                                className="flex bg-amber-500 w-20 h-10 items-center justify-center rounded-lg disabled:opacity-50"
                                onClick={() => changeQty(1)}>+
                            </button>
                        ) : (
                            <>
                                <button
                                    disabled={isSaving}
                                    className="flex bg-amber-500 w-20 h-10 items-center justify-center rounded-lg disabled:opacity-50"
                                    onClick={() => changeQty(itemQty - 1)}>-
                                </button>
                                <span className="flex w-10 h-10 justify-center items-center text-xl font-bold text-gray-800">
                                    {itemQty}
                                </span>
                                <button
                                    disabled={isSaving}
                                    className="flex bg-amber-500 w-20 h-10 items-center justify-center rounded-lg disabled:opacity-50"
                                    onClick={() => changeQty(itemQty + 1)}>+
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MenuItemComponent;