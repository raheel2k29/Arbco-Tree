'use client';

import React, { useEffect } from 'react';
import Script from 'next/script';

interface DirectoryBadgesProps {
  variant?: 'footer' | 'page';
  className?: string;
}

export default function DirectoryBadges({ variant = 'footer', className = '' }: DirectoryBadgesProps) {
  useEffect(() => {
    // Re-initialize Word of Mouth widget if already loaded
    if (typeof window !== 'undefined' && (window as unknown as { WOMWidget?: { init?: () => void } }).WOMWidget?.init) {
      try {
        (window as unknown as { WOMWidget: { init: () => void } }).WOMWidget.init();
      } catch {
        // ignore
      }
    }
  }, []);

  if (variant === 'page') {
    return (
      <div className={`space-y-6 ${className}`}>
        <div className="border-b border-slate-100 pb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7cc043]/15 text-[#036829] text-xs font-bold uppercase tracking-wider mb-2">
            <span>🛡️</span> Verified Trade Credentials
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-heading">
            Official Directory Badges & Trust Accreditations
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Arbco Tree Services is independently listed, reviewed, and verified across Australia&apos;s premier business directories.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          {/* Badge 1: Purelocal */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 flex flex-col items-center justify-between text-center hover:border-[#7cc043]/50 hover:shadow-md transition-all group">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Purelocal Approved</span>
            <div className="h-28 flex items-center justify-center w-full">
              <a
                href="https://www.purelocal.com.au/arbco-tree-services"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform group-hover:scale-105"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://ik.imagekit.io/mqpttb8ig/tr:q-100/badge250.png"
                  alt="Arbco Tree Services - Customer Approved"
                  className="max-h-24 w-auto object-contain PLBADGE"
                  loading="lazy"
                />
              </a>
            </div>
            <a
              href="https://www.purelocal.com.au/arbco-tree-services"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#036829] hover:underline mt-3 inline-flex items-center gap-1"
            >
              View Purelocal Profile →
            </a>
          </div>

          {/* Badge 2: The Local List */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 flex flex-col items-center justify-between text-center hover:border-[#7cc043]/50 hover:shadow-md transition-all group">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">The Local List</span>
            <div className="h-28 flex items-center justify-center w-full">
              <a
                href="https://thelocallist.com.au/business/arbco-tree-services-townsville-qld-53f27b07-a630-445f-abbe-46ef9c0a5d9d?ref=badge"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform group-hover:scale-105"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://thelocallist.com.au/badge/light.svg"
                  alt="Listed on The Local List"
                  className="max-h-14 w-auto object-contain"
                  loading="lazy"
                />
              </a>
            </div>
            <a
              href="https://thelocallist.com.au/business/arbco-tree-services-townsville-qld-53f27b07-a630-445f-abbe-46ef9c0a5d9d?ref=badge"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#036829] hover:underline mt-3 inline-flex items-center gap-1"
            >
              View Local List Profile →
            </a>
          </div>

          {/* Badge 3: Word of Mouth */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 flex flex-col items-center justify-between text-center hover:border-[#7cc043]/50 hover:shadow-md transition-all group">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Word of Mouth</span>
            <div className="h-28 flex items-center justify-center w-full">
              <div
                className="wom-widget-v4 transition-transform group-hover:scale-105"
                data-business-id="2019103"
                data-type="badge-button"
                data-theme="light"
              >
                <a
                  href="https://www.wordofmouth.com.au/reviews/arbco-tree-services"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 bg-white text-slate-800 rounded-lg border border-slate-200 text-xs font-bold shadow-xs hover:border-[#7cc043] transition-colors"
                >
                  <span className="text-amber-500">★</span> Word of Mouth Verified
                </a>
              </div>
            </div>
            <a
              href="https://www.wordofmouth.com.au/reviews/arbco-tree-services"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#036829] hover:underline mt-3 inline-flex items-center gap-1"
            >
              Read WOMO Reviews →
            </a>
          </div>

          {/* Badge 4: Show Me Local */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 flex flex-col items-center justify-between text-center hover:border-[#7cc043]/50 hover:shadow-md transition-all group">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Show Me Local</span>
            <div className="h-28 flex items-center justify-center w-full">
              <a
                href="https://au.showmelocal.com/40387529-arbco-tree-services-townsville"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform group-hover:scale-105"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://www.showmelocal.com/showmelocal-member-40387529"
                  alt="Arbco Tree Services, Tree Service, Townsville, QLD"
                  className="max-h-20 w-auto object-contain"
                  loading="lazy"
                />
              </a>
            </div>
            <a
              href="https://au.showmelocal.com/40387529-arbco-tree-services-townsville"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#036829] hover:underline mt-3 inline-flex items-center gap-1"
            >
              View Member Profile →
            </a>
          </div>
        </div>

        {/* Word of Mouth Runtime Script */}
        <Script
          src="https://dmzpvnl0y410o.cloudfront.net/widgets_v4/2026-11-11/widget.js"
          data-api-base="https://www.wordofmouth.com.au"
          strategy="lazyOnload"
        />
      </div>
    );
  }

  // Default: Footer variant (dark background)
  return (
    <div className={`pt-12 mt-12 border-t border-emerald-950/80 ${className}`}>
      <div className="text-center max-w-2xl mx-auto mb-6">
        <span className="text-[#7cc043] text-[11px] font-extrabold tracking-widest uppercase font-heading block mb-1">
          Verified Australian Business Registers & Accreditations
        </span>
        <p className="text-xs text-slate-400">
          Arbco Tree Services is independently listed and customer-verified across Australia&apos;s leading local trade directories.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
        {/* Purelocal */}
        <div className="bg-white/95 rounded-xl px-4 py-2 shadow-sm border border-white/20 hover:border-[#7cc043] transition-all hover:scale-105 duration-200 flex items-center justify-center min-h-[58px]">
          <a
            href="https://www.purelocal.com.au/arbco-tree-services"
            target="_blank"
            rel="noopener noreferrer"
            title="Arbco Tree Services on Purelocal"
            className="flex items-center justify-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://ik.imagekit.io/mqpttb8ig/tr:q-100/badge250.png"
              alt="Arbco Tree Services - Customer Approved"
              className="h-10 sm:h-12 w-auto object-contain PLBADGE"
              loading="lazy"
            />
          </a>
        </div>

        {/* The Local List */}
        <div className="bg-white/95 rounded-xl px-4 py-2 shadow-sm border border-white/20 hover:border-[#7cc043] transition-all hover:scale-105 duration-200 flex items-center justify-center min-h-[58px]">
          <a
            href="https://thelocallist.com.au/business/arbco-tree-services-townsville-qld-53f27b07-a630-445f-abbe-46ef9c0a5d9d?ref=badge"
            target="_blank"
            rel="noopener noreferrer"
            title="Arbco Tree Services on The Local List"
            className="flex items-center justify-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://thelocallist.com.au/badge/light.svg"
              alt="Listed on The Local List"
              className="h-7 sm:h-8 w-auto object-contain"
              loading="lazy"
            />
          </a>
        </div>

        {/* Word of Mouth */}
        <div className="bg-white/95 rounded-xl px-4 py-2 shadow-sm border border-white/20 hover:border-[#7cc043] transition-all hover:scale-105 duration-200 flex items-center justify-center min-h-[58px]">
          <div
            className="wom-widget-v4 flex items-center justify-center"
            data-business-id="2019103"
            data-type="badge-button"
            data-theme="light"
          >
            <a
              href="https://www.wordofmouth.com.au/reviews/arbco-tree-services"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-800 text-xs font-bold hover:text-[#036829] transition-colors"
            >
              <span className="text-amber-500">★</span> Word of Mouth
            </a>
          </div>
        </div>

        {/* Show Me Local */}
        <div className="bg-white/95 rounded-xl px-4 py-2 shadow-sm border border-white/20 hover:border-[#7cc043] transition-all hover:scale-105 duration-200 flex items-center justify-center min-h-[58px]">
          <a
            href="https://au.showmelocal.com/40387529-arbco-tree-services-townsville"
            target="_blank"
            rel="noopener noreferrer"
            title="Arbco Tree Services on Show Me Local"
            className="flex items-center justify-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://www.showmelocal.com/showmelocal-member-40387529"
              alt="Arbco Tree Services,Tree Service,Townsville,QLD"
              className="h-8 sm:h-9 w-auto object-contain"
              loading="lazy"
            />
          </a>
        </div>
      </div>

      {/* Word of Mouth Runtime Script */}
      <Script
        src="https://dmzpvnl0y410o.cloudfront.net/widgets_v4/2026-11-11/widget.js"
        data-api-base="https://www.wordofmouth.com.au"
        strategy="lazyOnload"
      />
    </div>
  );
}
