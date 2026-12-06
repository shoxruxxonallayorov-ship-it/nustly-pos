import "./App.css";
import AppNavbar from "./components/AppNavbar";
import HomeScreen from "./screens/HomeScreen";
import OrdersScreen from "./screens/OrdersScreen";
import NewOrderAlertComponent from "./components/NewOrderAlertComponent";
import {useState} from "react";
import LoginScreen from "./screens/LoginScreen";
import PinCodeScreen from "./screens/PinCodeScreen";
import RegistrationScreen from "./screens/RegistrationScreen";
import ResetPasswordScreen from "./screens/ResetPasswordScreen";
import VerificationScreen from "./screens/VerificationScreen";
import CustomersScreen from "./screens/CustomersScreen";
import CashierScreen from "./screens/CashierScreen";
import DineInScreen from "./screens/DineInScreen";
import DeliveryScreen from "./screens/DeliveryScreen";
import CartComponent from "./components/CartComponent";
import Checkout from "./components/Checkout";
import { Routes, Route, useNavigate } from "react-router-dom"; // O'ZGARDI: useNavigate qo'shildi
import YourPasswordSuccessfully from "./screens/yourPasswordSuccesfully";

function App() {
    const navigate = useNavigate(); // YANGI
    const [showNewOrderAlert, setShowNewOrderAlert] = useState(false);
    const [showCartComponent, setShowCartComponent] = useState(false);
    const [showCart, setShowCart] = useState(false);
    const [orderCustomer, setOrderCustomer] = useState(null);

    function handleShowCart() {
        setShowCartComponent(false);
        setShowCart(true);
    }

    function handleCheckoutFinish() {
        setShowCart(false);
        setShowCartComponent(false);
        setOrderCustomer(null);
        navigate("/home");
    }

    console.log(`showCartComponent ${showCartComponent} on app.js`);

    function handleNewOrderAlert() {
        console.log(`handle ${showNewOrderAlert}`);
        setShowNewOrderAlert(!showNewOrderAlert);
    }

    function handleShowCartComponent() {
        console.log(`handle ${showCartComponent}`);
        setShowCartComponent(!showCartComponent);
    }

    return (
        <div
            className="flex flex-col items-center justify-start min-h-screen w-screen  bg-gray-100 relative box-border">

            <AppNavbar handleNewOrderAlert={handleNewOrderAlert}/>

            <main className={"mt-15 w-full h-full "}>

                <Routes>
                    <Route index element={<HomeScreen/>}/>
                    <Route path={"/home"} element={<HomeScreen/>}/>
                    <Route path="/order" element={<OrdersScreen/>}/>
                    <Route path="/customers" element={<CustomersScreen/>}/>
                    <Route path="/cashier" element={<CashierScreen/>}/>
                    <Route path="/dine-in" element={<DineInScreen key="dine-in"
                                                                  handleShowCartComponent={handleShowCartComponent}
                                                                  handleHideCartComponent={handleShowCartComponent}
                                                                  handleShowCart={handleShowCart}/>}/>
                    <Route path="/take-away" element={<DineInScreen key="take-away"
                                                                    initialScreen="customer-info"
                                                                    onCustomerSelect={setOrderCustomer}
                                                                    handleShowCartComponent={handleShowCartComponent}
                                                                    handleHideCartComponent={handleShowCartComponent}
                                                                    handleShowCart={handleShowCart}/>}/>
                    <Route path="/delivery" element={<DeliveryScreen
                        onCustomerSelect={setOrderCustomer}
                        handleShowCartComponent={handleShowCartComponent}
                        handleHideCartComponent={handleShowCartComponent}
                        handleShowCart={handleShowCart}/>}/>
                    <Route path={"/login"} element={<LoginScreen/>}/>
                    <Route path="/logout" element={<LoginScreen/>}/>
                    <Route path="/register" element={<RegistrationScreen/>}/>
                    <Route path="/pin-code" element={<PinCodeScreen/>}/>
                    <Route path="/resetpassword" element={<ResetPasswordScreen/>}/>
                    <Route path="/verification" element={<VerificationScreen/>}/>
                    <Route path={"/home"} element={<HomeScreen/>}/>
                    <Route path={"/yourPassword"} element={<YourPasswordSuccessfully/>}/>
                </Routes>

            </main>
            <NewOrderAlertComponent isShowNewOrderAlert={showNewOrderAlert} hideNewOrderAlert={handleNewOrderAlert}/>
            {showCartComponent && (
                <CartComponent
                    isShowCartComponent={showCartComponent}
                    onHandleHideCartComponent={handleShowCartComponent}
                    onHandleShowCart={handleShowCart}
                />
            )}
            {showCart && (
                <div className="fixed top-0 left-0 w-full h-full bg-white z-50">
                    <AppNavbar handleShowCartComponent={handleShowCartComponent}/>
                    <Checkout customer={orderCustomer} onClose={handleCheckoutFinish}/>
                </div>
            )}

        </div>
    );
}

export default App;