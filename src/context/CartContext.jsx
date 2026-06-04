import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (coffee) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find(
                (item) => item.id === coffee.id
            );

            if (existingItem) {
                return prevItems.map((item) =>
                    item.id === coffee.id
                        ? {
                            ...item,
                            quantity: item.quantity + 1,
                        }
                        : item
                );
            }

            return [
                ...prevItems,
                {
                    ...coffee,
                    quantity: 1,
                },
            ];
        });
    };
    const removeFromCart = (id) => {
        setCartItems((prevItems) =>
            prevItems
                .map((item) =>
                    item.id === id
                        ? {
                            ...item,
                            quantity: item.quantity - 1,
                        }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };;

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}