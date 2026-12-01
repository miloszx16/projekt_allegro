import { useEffect, useMemo, useState } from 'react'
import './App.css'

const products = [
  {
    id: 1,
    name: 'Słuchawki bezprzewodowe Studio Pro',
    category: 'Elektronika',
    price: 349.99,
    oldPrice: 429.99,
    rating: '4,9',
    reviews: 284,
    delivery: 'jutro',
    badge: 'Bestseller',
    image: 'photo-1505740420928-5e560c06d30e',
    description: 'Zanurz się w ulubionych dźwiękach. Aktywna redukcja szumów, wygodne nauszniki i bateria, która dotrzyma Ci kroku przez cały dzień.',
    specs: { 'Typ słuchawek': 'Nauszne, bezprzewodowe', Łączność: 'Bluetooth 5.3', 'Czas pracy': 'Do 40 godzin', 'Redukcja szumów': 'Aktywna (ANC)', Gwarancja: '24 miesiące' },
  },
  {
    id: 2,
    name: 'Zegarek sportowy Active 2',
    category: 'Elektronika',
    price: 229,
    oldPrice: null,
    rating: '4,8',
    reviews: 156,
    delivery: 'jutro',
    badge: 'Okazja',
    image: 'photo-1523275335684-37898b6baf30',
    description: 'Lekki zegarek sportowy, który motywuje do ruchu. Śledzi aktywność, sen i tętno, a do tego świetnie wygląda na co dzień.',
    specs: { Wyświetlacz: '1,4 cala, dotykowy', 'Czas pracy': 'Do 10 dni', Wodoodporność: '5 ATM', 'Funkcje sportowe': '120+ trybów', Gwarancja: '24 miesiące' },
  },
  {
    id: 3,
    name: 'Plecak miejski Everyday 20 l',
    category: 'Dom i ogród',
    price: 159.9,
    oldPrice: null,
    rating: '4,7',
    reviews: 92,
    delivery: 'śr. 4 gru.',
    badge: null,
    image: 'photo-1553062407-98eeb64c6a62',
    description: 'Przemyślany plecak na miasto i krótkie wyjazdy. Osobna kieszeń na laptop, wodoodporny materiał i wygodne, oddychające plecy.',
    specs: { Pojemność: '20 litrów', Materiał: 'Poliester z recyklingu', 'Laptop do': '15,6 cala', Wymiary: '45 × 30 × 16 cm', Gwarancja: '24 miesiące' },
  },
  {
    id: 4,
    name: 'Ekspres przelewowy Aroma Plus',
    category: 'Dom i ogród',
    price: 189,
    oldPrice: 249,
    rating: '4,8',
    reviews: 341,
    delivery: 'jutro',
    badge: 'Bestseller',
    image: 'photo-1495474472287-4d71bcdd2085',
    description: 'Zacznij dzień od naprawdę dobrej kawy. Prosty w obsłudze ekspres z programowalnym startem i dzbankiem termicznym.',
    specs: { Moc: '1000 W', Pojemność: '1,2 l (10 filiżanek)', 'Funkcje dodatkowe': 'Timer, podtrzymywanie ciepła', Filtr: 'Wielorazowy', Gwarancja: '24 miesiące' },
  },
  {
    id: 5,
    name: 'Butelka termiczna City 600 ml',
    category: 'Sport i podróże',
    price: 79.99,
    oldPrice: null,
    rating: '4,9',
    reviews: 517,
    delivery: 'jutro',
    badge: 'Hit ceny',
    image: 'photo-1602143407151-7111542de6e8',
    description: 'Ulubiony napój zawsze pod ręką. Stalowa butelka termiczna długo utrzymuje temperaturę i nie przecieka w torbie.',
    specs: { Pojemność: '600 ml', Materiał: 'Stal nierdzewna 18/8', 'Ciepło utrzymuje': 'Do 12 godzin', 'Zimno utrzymuje': 'Do 24 godzin', BPA: 'Nie zawiera' },
  },
  {
    id: 6,
    name: 'Lampa stołowa Nord',
    category: 'Dom i ogród',
    price: 119,
    oldPrice: null,
    rating: '4,6',
    reviews: 73,
    delivery: 'śr. 4 gru.',
    badge: null,
    image: 'photo-1507473885765-e6ed057f782c',
    description: 'Minimalistyczna lampa, która wniesie do wnętrza ciepłe, przyjemne światło. Pasuje do sypialni, salonu i domowego biurka.',
    specs: { Wysokość: '42 cm', Materiał: 'Metal i drewno', 'Rodzaj gwintu': 'E27', 'Źródło światła': 'W zestawie', 'Długość przewodu': '1,5 m' },
  },
  {
    id: 7,
    name: 'Aparat natychmiastowy Mini',
    category: 'Elektronika',
    price: 299,
    oldPrice: 359,
    rating: '4,8',
    reviews: 208,
    delivery: 'jutro',
    badge: 'Okazja',
    image: 'photo-1516035069371-29a1b244cc32',
    description: 'Łap chwile i zamieniaj je w zdjęcia, które możesz od razu podarować. Intuicyjna obsługa i kompaktowy format na każdą okazję.',
    specs: { Format: 'Zdjęcia 62 × 46 mm', Obiektyw: '60 mm, f/12.7', 'Czas wywołania': 'Około 90 sekund', Zasilanie: '2 × AA', Gwarancja: '24 miesiące' },
  },
  {
    id: 8,
    name: 'Mata do jogi Balance 6 mm',
    category: 'Sport i podróże',
    price: 89,
    oldPrice: null,
    rating: '4,7',
    reviews: 129,
    delivery: 'śr. 4 gru.',
    badge: null,
    image: 'photo-1592432678016-e910b452f9a2',
    description: 'Stabilne podparcie i komfort w każdej pozycji. Lekka mata o antypoślizgowej fakturze sprawdzi się w domu i na zajęciach.',
    specs: { Wymiary: '183 × 61 cm', Grubość: '6 mm', Materiał: 'TPE', Waga: '850 g', 'W zestawie': 'Pasek do przenoszenia' },
  },
]

const categories = ['Wszystkie', 'Elektronika', 'Dom i ogród', 'Sport i podróże']
const imageUrl = (id, width = 640) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
const formatPrice = (price) => price.toLocaleString('pl-PL', { style: 'currency', currency: 'PLN' })

function Icon({ name, size = 20 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    cart: <><path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 8H6" /><circle cx="10" cy="21" r="1" /><circle cx="18" cy="21" r="1" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    minus: <path d="M5 12h14" />,
    arrow: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
    check: <path d="m5 12 4 4L19 6" />,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function App() {
  const [category, setCategory] = useState('Wszystkie')
  const [sort, setSort] = useState('popular')
  const [query, setQuery] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('market-cart') || '{}')
    } catch {
      return {}
    }
  })

  useEffect(() => {
    localStorage.setItem('market-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setSelectedProduct(null)
        setIsCartOpen(false)
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesCategory = category === 'Wszystkie' || product.category === category
      const matchesQuery = product.name.toLowerCase().includes(query.trim().toLowerCase())
      return matchesCategory && matchesQuery
    })
    if (sort === 'price-asc') return filtered.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return filtered.sort((a, b) => b.price - a.price)
    return filtered
  }, [category, query, sort])

  const cartItems = products.filter((product) => cart[product.id])
  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0)
  const cartTotal = cartItems.reduce((total, product) => total + product.price * cart[product.id], 0)

  const addToCart = (product) => setCart((current) => ({ ...current, [product.id]: (current[product.id] || 0) + 1 }))
  const changeQuantity = (productId, amount) => setCart((current) => {
    const quantity = (current[productId] || 0) + amount
    if (quantity <= 0) {
      const next = { ...current }
      delete next[productId]
      return next
    }
    return { ...current, [productId]: quantity }
  })

  return (
    <div className="storefront">
      <div className="topline"><span>Zakupy online w dobrych cenach</span><span>Bezpieczne zakupy · Łatwe zwroty</span><span>Centrum pomocy</span></div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Allegro — strona główna">allegro</a>
        <label className="search-box">
          <Icon name="search" size={21} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Czego szukasz?" aria-label="Szukaj produktów" />
          <button type="button" className="search-submit">Szukaj</button>
        </label>
        <div className="header-actions">
          <button type="button" className="text-action" aria-label="Moje Allegro"><span>Moje Allegro</span></button>
          <button type="button" className="text-action" aria-label="Ulubione"><Icon name="heart" /><span>Ulubione</span></button>
          <button type="button" className="text-action cart-action" onClick={() => setIsCartOpen(true)} aria-label={`Koszyk, ${cartCount} produktów`}><span className="cart-icon"><Icon name="cart" />{cartCount > 0 && <span className="cart-badge">{cartCount}</span>}</span><span>Koszyk</span></button>
        </div>
      </header>

      <nav className="category-nav" aria-label="Kategorie produktów">
        {categories.slice(1).map((item) => <button key={item} type="button" className={category === item ? 'nav-category active' : 'nav-category'} onClick={() => setCategory(category === item ? 'Wszystkie' : item)}>{item}</button>)}
        <span className="nav-note">Darmowa dostawa od 99 zł</span>
      </nav>

      <main id="home">
        <section className="hero-banner">
          <div className="hero-copy"><span className="eyebrow">OFERTY DLA CIEBIE</span><h1>Znajdź to, czego szukasz</h1><p>Sprawdź produkty w dobrych cenach.</p><a className="hero-cta" href="#produkty">Zobacz oferty <Icon name="arrow" size={17} /></a></div>
        </section>

        <section className="products-section" id="produkty">
          <div className="section-heading"><div><span className="eyebrow">POLECANE PRODUKTY</span><h2>Oferty dla Ciebie</h2></div><label className="sort-control"><span>Sortuj:</span><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sortuj produkty"><option value="popular">Polecane</option><option value="price-asc">Cena: od najniższej</option><option value="price-desc">Cena: od najwyższej</option></select></label></div>
          <div className="catalog-tools"><div className="category-chips" aria-label="Filtruj kategorię">{categories.map((item) => <button type="button" key={item} className={category === item ? 'category-chip selected' : 'category-chip'} onClick={() => setCategory(item)}>{item}</button>)}</div><span className="results-count">{visibleProducts.length} {visibleProducts.length === 1 ? 'produkt' : 'produktów'}</span></div>
          {visibleProducts.length > 0 ? <div className="product-grid">{visibleProducts.map((product) => <article className="product-card" key={product.id} onClick={() => setSelectedProduct(product)} onKeyDown={(event) => { if (event.key === 'Enter') setSelectedProduct(product) }} role="button" tabIndex={0} aria-label={`Zobacz produkt: ${product.name}`}>
            <div className="product-image-wrap"><img src={imageUrl(product.image)} alt={product.name} loading="lazy" />{product.badge && <span className={`product-badge ${product.badge === 'Okazja' ? 'sale' : ''}`}>{product.badge}</span>}<button type="button" className="favorite-button" aria-label="Dodaj do ulubionych" onClick={(event) => event.stopPropagation()}><Icon name="heart" size={18} /></button></div>
            <div className="product-info"><span className="product-category">{product.category}</span><h3>{product.name}</h3><div className="rating"><span>★</span> {product.rating} <small>({product.reviews})</small></div><div className="product-price">{formatPrice(product.price)}{product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}</div><div className="delivery"><span className="delivery-dot" /> Dostawa {product.delivery}</div><button type="button" className="add-button" onClick={(event) => { event.stopPropagation(); addToCart(product) }}>Dodaj do koszyka <Icon name="plus" size={17} /></button></div>
          </article>)}</div> : <div className="empty-results"><span>Nie znaleźliśmy takich produktów.</span><button type="button" onClick={() => { setQuery(''); setCategory('Wszystkie') }}>Wyczyść filtry</button></div>}
        </section>
      </main>
      <footer className="site-footer"><a className="brand" href="#home">allegro</a><span>Zakupy online</span><small>© 2026 Allegro</small></footer>

      {selectedProduct && <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null) }}><section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button type="button" className="icon-button modal-close" onClick={() => setSelectedProduct(null)} aria-label="Zamknij"><Icon name="close" /></button><div className="modal-image"><img src={imageUrl(selectedProduct.image, 900)} alt={selectedProduct.name} /></div><div className="modal-content"><span className="product-category">{selectedProduct.category}</span><h2 id="modal-title">{selectedProduct.name}</h2><div className="rating"><span>★</span> {selectedProduct.rating} <small>({selectedProduct.reviews} opinii)</small></div><p className="modal-description">{selectedProduct.description}</p><div className="modal-price">{formatPrice(selectedProduct.price)}{selectedProduct.oldPrice && <del>{formatPrice(selectedProduct.oldPrice)}</del>}</div><p className="modal-delivery"><span className="delivery-dot" /> Dostawa {selectedProduct.delivery}</p><button type="button" className="modal-add" onClick={() => addToCart(selectedProduct)}>Dodaj do koszyka <Icon name="cart" size={19} /></button><div className="specifications"><h3>Specyfikacja</h3>{Object.entries(selectedProduct.specs).map(([label, value]) => <div className="spec-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></div></section></div>}

      {isCartOpen && <div className="overlay cart-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setIsCartOpen(false) }}><aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title"><div className="cart-header"><div><span className="eyebrow">TWOJE ZAKUPY</span><h2 id="cart-title">Koszyk <span>({cartCount})</span></h2></div><button type="button" className="icon-button" onClick={() => setIsCartOpen(false)} aria-label="Zamknij koszyk"><Icon name="close" /></button></div>{cartItems.length ? <><div className="cart-items">{cartItems.map((product) => <div className="cart-item" key={product.id}><img src={imageUrl(product.image, 180)} alt="" /><div className="cart-item-info"><strong>{product.name}</strong><span>{formatPrice(product.price)}</span><div className="quantity-control"><button type="button" onClick={() => changeQuantity(product.id, -1)} aria-label="Zmniejsz ilość"><Icon name="minus" size={15} /></button><span>{cart[product.id]}</span><button type="button" onClick={() => changeQuantity(product.id, 1)} aria-label="Zwiększ ilość"><Icon name="plus" size={15} /></button></div></div><strong className="cart-line-total">{formatPrice(product.price * cart[product.id])}</strong></div>)}</div><div className="cart-summary"><p><span>Dostawa</span><strong>{cartTotal >= 99 ? 'Gratis' : '12,99 zł'}</strong></p><p className="total-row"><span>Razem</span><strong>{formatPrice(cartTotal + (cartTotal >= 99 ? 0 : 12.99))}</strong></p><button type="button" className="checkout-button" onClick={() => { setIsCartOpen(false); window.alert('Dziękujemy! To wersja demonstracyjna sklepu.') }}>Przejdź do dostawy <Icon name="arrow" size={18} /></button><small>Bezpieczne zakupy. Płatność online.</small></div></> : <div className="empty-cart"><span className="empty-cart-icon"><Icon name="cart" size={27} /></span><h3>Twój koszyk czeka na dobre wybory.</h3><p>Dodaj coś, co wpadło Ci w oko.</p><button type="button" className="checkout-button" onClick={() => setIsCartOpen(false)}>Wróć do zakupów</button></div>}</aside></div>}
    </div>
  )
}

export default App
