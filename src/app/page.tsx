import type { Metadata } from "next";
import Header from "@/components/editorial/Header";
import Hero from "@/components/editorial/Hero";
import ProblemSpeed from "@/components/editorial/ProblemSpeed";
import FourLayersScrollytelling from "@/components/editorial/FourLayersScrollytelling";
import LeadQualification from "@/components/editorial/LeadQualification";
import HowItWorksSticky from "@/components/editorial/HowItWorksSticky";
import DashboardAndOwnerMode from "@/components/editorial/DashboardAndOwnerMode";
import SecurityPrivacy from "@/components/editorial/SecurityPrivacy";
import PricingQuote from "@/components/editorial/PricingQuote";
import FaqSection from "@/components/editorial/FaqSection";
import FinalCta from "@/components/editorial/FinalCta";
import FooterLegal from "@/components/editorial/FooterLegal";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import { FAQS } from "@/lib/constants";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.rentoai.com.ar/",
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.rentoai.com.ar/#software",
      name: "RentoAI",
      operatingSystem: "WhatsApp Cloud API, Web",
      applicationCategory: "BusinessApplication",
      inLanguage: "es-AR",
      areaServed: {
        "@type": "Country",
        name: "Argentina",
      },
      description:
        "Asistente de inteligencia artificial y recepcionista digital 24/7 por WhatsApp para inmobiliarias en Argentina: calificación de prospectos en ARS/USD billete, tasaciones VIP, soporte DNU 70/2023, facturación CAE ante ARCA y Modo Dueño.",
      url: "https://www.rentoai.com.ar/",
      author: {
        "@type": "Organization",
        name: "BALUMTech",
        url: "https://balumtech.site",
      },
      offers: {
        "@type": "Offer",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: "https://www.rentoai.com.ar/#planes",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.rentoai.com.ar/#faq",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.rentoai.com.ar/#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: "https://www.rentoai.com.ar/",
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#06080B] text-slate-100 flex flex-col selection:bg-[#00B7D1]/25 selection:text-[#67E8F9]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      {/* 1. Header estilo Strata con logo oficial RentoAI y cápsula luminosa */}
      <Header />

      <main id="contenido-principal" className="flex-1">
        {/* 2. Hero + Grilla Bento 2x2 con núcleo 3D de 4 capas fijo a la derecha (00:00–00:04) */}
        <Hero />

        {/* 3. Mercado y Velocidad: Gráfico isométrico 3D escalonado + 4 KPIs apilados (00:05–00:08) */}
        <ProblemSpeed />

        {/* 4. Scrollytelling Sticky de 4 Capas Desplegadas del Cerebro RentoAI (00:09–00:18) */}
        <FourLayersScrollytelling />

        {/* 5. Simulador Interactivo de Teléfono WhatsApp + 6 Criterios Comerciales */}
        <LeadQualification />

        {/* 6. Cómo Funciona en 3 Pasos con Iluminación Radial Inferior (00:18–00:20) */}
        <HowItWorksSticky />

        {/* 7. Modo Dueño (/datos) y Patrimonio de Cartera Centralizada */}
        <DashboardAndOwnerMode />

        {/* 8. Bóveda de Seguridad y Ley 25.326 con Diagramas Vectoriales Luminosos (00:21–00:23) */}
        <SecurityPrivacy />

        {/* 9. Planes y Cotización */}
        <PricingQuote />

        {/* 10. Preguntas Frecuentes */}
        <FaqSection />

        {/* 11. Cierre Centrado con Objeto 3D Reensamblado de Fondo + Formulario Demo (00:24–00:26) */}
        <FinalCta />
      </main>

      {/* 12. Footer Legal con logos oficiales RentoAI y BALUMTech */}
      <FooterLegal />

      {/* Botón flotante accesible de WhatsApp */}
      <WhatsAppFloatingButton />
    </div>
  );
}
