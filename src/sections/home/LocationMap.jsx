"use client";

import React, { useEffect, useRef } from "react";
import {
  MapPin,
  Navigation,
  ExternalLink,
  ArrowUpRight,
  Sparkles,
  Phone,
  Mail,
  Clock,
} from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap/animations";
import { useCms } from "../../context/CmsContext";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function LocationMap({ data = null }) {
  const { sections } = useCms();

  const locData = data && Object.keys(data).length > 0 ? data : sections?.location || {};

  const badge = locData.badge || "Location & Headquarters";
  const titleMain = locData.titleMain || "Where to";
  const titleItalic = locData.titleItalic || "Find Us";
  const description =
    locData.description ||
    "Saudagar Properties is strategically positioned in DLF Phase 2 Gurugram, offering seamless accessibility for private client consultations, portfolio reviews, and exclusive site viewings.";
  const officeName = locData.officeName || "Saudagar Properties Pvt. Ltd";
  const address =
    locData.address || "38, Akashneem Marg, DLF Phase 2, Sector 25, Gurugram, Haryana 122002";

  const gmapsUrl =
    locData.gmapsUrl ||
    "https://www.google.com/maps/place/Saudagar+Properties+Pvt.Ltd/@28.4847851,77.0842655,17z/data=!3m1!4b1!4m6!3m5!1s0x390d193a8eabbb6b:0x3d99d3fce74198d5!8m2!3d28.4847851!4d77.0842655!16s%2Fg%2F11f03pch1x";

  const embedUrl =
    locData.embedUrl ||
    "https://maps.google.com/maps?q=Saudagar+Properties+Pvt.Ltd,+Akashneem+Marg,+DLF+Phase+2,+Gurugram&t=&z=16&ie=UTF8&iwloc=&output=embed";

  const openMapsText = locData.openMapsText || "Open in Google Maps";
  const officeBadge = locData.officeBadge || "Headquarters";
  const directionsText = locData.directionsText || "Get Directions";

  // Contact & Operational metadata from DB
  const rawPhones = locData.phones || (locData.phone ? [locData.phone] : []);
  const phones =
    Array.isArray(rawPhones) && rawPhones.length > 0
      ? rawPhones
      : ["+91 97185 11207", "+91 98112 21207"];
  const email = locData.email || locData.emailAddress || "Saudagar.Properties@Yahoo.In";
  const hours = locData.hours || "";
  const landmark = locData.landmark || "";

  // Dynamic bottom local context tags from CMS
  const rawBottomContext =
    locData.bottomContext ?? locData.localContext ?? locData.localContextTags;
  const bottomContextItems = Array.isArray(rawBottomContext)
    ? rawBottomContext
    : typeof rawBottomContext === "string" && rawBottomContext.trim().length > 0
      ? rawBottomContext.split(",").map((s) => s.trim()).filter(Boolean)
      : ["Luxury Real Estate", "DLF Phase 2", "Gurugram", "Haryana"];

  // Dynamic card geo tags
  const rawCardGeo = locData.cardGeo ?? locData.cardGeoContext;
  const cardGeoItems = Array.isArray(rawCardGeo)
    ? rawCardGeo
    : typeof rawCardGeo === "string" && rawCardGeo.trim().length > 0
      ? rawCardGeo.split(",").map((s) => s.trim()).filter(Boolean)
      : ["DLF Phase 2", "Gurugram", "Haryana"];

  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const mapRef = useRef(null);
  const addressCardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      if (mapRef.current) {
        gsap.fromTo(
          mapRef.current,
          { opacity: 0, y: 25, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            delay: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: mapRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (event) => {
    if (window.matchMedia("(max-width: 767px)").matches) return;

    const card = mapRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -1.5;
    const rotateY = ((x - centerX) / centerX) * 1.5;

    gsap.to(card, {
      rotateX,
      rotateY,
      duration: 0.45,
      ease: "power2.out",
      transformPerspective: 1400,
      overwrite: true,
    });
  };

  const handleMouseLeave = () => {
    if (!mapRef.current) return;
    gsap.to(mapRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.65,
      ease: "power3.out",
    });
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="office-location-heading"
      className="relative w-full overflow-hidden border-t border-brand-navy/[0.08] bg-brand-cream text-brand-navy py-16 sm:py-20 lg:py-24"
    >
      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-brand-gold/[0.035] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 h-[450px] w-[450px] rounded-full bg-brand-navy/[0.02] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.018] [background-image:linear-gradient(to_right,var(--color-brand-navy)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-brand-navy)_1px,transparent_1px)] [background-size:100px_100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 md:px-12">
        {/* Header Section */}
        <div
          ref={headerRef}
          className="mb-9 flex flex-col gap-6 md:mb-11 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            {badge && (
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-gold/30 bg-white px-3.5 py-1.5 text-[8px] font-bold uppercase tracking-[0.23em] text-brand-gold shadow-sm">
                <Sparkles size={11} className="text-brand-gold" />
                <span>{badge}</span>
              </div>
            )}

            <h2
              id="office-location-heading"
              className="font-serif text-4xl font-normal leading-[1.05] tracking-[-0.04em] text-brand-navy sm:text-5xl lg:text-6xl"
            >
              {titleMain}
              {titleItalic && (
                <span className="ml-2 italic font-light text-brand-gold">{titleItalic}</span>
              )}
            </h2>

            {description && (
              <p className="mt-4 max-w-xl text-xs leading-6 text-brand-slate sm:text-sm">
                {description}
              </p>
            )}
          </div>

          <a
            href={gmapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${openMapsText} for ${officeName}`}
            className="group inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-full bg-brand-navy px-6 py-3.5 text-[8px] font-bold uppercase tracking-[0.18em] text-brand-ivory shadow-[0_12px_30px_rgba(23,33,61,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-brand-gold hover:text-brand-navy-deep md:self-end"
          >
            <span>{openMapsText}</span>
            <ExternalLink
              size={13}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Location Map Interactive Card */}
        <div className="[perspective:1400px]">
          <div
            ref={mapRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="group relative h-[460px] overflow-hidden rounded-[28px] border border-brand-navy/10 bg-white shadow-[0_25px_75px_rgba(23,33,61,0.08)] will-change-transform md:h-[520px]"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Google Map Embed */}
            <iframe
              title={`${officeName} location in DLF Phase 2, Gurugram`}
              src={embedUrl}
              className="absolute inset-0 h-full w-full border-0 grayscale-[0.08] contrast-[1.02] saturate-[0.85]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Gradient Scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy/25 via-transparent to-transparent"
            />

            {/* Floating Address Panel */}
            <div
              ref={addressCardRef}
              className="absolute bottom-5 left-5 right-5 z-10 max-w-md md:max-w-lg rounded-[22px] border border-white/80 bg-white/95 p-5 shadow-[0_20px_55px_rgba(23,33,61,0.12)] backdrop-blur-xl md:bottom-7 md:left-7 md:p-6"
              style={{ transform: "translateZ(35px)" }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  {officeBadge && (
                    <div className="mb-2 inline-flex items-center gap-2 text-brand-gold">
                      <MapPin size={14} aria-hidden="true" />
                      <span className="text-[8px] font-bold uppercase tracking-[0.2em]">
                        {officeBadge}
                      </span>
                    </div>
                  )}

                  <h3 className="font-serif text-xl font-normal leading-tight text-brand-navy sm:text-2xl">
                    {officeName}
                  </h3>
                </div>

                <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-gold/30 bg-brand-ivory text-brand-gold sm:flex">
                  <MapPin size={17} />
                </div>
              </div>

              {/* Physical Address */}
              <address className="mt-3 max-w-sm not-italic text-xs leading-relaxed text-brand-slate">
                <span>{address}</span>
              </address>

              {/* Landmark & Operating Hours */}
              {(landmark || hours) && (
                <div className="mt-2.5 flex flex-col gap-1 text-[11px] text-brand-slate">
                  {landmark && (
                    <div className="flex items-center gap-1.5 font-medium text-brand-gold-deep">
                      <span className="text-[10px]">✦</span>
                      <span>{landmark}</span>
                    </div>
                  )}
                  {hours && (
                    <div className="flex items-center gap-1.5 text-brand-slate">
                      <Clock size={11} className="shrink-0 text-brand-gold" />
                      <span>{hours}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Direct Telephone Numbers & Corporate Email */}
              {(phones?.length > 0 || email) && (
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-brand-navy/[0.08] pt-2.5 text-xs text-brand-slate">
                  {phones?.map((p, idx) => (
                    <a
                      key={idx}
                      href={`tel:${p.replace(/[^\d+]/g, "")}`}
                      className="inline-flex items-center gap-1.5 font-medium text-brand-navy transition-colors hover:text-brand-gold"
                    >
                      <Phone size={11} className="shrink-0 text-brand-gold" />
                      <span>{p}</span>
                    </a>
                  ))}
                  {email && (
                    <a
                      href={`mailto:${email}`}
                      className="inline-flex items-center gap-1.5 font-medium text-brand-navy transition-colors hover:text-brand-gold"
                    >
                      <Mail size={11} className="shrink-0 text-brand-gold" />
                      <span>{email}</span>
                    </a>
                  )}
                </div>
              )}

              {/* Card Footer: GEO Context & Directions Link */}
              <div className="mt-5 flex flex-col gap-4 border-t border-brand-navy/[0.08] pt-4 sm:flex-row sm:items-center sm:justify-between">
                {cardGeoItems.length > 0 && (
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    {cardGeoItems.map((item, index) => (
                      <React.Fragment key={index}>
                        {index > 0 && <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />}
                        <span className="text-xs font-bold uppercase tracking-[0.16em] text-black">
                          {item}
                        </span>
                      </React.Fragment>
                    ))}
                  </div>
                )}

                <a
                  href={gmapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${directionsText} to ${officeName}`}
                  className="group/directions inline-flex items-center gap-2 text-[8px] font-bold uppercase tracking-[0.16em] text-brand-gold transition-colors hover:text-brand-navy"
                >
                  <span>{directionsText}</span>
                  <Navigation
                    size={12}
                    className="transition-transform duration-300 group-hover/directions:translate-x-0.5"
                  />
                  <ArrowUpRight
                    size={11}
                    className="transition-transform duration-300 group-hover/directions:translate-x-0.5 group-hover/directions:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================
            BOTTOM LOCAL CONTEXT (Dynamic from CMS)
        =================================================== */}
        {bottomContextItems.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center">
            {bottomContextItems.map((item, index) => (
              <React.Fragment key={index}>
                {index > 0 && <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />}
                <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-black">
                  {item}
                </span>
              </React.Fragment>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
