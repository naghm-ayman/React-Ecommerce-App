import HeroSlider from "../Components/HeroSlider";
import SectionSlider from "../Components/SectionSlider";
import Container from "../Ui/Container";
import MotionEffect from "../Ui/MotionEffect";

export default function Home() {
  return (
    <MotionEffect>
      <Container>
        <HeroSlider />
        <SectionSlider category="groceries" />
        <SectionSlider category="furniture" />
        <SectionSlider category="mobile-accessories" />
        <SectionSlider category="womens-bags" />
        <SectionSlider category="laptops" />
        <SectionSlider category="skin-care" />
      </Container>
    </MotionEffect>
  )
}
/* [
  "beauty",
  "fragrances",
  "furniture",
  "groceries",
  "home-decoration",
  "kitchen-accessories",
  "laptops",
  "mens-shirts",
  "mens-shoes",
  "mens-watches",
  "mobile-accessories",
  "motorcycle",
  "skin-care",
  "smartphones",
  "sports-accessories",
  "sunglasses",
  "tablets",
  "tops",
  "vehicle",
  "womens-bags",
  "womens-dresses",
  "womens-jewellery",
  "womens-shoes",
  "womens-watches"
] */