"use client";

import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";

interface AirportsPanelProps {
  airports: any[];
}

export function AirportsPanel({ airports }: AirportsPanelProps) {
  if (!airports || airports.length === 0) return null;

  const firstAirport = airports[0];
  const departure = firstAirport.departure || [];
  const arrival = firstAirport.arrival || [];

  return (
    <Card className="border-slate-200 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-slate-200">
        <CardTitle className="flex items-center gap-2 text-slate-800">
          <MapPin className="w-5 h-5 text-blue-600" />
          Airports
        </CardTitle>
      </CardHeader>

      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Departure Airports */}
          {departure.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-3">Departure</h4>
              <div className="space-y-3">
                {departure.map((d: any, idx: number) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
                  >
                    {d.image && (
                      <div className="h-32 overflow-hidden">
                        <img
                          src={d.image}
                          alt={d.airport?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-4">
                      <div className="font-bold text-slate-900 mb-1">
                        {d.airport?.id} — {d.airport?.name}
                      </div>
                      <div className="text-sm text-slate-600">
                        {d.city}{d.city && ', '}{d.country}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Arrival Airports */}
          {arrival.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-3">Arrival</h4>
              <div className="space-y-3">
                {arrival.map((a: any, idx: number) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
                  >
                    {a.image && (
                      <div className="h-32 overflow-hidden">
                        <img
                          src={a.image}
                          alt={a.airport?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-4">
                      <div className="font-bold text-slate-900 mb-1">
                        {a.airport?.id} — {a.airport?.name}
                      </div>
                      <div className="text-sm text-slate-600">
                        {a.city}{a.city && ', '}{a.country}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
