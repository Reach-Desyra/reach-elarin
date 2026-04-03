import { Sparkles, Box, Repeat, Image, CheckCircle, TrendingUp } from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: Sparkles,
      title: "Creative Freedom for Distinctive Designs",
      description:
        "Design intricate, organic, and high-end jewellery forms that go beyond traditional CAD limitations, helping create a unique and recognizable brand identity."
    },
    {
      icon: Box,
      title: "Production-Ready 3D Models",
      description:
        "Build clean, accurate models with proper dimensions, tolerances, and wall thickness, ensuring smooth 3D printing, casting, and manufacturing."
    },
    {
      icon: Repeat,
      title: "Non-Destructive and Scalable Workflows",
      description:
        "Use modifiers and procedural setups to create multiple design variations and collections without rebuilding models from scratch."
    },
    {
      icon: Image,
      title: "High-Impact Visuals for Marketing",
      description:
        "Create photoreal renders and animations with realistic metals and gemstones for catalogues, campaigns, and e-commerce."
    },
    {
      icon: CheckCircle,
      title: "Faster Approvals with Fewer Prototypes",
      description:
        "Present realistic 3D visuals early in the process, align expectations with clients, and reduce the need for multiple physical samples."
    },
    {
      icon: TrendingUp,
      title: "Seamless Integration Across Workflows",
      description:
        "Integrate easily with existing CAD tools and production pipelines, allowing teams to use the best tools at each stage without disruption."
    }
  ];

  return (
    <section className="py-16 bg-white text-primary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-3f4f17">
          Benefits of REACH Elarin
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Design, visualize, and deliver jewellery collections faster with a powerful 3D workflow built for modern jewellery businesses.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gray-100 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-e6f6a5 p-3 rounded-lg flex-shrink-0">
                  <benefit.icon className="w-8 h-8 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-adc168 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;