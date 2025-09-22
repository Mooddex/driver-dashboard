"use client";

import { DataTable } from "@/components/main/Data-table";
import { columns } from "@/components/_route/route-columns";
import { fetchRoutes } from "@/app/actions/rout";
import { useState, useEffect } from "react";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Package } from "lucide-react";
import ResponsiveCard from "../_cards/ResponsiveDTCard";
import AddRouteButton from "@/components/_buttons/AddRouteButton";
import ViewReporetsButton from "../_buttons/ViewReportesButton";
import PaginationSetup from "../main/PaginationSetUp";
import { Route } from "@/types/interfaces";

export default function routesTable() {
  const [data, setData] = useState<Route[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRoutes()
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Routes Dashboard
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Manage and monitor All Routes
          </p>
        </div>

      
        {/* Quick Actions Section */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 lg:justify-items-center">
          <AddRouteButton />
          <ViewReporetsButton />
        </div>

        {/* Desktop Clients Table */}
        <div className="hidden sm:block">
          <Card className="w-full shadow-xl border-0 bg-white/80 backdrop-blur-sm dark:bg-gray-800/80">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Package className="w-8 h-8" />
                  <div>
                    <CardTitle className="text-2xl font-bold">
                     Routes
                    </CardTitle>
                    <p className="text-blue-100 mt-1">
                      Complete list of all Routes 
                      
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-blue-100">Last Updated</div>
                  <div className="text-lg font-semibold">
                    {new Date().toLocaleDateString()}
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-6">
              {loading ? (
                <p className="text-center text-gray-500">Loading...</p>
              ) : (
                <DataTable
                 columns={columns} data={data}
                  placeHolder={"Search Your Products By Name ..."}
                 ValueOfSelectedField={"address"}
                 
                 />
              )}
            </CardContent>
             <PaginationSetup />
          </Card>
        </div>
        {/* Mobile responsive card with popup */}
        <div className="sm:hidden">
          <ResponsiveCard title="Routes Table">
            {loading ? (
              <p className="text-center text-gray-500">Loading...</p>
            ) : (
              <DataTable data={data} columns={columns} placeHolder={"Search Your Routes By Name ..."} ValueOfSelectedField={"address"} />
            )}
          </ResponsiveCard>
        </div>
      </div>
    </div>
  );
}
