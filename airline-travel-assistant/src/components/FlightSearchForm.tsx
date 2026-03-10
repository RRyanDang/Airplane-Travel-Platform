"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Search, Users, Plane } from "lucide-react";
import { toast } from "sonner";

interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
}

interface FlightSearchFormProps {
  onSearch: (results: any) => void;
  onLoadingChange: (loading: boolean) => void;
}

export function FlightSearchForm({ onSearch, onLoadingChange }: FlightSearchFormProps) {
  const [airports, setAirports] = useState<Airport[]>([]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [outboundDate, setOutboundDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [tripType, setTripType] = useState("1"); // 1 = Round trip, 2 = One way
  const [travelClass, setTravelClass] = useState("1"); // 1 = Economy
  const [adults, setAdults] = useState("1");
  const [fromSuggestions, setFromSuggestions] = useState<Airport[]>([]);
  const [toSuggestions, setToSuggestions] = useState<Airport[]>([]);
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);

  // Load airports data
  useEffect(() => {
    fetch("/airportCodes.json")
      .then((res) => res.json())
      .then((data) => setAirports(data))
      .catch((err) => console.error("Failed to load airports:", err));
  }, []);

  // Filter airports based on input
  const filterAirports = useCallback((input: string) => {
    if (!input || input.length < 2) return [];
    const search = input.toLowerCase();
    return airports.filter(
      (airport) =>
        airport.code.toLowerCase().includes(search) ||
        airport.name.toLowerCase().includes(search) ||
        airport.city.toLowerCase().includes(search)
    ).slice(0, 8);
  }, [airports]);

  useEffect(() => {
    setFromSuggestions(filterAirports(from));
  }, [from, filterAirports]);

  useEffect(() => {
    setToSuggestions(filterAirports(to));
  }, [to, filterAirports]);

  // Extract airport code from input
  const extractCode = (input: string): string | null => {
    const match = input.match(/\(([A-Z]{3})\)/);
    if (match) return match[1];

    const airport = airports.find(
      (a) => a.code.toUpperCase() === input.toUpperCase()
    );
    return airport?.code || null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const fromCode = extractCode(from);
    const toCode = extractCode(to);

    if (!fromCode || !toCode) {
      toast.error("Please select valid airports from the suggestions");
      return;
    }

    if (!outboundDate) {
      toast.error("Please select an outbound date");
      return;
    }

    if (tripType === "1" && !returnDate) {
      toast.error("Please select a return date for round trip");
      return;
    }

    onLoadingChange(true);

    try {
      const params = new URLSearchParams({
        departure_id: fromCode,
        arrival_id: toCode,
        outbound_date: outboundDate,
        type: tripType,
        travel_class: travelClass,
        adults: adults,
        currency: "USD",
        hl: "en",
      });

      if (tripType === "1" && returnDate) {
        params.set("return_date", returnDate);
      }

      const response = await fetch(`/api/flights?${params.toString()}`);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      onSearch(data);
      toast.success("Flights found successfully!");
    } catch (error) {
      console.error("Search error:", error);
      toast.error(error instanceof Error ? error.message : "Failed to search flights");
      onSearch(null);
    } finally {
      onLoadingChange(false);
    }
  };

  // Set default dates (today and tomorrow)
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);

    setOutboundDate(tomorrow.toISOString().split('T')[0]);
    setReturnDate(nextWeek.toISOString().split('T')[0]);
  }, []);

  const selectAirport = (airport: Airport, type: 'from' | 'to') => {
    const formatted = `${airport.city} - ${airport.name} (${airport.code})`;
    if (type === 'from') {
      setFrom(formatted);
      setShowFromSuggestions(false);
    } else {
      setTo(formatted);
      setShowToSuggestions(false);
    }
  };

  return (
    <Card className="shadow-lg border-slate-200">
      <CardContent className="p-6">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Trip Type */}
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">
                Trip Type
              </label>
              <Select value={tripType} onValueChange={setTripType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Round Trip</SelectItem>
                  <SelectItem value="2">One Way</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Travel Class */}
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block">
                Travel Class
              </label>
              <Select value={travelClass} onValueChange={setTravelClass}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Economy</SelectItem>
                  <SelectItem value="2">Premium Economy</SelectItem>
                  <SelectItem value="3">Business</SelectItem>
                  <SelectItem value="4">First Class</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Adults */}
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block flex items-center gap-2">
                <Users className="w-4 h-4" />
                Adults
              </label>
              <Select value={adults} onValueChange={setAdults}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {/* From */}
            <div className="relative">
              <label className="text-sm font-medium text-slate-700 mb-2 block flex items-center gap-2">
                <Plane className="w-4 h-4" />
                From
              </label>
              <Input
                value={from}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setFrom(e.target.value);
                  setShowFromSuggestions(true);
                }}
                onFocus={() => setShowFromSuggestions(true)}
                placeholder="City or airport code"
                className="w-full"
              />
              {showFromSuggestions && fromSuggestions.length > 0 && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-60 overflow-auto">
                  {fromSuggestions.map((airport) => (
                    <button
                      key={airport.code}
                      type="button"
                      onClick={() => selectAirport(airport, 'from')}
                      className="w-full px-4 py-2 text-left hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-b-0"
                    >
                      <div className="font-medium text-slate-900">
                        {airport.city} ({airport.code})
                      </div>
                      <div className="text-sm text-slate-600">{airport.name}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* To */}
            <div className="relative">
              <label className="text-sm font-medium text-slate-700 mb-2 block flex items-center gap-2">
                <Plane className="w-4 h-4 rotate-90" />
                To
              </label>
              <Input
                value={to}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setTo(e.target.value);
                  setShowToSuggestions(true);
                }}
                onFocus={() => setShowToSuggestions(true)}
                placeholder="City or airport code"
                className="w-full"
              />
              {showToSuggestions && toSuggestions.length > 0 && (
                <div className="absolute z-50 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-60 overflow-auto">
                  {toSuggestions.map((airport) => (
                    <button
                      key={airport.code}
                      type="button"
                      onClick={() => selectAirport(airport, 'to')}
                      className="w-full px-4 py-2 text-left hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-b-0"
                    >
                      <div className="font-medium text-slate-900">
                        {airport.city} ({airport.code})
                      </div>
                      <div className="text-sm text-slate-600">{airport.name}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {/* Outbound Date */}
            <div>
              <label className="text-sm font-medium text-slate-700 mb-2 block flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Departure Date
              </label>
              <Input
                type="date"
                value={outboundDate}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setOutboundDate(e.target.value)}
                className="w-full"
                required
              />
            </div>

            {/* Return Date */}
            {tripType === "1" && (
              <div>
                <label className="text-sm font-medium text-slate-700 mb-2 block flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Return Date
                </label>
                <Input
                  type="date"
                  value={returnDate}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setReturnDate(e.target.value)}
                  className="w-full"
                  required={tripType === "1"}
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-6 text-lg"
          >
            <Search className="w-5 h-5 mr-2" />
            Search Flights
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
