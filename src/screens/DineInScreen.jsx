import React, {useEffect, useState} from 'react'; // useEffect qo'shildi
import SegmentItem from "../components/SegmentItem";
import DotList from "../components/DotList";
import {tablesObjectList} from "../assets/MockData";
import BottomSelectedTablesList from "../components/BottomSelectedTablesList";
import CurrentDineInScreen from "./CurrentDineInScreen";

function DineInScreen({handleShowCartComponent, handleHideCartComponent, handleShowCart, initialScreen = 'choose-table', onCustomerSelect}) { // onCustomerSelect qo'shildi
    const [currentScreen, setCurrentScreen] = useState(initialScreen);
    const [selectedTablesList, setSelectedTablesList] = useState([]);
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    // Dine In'da oldingi buyurtmaning mijozi qolib ketmasligi uchun
    useEffect(() => {
        if (initialScreen === 'choose-table' && onCustomerSelect) onCustomerSelect(null);
    }, []);

    // Take Away / Delivery'da birinchi qadam "Customer Info"
    const firstStepTitle = initialScreen === 'customer-info' ? "Customer Info" : "Choose a Table";

    const bottomSelectedTablesListStatus =
        currentScreen === 'choose-table' && selectedTablesList.length > 0 ? "flex" : "hidden";

    function nextScreen() {
        if (currentScreen === 'choose-table') {
            setCurrentScreen('select-menu');
        }
        if (currentScreen === 'select-menu') {
            setCurrentScreen('checkout');
        }
    }

    // Mijoz tanlanganda menyuga o'tadi va mijozni App.js ga yetkazadi
    function handleCustomerSelect(customer) {
        setSelectedCustomer(customer);
        if (onCustomerSelect) onCustomerSelect(customer);
        setCurrentScreen('select-menu');
    }

    function handleTableSelect(tableId) {
        console.log("table clicked in dineInScreen")
        let isSelected = selectedTablesList.find(tableObject => tableObject.id === tableId);
        if (isSelected) {
            setSelectedTablesList(prevState => prevState.filter(tableObject => tableObject.id !== tableId));
        } else {
            let selectedTable = tablesObjectList.find(tableObject => tableObject.id === tableId);
            setSelectedTablesList(prevState => [...prevState, selectedTable]);
        }
    }

    return (
        <section className={"flex h-[calc(100vh-60px)] w-screen flex-row justify-center items-start overflow-hidden"}>
            <aside
                className={"flex flex-col justify-start items-center w-1/6 px-10 py-10 box-border h-auto top-20 left-0"}>
                <SegmentItem index={1} title={firstStepTitle} bgColor={"bg-black"}/>
                <DotList/>
                <SegmentItem index={2} title={"Select Menu"}
                             bgColor={currentScreen === 'select-menu' || currentScreen === 'checkout' ? "bg-black" : "bg-gray-400"}/>
                <DotList/>
                <SegmentItem index={3} title={"Checkout"}
                             bgColor={currentScreen === 'checkout' ? "bg-black" : "bg-gray-400"}/>
            </aside>
            <CurrentDineInScreen onHandleShowCartComponent={handleShowCartComponent}
                                 onHandleHideCartComponent={handleHideCartComponent}
                                 currentScreen={currentScreen}
                                 handleTableSelect={handleTableSelect}
                                 onSelectCustomer={handleCustomerSelect}
                                 onHandleShowCart={handleShowCart}/>
            <BottomSelectedTablesList selectedTablesList={selectedTablesList}
                                      handleTableSelect={handleTableSelect}
                                      onHandleNextScreen={() => nextScreen()}
                                      visibleStatus={bottomSelectedTablesListStatus}/>
        </section>
    );
}

export default DineInScreen;