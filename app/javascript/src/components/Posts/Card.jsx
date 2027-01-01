import React from "react";

import { Typography } from "@bigbinary/neetoui";

const formatDate = dateString =>
  new Date(dateString).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const Card = ({ post }) => {
  const { title, description, created_at: createdAt } = post;

  return (
    <div className="border-b border-gray-200 py-6">
      <Typography
        className="mb-2 break-words text-gray-900"
        style="h3"
        weight="semibold"
      >
        {title}
      </Typography>
      <Typography
        className="mb-2 line-clamp-2 break-words text-gray-600"
        style="body2"
      >
        {description}
      </Typography>
      <Typography className="text-gray-500" style="body3">
        {formatDate(createdAt)}
      </Typography>
    </div>
  );
};

export default Card;
