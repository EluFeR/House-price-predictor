import { predict, getModel, FEATURE_NAMES } from "@/lib/model";

export async function POST(request) {
  try {
    const body = await request.json();
    const { area, bedrooms, bathrooms, age, garage, location } = body;

    // Validate
    if (
      area == null || bedrooms == null || bathrooms == null ||
      age == null || garage == null || location == null
    ) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    const input = {
      area: Number(area),
      bedrooms: Number(bedrooms),
      bathrooms: Number(bathrooms),
      age: Number(age),
      garage: Number(garage),
      location: Number(location),
    };

    const price = predict(input);
    const { theta, r2, mae } = getModel();

    // Feature contributions (coefficient × value), skip bias
    const contributions = FEATURE_NAMES.map((name, i) => ({
      name,
      coefficient: parseFloat(theta[i + 1].toFixed(2)),
      value: Object.values(input)[i],
      contribution: parseFloat((theta[i + 1] * Object.values(input)[i]).toFixed(0)),
    }));

    return Response.json({
      price,
      modelStats: {
        r2: parseFloat(r2.toFixed(4)),
        mae: parseFloat(mae.toFixed(0)),
        samples: 80,
        algorithm: "Multiple Linear Regression (OLS)",
      },
      contributions,
    });
  } catch (err) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
