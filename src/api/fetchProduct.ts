export async function fetchProduct(barCode: string) {
  const baseUrl = process.env.EXPO_PUBLIC_API_URL;
  const API = `${baseUrl}/${barCode}.json`;

  try {
    const response = await fetch(API);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();

    if (result.status === 0) {
      console.log('Tuotetta ei löytynyt tietokannasta.');
      return null;
    }
    return {
      brand: result.product.brands,
      name: result.product.product_name,
    };
  } catch (error) {
    console.error(error);
    return null;
  }
}
