/* ==========================================================================
   J.J. MUSIC LAB — Guitar inventory
   Only real, photographed instruments are listed here.
   To add a guitar, copy one block, add its photo to /assets, and save.

   Fields
     name      Card title
     type      Filter chip label
     specs     One line, limited to what is visible in the photo
     price     Shown on the card
     image     Photo path in /assets
     alt       Describes the photo for screen readers
     featured  true to show in the Home carousel
     inStock   false to show "Enquire for availability" instead of "In stock"
   ========================================================================== */
window.GUITAR_INVENTORY = [
  /* Photographed acoustics (your showroom photos) */
  { name: "Sunburst Acoustic", type: "Acoustic", specs: "Cutaway acoustic · Sunburst finish", price: "Ask for price", image: "assets/guitar-02-sunburst.jpg", alt: "Sunburst cutaway acoustic guitar on a wooden wall", featured: true, inStock: true },
  { name: "Black Cutaway Acoustic", type: "Acoustic", specs: "Cutaway acoustic · Black finish", price: "Ask for price", image: "assets/guitar-01-black.jpg", alt: "Black cutaway acoustic guitar on the showroom wall", featured: true, inStock: true },
  { name: "Red Sunburst Cutaway", type: "Acoustic", specs: "Cutaway acoustic · Red sunburst finish", price: "Ask for price", image: "assets/guitar-03-sunburst-red.jpg", alt: "Red sunburst cutaway acoustic guitar on the showroom wall", featured: true, inStock: true },
  { name: "Blue Cutaway Acoustic", type: "Acoustic", specs: "Cutaway acoustic · Blue finish", price: "Ask for price", image: "assets/guitar-04-blue.jpg", alt: "Blue cutaway acoustic guitar on the showroom wall", featured: true, inStock: true },
  { name: "Red Cutaway Acoustic", type: "Acoustic", specs: "Cutaway acoustic · Red finish", price: "Ask for price", image: "assets/guitar-05-red.jpg", alt: "Red cutaway acoustic guitar on the showroom wall", featured: false, inStock: true },
  { name: "Mahogany Cutaway Acoustic", type: "Acoustic", specs: "Cutaway acoustic · Mahogany finish", price: "Ask for price", image: "assets/guitar-06-mahogany.jpg", alt: "Mahogany cutaway acoustic guitar on the showroom wall", featured: false, inStock: true },
  { name: "Natural Cutaway Acoustic", type: "Acoustic", specs: "Cutaway acoustic · Natural finish", price: "Ask for price", image: "assets/guitar-07-natural.jpg", alt: "Natural finish cutaway acoustic guitar on the showroom wall", featured: false, inStock: true },

  /* Other types from your original inventory (add photos later) */
  { name: "Stage Electric", type: "Electric", specs: "Alder body · Maple neck · Dual pickups", price: "Ask for price", image: "assets/stage_electric.webp", alt: "Stage Electric guitar", featured: true, inStock: true },
  { name: "Blackwood Electric", type: "Electric", specs: "Basswood body · Humbucker pickups", price: "Ask for price", image: null, alt: "Blackwood Electric guitar", featured: false, inStock: true },
  { name: "Deep Bass Four", type: "Bass", specs: "4-string · Maple neck · Passive pickups", price: "Ask for price", image: null, alt: "Deep Bass Four bass guitar", featured: true, inStock: true },
  { name: "Classical Nylon", type: "Classical", specs: "Nylon strings · Cedar top", price: "Ask for price", image: null, alt: "Classical Nylon guitar", featured: true, inStock: true },
  { name: "Travel Uke", type: "Ukulele", specs: "Mahogany body · Compact travel size", price: "Ask for price", image: null, alt: "Travel Uke ukulele", featured: false, inStock: true },
  { name: "Studio Custom Build", type: "Custom", specs: "Built to your exact spec", price: "Consultation on request", image: null, alt: "Studio custom build guitar", featured: true, inStock: true },
  { name: "Parlor Acoustic", type: "Acoustic", specs: "Compact body · Bright, focused tone", price: "Ask for price", image: null, alt: "Parlor Acoustic guitar", featured: false, inStock: true }
];