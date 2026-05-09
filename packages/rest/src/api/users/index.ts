import type { Prisma, User } from "database";
import { useQuery, useMutation } from "@tanstack/react-query";
import {
  fetchUser,
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
} from "./requests";

export const useUsers = (data?: Prisma.UserFindManyArgs) => {
  return useQuery({
    queryKey: ["users", data],
    queryFn: () => fetchUsers(data),
  });
};

export const useUser = (id: User["id"]) => {
  return useQuery({
    queryKey: ["users", id],
    queryFn: () => fetchUser(id),
  });
};

export const useCreateUser = () => {
  return useMutation({
    mutationFn: createUser,
  });
};

export const useUpdateUser = () => {
  return useMutation({
    mutationFn: updateUser,
  });
};

export const useDeleteUser = () => {
  return useMutation({
    mutationFn: deleteUser,
  });
};
