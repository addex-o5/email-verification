import React, { useMemo, useState, useEffect, useRef } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { useAppContext } from '../../context/AppContext';

const SkillTree = () => {
  const { language } = useAppContext();
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 600, height: 400 });

  useEffect(() => {
    if (containerRef.current) {
      const resizeObserver = new ResizeObserver((entries) => {
        for (let entry of entries) {
          setDimensions({
            width: entry.contentRect.width,
            height: entry.contentRect.height,
          });
        }
      });

      resizeObserver.observe(containerRef.current);
      return () => resizeObserver.disconnect();
    }
  }, []);

  const data = useMemo(() => {
    const nodes = [
      { id: 'Root', label: 'Polyglot', val: 20, color: '#2dd4bf' },
      { id: 'JS', label: 'JavaScript', val: 15, color: language === 'javascript' ? '#facc15' : '#475569' },
      { id: 'PY', label: 'Python', val: 15, color: language === 'python' ? '#3b82f6' : '#475569' },
      { id: 'CPP', label: 'C++', val: 15, color: language === 'cpp' ? '#ef4444' : '#475569' },
      { id: 'RS', label: 'Rust', val: 15, color: language === 'rust' ? '#f97316' : '#475569' },
      { id: 'GO', label: 'Go', val: 15, color: language === 'go' ? '#06b6d4' : '#475569' },
      { id: 'V1', label: 'Variables', val: 10, color: '#94a3b8' },
      { id: 'V2', label: 'Control Flow', val: 10, color: '#94a3b8' },
      { id: 'V3', label: 'Functions', val: 10, color: '#94a3b8' },
    ];

    const links = [
      { source: 'Root', target: 'JS' },
      { source: 'Root', target: 'PY' },
      { source: 'Root', target: 'CPP' },
      { source: 'Root', target: 'RS' },
      { source: 'Root', target: 'GO' },
      { source: 'JS', target: 'V1' },
      { source: 'PY', target: 'V1' },
      { source: 'JS', target: 'V2' },
      { source: 'JS', target: 'V3' },
    ];

    return { nodes, links };
  }, [language]);

  return (
    <div ref={containerRef} className="w-full h-full min-h-[400px] bg-black/20 rounded-2xl overflow-hidden border border-white/10">
      <ForceGraph2D
        graphData={data}
        nodeLabel="label"
        nodeColor={node => node.color}
        linkColor={() => 'rgba(255, 255, 255, 0.1)'}
        backgroundColor="transparent"
        width={dimensions.width}
        height={dimensions.height}
        nodeRelSize={6}
        linkDirectionalParticles={2}
        linkDirectionalParticleSpeed={0.005}
        d3VelocityDecay={0.3}
      />
    </div>
  );
};

export default SkillTree;
