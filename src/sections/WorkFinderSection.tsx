'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Folder, Pencil } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const sidebarItems = [
  { icon: 'favourite', label: 'Favourites', header: true },
  { icon: 'folder', label: 'Work projects', active: true },
];

const projects = [
  { name: 'Perf. Prediction', wip: false, link: 'https://drive.google.com/file/d/1FtUORq-b12h7FtWgMVSPIjFTTa1uNriJ/view' },
  { name: 'Time-on-Premise', wip: false, link: 'https://docs.google.com/presentation/d/1KHH3YvvjOJ2Cy3JicTncbi_4-YPJGZVi/edit?slide=id.p1#slide=id.p1' },
  { name: 'More coming', wip: true },
];

export default function WorkFinderSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.set(sectionRef.current!, { transformPerspective: 1000 });
      gsap.from(sectionRef.current!, {
        opacity: 0,
        y: 80,
        scale: 0.92,
        rotationX: 5,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current!,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-10 md:py-16 px-4">
      <div
        ref={sectionRef}
        className="max-w-[900px] mx-auto rounded-xl overflow-hidden shadow-lg"
        style={{
          boxShadow: '0 8px 30px rgba(42,37,34,0.12), 0 2px 8px rgba(42,37,34,0.06)',
        }}
      >
        {/* Window chrome */}
        <div
          className="flex items-center gap-2 px-4 h-9"
          style={{ backgroundColor: '#E8E4DE' }}
        >
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FF5F57' }} />
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FFBD2E' }} />
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#28C840' }} />
          </div>
          <span className="text-xs mx-auto pr-16" style={{ color: '#6B6560' }}>
            arshan&apos;s projects
          </span>
        </div>

        {/* Content */}
        <div className="flex" style={{ minHeight: '240px' }}>
          {/* Sidebar */}
          <div
            className="w-28 sm:w-44 flex-shrink-0 p-2 sm:p-3"
            style={{ backgroundColor: '#F0EBE3' }}
          >
            {sidebarItems.map((item, i) => (
              <div key={i} className="mb-1">
                {item.header ? (
                  <div className="px-2 py-1">
                    <span className="text-[10px] uppercase tracking-wider font-medium" style={{ color: '#A09A94' }}>
                      {item.label}
                    </span>
                  </div>
                ) : (
                  <div
                    className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-xs transition-colors ${
                      item.active ? 'text-white' : 'hover:bg-white/50'
                    }`}
                    style={{
                      backgroundColor: item.active ? '#3B82F6' : 'transparent',
                      color: item.active ? 'white' : '#2A2522',
                    }}
                  >
                    {item.icon === 'folder' && <Folder className="w-3.5 h-3.5" />}
                    {item.icon === 'pencil' && <Pencil className="w-3.5 h-3.5" />}
                    <span>{item.label}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Main area */}
          <div
            className="flex-1 p-6"
            style={{ backgroundColor: '#FDFBF7' }}
          >
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 md:gap-6">
              {projects.map((project, i) => {
                const Wrapper = project.link ? 'a' : 'div';
                const wrapperProps = project.link
                  ? { href: project.link, target: '_blank', rel: 'noopener noreferrer' }
                  : {};

                return (
                  <Wrapper
                    key={i}
                    {...wrapperProps}
                    className={`flex flex-col items-center gap-2 group transition-transform duration-200 hover:scale-105 ${
                      project.link ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                  <div className="relative">
                    {/* macOS folder SVG */}
                    <svg width="40" height="33" viewBox="0 0 72 58" className="transition-filter duration-200">
                      <defs>
                        <linearGradient id={`folderGrad${i}`} x1="0" y1="0" x2="0" y2="58">
                          <stop offset="0%" stopColor="#93D8FF" />
                          <stop offset="100%" stopColor="#5BBCFF" />
                        </linearGradient>
                        <filter id={`folderShadow${i}`}>
                          <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.15" />
                        </filter>
                      </defs>
                      <path
                        d="M8 8C8 3.58 11.58 0 16 0H28L36 8H60C64.42 8 68 11.58 68 16V50C68 54.42 64.42 58 60 58H8C3.58 58 0 54.42 0 50V16C0 11.58 3.58 8 8 8Z"
                        fill={`url(#folderGrad${i})`}
                        filter={`url(#folderShadow${i})`}
                      />
                      {/* Folder tab */}
                      <path
                        d="M8 8H28L36 0H16C11.58 0 8 3.58 8 8Z"
                        fill="#7DD3FC"
                      />
                    </svg>

                    {/* WIP badge */}
                    {project.wip && (
                      <div
                        className="absolute -top-1 -right-2 px-1.5 py-0.5 rounded text-[9px] font-bold"
                        style={{
                          backgroundColor: '#E8732E',
                          color: 'white',
                          boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                        }}
                      >
                        Wip
                      </div>
                    )}
                  </div>
                  <span className="text-xs font-medium" style={{ color: '#2A2522' }}>
                    {project.name}
                  </span>
                  </Wrapper>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
