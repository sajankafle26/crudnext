export function GET() {
  return new Response(
    JSON.stringify({
      success: true,
      message: "Hello from Next.js API",
    }),
    {
      headers: { "Content-Type": "application/json" },
    }
  );
}
// http://localhost:3000/api/hello

// POST → create data
export async function POST(request) {
  const data = await request.json();

  return Response.json({
    success: true,
    message: "POST request (create data)",
    data,
  });
}

// Update → Edit data
export async function PUT(request) {
  const data = await request.json();

  return Response.json({
    success: true,
    message: "PUT request (update data)",
    EditData: data,
  });
}

// Delete →  data
export async function DELETE(request) {
  const data = await request.json();

  return Response.json({
    success: true,
    message: "DELETE request (delete data)",
    DeleteData: data,
  });
}
