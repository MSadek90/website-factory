import { ProductPageContent, productMetadata } from "@/lib/product-page";
import { getProducts } from "@/lib/products";

export const dynamicParams = false;
export const generateMetadata = productMetadata;
export const generateStaticParams = async () => (await getProducts()).map(({ slug }) => ({ slug }));

export default ProductPageContent;
