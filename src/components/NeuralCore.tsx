import React, { useState } from 'react';
import { Card } from '@/components/ui/card';

const aiTools = [
  { name: 'ChatGPT', benefit: 'Natural language AI assistant', logo: '🤖' },
  { name: 'Copilot', benefit: 'AI-powered code completion', logo: '⚡' },
  { name: 'Claude', benefit: 'Advanced reasoning AI', logo: '🧠' },
  { name: 'Cursor', benefit: 'AI code editor', logo: '✨' },
  { name: 'Replit', benefit: 'Cloud development platform', logo: '🚀' },
  { name: 'Vercel', benefit: 'Frontend deployment platform', logo: '▲' },
  { name: 'Supabase', benefit: 'Backend-as-a-Service', logo: '⚿' },
  { name: 'GitHub', benefit: 'Code repository hosting', logo: '🐙' },
];

interface TooltipProps {
  tool: typeof aiTools[0];
  visible: boolean;
}

const Tooltip: React.FC<TooltipProps> = ({ tool, visible }) => (
  <div 
    className={`absolute -top-12 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-120 ${
      visible ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
    }`}
  >
    <div className="bg-card/90 backdrop-blur-sm border border-accent-cyan/30 rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap">
      <div className="text-accent-cyan font-semibold">{tool.name}</div>
      <div className="text-card-foreground/80">{tool.benefit}</div>
    </div>
  </div>
);

interface AINodeProps {
  tool: typeof aiTools[0];
  style: React.CSSProperties;
  onHover: (hovering: boolean) => void;
}

const AINode: React.FC<AINodeProps> = ({ tool, style, onHover }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div
      className="absolute w-14 h-14 -ml-7 -mt-7"
      style={style}
      onMouseEnter={() => {
        setIsHovered(true);
        setShowTooltip(true);
        onHover(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowTooltip(false);
        onHover(false);
      }}
    >
      <Tooltip tool={tool} visible={showTooltip} />
      <div 
        className={`ai-node w-full h-full rounded-full flex items-center justify-center text-lg cursor-pointer relative ${
          isHovered ? 'animate-pulse' : ''
        }`}
      >
        {tool.logo}
      </div>
    </div>
  );
};

interface OrbitRingProps {
  radius: number;
  tools: typeof aiTools;
  className: string;
  onNodeHover: (hovering: boolean) => void;
}

const OrbitRing: React.FC<OrbitRingProps> = ({ radius, tools, className, onNodeHover }) => {
  return (
    <div 
      className={`orbit-ring absolute rounded-full ${className}`}
      style={{ 
        width: radius * 2, 
        height: radius * 2,
        left: '50%',
        top: '50%',
        marginLeft: -radius,
        marginTop: -radius
      }}
    >
      {tools.map((tool, index) => {
        const angle = (index / tools.length) * 2 * Math.PI;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        
        return (
          <AINode
            key={tool.name}
            tool={tool}
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
            }}
            onHover={onNodeHover}
          />
        );
      })}
    </div>
  );
};

export const NeuralCore: React.FC = () => {
  const [isNodeHovered, setIsNodeHovered] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mediaQuery.matches);
    
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const innerTools = aiTools.slice(0, 4);
  const outerTools = aiTools.slice(4);

  return (
    <div className="relative w-96 h-96 flex items-center justify-center">
      {/* Neural Core Center */}
      <div 
        className={`neural-core w-32 h-32 rounded-full flex items-center justify-center relative z-10 cursor-pointer ${
          reduceMotion ? '' : 'animate-neural-pulse'
        }`}
        onClick={() => {
          // Ripple effect could be added here
        }}
      >
        <div className="text-center">
          <div className="text-2xl mb-1">⚡</div>
          <div className="text-xs font-bold bg-black/30 rounded-full px-3 py-1">
            20k+ Builders
          </div>
        </div>
      </div>

      {/* Inner Orbit Ring */}
      <div className={`${isNodeHovered || reduceMotion ? '' : 'orbit-inner'}`}>
        <OrbitRing
          radius={100}
          tools={innerTools}
          className=""
          onNodeHover={setIsNodeHovered}
        />
      </div>

      {/* Outer Orbit Ring */}
      <div className={`${isNodeHovered || reduceMotion ? '' : 'orbit-outer'}`}>
        <OrbitRing
          radius={160}
          tools={outerTools}
          className=""
          onNodeHover={setIsNodeHovered}
        />
      </div>

      {/* Floating Particles */}
      {!reduceMotion && (
        <>
          <div className="absolute w-2 h-2 bg-accent-magenta/60 rounded-full animate-particle-float" 
               style={{ top: '20%', left: '15%', animationDelay: '0s' }} />
          <div className="absolute w-1 h-1 bg-accent-cyan/60 rounded-full animate-particle-float" 
               style={{ top: '80%', right: '20%', animationDelay: '1s' }} />
          <div className="absolute w-1.5 h-1.5 bg-accent-peach/60 rounded-full animate-particle-float" 
               style={{ bottom: '25%', left: '25%', animationDelay: '2s' }} />
        </>
      )}
    </div>
  );
};