import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

export async function GET() {
  try {
    await dbConnect();
    const users = await User.find({});
    return Response.json(users, { status: 200 });
  } catch (error) {
    return Response.json(
      { message: "Failed to fetch users", error: error.message },
      { status: 500 },
    );
  }
}

export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();
    const user = await User.create(body);
    return Response.json(user, { status: 201 });
  } catch (error) {
    return Response.json(
      { message: "Failed to create user", error: error.message },
      { status: 500 },
    );
  }
}
