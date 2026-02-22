import React from "react"

const MenuItems = ({itemId, itemPrice, itemName, itemDescription }) => {
    return(
        <div className= "menuItem" id={`menuItem-${itemId}`}>
            <span>${itemPrice}</span>
            <h2>{itemName}</h2>
            <p>{itemDescription}</p>
            <button>Add to Cart</button>
        </div>
    );
};

export default MenuItems;