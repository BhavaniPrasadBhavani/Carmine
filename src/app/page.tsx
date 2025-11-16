import Link from "next/link";
import { Sprout, Target, History, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-800">
      <nav className="border-b bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sprout className="h-8 w-8 text-green-600" />
            <span className="text-2xl font-bold text-green-600">CropAI Advisor</span>
          </div>
          <div className="flex gap-4">
            <Link
              href="/predict"
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-16">
        <section className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">
            Smart Crop Recommendations
            <span className="block text-green-600 mt-2">Powered by AI</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            Get intelligent crop suggestions based on your soil parameters and environmental conditions.
            Make data-driven decisions for better yields.
          </p>
          <Link
            href="/predict"
            className="inline-flex items-center gap-2 px-8 py-4 bg-green-600 text-white text-lg rounded-lg hover:bg-green-700 transition-colors"
          >
            <Sparkles className="h-5 w-5" />
            Start Prediction
          </Link>
        </section>

        <section className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <div className="h-12 w-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
              <Target className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Accurate Predictions
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Our AI analyzes soil nutrients, temperature, humidity, pH, and rainfall to recommend the best crops.
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <div className="h-12 w-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              AI-Powered Insights
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Powered by advanced AI models trained on agricultural data for reliable recommendations.
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <div className="h-12 w-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
              <History className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
              Track History
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Save and review your prediction history to make informed decisions over time.
            </p>
          </div>
        </section>

        <section className="mt-16 text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
            Supported Crops
          </h2>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {["Rice", "Wheat", "Maize", "Chickpea", "Kidney Beans", "Pigeon Peas", "Mung Bean", "Lentil", 
              "Pomegranate", "Banana", "Mango", "Grapes", "Watermelon", "Apple", "Orange", "Coconut", "Cotton", "Coffee"].map((crop) => (
              <span
                key={crop}
                className="px-4 py-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 rounded-full text-sm"
              >
                {crop}
              </span>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t mt-16 py-8 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
          <p>&copy; 2025 CropAI Advisor. Built with Next.js and AI.</p>
        </div>
      </footer>
    </div>
  );
}
