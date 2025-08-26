export type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
    quantity: number; 
};

export const products: Product[] = [
    {
        id: 1,
        name: "Điện thoại Samsung Galaxy",
        price: 20000000,
        image:
            "https://cdn.nguyenkimmall.com/images/detailed/711/10048376-dien-thoai-samsung-galaxy-s21-8gb-128gb-tim-1.jpg",
        quantity: 5,
    },
    {
        id: 2,
        name: "Điện thoại iPhone14 Promax",
        price: 20500000,
        image:
            "https://tse4.mm.bing.net/th/id/OIP.ONrdbDoGcbjfRMVDPIeFEAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
        quantity: 3,
    },
    {
        id: 3,
        name: "Điện thoại Samsung Galaxy A54",
        price: 21000000,
        image:
            "https://cdn.nguyenkimmall.com/images/detailed/862/10055113-dien-thoai-samsung-galaxy-a54-5g-8gb-256gb-xanh-1_a9qc-qi.jpg",
        quantity: 8,
    },
    {
        id: 4,
        name: "Điện thoại iPhone11 Promax",
        price: 21500000,
        image: "https://cdn.mos.cms.futurecdn.net/RkCW3Gb8uVHubcjtNdMpvV.png",
        quantity: 2,
    },
];
