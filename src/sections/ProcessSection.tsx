'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const notes = [
  {
    title: 'Data Collection\n& EDA.',
    body: 'Clean **datasets**, **feature engineering**, and **exploratory analysis** to extract insights.',
    bg: '#F5E0D8',
    titleColor: '#8B6B5F',
    rotation: -2,
    animationClass: 'animate-note-float-1',
    image: '/assets/eda_plot.webp',
  },
  {
    title: 'Model Building\n& Training.',
    body: '**Scikit-Learn**, **TensorFlow** & **PyTorch** for supervised & unsupervised learning pipelines.',
    bg: '#E8F0E0',
    titleColor: '#6B8B5F',
    rotation: 1,
    animationClass: 'animate-note-float-2',
    image: '/assets/model_train.webp',
  },
  {
    title: 'Evaluation\n& Optimization.',
    body: 'Model **performance metrics**, **hyperparameter tuning**, and **bias analysis**.',
    bg: '#E0E8F5',
    titleColor: '#5F7B8B',
    rotation: -1,
    animationClass: 'animate-note-float-3',
    image: '/assets/model_eval.webp',
  },
  {
    title: 'Deployment\n& Documentation.',
    body: '**Flask dashboards**, **Streamlit** apps and structured **end-to-end documentation**.',
    bg: '#F5F0D0',
    titleColor: '#8B825F',
    rotation: 2,
    animationClass: 'animate-note-float-4',
    image: '/assets/deployment.webp',
  },
];

function parseBoldText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} style={{ color: '#2A2522' }}>{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const notesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      notesRef.current.forEach((note, i) => {
        if (!note) return;
        gsap.from(note, {
          opacity: 0,
          y: 40,
          rotation: 0,
          duration: 0.6,
          ease: 'power2.out',
          delay: i * 0.15,
          scrollTrigger: {
            trigger: sectionRef.current!,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-10 md:py-16 px-4">
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {notes.map((note, i) => (
          <div
            key={i}
            ref={(el) => { notesRef.current[i] = el; }}
            className={`relative rounded-lg p-4 md:p-5 pb-5 md:pb-6 note-curl ${note.animationClass} flex flex-col justify-between`}
            style={{
              backgroundColor: note.bg,
              transform: `rotate(${note.rotation}deg)`,
              boxShadow: '0 8px 24px rgba(42,37,34,0.08), 0 2px 6px rgba(42,37,34,0.04)',
            }}
          >
            <div>
              {/* Polaroid-style photo taped onto the sticky note */}
              <div className="relative w-full h-32 mb-4 bg-white p-2 shadow-sm rounded-xs transform -rotate-1 border border-black/5">
                {/* Translucent tape holding the photo */}
                <div
                  className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-4 z-10 opacity-60"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.45)',
                    backdropFilter: 'blur(1px)',
                    transform: 'rotate(1deg)',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                    borderLeft: '1px dashed rgba(0,0,0,0.1)',
                    borderRight: '1px dashed rgba(0,0,0,0.1)',
                  }}
                />
                <img
                  src={note.image}
                  alt={note.title.replace('\n', ' ')}
                  className="w-full h-full object-cover rounded-xs"
                />
              </div>

              <h3
                className="text-sm font-bold mb-2.5 leading-tight whitespace-pre-line"
                style={{ color: note.titleColor }}
              >
                {note.title}
              </h3>
            </div>

            <p className="text-xs leading-relaxed" style={{ color: '#6B6560' }}>
              {parseBoldText(note.body)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
