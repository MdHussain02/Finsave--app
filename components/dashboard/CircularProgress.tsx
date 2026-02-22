import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, G, Text as SvgText } from 'react-native-svg';

interface CircularProgressProps {
    /** 0–100 */
    percentage: number;
    /** Label shown below the icon, e.g. "Travel" */
    label: string;
    /** Icon component rendered in the centre */
    icon?: React.ReactNode;
    /** Overall size (width & height) */
    size?: number;
    /** Width of the track / progress stroke */
    strokeWidth?: number;
    /** Background-ring colour */
    trackColor?: string;
    /** Filled-arc colour */
    progressColor?: string;
    /** Rounded-rect background fill */
    bgColor?: string;
}

export function CircularProgress({
    percentage,
    label,
    icon,
    size = 70,
    strokeWidth = 3.5,
    trackColor = '#F1FFF3',
    progressColor = '#0068FF',
    bgColor = '#6DB6FE',
}: CircularProgressProps) {
    const radius = (size - strokeWidth) / 2;
    const cx = size / 2;
    const cy = size / 2;
    const circumference = 2 * Math.PI * radius;
    const clamped = Math.min(100, Math.max(0, percentage));
    const strokeDashoffset = circumference - (clamped / 100) * circumference;

    // Icon area dimensions (centred in the ring)
    const iconSize = size * 0.42;

    return (
        <View style={{ width: size, height: size }}>
            {/* SVG ring + label */}
            <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                {/* Background fill */}
                <Circle cx={cx} cy={cy} r={size / 2} fill={bgColor} />

                {/* Track circle */}
                <Circle
                    cx={cx}
                    cy={cy}
                    r={radius}
                    stroke={trackColor}
                    strokeWidth={strokeWidth}
                    fill="none"
                />

                {/* Progress arc */}
                <G rotation={-90} origin={`${cx}, ${cy}`}>
                    <Circle
                        cx={cx}
                        cy={cy}
                        r={radius}
                        stroke={progressColor}
                        strokeWidth={strokeWidth + 1}
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={`${circumference}`}
                        strokeDashoffset={strokeDashoffset}
                    />
                </G>

                {/* Label text below centre */}
                <SvgText
                    x={cx}
                    y={cy + radius * 0.6}
                    textAnchor="middle"
                    fill={trackColor}
                    fontSize={size * 0.13}
                    fontWeight="500"
                >
                    {label}
                </SvgText>
            </Svg>

            {/* Icon overlay */}
            {icon && (
                <View
                    style={{
                        position: 'absolute',
                        top: (size - iconSize) / 2 - size * 0.08,
                        left: (size - iconSize) / 2,
                        width: iconSize,
                        height: iconSize,
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    {icon}
                </View>
            )}
        </View>
    );
}
