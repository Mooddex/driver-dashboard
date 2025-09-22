"use client";

import { useState, useEffect } from "react";
import { DataTable } from "@/components/main/Data-table";
import { columns } from "@/components/_driver/drivers-columns";
import { fetchDrivers } from "@/app/actions/driver";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Users } from "lucide-react";
import ResponsiveCard from "../_cards/ResponsiveDTCard";
import ViewReportesButton from "../_buttons/ViewReportesButton";
import PaginationSetup from "../main/PaginationSetUp";
import { Driver } from "@/types/interfaces";
import ActionButton from "../_buttons/ActionButton";

export default function ClientsDashboard() {
  const [data, setData] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDrivers()
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            driver Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Manage and view all your driver in one place
          </p>
        </div>

        {/* Quick Actions Section */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 lg:justify-items-center">
          <ActionButton
            actionName="Add Client"
            link="client/new"
            icon={Users}
            style="flex items-center gap-3 p-4 dark:bg-gray-800 rounded-lg bg-blue-50 text-blue-600 hover:scale-105 transition cursor-pointer"
          />
          <ViewReportesButton />
        </div>
        {/* Desktop Clients Table */}
        <div className="hidden sm:block">
          <Card className="w-full shadow-xl border-0 bg-white/80 backdrop-blur-sm dark:bg-gray-800/80">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Users className="w-8 h-8" />
                  <div>
                    <CardTitle className="text-2xl font-bold">
                      driver Management
                    </CardTitle>
                    <p className="text-blue-100 mt-1">
                      Complete list of all driver in the system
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
                  columns={columns}
                  data={data}
                   placeHolder={"Search drivers List By name ...."}
                ValueOfSelectedField={"username"}
                />
              )}
            </CardContent>
            <PaginationSetup />
          </Card>
        </div>

        {/* Mobile responsive card with popup */}
        <div className="sm:hidden">
          <ResponsiveCard title="driver Table">
            {loading ? (
              <p className="text-center text-gray-500">Loading...</p>
            ) : (
              <DataTable
                data={data}
                columns={columns}
                placeHolder={"Search drivers List By name ...."}
                ValueOfSelectedField={"username"}
              />
            )}
          </ResponsiveCard>
        </div>
      </div>
    </div>
  );
}
