import React, { Component } from "react";
import "./ProductList.css";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export default class ProductList extends Component {
  products: Product[] = [
    { id: 1, name: "Điện thoại Samsung Galaxy", price: 20000000, image: "https://cdn.nguyenkimmall.com/images/detailed/711/10048376-dien-thoai-samsung-galaxy-s21-8gb-128gb-tim-1.jpg" },
    { id: 2, name: "Điện thoại iPhone14 Promax", price: 20500000, image: "https://tse4.mm.bing.net/th/id/OIP.ONrdbDoGcbjfRMVDPIeFEAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 3, name: "Điện thoại Samsung Galaxy", price: 21000000, image: "https://cdn.nguyenkimmall.com/images/detailed/862/10055113-dien-thoai-samsung-galaxy-a54-5g-8gb-256gb-xanh-1_a9qc-qi.jpg" },
    { id: 4, name: "Điện thoại iPhone11 Promax", price: 21500000, image: "https://cdn.mos.cms.futurecdn.net/RkCW3Gb8uVHubcjtNdMpvV.png" },
    { id: 5, name: "Điện thoại Samsung Galaxy", price: 22000000, image: "https://cdn.nguyenkimmall.com/images/detailed/855/10054738-dien-thoai-samsung-galaxy-s23-ultra-12gb-512gb-tim-6.jpg" },
    { id: 6, name: "Điện thoại Samsung Galaxy", price: 22500000, image: "https://cdn11.dienmaycholon.vn/filewebdmclnew/public/userupload/files/dien-thoai-sam-sung-moi-nhat-5.png" },
    { id: 7, name: "Điện thoại Oppo A9", price: 23000000, image: "https://storage.googleapis.com/landtop_prod/product/2175/product_image/0f2cd121e9d4f09b5d9097f8babb2206.png" },
    { id: 8, name: "Điện thoại Oppo V5", price: 23500000, image: "https://th.bing.com/th/id/R.902d9456efd78939143cb211143cc815?rik=kIpRIh1ajVogmA&riu=http%3a%2f%2fwww.revu.com.ph%2fwp-content%2fuploads%2f2016%2f11%2fVivo-V5-vs-OPPO-F1s-by-Revu-Philippines.jpg&ehk=p0toSn4VZGZvg7jQpUxnPlhuklud36EyMu3LmNpyhFE%3d&risl=&pid=ImgRaw&r=0" },
  ];

  render() {
    return (
      <div className="product-page">
        <div className="navbar">
          <span className="nav-item active">Trang chủ</span>
          <span className="nav-item">Danh sách sản phẩm</span>
          <span className="cart-icon">🛒</span>
        </div>

        <div className="product-list">
          {this.products.map((item) => (
            <div key={item.id} className="product-card">
              <img src={item.image} alt={item.name} className="product-image" />
              <h3 className="product-name">{item.name}</h3>
              <p className="product-price">
                {item.price.toLocaleString()} đ
              </p>
              <button className="btn-add">Thêm vào giỏ hàng</button>
            </div>
          ))}
        </div>
      </div>
    );
  }
}
