"use client";

import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingDown, TrendingUp, DollarSign } from "lucide-react";

interface PriceInsightsProps {
  insights: any;
  currency: string;
}

function formatMoney(n: number, currency: string): string {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(n);
  } catch (e) {
    return `$${n}`;
  }
}

export function PriceInsights({ insights, currency }: PriceInsightsProps) {
  if (!insights) return null;

  const priceLevel = insights.price_level?.toLowerCase() || 'typical';
  const isLow = priceLevel === 'low';
  const isHigh = priceLevel === 'high';

  return (
    <Card className="border-slate-200 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b border-slate-200">
        <CardTitle className="flex items-center gap-2 text-slate-800">
          <DollarSign className="w-5 h-5 text-green-600" />
          Price Insights
        </CardTitle>
      </CardHeader>

      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Lowest Price */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
            <div className="text-sm text-green-700 font-medium mb-1">Lowest Price</div>
            <div className="text-2xl font-bold text-green-900">
              {formatMoney(insights.lowest_price, currency)}
            </div>
          </div>

          {/* Price Level */}
          <div className={`rounded-xl p-4 border ${
            isLow ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200' :
            isHigh ? 'bg-gradient-to-br from-red-50 to-orange-50 border-red-200' :
            'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200'
          }`}>
            <div className={`text-sm font-medium mb-1 ${
              isLow ? 'text-green-700' :
              isHigh ? 'text-red-700' :
              'text-blue-700'
            }`}>
              Price Level
            </div>
            <div className="flex items-center gap-2">
              {isLow && <TrendingDown className="w-5 h-5 text-green-600" />}
              {isHigh && <TrendingUp className="w-5 h-5 text-red-600" />}
              <Badge
                variant={isLow ? 'default' : 'secondary'}
                className={`text-sm font-bold ${
                  isLow ? 'bg-green-600' :
                  isHigh ? 'bg-red-600 text-white' :
                  'bg-blue-600 text-white'
                }`}
              >
                {insights.price_level}
              </Badge>
            </div>
          </div>

          {/* Typical Price Range */}
          {insights.typical_price_range && (
            <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl p-4 border border-slate-200">
              <div className="text-sm text-slate-700 font-medium mb-1">Typical Range</div>
              <div className="text-lg font-bold text-slate-900">
                {formatMoney(insights.typical_price_range[0], currency)} - {formatMoney(insights.typical_price_range[1], currency)}
              </div>
            </div>
          )}
        </div>

        {/* Price History */}
        {insights.price_history && insights.price_history.length > 0 && (
          <details className="mt-4">
            <summary className="cursor-pointer text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors">
              View Price History ({insights.price_history.length} data points)
            </summary>
            <div className="mt-4 bg-slate-50 rounded-lg p-4 border border-slate-200 max-h-64 overflow-auto">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="font-semibold text-slate-700">Date</div>
                <div className="font-semibold text-slate-700">Price</div>
                {insights.price_history.map((row: [number, number], idx: number) => {
                  const date = new Date(row[0] * 1000).toLocaleDateString();
                  return (
                    <div key={idx} className="contents">
                      <div className="text-slate-600">{date}</div>
                      <div className="text-slate-900 font-medium">{formatMoney(row[1], currency)}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </details>
        )}
      </CardContent>
    </Card>
  );
}
