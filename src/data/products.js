// Produits relevés le 14/11/2026 sur spacenet.tn et mytek.tn. Les prix (promotions comprises) changent : toujours vérifier sur le site.
// price: null = prix à consulter sur le site. Ajoutez vos produits ici ou dans Firestore (collection "products").
const NOUR = 'https://spacenet.tn/525-nourriture', ACC = 'https://spacenet.tn/524-animalerie';
export const PRODUCTS = [
  { name: 'Croquettes chat bœuf Migliore Gatto 400 g', price: 8.9, category: 'chat', store: 'Spacenet', url: 'https://spacenet.tn/nourriture/69264-croquettes-chat-boeuf-migliore-gatto-400g.html' },
  { name: 'Croquettes chien Royal Canin Yorkshire Terrier 12 x 85 g', price: 8.0, category: 'chien', store: 'Spacenet', url: 'https://spacenet.tn/nourriture/66759-croquettes-chien-royal-canin-yorkshire-terrier-12x85-g.html' },
  { name: 'Croquettes chien bœuf Migliore Cane 4 kg', price: null, category: 'chien', store: 'Spacenet', url: 'https://spacenet.tn/nourriture/66752-croquettes-chien-boeuf-migliore-cane-4kg.html' },
  { name: 'Croquettes chat Royal Canin Kitten 400 g', price: 27.9, category: 'chat', store: 'Spacenet', url: NOUR },
  { name: 'Croquettes chat Royal Canin Kitten 2 kg', price: 89.0, category: 'chat', store: 'Spacenet', url: NOUR },
  { name: 'Pâté lapin bouchées chats Miglior Gatto 405 g', price: 4.2, category: 'chat', store: 'Spacenet', url: NOUR },
  { name: 'Croquettes chiens Josera JosiDog Active 2,7 kg', price: null, category: 'chien', store: 'Mytek', url: 'https://www.mytek.tn/croquettes-pour-chiens-josera-josidog-active-2-7-kg.html' },
  { name: 'Bac à litière Felican Mini Birba', price: 11.9, category: 'chat', store: 'Spacenet', url: ACC },
  { name: 'Balles pour chat Felican (4 pièces)', price: 12.5, category: 'chat', store: 'Spacenet', url: ACC },
  { name: 'Cage de transport Felican ECOLine Small', price: 29.9, category: 'autre', store: 'Spacenet', url: ACC },
  { name: 'Gamelle double Felican Viola 2 x 0,3 L', price: 12.9, category: 'autre', store: 'Spacenet', url: ACC },
  { name: 'Laisse chien Felican Uni 1 cm violette', price: 5.9, category: 'chien', store: 'Spacenet', url: ACC },
  { name: 'Collier chien Felican Uni 1 cm rose', price: 3.9, category: 'chien', store: 'Spacenet', url: ACC },
  { name: 'Shampooing Beaphar Bubble Puppy 250 ml', price: 22.0, category: 'chien', store: 'Spacenet', url: ACC },
  { name: 'My Pet’s Carni Plus : croquettes volaille, chats adultes', price: null, note: 'Prix en magasin', category: 'chat', store: 'My Pet’s', url: 'https://mypetsofficiel.com/produit/les-croquettes-standards-pour-chats-adulte-a-la-volaille/' },
  { name: 'My Pet’s cat : croquettes premium poisson, chats stérilisés', price: null, note: 'Prix en magasin', category: 'chat', store: 'My Pet’s', url: 'https://mypetsofficiel.com/produit/les-croquettes-premium-pour-chats-sterilises-au-poisson/' },
  { name: 'My Pet’s : croquettes premium volaille, chiens adultes', price: null, note: 'Prix en magasin', category: 'chien', store: 'My Pet’s', url: 'https://mypetsofficiel.com/produit/les-croquettes-premium-pour-chiens-adultes-a-la-volaille/' },
  { name: 'My Pet’s : croquettes premium volaille, chiens juniors', price: null, note: 'Prix en magasin', category: 'chien', store: 'My Pet’s', url: 'https://mypetsofficiel.com/produit/les-croquettes-premium-pour-chiens-juniors-a-la-volaille/' },
  { name: 'My Cat : pâté super premium volaille', price: null, note: 'Prix en magasin', category: 'chat', store: 'My Pet’s', url: 'https://mypetsofficiel.com/produit/my-cat-pate-super-premium-a-la-volaille/' },
];
