import { Link } from "react-router-dom";

export const benefitPoints = [
  "Creative Freedom for Distinctive Jewellery Collections",
  "Production-Ready Models for Manufacturing",
  "Non-Destructive and Scalable Design Workflows",
  "High-Impact Visuals for Marketing and Sales",
  "Faster Client Approvals and Fewer Physical Prototypes",
  "Seamless Integration with Existing CAD Workflows",
  "Improved Collaboration Across Teams",
  "Build Strong In-House 3D Capabilities",
  
];

const BenefitLinks = () => {
  return (
    <section className="bg-white text-gray-800 py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Benefits of using <span className="text-adc168">REACH Elarin</span>
        </h2>

        <p className="text-center text-lg text-gray-600 max-w-3xl mx-auto mb-12">
          Best In Class 3D Software for Jewellery Design
        </p>


      <div className="space-y-6 max-w-5xl mx-auto">
         {benefitPoints.map((point, index) => (
      <div
          key={index}
          className="flex items-center justify-between bg-gray-100 p-6 rounded-xl shadow-sm hover:shadow-md transition"
         >
      <div className="flex items-center gap-4">
        <p className="text-gray-800 font-semibold text-lg md:text-xl">
          {point}
        </p>
      </div>

          <Link
             to={`/benefits/detail/${index + 1}`}
             className="text-primary font-medium hover:underline whitespace-nowrap">
                Read more →
          </Link>
         </div>
        ))}
      </div>
      
      </div>
    </section>
  );
};

export default BenefitLinks;
