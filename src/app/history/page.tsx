"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sprout, Trash2, Calendar } from "lucide-react";
import Link from "next/link";
import { getPredictions, deletePrediction } from "@/app/actions/predict";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

export default function HistoryPage() {
  const [predictions, setPredictions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    loadPredictions();
  }, []);

  const loadPredictions = async () => {
    setLoading(true);
    const response = await getPredictions("guest");
    if (response.success && response.data) {
      setPredictions(response.data);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    const response = await deletePrediction(id);
    if (response.success) {
      toast({
        title: "Deleted",
        description: "Prediction removed from history",
      });
      loadPredictions();
    } else {
      toast({
        title: "Error",
        description: "Failed to delete prediction",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-800">
      <nav className="border-b bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <Sprout className="h-8 w-8 text-green-600" />
            <span className="text-2xl font-bold text-green-600">CropAI Advisor</span>
          </Link>
          <div className="flex gap-4">
            <Link href="/predict">
              <Button>New Prediction</Button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-center text-gray-900 dark:text-white">
            Prediction History
          </h1>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
            View and manage your past crop predictions
          </p>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Loading predictions...</p>
            </div>
          ) : predictions.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">No predictions yet</p>
              <Link href="/predict">
                <Button>Make Your First Prediction</Button>
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {predictions.map((pred) => (
                <Card key={pred.id} className="relative">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="capitalize text-green-700 dark:text-green-400">
                          {pred.recommendedCrop}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-1 mt-1">
                          <Calendar className="h-3 w-3" />
                          {format(new Date(pred.createdAt), "MMM d, yyyy")}
                        </CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(pred.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Confidence</span>
                      <span className="font-semibold">{pred.confidence}%</span>
                    </div>
                    
                    <div className="pt-3 border-t space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">N</span>
                        <span>{pred.nitrogen}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">P</span>
                        <span>{pred.phosphorus}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">K</span>
                        <span>{pred.potassium}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Temp</span>
                        <span>{pred.temperature}°C</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Humidity</span>
                        <span>{pred.humidity}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">pH</span>
                        <span>{pred.ph}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Rainfall</span>
                        <span>{pred.rainfall}mm</span>
                      </div>
                    </div>

                    {pred.alternatives && pred.alternatives.length > 0 && (
                      <div className="pt-3 border-t">
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                          Alternatives
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {pred.alternatives.map((alt: string, idx: number) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 rounded text-xs capitalize"
                            >
                              {alt}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
