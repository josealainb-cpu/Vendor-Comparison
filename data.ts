
import { ProductItem } from './types';

export const COMPARISON_DATA: ProductItem[] = [
  {
    id: "p1",
    name: "Dye Sub Backpack",
    category: "Accessories",
    artworkUrls: ["https://picsum.photos/seed/backpack1/400/300", "https://picsum.photos/seed/backpack2/400/300"],
    vendors: [
      { id: "v1-1", name: "Baoding Sympathy Bags Manufacturing Co., Ltd", moq: 500, unitPrice: 4.59, shippingFees: 795, totalCost: 3090, status: "Working on it" },
      { id: "v1-2", name: "Baoding Yashangjie Leather Manufacturing Co., Ltd.", moq: 400, unitPrice: 5.99, shippingFees: 0, totalCost: 2396, status: "Working on it" },
      { id: "v1-3", name: "Hebei Xiongan Laycell Supply Chain", moq: 200, unitPrice: 4.43, shippingFees: 0, totalCost: 886, status: "Working on it" },
      { id: "v1-4", name: "Songhome Enterprise Co., Ltd.", moq: 400, unitPrice: 10.8, shippingFees: 0, totalCost: 4320, status: "Working on it" }
    ]
  },
  {
    id: "p2",
    name: "MA Button Down",
    category: "Apparel",
    artworkUrls: ["https://picsum.photos/seed/shirt1/400/300"],
    vendors: [
      { id: "v2-1", name: "Sally Yu", moq: 675, unitPrice: 10.76, shippingFees: 0, totalCost: 7263, status: "Working on it" },
      { id: "v2-2", name: "Guangzhou Gamewear Sporting Goods", moq: 675, unitPrice: 12.5, shippingFees: "No Shipping", totalCost: 8437.5, status: "Working on it" },
      { id: "v2-3", name: "Fuzhou Firebird Sporting Goods", moq: 675, unitPrice: 9.95, shippingFees: 795, totalCost: 7511.25, status: "Good to send" },
      { id: "v2-4", name: "Shenzhen Vpre Sportswear Co., Ltd.", moq: 675, unitPrice: 8.5, shippingFees: 550, totalCost: 6287.5, status: "Preferred" },
      { id: "v2-5", name: "Xiamen Las Trading Co., Ltd.", moq: 675, unitPrice: 13.98, shippingFees: 546, totalCost: 9982.5, status: "Good to send" }
    ]
  },
  {
    id: "p3",
    name: "Hawaiian Shirt",
    category: "Apparel",
    artworkUrls: ["https://picsum.photos/seed/hawaiian/400/300"],
    vendors: [
      { id: "v3-1", name: "Fuzhou Firebird Sporting Goods", moq: 200, unitPrice: 10.35, shippingFees: 0, totalCost: 2070, status: "Working on it" },
      { id: "v3-2", name: "Guangzhou Gamewear Sporting Goods", moq: 300, unitPrice: 12.5, shippingFees: 0, totalCost: 3750, status: "Working on it" },
      { id: "v3-3", name: "Shenzhen Vpre Sportswear Co., Ltd.", moq: 400, unitPrice: 8.5, shippingFees: 360, totalCost: 3760, status: "Good to send" }
    ]
  },
  {
    id: "p4",
    name: "MA Biker Jacket",
    category: "Apparel",
    artworkUrls: ["https://picsum.photos/seed/jacket/400/300"],
    vendors: [
      { id: "v4-1", name: "Dalian Donice Imp. & Exp. Co., Ltd.", moq: 200, unitPrice: 46, shippingFees: 0, totalCost: 9200, status: "Working on it" },
      { id: "v4-2", name: "Dongguan Haoxin Clothing Co., Ltd.", moq: 200, unitPrice: 50, shippingFees: 0, totalCost: 10000, status: "Working on it" },
      { id: "v4-3", name: "Dongguan Rainbow Spray Garment", moq: 200, unitPrice: 27.5, shippingFees: 0, totalCost: 5500, status: "Working on it" },
      { id: "v4-4", name: "Fuzhou Firebird Sporting Goods", moq: 200, unitPrice: 50.6, shippingFees: 571, totalCost: 10691, status: "Working on it" }
    ]
  },
  {
    id: "p5",
    name: "Rain Poncho",
    category: "Apparel",
    artworkUrls: ["https://picsum.photos/seed/poncho/400/300"],
    vendors: [
      { id: "v5-1", name: "Hangzhou Yuding Industry", moq: 800, unitPrice: 3.2, shippingFees: 750, totalCost: 3310, status: "Working on it" },
      { id: "v5-2", name: "Nanjing Zhengyu Rainproof Products", moq: 800, unitPrice: 3.15, shippingFees: 495, totalCost: 3015, status: "Working on it" },
      { id: "v5-3", name: "Good Seller Co., Ltd.", moq: 800, unitPrice: 1.91, shippingFees: 0, totalCost: 1528, status: "Preferred" },
      { id: "v5-4", name: "YONGCHANG INTERNATIONAL", moq: 800, unitPrice: 2.34, shippingFees: 0, totalCost: 1872, status: "Working on it" }
    ]
  },
  {
    id: "p6",
    name: "Tin Camping Mug",
    category: "Gear",
    artworkUrls: ["https://picsum.photos/seed/mug/400/300"],
    vendors: [
      { id: "v6-1", name: "Hangzhou Medo Import And Export", moq: 1000, unitPrice: 2.65, shippingFees: 730, totalCost: 3380, status: "Working on it" },
      { id: "v6-2", name: "Qingdao Haojian Import And Export", moq: 1000, unitPrice: 1.22, shippingFees: 395, totalCost: 1709.55, status: "Preferred" },
      { id: "v6-3", name: "Chl Industrial Development Co.", moq: 800, unitPrice: 3.2, shippingFees: 420, totalCost: 2980, status: "Working on it" },
      { id: "v6-4", name: "Hunan Wujo Group Import & Export", moq: 2000, unitPrice: 1.33, shippingFees: 0, totalCost: 2660, status: "Working on it" }
    ]
  }
];
