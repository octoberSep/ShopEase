export const categories = [
  { name: 'Fashion', img: 'coat', count: 84 },
  { name: 'Electronics', img: 'speaker', count: 42 },
  { name: 'Beauty', img: 'serum', count: 56 },
  { name: 'Home & Living', img: 'lamp', count: 98 },
  { name: 'Accessories', img: 'watch', count: 64 },
  { name: 'Lifestyle', img: 'carafe', count: 49 },
];

export const products = [
  { id: '1', slug: 'watch', name: 'Atelier Chronograph Watch', cat: 'Accessories', brand: 'Atelier Nord', price: 289, was: 340, rating: 4.9, reviews: 142, stock: 34, desc: 'Precision-crafted 40mm dress timepiece with a brushed champagne gold bezel, warm ivory dial, sapphire crystal and hand-stitched full-grain espresso leather strap.', opts: { Finish: ['Champagne & Espresso', 'Charcoal & Onyx', 'Ivory & Tan'], 'Case Size': ['38mm', '40mm', '42mm'] } },
  { id: '2', slug: 'headphones', name: 'Studio Reference Headphones', cat: 'Electronics', brand: 'Lumina Studio', price: 315, was: 350, rating: 4.8, reviews: 96, stock: 19, desc: 'Over-ear reference headphones with memory-foam cushions, a warm balanced sound signature and a detachable braided cable.' },
  { id: '3', slug: 'lamp', name: 'Opal Dome Table Lamp', cat: 'Home & Living', brand: 'Maison Vale', price: 210, rating: 4.9, reviews: 64, stock: 22, desc: 'Sculptural brass base with a hand-blown opal glass dome and a soft diffused glow.' },
  { id: '4', slug: 'crewneck', name: 'Oatmeal Merino Crewneck', cat: 'Fashion', brand: 'Atelier Nord', price: 128, was: 160, rating: 4.7, reviews: 58, stock: 40, desc: 'Fine-gauge merino wool crewneck, naturally breathable and soft to the touch.' },
  { id: '5', slug: 'tote', name: 'Cognac Structured Tote', cat: 'Accessories', brand: 'Aura Objects', price: 245, rating: 4.9, reviews: 77, stock: 12, desc: 'Structured full-grain leather tote with a detachable strap and brushed brass hardware.' },
  { id: '6', slug: 'serum', name: 'Botanical Renewal Serum', cat: 'Beauty', brand: 'Botanica Aura', price: 78, was: 88, rating: 4.8, reviews: 210, stock: 4, desc: 'A lightweight revitalizing facial serum with botanical extracts for a radiant complexion.' },
  { id: '7', slug: 'speaker', name: 'Oatmeal Acoustic Speaker', cat: 'Electronics', brand: 'Lumina Studio', price: 195, rating: 4.8, reviews: 33, stock: 0, desc: 'Compact room-filling speaker with a textured fabric finish and warm, full-range sound.' },
  { id: '8', slug: 'carafe', name: 'Glass Pour-Over Carafe Set', cat: 'Lifestyle', brand: 'Maison Vale', price: 68, was: 80, rating: 4.9, reviews: 41, stock: 25, desc: 'Borosilicate glass carafe with a stainless steel filter and two ceramic cups.' },
  { id: '9', slug: 'coat', name: 'Tailored Camel Wool Coat', cat: 'Fashion', brand: 'Atelier Nord', price: 420, rating: 4.9, reviews: 29, stock: 9, isNew: true, desc: 'Double-breasted tailored coat in a responsibly sourced camel wool blend.' },
  { id: '10', slug: 'vase', name: 'Hand-Thrown Ivory Vase', cat: 'Home & Living', brand: 'Maison Vale', price: 92, rating: 4.8, reviews: 18, stock: 15, isNew: true, desc: 'Hand-thrown stoneware vase with a soft ivory glaze and fluted body.' },
  { id: '11', slug: 'watch-2', name: 'Champagne Heritage Watch', cat: 'Accessories', brand: 'Atelier Nord', price: 360, rating: 5.0, reviews: 12, stock: 6, isNew: true, desc: 'Heritage-inspired automatic watch with a champagne dial and leather strap.' },
  { id: '12', slug: 'lamp-2', name: 'Brushed Brass Reading Lamp', cat: 'Home & Living', brand: 'Maison Vale', price: 185, rating: 4.7, reviews: 22, stock: 11, isNew: true, desc: 'Adjustable task lamp with a brushed brass arm and a matte white shade.' },
];

export const orders = [
  { id: 'SE-20489', date: 'Dec 15, 2026', status: 'In Transit', total: 591.33, eta: 'Dec 19, 2026', customer: 'Winter Ian', items: [{ id: '1', qty: 1 }, { id: '4', qty: 2 }] },
  { id: 'SE-20488', date: 'Dec 14, 2026', status: 'Delivered', total: 210, eta: 'Dec 16, 2026', customer: 'Kimchi', items: [{ id: '3', qty: 1 }] },
  { id: 'SE-20487', date: 'Dec 13, 2026', status: 'Processing', total: 420, eta: 'Dec 20, 2026', customer: 'Justin', items: [{ id: '9', qty: 1 }] },
  { id: 'SE-19842', date: 'Nov 04, 2026', status: 'Delivered', total: 210, eta: 'Nov 08, 2026', customer: 'Winter Ian', items: [{ id: '3', qty: 1 }] },
];

export const TAX_RATE = 0.085;
export const EXPRESS_FEE = 18;
export const money = (n) => {
  const amount = Number(n ?? 0);
  return `₹${(Number.isFinite(amount) ? amount : 0).toFixed(2)}`;
};
