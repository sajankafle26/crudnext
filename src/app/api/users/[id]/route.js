import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

/* ================= GET SINGLE USER ================= */
export async function GET(req, context) {
  await dbConnect();
  const id = context?.params?.id || req.url.split("/").pop();
  const user = await User.findById(id);
  return Response.json(user, { status: 200 });
}

/* ================= UPDATE USER ================= */
export async function PUT(req, context) {
  await dbConnect();
  const id = context?.params?.id || req.url.split("/").pop();
  const body = await req.json();
  try {
    const user = await User.findByIdAndUpdate(id, body, {
      new: true,
    });
    return Response.json(user, { status: 200 });
  } catch (error) {
    return Response.json(
      { message: "Failed to update user", error: error.message },
      { status: 500 }
    );
  }
}

/* ================= DELETE USER ================= */
export async function DELETE(req, context) {
  await dbConnect();
  const id = context?.params?.id || req.url.split("/").pop();
  console.log("Deleting ID:", id);
  const user = await User.findByIdAndDelete(id);
  return Response.json({ message: "User deleted successfully" }, { status: 200 });
}

