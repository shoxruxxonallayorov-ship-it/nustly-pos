import React, {useState} from "react";
import SelectMenuAsideCategoryComponent from "./SelectMenuAsideCategoryComponent";
import {categories, menuList} from "../assets/MockData";
import SelectMenuNavComponent from "./SelectMenuNavComponent";
import MenuComponent from "./MenuComponent";

function SelectMenuScreenComponent({onHandleShowCartComponent}) {
    const [selectedId, setSelectedId] = useState(null); // null = hammasi

    const filteredItems = selectedId === null
        ? menuList
        : menuList.filter(item => Number(item.categoryId) === Number(selectedId));

    function handleSelect(id) {
        // Bir xil kategoriya qayta bosilsa, filtr bekor bo'ladi
        setSelectedId(prev => (prev === id ? null : id));
    }

    return (
        <div className={"flex flex-row w-full h-screen"}>
            <SelectMenuAsideCategoryComponent
                categories={categories}
                selectedId={selectedId}
                onSelect={handleSelect}
            />
            <div className={"h-screen overflow-y-auto bg-gray-100 w-full pt-8 px-8 pe-20 pb-8 flex flex-col justify-start items-start gap-5"}>
                <SelectMenuNavComponent onHandleShowCartComponent={onHandleShowCartComponent}/>
                <MenuComponent items={filteredItems}/>
            </div>
        </div>
    );
}

export default SelectMenuScreenComponent;