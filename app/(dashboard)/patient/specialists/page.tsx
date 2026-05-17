"use client"

import { useState } from "react"
import { Header } from "@/components/dashboard/header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Star, Search, Filter } from "lucide-react"

export default function NearbySpecialists() {
  const [doctors] = useState([
    { id: "doc_001", name: "Dr. Alan Grant", specialty: "Cardiologist", rating: 4.8, distance: "1.2 miles", address: "City General Hospital", available: true },
    { id: "doc_002", name: "Dr. Ellie Sattler", specialty: "Endocrinologist", rating: 4.9, distance: "2.5 miles", address: "Westside Clinic", available: true },
    { id: "doc_005", name: "Dr. Sarah Harding", specialty: "Endocrinologist", rating: 4.7, distance: "3.8 miles", address: "Downtown Medical", available: false },
  ])

  return (
    <>
      <Header title="Nearby Specialists" />
      <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8 flex flex-col">
        <div className="flex gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <Input placeholder="Search specialty or condition..." className="pl-8 bg-white dark:bg-slate-950" />
          </div>
          <Button variant="outline"><Filter className="h-4 w-4 mr-2" /> Filters</Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 flex-1 min-h-[500px]">
          <div className="space-y-4 overflow-auto pb-4 pr-2">
            {doctors.map(doc => (
              <Card key={doc.id} className="hover:border-sky-500/50 transition-colors cursor-pointer">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg">{doc.name}</h3>
                      <p className="text-slate-500 dark:text-slate-400">{doc.specialty}</p>
                      
                      <div className="flex items-center mt-2 gap-4 text-sm text-slate-600 dark:text-slate-300">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 mr-1 fill-yellow-400" />
                          <span className="font-medium">{doc.rating}</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1 text-slate-400" />
                          {doc.distance}
                        </div>
                      </div>
                      <p className="text-sm mt-1 text-slate-500">{doc.address}</p>
                    </div>
                    <Badge variant={doc.available ? "success" : "secondary"}>
                      {doc.available ? "Available" : "No Appointments"}
                    </Badge>
                  </div>
                  <div className="mt-4 pt-4 border-t flex justify-end">
                    <Button disabled={!doc.available}>Request Appointment</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-slate-200 dark:bg-slate-800 rounded-xl overflow-hidden relative min-h-[400px] flex items-center justify-center border">
            {/* Mock Google Map */}
            <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=37.7749,-122.4194&zoom=13&size=800x800&maptype=roadmap&style=feature:all|element:labels.text.fill|color:0x333333&style=feature:water|element:geometry|color:0xcbe6a3&key=mock')] bg-cover bg-center opacity-50 blur-[2px]" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10 bg-slate-100/80 dark:bg-slate-900/80 backdrop-blur-sm m-8 rounded-xl border border-slate-300 dark:border-slate-700 shadow-lg">
              <MapPin className="h-12 w-12 text-sky-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">Interactive Map</h3>
              <p className="text-slate-600 dark:text-slate-400 max-w-sm">
                Google Maps API requires a valid billing account. For this hackathon demo, we are showing a fallback state.
              </p>
              <Button variant="outline" className="mt-4 border-sky-500 text-sky-500">View Static Locations</Button>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
