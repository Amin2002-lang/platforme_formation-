"use client";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell
} from 'recharts';

interface AdminChartsProps {
    data: { date: string, count: number }[];
    revenueData: { name: string, value: number }[];
}

export default function AdminCharts({ data, revenueData }: AdminChartsProps) {
    const COLORS = ['#1a2b4b', '#f59e0b', '#3b82f6', '#10b981'];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Évolution des Inscriptions */}
            <div className="bg-white border border-gray-200 p-8 shadow-sm">
                <h3 className="text-[12px] font-black text-[#1a2b4b] uppercase tracking-[0.3em] mb-8 pb-4 border-b border-gray-50">
                    Évolution des Inscriptions
                </h3>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis
                                dataKey="date"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 10, fontWeight: 'bold', fill: '#94a3b8' }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 10, fontWeight: 'bold', fill: '#94a3b8' }}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#1a2b4b',
                                    border: 'none',
                                    borderRadius: '0',
                                    fontSize: '11px',
                                    fontWeight: 'bold',
                                    color: '#fff'
                                }}
                                itemStyle={{ color: '#f59e0b' }}
                            />
                            <Line
                                type="monotone"
                                dataKey="count"
                                stroke="#f59e0b"
                                strokeWidth={3}
                                dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
                                activeDot={{ r: 6, strokeWidth: 0 }}
                                name="Inscriptions"
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Revenus par Formation */}
            <div className="bg-white border border-gray-200 p-8 shadow-sm">
                <h3 className="text-[12px] font-black text-[#1a2b4b] uppercase tracking-[0.3em] mb-8 pb-4 border-b border-gray-50">
                    Répartition des Revenus
                </h3>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 9, fontWeight: 'bold', fill: '#94a3b8' }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 10, fontWeight: 'bold', fill: '#94a3b8' }}
                            />
                            <Tooltip
                                cursor={{ fill: '#f8fafc' }}
                                contentStyle={{
                                    backgroundColor: '#1a2b4b',
                                    border: 'none',
                                    borderRadius: '0',
                                    fontSize: '11px',
                                    fontWeight: 'bold',
                                    color: '#fff'
                                }}
                                itemStyle={{ color: '#f59e0b' }}
                                formatter={(value: number) => `${value.toLocaleString()} FCFA`}
                            />
                            <Bar dataKey="value" name="Revenus">
                                {revenueData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
