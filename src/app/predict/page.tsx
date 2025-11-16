"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Sprout } from "lucide-react";
import Link from "next/link";
import { predictCrop } from "@/app/actions/predict";
import { useToast } from "@/hooks/use-toast";

const predictionSchema = z.object({
  nitrogen: z.coerce.number().min(0).max(200),
  phosphorus: z.coerce.number().min(0).max(200),
  potassium: z.coerce.number().min(0).max(200),
  temperature: z.coerce.number().min(-10).max(60),
  humidity: z.coerce.number().min(0).max(100),
  ph: z.coerce.number().min(0).max(14),
  rainfall: z.coerce.number().min(0).max(500),
});

type PredictionForm = z.infer<typeof predictionSchema>;

export default function PredictPage() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PredictionForm>({
    resolver: zodResolver(predictionSchema),
  });

  const onSubmit = async (data: PredictionForm) => {
    setLoading(true);
    setResult(null);

    try {
      const response = await predictCrop({
        ...data,
        userId: "guest",
      });

      if (response.success && response.data) {
        setResult(response.data);
        toast({
          title: "Prediction successful!",
          description: `Recommended crop: ${response.data.recommendedCrop}`,
        });
      } else {
        toast({
          title: "Prediction failed",
          description: response.error || "Unknown error occurred",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to get prediction",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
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
            <Link href="/history">
              <Button variant="outline">History</Button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-2 text-center text-gray-900 dark:text-white">
            Crop Prediction
          </h1>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
            Enter soil and environmental parameters to get AI-powered crop recommendations
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Input Parameters</CardTitle>
                <CardDescription>
                  Fill in the soil and environmental data
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="nitrogen">Nitrogen (N) Ratio</Label>
                    <Input
                      id="nitrogen"
                      type="number"
                      step="0.01"
                      placeholder="0 - 200"
                      {...register("nitrogen")}
                    />
                    {errors.nitrogen && (
                      <p className="text-sm text-red-500">{errors.nitrogen.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phosphorus">Phosphorus (P) Ratio</Label>
                    <Input
                      id="phosphorus"
                      type="number"
                      step="0.01"
                      placeholder="0 - 200"
                      {...register("phosphorus")}
                    />
                    {errors.phosphorus && (
                      <p className="text-sm text-red-500">{errors.phosphorus.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="potassium">Potassium (K) Ratio</Label>
                    <Input
                      id="potassium"
                      type="number"
                      step="0.01"
                      placeholder="0 - 200"
                      {...register("potassium")}
                    />
                    {errors.potassium && (
                      <p className="text-sm text-red-500">{errors.potassium.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="temperature">Temperature (°C)</Label>
                    <Input
                      id="temperature"
                      type="number"
                      step="0.01"
                      placeholder="-10 to 60"
                      {...register("temperature")}
                    />
                    {errors.temperature && (
                      <p className="text-sm text-red-500">{errors.temperature.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="humidity">Humidity (%)</Label>
                    <Input
                      id="humidity"
                      type="number"
                      step="0.01"
                      placeholder="0 - 100"
                      {...register("humidity")}
                    />
                    {errors.humidity && (
                      <p className="text-sm text-red-500">{errors.humidity.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ph">pH Level</Label>
                    <Input
                      id="ph"
                      type="number"
                      step="0.01"
                      placeholder="0 - 14"
                      {...register("ph")}
                    />
                    {errors.ph && (
                      <p className="text-sm text-red-500">{errors.ph.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rainfall">Rainfall (mm)</Label>
                    <Input
                      id="rainfall"
                      type="number"
                      step="0.01"
                      placeholder="0 - 500"
                      {...register("rainfall")}
                    />
                    {errors.rainfall && (
                      <p className="text-sm text-red-500">{errors.rainfall.message}</p>
                    )}
                  </div>

                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Predicting...
                      </>
                    ) : (
                      "Get Prediction"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {result && (
              <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
                <CardHeader>
                  <CardTitle className="text-green-700 dark:text-green-400">
                    Prediction Result
                  </CardTitle>
                  <CardDescription>
                    AI-powered crop recommendation
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Recommended Crop</h3>
                    <p className="text-3xl font-bold text-green-700 dark:text-green-400 capitalize">
                      {result.recommendedCrop}
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Confidence</h3>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div
                          className="bg-green-600 h-3 rounded-full transition-all"
                          style={{ width: `${result.confidence}%` }}
                        />
                      </div>
                      <span className="font-semibold">{result.confidence}%</span>
                    </div>
                  </div>

                  {result.alternatives && result.alternatives.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Alternative Crops</h3>
                      <div className="flex flex-wrap gap-2">
                        {result.alternatives.map((crop: string, idx: number) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-white dark:bg-gray-800 rounded-full text-sm capitalize"
                          >
                            {crop}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
