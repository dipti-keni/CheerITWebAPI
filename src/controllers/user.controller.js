import prisma from "../prisma/client.js";

export const createUser = async (req, res) => {
  const { mobile_number, email_address } = req.body;

  // UNIQUE check
  const exists = await prisma.user.findFirst({
    where: {
      OR: [{ mobile_number }, { email_address }],
    },
  });

  if (exists) {
    return res.status(409).json({
      message: "Mobile number or Email already exists",
    });
  }

  const user = await prisma.user.create({ data: req.body });
  res.status(201).json(user);
};

export const getUsers = async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
};

export const getUserById = async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { user_id: req.params.id },
  });
  res.json(user);
};

export const updateUser = async (req, res) => {
  const user = await prisma.user.update({
    where: { user_id: req.params.id },
    data: req.body,
  });
  res.json(user);
};

export const deleteUser = async (req, res) => {
  await prisma.user.delete({ where: { user_id: req.params.id } });
  res.json({ message: "User deleted" });
};
