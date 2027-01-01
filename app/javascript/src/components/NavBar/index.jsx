import React from "react";

import { Book, ListDetails } from "@bigbinary/neeto-icons";
import { Avatar } from "@bigbinary/neetoui";
import { NavLink } from "react-router-dom";

const NavBar = () => (
  <aside className="sticky top-0 flex h-screen w-16 shrink-0 flex-col items-center justify-between border-r border-gray-200 bg-white py-5">
    <div className="flex flex-col items-center space-y-5">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-900 text-white">
        <Book size={20} />
      </div>
      <nav className="flex flex-col items-center space-y-2">
        <NavLink
          exact
          activeClassName="bg-gray-100 text-gray-900"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100"
          title="Blog posts"
          to="/"
        >
          <ListDetails size={20} />
        </NavLink>
      </nav>
    </div>
    <Avatar size="medium" user={{ name: "User" }} />
  </aside>
);

export default NavBar;
