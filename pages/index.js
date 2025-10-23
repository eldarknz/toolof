import Hero from '@/components/hero/Hero';
import Categories from '@/components/categories/Categories';
import FeaturedMachines from '@/components/featured-machines/FeaturedMachines';
import Layout from '@/components/layout/Layout';

export default function Home() {
  return (
    <Layout>
      <Hero />
      <Categories />
      <FeaturedMachines />
    </Layout>
  );
}
