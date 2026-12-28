"use client";
import { Avatar, Dropdown, Label } from "@heroui/react";
import { User } from "next-auth";
import { signOut } from "next-auth/react";

type Props = {
  user: User;
};
export default function UserMenu({ user }: Props) {
  return (
    <>
      <Dropdown>
        <Dropdown.Trigger className="flex items-center gap-2 cursor-pointer rounded-full ">
          <Avatar className="flex items-center gap-2 cursor-pointer">{user.name?.charAt(0)}</Avatar>
          {user.name}
        </Dropdown.Trigger>
        <Dropdown.Popover>
          <Dropdown.Menu>
            <Dropdown.Item key="edit">
              <Label>Edit Profile</Label>
            </Dropdown.Item>
            <Dropdown.Item
              onAction={() => signOut({ redirectTo: "/" })}
              variant="danger"
              key="logout"
            >
              <Label>Sign Out</Label>
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown.Popover>
      </Dropdown>
    </>
  );
}
