import React, { Component } from "react";
import "./ProductList.css";
import { products, type Product } from "./product.data";
import Cart from "./Cart";

type CartItem = Product & { cartQuantity: number };

type State = {
    cart: CartItem[];
    showCart: boolean;
};

export default class ProductLists extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            cart: JSON.parse(localStorage.getItem("cart") || "[]"),
            showCart: false,
        };
    }

    saveCart(cart: CartItem[]) {
        localStorage.setItem("cart", JSON.stringify(cart));
        this.setState({ cart });
    }

    addToCart = (product: Product) => {
        let cart = [...this.state.cart];
        const index = cart.findIndex((item) => item.id === product.id);

        if (index === -1) {
            // chưa có -> thêm mới
            cart.push({ ...product, cartQuantity: 1 });
        } else {
            // có rồi -> tăng số lượng
            if (cart[index].cartQuantity < product.quantity) {
                cart[index].cartQuantity++;
            } else {
                alert("Số lượng sản phẩm trong kho không đủ");
            }
        }

        this.saveCart(cart);
    };

    toggleCart = () => {
        this.setState({ showCart: !this.state.showCart });
    };

    render() {
        return (
            <div className="product-page">
                <div className="navbar">
                    <span className="nav-item active">Trang chủ</span>
                    <span className="nav-item">Danh sách sản phẩm</span>
                    <span className="cart-icon" onClick={this.toggleCart}>
                        🛒 ({this.state.cart.length})
                    </span>
                </div>

                <div className="product-list">
                    {products.map((item) => (
                        <div key={item.id} className="product-card">
                            <img src={item.image} alt={item.name} className="product-image" />
                            <h3 className="product-name">{item.name}</h3>
                            <p className="product-price">
                                {item.price.toLocaleString()} đ
                            </p>
                            <button className="btn-add" onClick={() => this.addToCart(item)}>
                                Thêm vào giỏ hàng
                            </button>
                        </div>
                    ))}
                </div>

                {this.state.showCart && (
                    <Cart items={this.state.cart} onClose={this.toggleCart} />
                )}
            </div>
        );
    }
}
