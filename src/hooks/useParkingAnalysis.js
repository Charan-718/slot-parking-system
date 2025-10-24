import { useState } from 'react';
import { analyzeParkingImage } from '../utils/api';

export const useParkingAnalysis = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const analyzeImage = async (imageSrc) => {
    setIsAnalyzing(true);
    setError(null);
    
    try {
      let imageData = imageSrc;
      if (imageSrc.startsWith('data:image')) {
        imageData = imageSrc.split(',')[1];
      }

      const analysisResults = await analyzeParkingImage(imageData);
      
      // 🎯 Ensure all fields are properly set
      const formattedResults = {
        total: analysisResults.total_slots || analysisResults.total || 0,
        occupied: analysisResults.occupied_slots || analysisResults.occupied || 0,
        empty: analysisResults.free_slots || analysisResults.empty || analysisResults.available || 0,
        occupancyRate: analysisResults.occupancy_rate || analysisResults.occupancyRate || 0,
        slotDetails: analysisResults.slot_details || analysisResults.slotDetails || [],
        processedImage: analysisResults.processed_image || analysisResults.processedImage,
        analysisSummary: analysisResults.analysis_summary || analysisResults.analysisSummary,
        carsDetected: analysisResults.cars_detected || analysisResults.carsDetected || 0 // 🎯 This is the key line
      };

      console.log('🔄 FINAL RESULTS FOR UI:', formattedResults);
      
      setResults(formattedResults);
      return formattedResults;
    } catch (err) {
      setError(err.message);
      console.error('Analysis error:', err);
      
      // Fallback to mock data if API fails
      const mockResults = {
        total: 0,
        occupied: 0,
        empty: 0,
        occupancyRate: Math.round((2 / 0) * 100),
        carsDetected: 0, // 🎯 Include carsDetected in mock data too
        slotDetails: [
          { slot_id: 1, status: 'occupied' },
          { slot_id: 2, status: 'free' },
          { slot_id: 3, status: 'occupied' }
        ]
      };
      setResults(mockResults);
      return mockResults;
    } finally {
      setIsAnalyzing(false);
    }
  };

  return {
    isAnalyzing,
    results,
    error,
    analyzeImage,
    setResults
  };
};