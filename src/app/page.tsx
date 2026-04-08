"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Coffee } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeLargeTitles"
        background="noiseDiagonalGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Shop",
          id: "products",
        },
        {
          name: "Our Story",
          id: "about",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Roast & Bloom"
      button={{
        text: "Cart (0)",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "canvas-reveal",
      }}
      logoText="Roast & Bloom"
      description="Artisanal coffee, ethically sourced and roasted to perfection. Elevate your daily ritual with our premium small-batch beans."
      buttons={[
        {
          text: "Shop Beans",
          href: "#products",
        },
        {
          text: "Our Story",
          href: "#about",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/dark-cup-full-coffee-beans-marble_114579-60523.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Craft"
      title="Roasted with Passion"
      description="We partner directly with farmers to bring you the highest quality beans, roasted in small batches to preserve flavor profiles and freshness."
      subdescription="From soil to cup, we ensure every step honors the dedication of our producers and the passion of our brewers."
      icon={Coffee}
      imageSrc="http://img.b2bpic.net/free-photo/herbal-teas-relaxation-concept-collage_23-2149406951.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          name: "Ethiopian Yirgacheffe",
          price: "$22.00",
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-bean-package_23-2151965872.jpg",
        },
        {
          id: "2",
          name: "Colombian Dark Roast",
          price: "$19.00",
          imageSrc: "http://img.b2bpic.net/free-photo/gold-colored-coffee-bag-displayed-wooden-table-coffee-shop_23-2151965917.jpg",
        },
        {
          id: "3",
          name: "Espresso Blend",
          price: "$20.00",
          imageSrc: "http://img.b2bpic.net/free-photo/burlap-sack-with-coffee-beans_23-2148255034.jpg",
        },
        {
          id: "4",
          name: "Swiss Water Decaf",
          price: "$21.00",
          imageSrc: "http://img.b2bpic.net/free-photo/two-big-hermetic-packages-with-blank-labels-near-transparent-glass-with-raw-sampled-coffee-beans_346278-410.jpg",
        },
        {
          id: "5",
          name: "Kenyan Peaberry",
          price: "$24.00",
          imageSrc: "http://img.b2bpic.net/free-photo/roasted-coffee-beans-background-generative-ai_91128-2245.jpg",
        },
        {
          id: "6",
          name: "Cold Brew Concentrate",
          price: "$15.00",
          imageSrc: "http://img.b2bpic.net/free-photo/cookies-with-coffee-beans-placed-wooden-plate_1150-24169.jpg",
        },
      ]}
      title="Our Signature Roasts"
      description="Explore our curated selection of single-origin and premium blended beans."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "Incredible!",
          quote: "The Ethiopian roast has changed my mornings. Pure magic.",
          name: "Sarah Miller",
          role: "Architect",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-redhead-millennial-woman-holds-cup-coffee-has-good-mood-enjoys-lunch-break-expresses-positive-emotions-visits-best-cafe-takeaway-wears-casual-clothes_273609-46693.jpg",
        },
        {
          id: "2",
          title: "Top tier",
          quote: "Consistency is key and they deliver every single time.",
          name: "Marcus Chen",
          role: "Barista",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-asian-woman-apron-barista-giving-you-cup-coffee-working-cafe-serving-dr_1258-138287.jpg",
        },
        {
          id: "3",
          title: "Smooth",
          quote: "Best dark roast I've ever had. So smooth, never bitter.",
          name: "Elena Rodriguez",
          role: "Writer",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-cute-young-girl-posing_23-2148421623.jpg",
        },
        {
          id: "4",
          title: "Fast delivery",
          quote: "Fresh beans arriving on my doorstep is a game changer.",
          name: "David Kim",
          role: "Student",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-young-woman-sitting-coffee-shop_23-2150183771.jpg",
        },
        {
          id: "5",
          title: "New favorite",
          quote: "Their Peaberry is the highlight of my weekend brewing.",
          name: "Julia Smith",
          role: "Home Brewer",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-man-with-coffee-beans_23-2148551562.jpg",
        },
      ]}
      title="Loved by Coffee Enthusiasts"
      description="See why our beans are the highlight of so many morning rituals."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Drop Us A Line"
      description="Have questions about our beans or wholesale inquiries? We'd love to hear from you."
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
      ]}
      textarea={{
        name: "message",
        placeholder: "How can we help you today?",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/3d-rendering-cartoon-house_23-2150188303.jpg"
      mediaPosition="right"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/anime-coffee-shop-illustration_23-2151764669.jpg"
      logoText="Roast & Bloom"
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "All Beans",
              href: "#products",
            },
            {
              label: "Subscription",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Shipping Info",
              href: "#",
            },
            {
              label: "Wholesale",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Use",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
