import { getFeaturedProducts } from "../../lib/firestore/products/read_server";
import { getCollections } from "../../lib/firestore/collections/read_server";
import Header from "./components/Header";
import FeaturedProductSlider from "./components/Slider";
import Collections from "./components/Collections";
import Categories from "./components/Categories";
import { getCategories } from "../../lib/firestore/categories/read_server";
import ProductsGridView from "./components/Products";
import { getProducts } from "../../lib/firestore/products/read_server";
import CustomerReviews from "./components/CustomerReviews";
import Brands from "./components/Brands";
import { getBrands } from "../../lib/firestore/brands/read_server";
import Footer from "./components/Footer";
import ContactSection from "./components/ContactSection";

export default async function Home() {
  const [featuredProducts, collections, categories, products, brands] =
    await Promise.all([
      getFeaturedProducts(),
      getCollections(),
      getCategories(),
      getProducts(),
      getBrands(),
    ]);

  return (
    <main>
      <Header />
      <FeaturedProductSlider featuredProducts={featuredProducts} />
      <Collections collections={collections} />
      <Categories categories={categories} />
      <ProductsGridView products={products} />
      <CustomerReviews />
      <Brands brands={brands} />
      <ContactSection />
      <Footer />
    </main>
  );
}
