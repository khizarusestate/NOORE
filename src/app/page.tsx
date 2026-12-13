const products = [
  { name: "The Mehr Edit", type: "Embroidered 3-Piece Suit", price: "PKR 8,950", image: "product-one", tag: "Bestseller" },
  { name: "Gulnaar", type: "Printed Lawn Ensemble", price: "PKR 6,450", image: "product-two", tag: "New arrival" },
  { name: "Noor-e-Sehar", type: "Embroidered Luxury Suit", price: "PKR 12,500", image: "product-three", tag: "Limited" },
  { name: "The Zareen Edit", type: "Everyday Pret", price: "PKR 5,850", image: "product-four", tag: "Just arrived" },
];

function Arrow() { return <span aria-hidden="true">↗</span>; }

export default function Home() {
  return <main>
    <div className="bg-[#f8f6f1] px-4 py-2 text-center text-[9px] tracking-[.2em] text-[#514a43] border-b border-[#d6bd8a]/50 sm:text-[10px]">A LITTLE MORE BEAUTY IN EVERY DAY · COMPLIMENTARY DELIVERY ON ORDERS ABOVE PKR 15,000</div>
    <header className="relative z-10 flex h-[76px] items-center justify-between border-b border-[#e9dfd3] bg-[#ffffff] px-5 md:px-12">
      <nav className="hidden items-center gap-8 text-[10px] tracking-[.17em] md:flex"><a href="#new">NEW ARRIVALS</a><a href="#collection">COLLECTIONS</a><a href="#story">OUR STORY</a></nav>
      <a href="#" className="absolute left-1/2 -translate-x-1/2 text-[29px] tracking-[.23em] text-[#292622] serif">NOORÉ</a>
      <div className="ml-auto flex items-center gap-5 text-[10px] tracking-[.13em]"><a className="hidden sm:block" href="#collection">SEARCH</a><a href="#collection">BAG (0)</a><button className="text-xl md:hidden" aria-label="Open menu">☰</button></div>
    </header>

    <section className="hero-image relative flex min-h-[590px] items-center px-7 py-20 text-[#292622] sm:min-h-[660px] sm:px-14 lg:px-24">
      <div className="max-w-[570px]"><p className="eyebrow mb-6 text-[#a88955]">THE ART OF EVERYDAY ELEGANCE</p><h1 className="serif text-[56px] leading-[.99] sm:text-[76px] lg:text-[88px]">Wear your<br/><em className="font-normal">own</em> kind of<br/>beautiful.</h1><p className="mt-7 max-w-[350px] text-sm leading-7 text-[#514a43]">A considered collection of timeless Pakistani fashion, made for the moments that become memories.</p><a href="#collection" className="mt-9 inline-flex items-center gap-5 border border-[#b89560] px-7 py-4 text-[10px] tracking-[.2em] transition hover:bg-[#d6bd8a] hover:text-[#292622]">DISCOVER THE COLLECTION <Arrow/></a></div>
      <div className="absolute bottom-8 right-8 hidden text-right sm:block"><p className="eyebrow text-[#514a43]/75">VOL. 01 — THE EDIT</p><p className="serif mt-2 text-xl italic">Made to be remembered.</p></div>
    </section>

    <section id="new" className="px-5 py-20 sm:px-10 lg:px-16 lg:py-28">
      <div className="mb-10 flex items-end justify-between"><div><p className="eyebrow mb-3 text-[#a88955]">A FRESH PERSPECTIVE</p><h2 className="serif text-4xl text-[#292622] sm:text-5xl">New, with love.</h2></div><a href="#collection" className="outline-link hidden text-[10px] tracking-[.15em] sm:block">VIEW ALL <Arrow/></a></div>
      <div id="collection" className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-6 lg:grid-cols-4">{products.map((p) => <article key={p.name} className="product-card group min-w-0"><div className="relative aspect-[3/4] overflow-hidden bg-[#f8f6f1]"><div className={`image-cover absolute inset-0 ${p.image}`}/><span className="absolute left-3 top-3 bg-[#ffffff]/90 px-2 py-2 text-[8px] tracking-[.13em] text-[#292622]">{p.tag.toUpperCase()}</span><button className="absolute bottom-3 left-3 right-3 bg-[#ffffff]/95 py-3 text-[9px] tracking-[.17em] opacity-100 transition sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">QUICK VIEW +</button></div><div className="pt-4"><h3 className="serif text-lg text-[#292622] sm:text-xl">{p.name}</h3><p className="mt-1 text-[10px] tracking-wide text-[#827b72]">{p.type}</p><p className="mt-3 text-[11px] tracking-wide">{p.price}</p></div></article>)}</div>
    </section>

    <section id="story" className="grid bg-[#f8f6f1] md:grid-cols-2"><div className="min-h-[360px] bg-[url(https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1200&q=85)] bg-cover bg-center md:min-h-[590px]"/><div className="flex flex-col justify-center px-8 py-16 sm:px-16 lg:px-24"><p className="eyebrow mb-5 text-[#a88955]">A NOTE FROM NOORÉ</p><h2 className="serif max-w-md text-4xl leading-tight text-[#292622] sm:text-5xl">Rooted in heritage.<br/><em className="font-normal">Made for today.</em></h2><p className="mt-7 max-w-md text-sm leading-7 text-[#655b55]">We believe getting dressed should feel like a quiet celebration. NOORÉ brings together the richness of Pakistani craft and a modern, effortless point of view — pieces to treasure, wear and return to.</p><a href="#footer" className="outline-link mt-9 w-fit text-[10px] tracking-[.17em] text-[#292622]">GET TO KNOW US <Arrow/></a></div></section>

    <section className="px-5 py-20 text-center sm:py-28"><p className="eyebrow text-[#a88955]">THE NOORÉ LETTER</p><h2 className="serif mt-4 text-4xl text-[#292622] sm:text-5xl">A little note of elegance.</h2><p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#827b72]">Be the first to know about new collections, thoughtful edits and things worth keeping.</p><form className="mx-auto mt-8 flex max-w-md border-b border-[#b89560]"><input aria-label="Email address" type="email" placeholder="Your email address" className="min-w-0 flex-1 bg-transparent px-2 py-4 text-sm outline-none placeholder:text-[#a59a90]"/><button type="button" className="px-3 text-[10px] tracking-[.16em] text-[#292622]">SUBSCRIBE ↗</button></form></section>

    <footer id="footer" className="bg-[#f8f6f1] px-6 py-12 text-[#292622] sm:px-12"><div className="grid gap-10 border-b border-[#d6bd8a]/50 pb-10 sm:grid-cols-3"><div><a href="#" className="serif text-3xl tracking-[.2em]">NOORÉ</a><p className="mt-4 max-w-xs text-xs leading-6 text-[#716960]">Elegance in every thread. Thoughtful Pakistani fashion for your every day and your most special moments.</p></div><div><p className="eyebrow mb-5 text-[#a88955]">EXPLORE</p><div className="flex flex-col gap-3 text-xs text-[#514a43]"><a href="#new">New arrivals</a><a href="#collection">Shop all</a><a href="#story">Our story</a></div></div><div><p className="eyebrow mb-5 text-[#a88955]">LET’S CONNECT</p><div className="flex flex-col gap-3 text-xs text-[#514a43]"><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://wa.me/" target="_blank" rel="noreferrer">WhatsApp ↗</a><a href="mailto:hello@noore.pk">hello@noore.pk</a></div></div></div><div className="flex flex-col justify-between gap-3 pt-6 text-[9px] tracking-[.12em] text-[#827b72] sm:flex-row"><span>© 2026 NOORÉ. ALL RIGHTS RESERVED.</span><span>MADE WITH INTENTION.</span></div></footer>
  </main>;
}
