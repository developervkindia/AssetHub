/**
 * Line Chart Component
 * Custom SVG-based line chart for trends over time
 */

interface LineChartProps {
  data: Array<{ label: string; value: number }>;
  height?: number;
  color?: string;
  showDots?: boolean;
}

export function LineChart({ data, height = 200, color = '#6366f1', showDots = true }: LineChartProps) {
  if (data.length === 0) return null;

  const maxValue = Math.max(...data.map((d) => d.value), 1);
  const minValue = Math.min(...data.map((d) => d.value), 0);
  const range = maxValue - minValue || 1;
  const width = 100;
  const chartHeight = height - 40;

  const points = data.map((item, index) => {
    const x = (index / (data.length - 1 || 1)) * width;
    const y = chartHeight - ((item.value - minValue) / range) * chartHeight;
    return { x, y, ...item };
  });

  const pathData = points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x}% ${point.y + 20}`)
    .join(' ');

  const areaPath = `${pathData} L ${points[points.length - 1].x}% ${height - 20} L ${points[0].x}% ${height - 20} Z`;

  return (
    <div className="w-full">
      <svg width="100%" height={height} className="overflow-visible">
        {/* Area fill */}
        <path
          d={areaPath}
          fill={color}
          fillOpacity="0.1"
          className="transition-all duration-300"
        />
        {/* Line */}
        <path
          d={pathData}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-all duration-300"
        />
        {/* Dots */}
        {showDots &&
          points.map((point, index) => (
            <g key={index}>
              <circle
                cx={`${point.x}%`}
                cy={point.y + 20}
                r="4"
                fill={color}
                className="transition-all duration-300 hover:r-6"
              />
              <circle
                cx={`${point.x}%`}
                cy={point.y + 20}
                r="8"
                fill={color}
                fillOpacity="0.2"
                className="transition-all duration-300"
              />
            </g>
          ))}
        {/* Labels */}
        {points.map((point, index) => (
          <text
            key={index}
            x={`${point.x}%`}
            y={height - 5}
            textAnchor="middle"
            className="text-xs fill-gray-600 font-medium"
          >
            {point.label}
          </text>
        ))}
      </svg>
    </div>
  );
}

