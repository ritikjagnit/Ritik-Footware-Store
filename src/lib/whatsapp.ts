export const STORE = {
  name: "Ritik Footwear Store Palora",
  shortName: "Ritik Footwear",
  phone: "7666407223",
  intlPhone: "917666407223", // +91 India
  address: "Palora, Maharashtra, India",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  mapsEmbed:
    "https://www.google.com/maps?q=Palora%2C%20Maharashtra%2C%20India&output=embed",
};

export function waLink(message: string) {
  return `https://wa.me/${STORE.intlPhone}?text=${encodeURIComponent(message)}`;
}

export function telLink() {
  return `tel:+${STORE.intlPhone}`;
}

export function buyOnWhatsApp(p: {
  name: string;
  price: number;
  size?: string;
  color?: string;
  qty?: number;
}) {
  const lines = [
    `*New Order Inquiry — ${STORE.shortName}*`,
    ``,
    `🛍️ Product: ${p.name}`,
    `💰 Price: ₹${p.price.toLocaleString("en-IN")}`,
    p.size ? `📏 Size: ${p.size}` : null,
    p.color ? `🎨 Color: ${p.color}` : null,
    `🔢 Qty: ${p.qty ?? 1}`,
    ``,
    `Please confirm availability and next steps. Thank you!`,
  ].filter(Boolean);
  return waLink(lines.join("\n"));
}

export function contactWhatsApp(p: {
  name: string;
  phone: string;
  email?: string;
  message: string;
  productInterest?: string;
}) {
  const lines = [
    `*New Inquiry — ${STORE.shortName}*`,
    ``,
    `👤 Name: ${p.name}`,
    `📞 Phone: ${p.phone}`,
    p.email ? `📧 Email: ${p.email}` : null,
    p.productInterest ? `👟 Interested in: ${p.productInterest}` : null,
    ``,
    `💬 Message:`,
    p.message,
    ``,
    `⏱️ ${new Date().toLocaleString("en-IN")}`,
  ].filter(Boolean);
  return waLink(lines.join("\n"));
}
