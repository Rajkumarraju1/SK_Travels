export const calculatorRates = {
  // Base rates for estimation
  rates: {
    outstationPerKm: 13,         // ₹13/km
    localFullDayFlat: 2499,      // ₹2,499 flat for 8hr/80km
    airportChennaiFlat: 2999,    // ₹2,999 flat Nel to Chennai Airport
    airportTirupatiFlat: 3499,   // ₹3,499 flat Nel to Tirupati Airport
    airportHyderabadFlat: 11999  // ₹11,999 flat Nel to Hyd Airport
  },

  // Distance lookups for common destinations from Nellore (for instant calculations)
  commonDistances: {
    tirupati: 140,
    vijayawada: 280,
    hyderabad: 460,
    chennai: 175,
    bangalore: 385,
    kavali: 55,
    gudur: 40,
    naidupeta: 65,
    sullurpeta: 85,
    ongole: 130
  },

  // WhatsApp numbers and domain configs
  config: {
    primaryPhone: "+918309560579",
    whatsappPhone: "918309560579",
    secondaryPhone: "+918096223635",
    secondaryWhatsappPhone: "918096223635",
    siteUrl: "https://travels.mywebutils.online"
  }

};

/**
 * Calculates estimated fare based on locations and trip type
 * @param {string} from - Starting location
 * @param {string} to - Destination location
 * @param {string} tripType - 'outstation' | 'local' | 'airport'
 * @returns {number} Estimated fare amount in INR
 */
export const estimateFare = (from, to, tripType) => {
  const f = from.trim().toLowerCase();
  const t = to.trim().toLowerCase();
  
  if (tripType === 'local') {
    return calculatorRates.rates.localFullDayFlat;
  }
  
  if (tripType === 'airport') {
    // Check common airport targets
    if (t.includes('chennai') || f.includes('chennai')) {
      return calculatorRates.rates.airportChennaiFlat;
    }
    if (t.includes('tirupati') || f.includes('tirupati')) {
      return calculatorRates.rates.airportTirupatiFlat;
    }
    if (t.includes('hyderabad') || f.includes('hyderabad')) {
      return calculatorRates.rates.airportHyderabadFlat;
    }
    // Default flat rate if destination unknown
    return calculatorRates.rates.airportChennaiFlat;
  }
  
  // Outstation trip calculation
  // Find if either location is in our distance database
  let distanceKm = 150; // fallback default
  
  // Check common distance matches
  Object.keys(calculatorRates.commonDistances).forEach(city => {
    if (f.includes(city) || t.includes(city)) {
      distanceKm = calculatorRates.commonDistances[city];
    }
  });

  // Outstation is usually round-trip (2x distance)
  const roundTripDistance = distanceKm * 2;
  const rawFare = roundTripDistance * calculatorRates.rates.outstationPerKm;
  
  // Add base minimum buffer or driver batta factor (e.g. ₹500 standard)
  return rawFare + 500;
};
