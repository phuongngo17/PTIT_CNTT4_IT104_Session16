// src/Cart.tsx
import React, { Component } from "react";
import type { Product } from "./product.data";

type CartItem = Product & { cartQuantity: number };

type Props = {
    items: CartItem[];
    onClose: () => void;
};

export default class Cart extends Component<Props> {
    render() {
        const { items, onClose } = this.props;
        return (
            <div className="cart">
                <h2>Giỏ hàng</h2>
                <button onClick={onClose}>Đóng</button>
                {items.length === 0 ? (
                    <p>Chưa có sản phẩm nào</p>
                ) : (
                    <ul>
                        {items.map((item) => (
                            <li key={item.id}>
                                <img src={item.image} alt={item.name} width="50" />
                                {item.name} - {item.cartQuantity} x{" "}
                                {item.price.toLocaleString()} đ
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        );
    }
}
