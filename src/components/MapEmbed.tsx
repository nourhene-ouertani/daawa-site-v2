"use client";

import { useState } from "react";
import { MapPin, Navigation } from "lucide-react";

interface MapEmbedProps {
  venue: string;
  address: string;
  city: string;
  className?: string;
}

export default function MapEmbed({ venue, address, city, className = "" }: MapEmbedProps) {
  const [showMap, setShowMap] = useState(false);
  
  const fullAddress = `${venue}, ${address}, ${city}`;
  const encodedAddress = encodeURIComponent(fullAddress);
  
  // URL Google Maps pour l'iframe (mode embed)
  const mapEmbedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1000!2d10!3d36!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDAwJzAwLjAiTiAxMMKwMDAnMDAuMCJF!5e0!3m2!1sfr!2stn!4v1&q=${encodedAddress}`;
  
  // URL Google Maps pour ouvrir l'application
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;

  return (
    <div className={`rounded-[20px] overflow-hidden border border-gold/30 ${className}`}>
      {/* Header avec info lieu */}
      <div className="bg-gradient-to-r from-sea/10 to-sea-light/10 p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gold/20 flex items-center justify-center">
            <MapPin className="h-5 w-5 text-gold-deep" />
          </div>
          <div>
            <p className="text-sm font-medium text-text-dark">{venue}</p>
            <p className="text-xs text-text-light">{address}, {city}</p>
          </div>
        </div>
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full bg-gold-deep px-4 py-2 text-xs uppercase tracking-wider text-white transition hover:bg-bronze"
        >
          <Navigation className="h-3 w-3" />
          Itinéraire
        </a>
      </div>

      {/* Carte ou placeholder */}
      {showMap ? (
        <div className="relative h-64 w-full">
          <iframe
            src={mapEmbedUrl}
            className="h-full w-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`Carte ${venue}`}
          />
        </div>
      ) : (
        <button
          onClick={() => setShowMap(true)}
          className="flex h-48 w-full items-center justify-center bg-sand/50 transition hover:bg-sand"
        >
          <div className="text-center">
            <MapPin className="mx-auto h-12 w-12 text-gold/30" />
            <p className="mt-3 text-sm text-text-light">Cliquez pour afficher la carte</p>
          </div>
        </button>
      )}
    </div>
  );
}
