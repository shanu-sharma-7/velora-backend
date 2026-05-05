import jwt from "jsonwebtoken";
import User from "../models/User.js";

export async function protect(
  req,
  res,
  next
) {

  try {

    const authHeader =
      req.headers.authorization;

    if (!authHeader) {

      return res
        .status(401)
        .json("Please login first");

    }

    const token =
      authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    const user =
      await User.findById(decoded.id);

    if (!user) {

      return res
        .status(401)
        .json("User not found");

    }

    req.user = user;

    next();

  } catch (error) {

    console.log(error);

    res
      .status(401)
      .json("Invalid token");

  }

}

export function adminOnly(
  req,
  res,
  next
) {

  if (
    req.user &&
    req.user.isAdmin
  ) {

    next();

  } else {

    res
      .status(401)
      .json(
        "Admin access required"
      );

  }

}