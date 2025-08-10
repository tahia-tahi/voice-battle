import { getCollection } from "../../lib/dbConnect";

export async function POST(request) {
  try {
    const body = await request.json();

    const debatesCollection = await getCollection("debates");
    const result = await debatesCollection.insertOne(body);

    return new Response(
      JSON.stringify({ success: true, id: result.insertedId }),
      { status: 201, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ error: "Failed to save debate" }),
      { status: 500 }
    );
  }
}
