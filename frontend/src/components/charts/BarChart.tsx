/**
 * Bar Chart Component
 * Custom SVG-based bar chart for data visualization
 */

interface BarChartProps {
  data: Array<{ label: string; value: number; color?: string }>;
  height?: number;
  maxValue?: number;
}

export function BarChart({ data, height = 200, maxValue }: BarChartProps) {
  const max = maxValue || Math.max(...data.map((d) => d.value), 1);
  const barWidth = 100 / data.length;
  const defaultColor = '#6366f1';

  return (
    <div className="w-full">
      <svg width="100%" height={height} className="overflow-visible">
        {data.map((item, index) => {
          const barHeight = (item.value / max) * (height - 40);
          const x = (index * 100) / data.length;
          const y = height - barHeight - 20;
          const color = item.color || defaultColor;

          return (
            <g key={index}>
              <rect
                x={`${x + 2}%`}
                y={y}
                width={`${barWidth - 4}%`}
                height={barHeight}
                fill={color}
                className="transition-all duration-300 hover:opacity-80"
                rx="4"
              />
              <text
                x={`${x + barWidth / 2}%`}
                y={height - 5}
                textAnchor="middle"
                className="text-xs fill-white font-medium"
              >
                {item.label}
              </text>
              {item.value > 0 && (
                <text
                  x={`${x + barWidth / 2}%`}
                  y={y - 5}
                  textAnchor="middle"
                  className="text-xs fill-white font-bold"
                >
                  {item.value}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

