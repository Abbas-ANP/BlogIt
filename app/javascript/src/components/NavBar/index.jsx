import React from "react";

import { ListDetails, Edit } from "@bigbinary/neeto-icons";
import { Typography } from "@bigbinary/neetoui";
import { NavLink } from "react-router-dom";

const NavBar = () => (
  <aside className="flex h-screen w-60 flex-col border-r border-gray-200 bg-white p-4">
    <div className="mb-8 px-2">
      <Typography className="text-indigo-600" style="h3" weight="bold">
        BlogIt
      </Typography>
    </div>
    <nav className="flex flex-col space-y-2">
      <NavLink
        exact
        activeClassName="bg-indigo-50 text-indigo-600"
        className="flex items-center space-x-3 rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
        to="/"
      >
        <ListDetails size={20} />
        <span>Blog Posts</span>
      </NavLink>
      <NavLink
        activeClassName="bg-indigo-50 text-indigo-600"
        className="flex items-center space-x-3 rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
        to="/posts/create"
      >
        <Edit size={20} />
        <span>Create Post</span>
      </NavLink>
    </nav>
  </aside>
);

export default NavBar;
