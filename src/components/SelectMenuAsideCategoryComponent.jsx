import React from "react";
import SelectMenuAsideCategoryItemComponent from "./SelectMenuAsideCategoryItemComponent";

function SelectMenuAsideCategoryComponent({categories, selectedId, onSelect}) {
    return (
        <aside className={"h-auto bg-white border border-gray-200 py-10"}>
            <ul className={"flex flex-col gap-3 justify-center items-center"}>
                {categories.map(category => (
                    <SelectMenuAsideCategoryItemComponent
                        key={category.id}
                        category={category}
                        isActive={selectedId === category.id}
                        onSelect={onSelect}
                    />
                ))}
            </ul>
        </aside>
    );
}

export default SelectMenuAsideCategoryComponent;