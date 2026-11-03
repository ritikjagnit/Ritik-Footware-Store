import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "sonner";
import { STORE } from "@/lib/whatsapp";

export type CartItem = {
  id: string; // unique cart line id: `${productId}-${size}-${color}`
  productId: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  offerPrice?: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
};

export type WishlistItem = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  offerPrice?: number;
  image: string;
  category: string;
  rating: number;
};

export type Coupon = {
  code: string;
  discountType: "percent" | "flat";
  value: number;
  description: string;
  minAmount?: number;
};

export const AVAILABLE_COUPONS: Coupon[] = [
  { code: "PALORA10", discountType: "percent", value: 10, description: "10% off on all footwear", minAmount: 500 },
  { code: "PARAGON50", discountType: "flat", value: 50, description: "₹50 flat off on Paragon products", minAmount: 400 },
  { code: "FIRST100", discountType: "flat", value: 100, description: "₹100 off on orders above ₹1,000", minAmount: 1000 },
];

interface CartContextType {
  cart: CartItem[];
  wishlist: WishlistItem[];
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  appliedCoupon: Coupon | null;
  setIsCartOpen: (open: boolean) => void;
  setIsWishlistOpen: (open: boolean) => void;
  addToCart: (item: Omit<CartItem, "id">) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (item: WishlistItem) => void;
  isInWishlist: (productId: string) => boolean;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  cartCount: number;
  wishlistCount: number;
  subtotal: number;
  discountAmount: number;
  total: number;
  generateWhatsAppOrderUrl: (customerNote?: string, address?: string) => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "ritik_footwear_cart_v1";
const WISHLIST_STORAGE_KEY = "ritik_footwear_wishlist_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch (e) {
      console.error("Failed to save wishlist to localStorage", e);
    }
  }, [wishlist]);

  const addToCart = (item: Omit<CartItem, "id">) => {
    const lineId = `${item.productId}-${item.size}-${item.color}`;
    setCart((prev) => {
      const existingIndex = prev.findIndex((i) => i.id === lineId);
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + item.quantity,
        };
        return next;
      }
      return [...prev, { ...item, id: lineId }];
    });
    toast.success(`Added ${item.name} (Size: ${item.size}) to your bag!`);
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== cartItemId));
    toast.info("Item removed from bag");
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.id === cartItemId ? { ...i, quantity } : i))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (item: WishlistItem) => {
    setWishlist((prev) => {
      const exists = prev.some((w) => w.id === item.id);
      if (exists) {
        toast.info(`Removed ${item.name} from wishlist`);
        return prev.filter((w) => w.id !== item.id);
      } else {
        toast.success(`Saved ${item.name} to wishlist!`);
        return [...prev, item];
      }
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((w) => w.id === productId);
  };

  const applyCoupon = (code: string): boolean => {
    const normalized = code.trim().toUpperCase();
    const found = AVAILABLE_COUPONS.find((c) => c.code === normalized);
    if (!found) {
      toast.error("Invalid coupon code");
      return false;
    }
    const currentSubtotal = cart.reduce(
      (sum, item) => sum + (item.offerPrice ?? item.price) * item.quantity,
      0
    );
    if (found.minAmount && currentSubtotal < found.minAmount) {
      toast.error(`Minimum order amount of ₹${found.minAmount} required for ${found.code}`);
      return false;
    }
    setAppliedCoupon(found);
    toast.success(`Coupon ${found.code} applied successfully!`);
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    toast.info("Coupon removed");
  };

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const subtotal = cart.reduce(
    (sum, item) => sum + (item.offerPrice ?? item.price) * item.quantity,
    0
  );

  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === "percent") {
      discountAmount = Math.round((subtotal * appliedCoupon.value) / 100);
    } else {
      discountAmount = Math.min(appliedCoupon.value, subtotal);
    }
  }

  const total = Math.max(0, subtotal - discountAmount);

  const generateWhatsAppOrderUrl = (customerNote?: string, address?: string) => {
    if (cart.length === 0) return "";
    let lines: string[] = [
      `🛍️ *NEW ORDER — ${STORE.name.toUpperCase()}*`,
      `📅 Date: ${new Date().toLocaleDateString("en-IN")}`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `📦 *ORDER ITEMS:*`,
    ];

    cart.forEach((item, idx) => {
      const itemPrice = item.offerPrice ?? item.price;
      const itemTotal = itemPrice * item.quantity;
      lines.push(
        `${idx + 1}. *${item.name}*`,
        `   • Size: UK ${item.size} | Color: ${item.color}`,
        `   • Qty: ${item.quantity} × ₹${itemPrice.toLocaleString("en-IN")} = ₹${itemTotal.toLocaleString("en-IN")}`
      );
    });

    lines.push(`━━━━━━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`Subtotal: ₹${subtotal.toLocaleString("en-IN")}`);
    if (discountAmount > 0 && appliedCoupon) {
      lines.push(`🎁 Coupon (${appliedCoupon.code}): -₹${discountAmount.toLocaleString("en-IN")}`);
    }
    lines.push(`🚚 Delivery: Free (Palora & nearby)`);
    lines.push(`*💰 FINAL AMOUNT: ₹${total.toLocaleString("en-IN")}*`);

    if (address && address.trim()) {
      lines.push(`━━━━━━━━━━━━━━━━━━━━━━━━━`);
      lines.push(`📍 *Delivery Address:* ${address.trim()}`);
    }

    if (customerNote && customerNote.trim()) {
      lines.push(`📝 *Customer Note:* ${customerNote.trim()}`);
    }

    lines.push(`━━━━━━━━━━━━━━━━━━━━━━━━━`);
    lines.push(`Please confirm my order and share payment/delivery details. Thank you!`);

    const message = lines.join("\n");
    return `https://wa.me/${STORE.intlPhone}?text=${encodeURIComponent(message)}`;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        isWishlistOpen,
        appliedCoupon,
        setIsCartOpen,
        setIsWishlistOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        applyCoupon,
        removeCoupon,
        cartCount,
        wishlistCount,
        subtotal,
        discountAmount,
        total,
        generateWhatsAppOrderUrl,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

