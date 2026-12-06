import React from "react";
import BeveragesIcon from "./icons/BeveragesIcon";
import FoodsIcon from "./icons/FoodsIcon";
import AppetizerIcon from "./icons/AppetizerIcon";
import BakeriesIcon from "./icons/BakeriesIcon";
import CoffeeIcon from "./icons/CoffeeIcon";

function SelectMenuAsideCategoryItemComponent({category, isActive, onSelect}) {

    const ICONS = {
        2: BeveragesIcon,
        3: FoodsIcon,
        4: AppetizerIcon,
        5: BakeriesIcon,
    };

    const Icon = ICONS[Number(category.id)] ?? CoffeeIcon;

    return (
        <li
            onClick={() => onSelect(category.id)}
            className={`flex flex-col justify-center items-center gap-3 cursor-pointer hover:bg-amber-400 w-32 transition-colors ${
                isActive ? "bg-amber-400" : ""
            }`}
        >
            <Icon color="black" size={64}/>
            <h3 className="text-lg">{category.title}</h3>
        </li>
    );
}

export default SelectMenuAsideCategoryItemComponent;