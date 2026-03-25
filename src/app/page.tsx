"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="medium"
        background="aurora"
        cardStyle="glass-depth"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Flowers",
          id: "products",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Pink Panda"
      button={{
        text: "Order Now",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "radial-gradient",
      }}
      title="Pink Panda Flowers Studio"
      description="Exquisite Floral Designs for Every Occasion. Handcrafted with Love and Passion, delivering beauty to your doorstep."
      tag="Blooming Soon"
      buttons={[
        {
          text: "Shop Our Collections",
          href: "#products",
        },
        {
          text: "Create Custom Order",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-fresh-flowers-wooden-background-various-flowers-place-text-closeup_169016-4675.jpg"
      imageAlt="Luxurious flower arrangement in a studio with soft lighting"
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      tag="About Us"
      title="Our Story: Where Passion Blooms"
      buttons={[
        {
          text: "Learn More",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "bouquet-roses",
          name: "Timeless Romance Bouquet",
          price: "$75.00",
          imageSrc: "http://img.b2bpic.net/free-photo/successful-man-portrait_158595-3662.jpg?_wi=1",
          imageAlt: "Elegant bouquet of pink roses and white carnations",
        },
        {
          id: "mixed-arrangement",
          name: "Garden's Delight Arrangement",
          price: "$90.00",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-elegant-dress-standing-summer-field_1157-36982.jpg?_wi=1",
          imageAlt: "Colorful mixed flower arrangement with vibrant blooms",
        },
        {
          id: "succulent-garden",
          name: "Serene Succulent Garden",
          price: "$55.00",
          imageSrc: "http://img.b2bpic.net/free-photo/desk-arrangement-with-plant-monitor_23-2149155737.jpg?_wi=1",
          imageAlt: "Indoor succulent plant arrangement in a minimalist pot",
        },
        {
          id: "peony-dream",
          name: "Peony Dream Bouquet",
          price: "$120.00",
          imageSrc: "http://img.b2bpic.net/free-photo/successful-man-portrait_158595-3662.jpg?_wi=2",
          imageAlt: "Lush bouquet of pink peonies",
        },
        {
          id: "wildflower-mix",
          name: "Wildflower Charm Vase",
          price: "$65.00",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-elegant-dress-standing-summer-field_1157-36982.jpg?_wi=2",
          imageAlt: "Assortment of fresh wildflowers in a rustic vase",
        },
        {
          id: "tropical-paradise",
          name: "Tropical Paradise Box",
          price: "$110.00",
          imageSrc: "http://img.b2bpic.net/free-photo/desk-arrangement-with-plant-monitor_23-2149155737.jpg?_wi=2",
          imageAlt: "Exotic tropical flower arrangement in a gift box",
        },
      ]}
      title="Our Beautiful Collections"
      description="Discover our curated selection of bouquets, arrangements, and floral gifts. Each piece is designed to bring joy and beauty to any setting."
      tag="New Arrivals"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      negativeCard={{
        items: [
          "No Mass-Produced Arrangements",
          "No Stale or Imported Flowers",
          "No Impersonal Online Ordering",
          "No Hidden Fees or Delays",
        ],
      }}
      positiveCard={{
        items: [
          "Unique, Artistic Designs",
          "Finest, Freshest Blooms",
          "Personalized Consultations",
          "Timely, Reliable Delivery",
        ],
      }}
      title="Why Choose Pink Panda Flowers?"
      description="We go beyond expectations to deliver exceptional floral experiences tailored to your desires."
      tag="Our Promise"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-business-woman-posing-outdoors-suit_23-2148603024.jpg",
          imageAlt: "Sarah Johnson",
        },
        {
          id: "2",
          name: "Mark T.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-hispanic-man-smiling-confident-looking-side-park_839833-34334.jpg",
          imageAlt: "Mark Thompson",
        },
        {
          id: "3",
          name: "Emily R.",
          imageSrc: "http://img.b2bpic.net/free-photo/interested-lady-posing-with-smile-jocund-young-woman-expressing-happiness_197531-14036.jpg",
          imageAlt: "Emily Rodriguez",
        },
        {
          id: "4",
          name: "David K.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-businesswoman-her-40s-office-smiling-camera-joyfull-woman_482257-25805.jpg",
          imageAlt: "David Kim",
        },
        {
          id: "5",
          name: "Olivia M.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-stylish-brunette-woman-casual-outfit-black-hat-enjoing-vacation-european-city_273443-4662.jpg",
          imageAlt: "Olivia Miller",
        },
      ]}
      cardTitle="Hear From Our Happy Customers"
      cardTag="Rave Reviews"
      cardAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Let's Create Something Beautiful"
      description="Ready to order your dream bouquet or discuss event floral designs? Reach out to us directly. We're here to help bring your floral vision to life."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Your Phone Number (Optional)",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us about your floral needs...",
        rows: 5,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/female-florist-making-bouquet_23-2149127277.jpg"
      imageAlt="Interior of a charming flower studio with fresh bouquets"
      mediaAnimation="opacity"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Pink Panda"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
