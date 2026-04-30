// Primary: Frankfurter API (free, no key)
// Fallback: ExchangeRate-API open endpoint
const PRIMARY_URL = "https://api.frankfurter.app";
const FALLBACK_URL = "https://open.er-api.com/v6/latest/INR";

// Fetch list of available currencies
export async function fetchCurrencies() {
  try {
    const res = await fetch(`${PRIMARY_URL}/currencies`);
    if (!res.ok) throw new Error("Primary failed");
    return await res.json();
  } catch {
    // Return a hardcoded common currency list as fallback
    return {
      USD: "US Dollar", EUR: "Euro", GBP: "British Pound",
      JPY: "Japanese Yen", AUD: "Australian Dollar",
      CAD: "Canadian Dollar", CHF: "Swiss Franc",
      CNY: "Chinese Yuan", SGD: "Singapore Dollar",
      AED: "UAE Dirham", SAR: "Saudi Riyal",
    };
  }
}

// Fetch exchange rate from INR to target currency
export async function fetchExchangeRate(targetCurrency = "USD") {
  // Try primary API first
  try {
    const res = await fetch(
      `${PRIMARY_URL}/latest?from=INR&to=${targetCurrency}`
    );
    if (!res.ok) throw new Error("Primary failed");
    const data = await res.json();
    return data.rates[targetCurrency];
  } catch {
    // Fallback to open.er-api.com
    try {
      const res = await fetch(FALLBACK_URL);
      if (!res.ok) throw new Error("Fallback failed");
      const data = await res.json();
      if (!data.rates[targetCurrency]) throw new Error("Currency not found");
      return data.rates[targetCurrency];
    } catch {
      throw new Error(
        "Unable to fetch exchange rates. Please check your internet connection and try again."
      );
    }
  }
}

// Convert an INR amount to target currency
export async function convertFromINR(amount, targetCurrency) {
  const rate = await fetchExchangeRate(targetCurrency);
  return {
    converted: (amount * rate).toFixed(2),
    rate,
    currency: targetCurrency,
  };
}