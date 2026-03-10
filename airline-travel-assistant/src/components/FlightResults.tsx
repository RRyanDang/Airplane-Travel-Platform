"use client";

import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plane, Clock, Leaf, ArrowRight } from "lucide-react";

interface FlightResultsProps {
  bestFlights?: any[];
  otherFlights?: any[];
  currency: string;
}

function formatMins(mins: number | null): string {
  if (mins == null) return '—';
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}h ${m}m`;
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

function FlightCard({ flight, currency, index }: { flight: any; currency: string; index: number }) {
  const airlines = Array.from(
    new Set(flight.flights?.map((f: any) => f.airline).filter(Boolean))
  ).join(' • ');

  return (
    <Card className="hover:shadow-lg transition-all duration-300 border-slate-200 hover:border-blue-300">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-blue-50 border-b border-slate-200">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-bold text-slate-800">
            Option {index + 1} {airlines && `— ${airlines}`}
          </CardTitle>
          <div className="text-2xl font-bold text-blue-600">
            {formatMoney(flight.price, currency)}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        {/* Flight Summary */}
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant="secondary" className="bg-blue-100 text-blue-700">
            {flight.type || 'Trip'}
          </Badge>
          <Badge variant="outline" className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatMins(flight.total_duration)}
          </Badge>
          {flight.carbon_emissions && (
            <Badge variant="outline" className="flex items-center gap-1">
              <Leaf className="w-3 h-3" />
              {Math.floor(flight.carbon_emissions.this_flight / 1000)} kg CO₂
            </Badge>
          )}
        </div>

        {/* Flight Legs */}
        {flight.flights?.map((leg: any, idx: number) => (
          <div key={idx} className="border-t border-slate-200 pt-4 mt-4 first:border-t-0 first:pt-0 first:mt-0">
            <div className="flex items-start gap-4">
              {/* Departure */}
              <div className="flex-shrink-0 w-20 text-center">
                <div className="text-lg font-bold text-slate-900">
                  {leg.departure_airport?.id}
                </div>
                <div className="text-xs text-slate-600">
                  {leg.departure_airport?.time?.split(' ')[1]}
                </div>
              </div>

              {/* Flight Info */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {leg.airline_logo && (
                    <img
                      src={leg.airline_logo}
                      alt={leg.airline}
                      className="w-6 h-6 object-contain"
                    />
                  )}
                  <div className="font-semibold text-slate-900">
                    {leg.airline}
                    {leg.flight_number && ` • ${leg.flight_number}`}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 text-xs">
                  {leg.airplane && (
                    <Badge variant="outline" className="text-xs">
                      {leg.airplane}
                    </Badge>
                  )}
                  {leg.travel_class && (
                    <Badge variant="outline" className="text-xs">
                      {leg.travel_class}
                    </Badge>
                  )}
                  {leg.legroom && (
                    <Badge variant="outline" className="text-xs">
                      {leg.legroom} legroom
                    </Badge>
                  )}
                  {leg.duration && (
                    <Badge variant="outline" className="text-xs">
                      {formatMins(leg.duration)}
                    </Badge>
                  )}
                  {leg.often_delayed_by_over_30_min && (
                    <Badge variant="destructive" className="text-xs">
                      Often delayed
                    </Badge>
                  )}
                </div>
              </div>

              {/* Arrival */}
              <div className="flex-shrink-0 w-20 text-center">
                <div className="text-lg font-bold text-slate-900">
                  {leg.arrival_airport?.id}
                </div>
                <div className="text-xs text-slate-600">
                  {leg.arrival_airport?.time?.split(' ')[1]}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Layovers */}
        {flight.layovers && flight.layovers.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-200">
            <div className="text-sm font-semibold text-slate-700 mb-2">Layovers:</div>
            <div className="flex flex-wrap gap-2">
              {flight.layovers.map((layover: any, idx: number) => (
                <Badge key={idx} variant="secondary" className="bg-amber-100 text-amber-800">
                  {layover.id} • {formatMins(layover.duration)}
                  {layover.overnight && ' • overnight'}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Carbon Emissions Details */}
        {flight.carbon_emissions && (
          <div className="mt-4 pt-4 border-t border-slate-200">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Carbon emissions:</span>
              <span className={`font-semibold ${
                flight.carbon_emissions.difference_percent < 0
                  ? 'text-green-600'
                  : 'text-amber-600'
              }`}>
                {flight.carbon_emissions.difference_percent > 0 ? '+' : ''}
                {flight.carbon_emissions.difference_percent}% vs typical
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function FlightResults({ bestFlights, otherFlights, currency }: FlightResultsProps) {
  const hasBestFlights = bestFlights && bestFlights.length > 0;
  const hasOtherFlights = otherFlights && otherFlights.length > 0;

  if (!hasBestFlights && !hasOtherFlights) {
    return (
      <Card className="p-8 text-center">
        <p className="text-slate-600">No flights found. Try adjusting your search criteria.</p>
      </Card>
    );
  }

  return (
    <Tabs defaultValue="best" className="w-full">
      <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-6">
        <TabsTrigger value="best" className="flex items-center gap-2">
          <Plane className="w-4 h-4" />
          Best Flights {hasBestFlights && `(${bestFlights.length})`}
        </TabsTrigger>
        <TabsTrigger value="other" className="flex items-center gap-2">
          <ArrowRight className="w-4 h-4" />
          Other Options {hasOtherFlights && `(${otherFlights.length})`}
        </TabsTrigger>
      </TabsList>

      <TabsContent value="best" className="space-y-4">
        {hasBestFlights ? (
          <>
            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-slate-800">Best Flight Options</h3>
              <p className="text-sm text-slate-600">Recommended flights based on price and duration</p>
            </div>
            {bestFlights.map((flight, idx) => (
              <FlightCard key={idx} flight={flight} currency={currency} index={idx} />
            ))}
          </>
        ) : (
          <Card className="p-8 text-center">
            <p className="text-slate-600">No best flights available</p>
          </Card>
        )}
      </TabsContent>

      <TabsContent value="other" className="space-y-4">
        {hasOtherFlights ? (
          <>
            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-slate-800">Other Flight Options</h3>
              <p className="text-sm text-slate-600">Alternative flights for your journey</p>
            </div>
            {otherFlights.map((flight, idx) => (
              <FlightCard key={idx} flight={flight} currency={currency} index={idx} />
            ))}
          </>
        ) : (
          <Card className="p-8 text-center">
            <p className="text-slate-600">No other flights available</p>
          </Card>
        )}
      </TabsContent>
    </Tabs>
  );
}
