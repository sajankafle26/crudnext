export function GET(request, { params }) {
  return Response.json({
    success: true,
    message: "User fetched",
    userId: params.id,
  });
}
// Update → Edit data
export async function PUT(request,{ params }) {
  const data = await request.json();

  return Response.json({
    success: true,
    message: "PUT request (update data)",
    EditData: data,
    EditId: params.id,
  });
}

// Delete →  data
export async function DELETE(request,{ params }) {
  const data = await request.json();

  return Response.json({
    success: true,
    message: "DELETE request (delete data)",
    DeleteData: data,
    DeleteId: params.id,
  });
}