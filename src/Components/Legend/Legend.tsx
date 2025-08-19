import "./Legend.css"

interface LegendProps{
    quantiles: number[];
    colorScale: number[][]; // each color is an array [r, g, b]
}

export default function Legend({ quantiles, colorScale }: LegendProps) {

    if (!Array.isArray(quantiles) || quantiles.length === 0 || !Array.isArray(colorScale) || colorScale.length === 0) {
        return (
            <div className="legend">
                <span className="legend-title">Légende (Vitesse)</span>
                <span className="legend-label">Aucune donnée disponible</span>
            </div>
        );
    }

    // Build legend ranges
    const ranges = [];
    for (let i = 0; i < quantiles.length+1 ; i++) {
        let label = "";
        if (i === 0) {
            label = "0";
        } else {
            label = `${quantiles[i-1].toFixed(2)}`;
        }
        ranges.push({ label, color: colorScale[i] });
    }

    return (
        <div className="legend">
            <span className="legend-title">Légende (Vitesse)</span>
            <div className="legend-list">
                {ranges.map((range, idx) => (
                    <div key={idx} className="legend-item">
                        <span
                            className="legend-color"
                            style={{ backgroundColor: `rgba(${range.color.join(",")})` }}
                        />
                        <span className="legend-label">{range.label}</span>
                    </div>
                ))}
            </div>
                <span> mètres/secondes</span>
        </div>
    );
}