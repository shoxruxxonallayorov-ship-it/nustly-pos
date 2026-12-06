import React, { useState } from "react";
import DineInScreen from "./DineInScreen";

const STEPS = ["Customer Info", "Select Menu", "Check Out"];

function DeliveryScreen({
                            onCustomerSelect,
                            handleShowCartComponent,
                            handleHideCartComponent,
                            handleShowCart,
                        }) {
    const [step, setStep] = useState("customer-info");
    const [form, setForm] = useState({ name: "", phone: "", address: "" });
    const [coords, setCoords] = useState(null);
    const [locating, setLocating] = useState(false);
    const [errors, setErrors] = useState({});

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: undefined }));
    }

    function handleDetectLocation() {
        if (!navigator.geolocation) {
            setErrors((prev) => ({ ...prev, address: "Brauzer lokatsiyani qo'llab-quvvatlamaydi" }));
            return;
        }
        setLocating(true);
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
                setErrors((prev) => ({ ...prev, address: undefined }));
                setLocating(false);
            },
            () => {
                setErrors((prev) => ({ ...prev, address: "Lokatsiyani aniqlab bo'lmadi" }));
                setLocating(false);
            }
        );
    }

    function validate() {
        const e = {};
        if (!form.name.trim()) e.name = "Ism-familiyani kiriting";
        if (form.phone.replace(/\D/g, "").length < 9) e.phone = "Telefon raqamni to'g'ri kiriting";
        if (!form.address.trim() && !coords) e.address = "Manzilingizni kiriting";
        setErrors(e);
        return Object.keys(e).length === 0;
    }

    function handleNext(e) {
        e.preventDefault();
        if (!validate()) return;
        onCustomerSelect?.({
            name: form.name.trim(),
            phone: form.phone.trim(),
            address: form.address.trim(),
            location: coords,
        });
        setStep("select-menu");
    }

    if (step === "select-menu") {
        return (
            <DineInScreen
                key="delivery-menu"
                initialScreen="select-menu"
                handleShowCartComponent={handleShowCartComponent}
                handleHideCartComponent={handleHideCartComponent}
                handleShowCart={handleShowCart}/>
        );
    }

    return (
        <div className="flex w-full min-h-[calc(100vh-60px)] bg-gray-100">
            <aside className="w-56 p-6 flex flex-col gap-4">
                {STEPS.map((label, i) => (
                    <div key={label} className="flex items-center gap-3">
                        <span
                            className={`w-6 h-6 rounded-full text-xs flex items-center justify-center font-semibold ${
                                i === 0 ? "bg-black text-white" : "bg-gray-300 text-gray-600"
                            }`}
                        >
                            {i + 1}
                        </span>
                        <span className={`text-sm ${i === 0 ? "font-semibold" : "text-gray-500"}`}>
                            {label}
                        </span>
                    </div>
                ))}
            </aside>

            <section className="flex-1 p-6">
                <h1 className="text-2xl font-bold mb-6">Customer Info</h1>

                <form
                    onSubmit={handleNext}
                    className="bg-white rounded-xl shadow-sm p-6 max-w-xl flex flex-col gap-5"
                >
                    <div>
                        <label className="block text-sm font-medium mb-1">Full name</label>
                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Ism Familiya"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-yellow-500"/>
                        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Phone number</label>
                        <input
                            name="phone"
                            type="tel"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+998 90 123 45 67"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-yellow-500"/>
                        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Address / Location</label>
                        <textarea
                            name="address"
                            rows={3}
                            value={form.address}
                            onChange={handleChange}
                            placeholder="Shahar, ko'cha, uy, mo'ljal"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-yellow-500 resize-none"/>
                        <button
                            type="button"
                            onClick={handleDetectLocation}
                            disabled={locating}
                            className="mt-2 text-sm text-yellow-600 hover:underline disabled:opacity-50">
                            {locating ? "Aniqlanmoqda..." : "📍 Joriy lokatsiyani aniqlash"}
                        </button>
                        {coords && (
                            <p className="text-xs text-green-600 mt-1">
                                Lokatsiya saqlandi: {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
                            </p>
                        )}
                        {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address}</p>}
                    </div>

                    <button
                        type="submit"
                        className="self-end bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-6 py-2 rounded-lg">
                        Next
                    </button>
                </form>
            </section>
        </div>
    );
}

export default DeliveryScreen;