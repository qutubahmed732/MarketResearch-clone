import Overview from "./main/Overview"
import CustomNextSlider from "./main/Carousel/Carousel"
import ValueProposition from "./main/value-proposition/valueProposition"
import Publishers from "./main/Publishers/publishers"
import FeaturedReports from "./main/Featured-reports/Featured-reports"
import Reviews from "./main/Reviews/Review"

export default function Main() {

  return (
    <main className="max-w-355 mx-auto px-5 md:px-0 mt-5 mb-20">
      <Overview />
      <CustomNextSlider />
      <ValueProposition />
      <Publishers />
      <FeaturedReports />
      <Reviews />
    </main>
  )
}