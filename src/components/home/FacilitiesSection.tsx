import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import computerClass from "@/assets/computer.jpeg";
import library from "@/assets/library.jpeg";
import clinic from "@/assets/clinic.jpeg";
import styles from './FacilitiesSection.module.css';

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
    <section className={styles.facilitiesSection}>
      <div className={styles.patternOverlay} />
      
      <div className={styles.container}>
        <div className={`${styles.header} ${styles.animateIn}`}>
          <span className={styles.badge}>
            Our Facilities
          </span>
          <h2 className={styles.title}>
            World-Class Learning Environment
          </h2>
          <p className={styles.subtitle}>
            We provide state-of-the-art facilities to nurture young minds and support their educational journey.
          </p>
        </div>
        
        <div className={`${styles.grid} ${styles.staggerChildren}`}>
          {facilities.map((facility, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.imageContainer}>
                <img 
                  src={facility.image} 
                  alt={facility.title}
                  className={styles.image}
                  loading="lazy"
                />
                <div className={styles.imageOverlay}>
                  <Button 
                    variant="outline" 
                    className={styles.viewGalleryButton}
                  >
                    View Gallery
                    <ArrowRight className={styles.buttonIcon} />
                  </Button>
                </div>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.cardBadge}>
                  {facility.title}
                </div>
                <h3 className={styles.cardTitle}>
                  {facility.subtitle}
                </h3>
                <p className={styles.cardDescription}>
                  {facility.description}
                </p>
                <div className={styles.cardFooter}>
                  <Button variant="link" className={styles.learnMoreButton}>
                    Learn more
                    <ArrowRight className={styles.learnMoreIcon} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.viewAllButton}>
          <Button size="lg">
            View All Facilities
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;
