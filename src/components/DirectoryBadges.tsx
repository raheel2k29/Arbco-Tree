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
    if (typeof window !== 'undefined' && (window as unknown as { WOMWidgetV4?: { init?: () => void } }).WOMWidgetV4?.init) {
      try {
        (window as unknown as { WOMWidgetV4: { init: () => void } }).WOMWidgetV4.init();
      } catch {
        // ignore
      }
    }
  }, []);

  if (variant === 'page') {
    return (
      <div className={`space-y-6 ${className}`}>
        <style dangerouslySetInnerHTML={{ __html: `
          .wom-page-card .w4-bb {
            background: transparent !important;
            border: none !important;
            box-shadow: none !important;
            padding: 0 !important;
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            font-size: 13px !important;
            gap: 8px !important;
            white-space: nowrap !important;
          }
          .wom-page-card .w4-star {
            width: 16px !important;
            height: 16px !important;
          }
          .wom-page-card .w4-wom-icon {
            width: 22px !important;
            height: 22px !important;
          }
        `}} />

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
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 flex flex-col items-center justify-between text-center hover:border-[#7cc043]/50 hover:shadow-md transition-all group">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Purelocal Approved</span>
            <div className="h-24 flex items-center justify-center w-full">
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
                  className="h-20 w-auto object-contain PLBADGE drop-shadow-sm"
                  loading="lazy"
                />
              </a>
            </div>
            <a
              href="https://www.purelocal.com.au/arbco-tree-services"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#036829] hover:underline mt-4 inline-flex items-center gap-1 font-heading"
            >
              View Purelocal Profile →
            </a>
          </div>

          {/* Badge 2: The Local List */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 flex flex-col items-center justify-between text-center hover:border-[#7cc043]/50 hover:shadow-md transition-all group">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">The Local List</span>
            <div className="h-24 flex items-center justify-center w-full">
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
                  className="h-12 w-auto object-contain drop-shadow-sm"
                  loading="lazy"
                />
              </a>
            </div>
            <a
              href="https://thelocallist.com.au/business/arbco-tree-services-townsville-qld-53f27b07-a630-445f-abbe-46ef9c0a5d9d?ref=badge"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#036829] hover:underline mt-4 inline-flex items-center gap-1 font-heading"
            >
              View Local List Profile →
            </a>
          </div>

          {/* Badge 3: Word of Mouth */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 flex flex-col items-center justify-between text-center hover:border-[#7cc043]/50 hover:shadow-md transition-all group">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Word of Mouth</span>
            <div className="h-24 flex items-center justify-center w-full wom-page-card">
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
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-slate-800 rounded-xl border border-slate-200 text-xs font-bold shadow-xs hover:border-[#7cc043] transition-colors whitespace-nowrap"
                >
                  <span className="text-amber-500">★</span> Word of Mouth Verified
                </a>
              </div>
            </div>
            <a
              href="https://www.wordofmouth.com.au/reviews/arbco-tree-services"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#036829] hover:underline mt-4 inline-flex items-center gap-1 font-heading"
            >
              Read WOMO Reviews →
            </a>
          </div>

          {/* Badge 4: Show Me Local */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 flex flex-col items-center justify-between text-center hover:border-[#7cc043]/50 hover:shadow-md transition-all group">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Show Me Local</span>
            <div className="h-24 flex items-center justify-center w-full">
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
                  className="h-16 w-auto object-contain drop-shadow-sm"
                  loading="lazy"
                />
              </a>
            </div>
            <a
              href="https://au.showmelocal.com/40387529-arbco-tree-services-townsville"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#036829] hover:underline mt-4 inline-flex items-center gap-1 font-heading"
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

  // Refined Footer variant: balanced, zero-overlap flex row with matching 56px height
  return (
    <div className={`pt-10 mt-12 border-t border-emerald-950/80 ${className}`}>
      {/* Scoped CSS for Word of Mouth inside its dedicated card */}
      <style dangerouslySetInnerHTML={{ __html: `
        .wom-footer-card .w4-bb {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          padding: 0 !important;
          margin: 0 !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          font-size: 13px !important;
          gap: 8px !important;
          white-space: nowrap !important;
          cursor: pointer !important;
        }
        .wom-footer-card .w4-star {
          width: 15px !important;
          height: 15px !important;
          flex-shrink: 0 !important;
        }
        .wom-footer-card .w4-wom-icon {
          width: 20px !important;
          height: 20px !important;
          flex-shrink: 0 !important;
        }
        .wom-footer-card .w4-bb__label {
          font-size: 12px !important;
          font-weight: 800 !important;
        }
      `}} />

      {/* Unified Accreditation Trust Panel */}
      <div className="max-w-4xl mx-auto rounded-3xl bg-[#03150a]/80 border border-[#7cc043]/20 p-6 sm:p-8 backdrop-blur-md shadow-2xl">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7cc043]/15 text-[#7cc043] text-[10px] font-extrabold uppercase tracking-widest mb-2 border border-[#7cc043]/30">
            <span>🛡️</span> Verified Trade Credentials
          </div>
          <h4 className="text-white text-base sm:text-lg font-extrabold font-heading">
            Verified Australian Business Registers & Accreditations
          </h4>
          <p className="text-xs text-slate-400 mt-1 max-w-lg mx-auto leading-relaxed">
            Arbco Tree Services is independently listed, rated, and verified across Australia&apos;s leading local trade networks.
          </p>
        </div>

        {/* 4 Cards in Flex Row: Zero overlap, each card has its natural width and 56px height */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {/* Card 1: Purelocal */}
          <a
            href="https://www.purelocal.com.au/arbco-tree-services"
            target="_blank"
            rel="noopener noreferrer"
            title="Arbco Tree Services on Purelocal"
            className="h-[56px] px-4 bg-white hover:bg-slate-50 rounded-2xl shadow-sm border border-slate-200/60 flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-md shrink-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://ik.imagekit.io/mqpttb8ig/tr:q-100/badge250.png"
              alt="Arbco Tree Services - Purelocal Customer Approved"
              className="h-10 sm:h-11 w-auto object-contain PLBADGE drop-shadow-xs"
              loading="lazy"
            />
          </a>

          {/* Card 2: The Local List */}
          <a
            href="https://thelocallist.com.au/business/arbco-tree-services-townsville-qld-53f27b07-a630-445f-abbe-46ef9c0a5d9d?ref=badge"
            target="_blank"
            rel="noopener noreferrer"
            title="Arbco Tree Services on The Local List"
            className="h-[56px] px-4 bg-white hover:bg-slate-50 rounded-2xl shadow-sm border border-slate-200/60 flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-md shrink-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://thelocallist.com.au/badge/light.svg"
              alt="Listed on The Local List"
              className="h-7 sm:h-8 w-auto object-contain drop-shadow-xs"
              loading="lazy"
            />
          </a>

          {/* Card 3: Word of Mouth */}
          <div className="h-[56px] px-4 bg-white hover:bg-slate-50 rounded-2xl shadow-sm border border-slate-200/60 flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-md wom-footer-card shrink-0">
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
                className="inline-flex items-center justify-center gap-2 text-slate-800 text-xs font-bold whitespace-nowrap"
              >
                <span className="text-amber-500">★</span> Word of Mouth Verified
              </a>
            </div>
          </div>

          {/* Card 4: Show Me Local */}
          <a
            href="https://au.showmelocal.com/40387529-arbco-tree-services-townsville"
            target="_blank"
            rel="noopener noreferrer"
            title="Arbco Tree Services on Show Me Local"
            className="h-[56px] px-4 bg-white hover:bg-slate-50 rounded-2xl shadow-sm border border-slate-200/60 flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-md shrink-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://www.showmelocal.com/showmelocal-member-40387529"
              alt="Arbco Tree Services - Show Me Local Member"
              className="h-9 sm:h-10 w-auto object-contain drop-shadow-xs"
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
