"use client";

import { useState } from "react";
import { FlightSearchForm } from "@/components/FlightSearchForm";
import { FlightResults } from "@/components/FlightResults";
import { PriceInsights } from "@/components/PriceInsights";
import { AirportsPanel } from "@/components/AirportsPanel";
import { Plane } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";

export default function Home() {
  const [searchResults, setSearchResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Toaster />

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2 rounded-xl">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Flight Search Assistant
              </h1>
              <p className="text-sm text-slate-600">Find the best flights for your journey</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Form */}
        <div className="mb-8">
          <FlightSearchForm
            onSearch={setSearchResults}
            onLoadingChange={setLoading}
          />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mb-4" />
              <p className="text-slate-600 font-medium">Searching for flights...</p>
            </div>
          </div>
        )}

        {/* Results */}
        {!loading && searchResults && (
          <div className="space-y-6">
            {/* Search Metadata */}
            {searchResults.search_metadata && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4">
                <div className="flex flex-wrap gap-3 text-sm">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                    {searchResults.search_metadata.status}
                  </span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full">
                    {searchResults.search_metadata.total_time_taken}s
                  </span>
                  {searchResults.search_metadata.google_flights_url && (
                    <a
                      href={searchResults.search_metadata.google_flights_url}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors"
                    >
                      View on Google Flights
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Airports Information */}
            {searchResults.airports && (
              <AirportsPanel airports={searchResults.airports} />
            )}

            {/* Flight Results */}
            <FlightResults
              bestFlights={searchResults.best_flights}
              otherFlights={searchResults.other_flights}
              currency={searchResults.search_parameters?.currency || 'USD'}
            />

            {/* Price Insights */}
            {searchResults.price_insights && (
              <PriceInsights
                insights={searchResults.price_insights}
                currency={searchResults.search_parameters?.currency || 'USD'}
              />
            )}
          </div>
        )}

        {/* Empty State */}
        {!loading && !searchResults && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full mb-4">
              <Plane className="w-10 h-10 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Search for Flights</h2>
            <p className="text-slate-600 max-w-md mx-auto">
              Enter your departure and arrival cities above to find the best flight options for your journey.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-slate-600">
            Powered by Google Flights API via SerpAPI
          </p>
        </div>
      </footer>
    </div>
  );
}
