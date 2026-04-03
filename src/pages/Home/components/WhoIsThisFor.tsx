const WhoIsThisFor = () => {
  return (
    <section className="py-16 bg-e6f6a5">
      <div className="container mx-auto px-4">
        <h2
          className="text-3xl md:text-4xl font-bold text-center mb-8"
          style={{ color: "#a61042" }}
        >
          Who Is REACH Elarin for?
        </h2>

        <p className="text-lg text-gray-700 text-center max-w-4xl mx-auto mb-12">
          REACH Elarin for Jewellery Design is built for teams and professionals who want to design faster, collaborate better, and present jewellery collections with high-impact 3D visuals.
        </p>

        <div className="max-w-5xl mx-auto space-y-10 text-gray-700 text-lg">

          {/* Design Studios */}
          <div>
            <h3 className="font-semibold text-primary mb-3">
              Jewellery design studios and independent designers
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Rapidly explore concepts, sculpt unique forms, and build cohesive collections with greater creative freedom.
              </li>
              <li>
                Present designs with high-quality visuals that improve client understanding and approvals.
              </li>
            </ul>
          </div>

          {/* Manufacturers */}
          <div>
            <h3 className="font-semibold text-primary mb-3">
              Jewellery manufacturers and casting houses
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Work with production-ready 3D models that reduce rework and improve accuracy in printing and casting.
              </li>
              <li>
                Streamline the transition from design to manufacturing with better clarity and precision.
              </li>
            </ul>
          </div>

          {/* Retail & E-commerce */}
          <div>
            <h3 className="font-semibold text-primary mb-3">
              Retail and e-commerce jewellery brands
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Create photoreal renders and animations that reduce dependency on traditional photoshoots.
              </li>
              <li>
                Accelerate product launches with ready-to-use digital assets for campaigns and listings.
              </li>
            </ul>
          </div>

          {/* Custom Jewellery */}
          <div>
            <h3 className="font-semibold text-primary mb-3">
              Custom and bespoke jewellery businesses
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Co-create designs with clients in 3D, showing real-time iterations before production begins.
              </li>
              <li>
                Reduce costly revisions by finalizing approvals digitally.
              </li>
            </ul>
          </div>

          {/* CGI Studios */}
          <div>
            <h3 className="font-semibold text-primary mb-3">
              CGI and product visualization studios
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Deliver high-end jewellery renders, animations, and campaign visuals for brands.
              </li>
              <li>
                Expand creative capabilities with specialized jewellery workflows.
              </li>
            </ul>
          </div>

          {/* Education */}
          <div>
            <h3 className="font-semibold text-primary mb-3">
              Jewellery design schools and training centres
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Teach industry-relevant 3D modelling, rendering, and production workflows.
              </li>
              <li>
                Prepare students for real-world roles in modern jewellery design pipelines.
              </li>
            </ul>
          </div>

          {/* CAD Teams */}
          <div>
            <h3 className="font-semibold text-primary mb-3">
              CAD technicians and technical modellers
            </h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Combine REACH Elarin with traditional CAD tools for advanced detailing, sculpting, and rendering.
              </li>
              <li>
                Improve efficiency in handling complex geometries and intricate designs.
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhoIsThisFor;