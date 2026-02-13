"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TextAbout from '@/components/sections/about/TextAbout';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import ContactText from '@/components/sections/contact/ContactText';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { Coffee, Sparkles, Star, Heart, Flame } from "lucide-react";

export default function CafePage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="medium"
      sizing="mediumLarge"
      background="floatingGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="shadow"
      secondaryButtonStyle="layered"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Utopico"
          navItems={[
            { name: "Menu", id: "menu" },
            { name: "About", id: "about" },
            { name: "Story", id: "story" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Reserve Table",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Welcome to Utopico Cafe"
          description="Authentic Arabic cuisine meets specialty coffee craftsmanship. Discover flavors rooted in tradition, prepared with passion in every cup and plate."
          background={{ variant: "sparkles-gradient" }}
          tag="Culinary Heritage"
          tagIcon={Coffee}
          imageSrc="https://img.b2bpic.net/free-photo/aerial-view-cup-coffee-table_53876-63269.jpg?id=3469517"
          imageAlt="Utopico Cafe interior with warm ambiance"
          buttons={[
            { text: "Explore Menu", href: "#menu" },
            { text: "Reserve Now", href: "#contact" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          tag="Our Story"
          tagIcon={Sparkles}
          title="Rooted in tradition, elevated by passion. Utopico Cafe brings the warmth of Arabic hospitality and the precision of specialty coffee to every moment you spend with us."
          useInvertedBackground={false}
          buttons={[
            { text: "Learn Our Story", href: "#" }
          ]}
        />
      </div>

      <div id="menu" data-section="menu">
        <ProductCardOne
          title="Our Signature Menu"
          description="Handcrafted dishes and beverages that celebrate authentic Arabic flavors paired with exceptional specialty coffee."
          tag="Premium Selection"
          tagIcon={Star}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          products={[
            {
              id: "1",              name: "Signature Espresso Blend",              price: "$5.50",              imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-man-pouring-milk-into-cappuccino_181624-19406.jpg",              imageAlt: "Specialty espresso with latte art"
            },
            {
              id: "2",              name: "Shawarma Platter",              price: "$12.99",              imageSrc: "https://img.b2bpic.net/free-photo/delicious-hummus-plate-still-life-view_23-2149595634.jpg",              imageAlt: "Traditional Arabic shawarma platter"
            },
            {
              id: "3",              name: "Baklava & Coffee Pairing",              price: "$7.99",              imageSrc: "https://img.b2bpic.net/free-photo/chickpea-hummus-wooden-bowl-garnished-with-parsley-paprika-olive-oil-wooden-table_123827-22490.jpg",              imageAlt: "Freshly baked baklava with coffee"
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardFourteen
          title="Trusted by coffee lovers and food enthusiasts worldwide. Our commitment to quality and authenticity speaks through every number."
          tag="Our Impact"
          metrics={[
            {
              id: "1",              value: "15K+",              description: "Satisfied guests enjoy our authentic cuisine and specialty coffee every month"
            },
            {
              id: "2",              value: "100%",              description: "Sourced from ethical and sustainable origins for every ingredient we serve"
            },
            {
              id: "3",              value: "20",              description: "Years of craftsmanship blending traditional recipes with modern techniques"
            },
            {
              id: "4",              value: "8/10",              description: "Customer satisfaction rating across all our specialty beverages and dishes"
            }
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="Guest Stories"
          description="Hear from those who have experienced the authentic flavors and warm hospitality of Utopico Cafe"
          tag="Testimonials"
          tagIcon={Heart}
          textboxLayout="default"
          useInvertedBackground={true}
          testimonials={[
            {
              id: "1",              title: "A taste of home",              quote: "Utopico transported me back to my childhood in Damascus. The flavors are authentic, the coffee is exceptional, and the atmosphere feels like visiting family.",              name: "Layla Hassan",              role: "Food Blogger",              imageSrc: "https://img.b2bpic.net/free-photo/smiling-african-american-man-posing-library_74855-1619.jpg",              imageAlt: "Layla Hassan portrait"
            },
            {
              id: "2",              title: "Perfect coffee experience",              quote: "I've visited countless specialty coffee shops, but Utopico's precision and passion are unmatched. Every cup tells a story of quality.",              name: "Marcus Chen",              role: "Coffee Connoisseur",              imageSrc: "https://img.b2bpic.net/free-photo/happy-businessman-smiling-camera_1163-4660.jpg",              imageAlt: "Marcus Chen portrait"
            },
            {
              id: "3",              title: "My new favorite spot",              quote: "The combination of authentic Arabic food and world-class specialty coffee is genius. I bring all my friends here.",              name: "Sarah Williams",              role: "Lifestyle Writer",              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-young-businesswoman-smiling-camera_74855-3966.jpg",              imageAlt: "Sarah Williams portrait"
            },
            {
              id: "4",              title: "Incredible hospitality",              quote: "Beyond the amazing food and coffee, the warmth and hospitality at Utopico make every visit feel special and genuine.",              name: "Ahmed Al-Rashid",              role: "Restaurant Critic",              imageSrc: "https://img.b2bpic.net/free-photo/happy-ethnic-executive-woman-looking-camera_1098-20037.jpg",              imageAlt: "Ahmed Al-Rashid portrait"
            }
          ]}
        />
      </div>

      <div id="comparison" data-section="comparison">
        <FeatureCardSixteen
          title="Why Utopico Stands Apart"
          description="We don't just serve food and coffee—we deliver an experience rooted in authenticity and craftsmanship"
          tag="Our Difference"
          tagIcon={Flame}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          negativeCard={{
            items: [
              "Mass-produced ingredients",              "Inconsistent quality standards",              "Rushed preparation methods",              "Generic cafe experience",              "No cultural connection"
            ]
          }}
          positiveCard={{
            items: [
              "Hand-selected, premium ingredients",              "Rigorous quality control",              "Meticulous craftsmanship",              "Authentic cultural experience",              "Stories in every dish and cup"
            ]
          }}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to experience authentic Arabic flavors and specialty coffee? Visit us today or reserve your table for an unforgettable culinary journey."
          animationType="background-highlight"
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={true}
          buttons={[
            { text: "Visit Us", href: "#" },
            { text: "View Hours", href: "#" }
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="Utopico"
          leftLink={{
            text: "Privacy Policy",            href: "#"
          }}
          rightLink={{
            text: "Terms of Service",            href: "#"
          }}
        />
      </div>
    </ThemeProvider>
  );
}