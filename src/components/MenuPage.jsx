import React, {useState} from "react";
import SelectMenuAsideCategoryComponent from "./SelectMenuAsideCategoryComponent";
import MenuItemComponent from "./MenuItemComponent";

function MenuPage({categories, menuItems}) {
    const [selectedId, setSelectedId] = useState(null);

    const filteredItems = selectedId === null
        ? menuItems
        : menuItems.filter(item => Number(item.categoryId) === Number(selectedId));

    function handleSelect(id) {
        setSelectedId(prev => (prev === id ? null : id));
    }

    return (
        <div className="flex">
            <SelectMenuAsideCategoryComponent
                categories={categories}
                selectedId={selectedId}
                onSelect={handleSelect}
            />

            <div>
                {filteredItems.map(item => (
                    <MenuItemComponent key={item.id} item={item}/>
                ))}
            </div>
        </div>
    );
}

export default MenuPage;