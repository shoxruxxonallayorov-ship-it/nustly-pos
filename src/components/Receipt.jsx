import React from "react";
import {createPortal} from "react-dom";
import {QRCodeSVG} from "qrcode.react"; // npm i qrcode.react

const money = (n) => Number(n).toLocaleString("ru-RU", {minimumFractionDigits: 2, maximumFractionDigits: 2});

function Row({left, right, bold}) {
    return (
        <div className={`flex justify-between gap-2 ${bold ? "font-bold" : ""}`}>
            <span>{left}</span>
            <span className="whitespace-nowrap">{right}</span>
        </div>
    );
}

function Receipt({items, shop, fiscal, paymentType = "Naqd", widthMm = 80}) {
    const total = items.reduce((acc, i) => acc + i.price * i.qty, 0);
    const now = new Date();
    const date = now.toLocaleDateString("ru-RU");
    const time = now.toLocaleTimeString("ru-RU", {hour: "2-digit", minute: "2-digit", second: "2-digit"});

    return createPortal(
        <div className="receipt-print" style={{width: `${widthMm}mm`}}>
            <div className="text-center">
                <div className="font-bold text-base">{shop.name}</div>
                <div>{shop.address}</div>
                <div>STIR: {shop.inn}</div>
            </div>

            <hr/>
            <Row left={`Chek № ${fiscal?.receiptNo ?? "-"}`} right={`${date} ${time}`}/>
            <hr/>

            {items.map((i) => (
                <div key={i.id} className="mb-1">
                    <div>{i.name}</div>
                    <Row left={`${i.qty} x ${money(i.price)}`} right={money(i.price * i.qty)}/>
                </div>
            ))}

            <hr/>
            <Row left="JAMI:" right={money(total)} bold/>
            <Row left="To'lov turi:" right={paymentType}/>
            <hr/>

            {fiscal && (
                <div className="text-center">
                    <div>FM raqami: {fiscal.fmNumber}</div>
                    <div>Fiskal belgi: {fiscal.fiscalSign}</div>
                    {fiscal.qrUrl && (
                        <div className="flex justify-center my-2">
                            <QRCodeSVG value={fiscal.qrUrl} size={widthMm === 58 ? 110 : 140}/>
                        </div>
                    )}
                </div>
            )}

            <div className="text-center mt-2">Xaridingiz uchun rahmat!</div>
        </div>,
        document.body
    );
}

export default Receipt;