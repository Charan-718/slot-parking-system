const COLAB_BASE_URL = 'https://auditive-aurore-piscivorous.ngrok-free.dev';

export const analyzeParkingImage = async (imageData) => {
  try {
    console.log('🚀 Sending request to Colab API...');
    console.log('📡 API URL:', `${COLAB_BASE_URL}/analyze_base64`);
    console.log('🖼️ Image data length:', imageData.length, 'characters');
    
    const response = await fetch(`${COLAB_BASE_URL}/analyze_base64`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        image: imageData,
      }),
    });

    console.log('📨 Response Status:', response.status);
    console.log('📨 Response OK:', response.ok);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Server Error Response:', errorText);
      throw new Error(`Server responded with ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    
    // 🎯 CONSOLE LOG THE RESULTS
    console.log('='.repeat(50));
    console.log('🎉 PARKING ANALYSIS SUCCESS!');
    console.log('='.repeat(50));
    console.log('📊 ANALYSIS RESULTS FROM SERVER:');
    console.log(`   Total Slots: ${data.total_slots}`);
    console.log(`   Occupied Slots: ${data.occupied_slots}`);
    console.log(`   Available Slots: ${data.free_slots}`);
    console.log(`   Occupancy Rate: ${data.occupancy_rate}%`);
    console.log(`   Cars Detected: ${data.cars_detected}`);
    console.log(`   Analysis Summary: ${data.analysis_summary}`);
    console.log('-' .repeat(50));
    // 🎯 Enhanced logging for distance data
    console.log('📏 DISTANCE ANALYSIS DATA:', data.distance_analysis);
    console.log('🚗 CARS DETECTED:', data.cars_detected);
    
    // Log individual slot status
    if (data.slot_details && data.slot_details.length > 0) {
      console.log('🅿️ INDIVIDUAL SLOT STATUS:');
      data.slot_details.forEach(slot => {
        const statusIcon = slot.status === 'occupied' ? '🔴' : '🟢';
        console.log(`   ${statusIcon} Slot ${slot.slot_id}: ${slot.status.toUpperCase()}`);
      });
    }
    
    console.log('📷 Processed image received:', data.processed_image ? 'YES' : 'NO');
    console.log('='.repeat(50));
    
    // Format the response to match your app's expected structure
    return {
      total: data.total_slots,
      occupied: data.occupied_slots,
      empty: data.free_slots,
      occupancyRate: data.occupancy_rate,
      slotDetails: data.slot_details,
      processedImage: data.processed_image,
      analysisSummary: data.analysis_summary,
      carsDetected: data.cars_detected,
      rawData: data // Include raw data for debugging
    };
  } catch (error) {
    console.error('❌ Error analyzing image:', error);
    console.error('🔧 Error details:', {
      message: error.message,
      stack: error.stack
    });
    throw error;
  }
};

// Enhanced version with more debugging
export const analyzeParkingImageWithDebug = async (imageData) => {
  try {
    console.group('🔍 PARKING ANALYSIS DEBUG INFO');
    
    const startTime = Date.now();
    const result = await analyzeParkingImage(imageData);
    const endTime = Date.now();
    
    console.log('⏱️ Total processing time:', endTime - startTime, 'ms');
    console.groupEnd();
    
    return result;
  } catch (error) {
    console.groupEnd();
    throw error;
  }
};