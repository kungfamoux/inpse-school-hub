import { Card, CardContent } from "@/components/ui/card";
import computerClass from "@/assets/computer-class.jpg";
import library from "@/assets/library.jpg";
import clinic from "@/assets/clinic.jpg";

const FacilitiesSection = () => {
  const facilities = [
    {
      image: computerClass,
      title: "Technology",
      subtitle: "Computer Class",
      description: "Modern computer labs with latest technology for hands-on digital learning",
    },
    {
      image: library,
      title: "Extra Studies",
      subtitle: "Library",
      description: "Well-stocked library with extensive collection of books and study materials",
    },
    {
      image: clinic,
      title: "Health",
      subtitle: "Clinic Facility",
      description: "On-site medical facility ensuring student health and wellbeing",
    },
  ];

  return (
    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
          Our Facilities
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {facilities.map((facility, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-large transition-smooth">
              <div className="h-48 overflow-hidden">
                <img 
                  src={facility.image} 
                  alt={facility.title}
                  className="w-full h-full object-cover hover:scale-110 transition-smooth"
                />
              </div>
              <CardContent className="p-6">
                <div className="text-sm font-semibold text-accent mb-1">
                  {facility.title}
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">
                  {facility.subtitle}
                </h3>
                <p className="text-muted-foreground">
                  {facility.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;
