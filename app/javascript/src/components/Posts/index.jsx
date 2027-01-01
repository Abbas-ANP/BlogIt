import React, { useState, useEffect } from "react";

import { Typography } from "@bigbinary/neetoui";
import postsApi from "apis/posts";
import Container from "components/commons/Container";
import PageLoader from "components/commons/PageLoader";

import Card from "./Card";

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      const {
        data: { posts },
      } = await postsApi.fetch();
      setPosts(posts);
    } catch (error) {
      logger.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) {
    return (
      <Container>
        <PageLoader />
      </Container>
    );
  }

  return (
    <Container>
      <Typography className="mb-6 text-gray-900" style="h1" weight="bold">
        Blog posts
      </Typography>
      {posts.length === 0 ? (
        <Typography className="text-gray-500" style="body1">
          No blog posts found.
        </Typography>
      ) : (
        <div>
          {posts.map(post => (
            <Card key={post.id} post={post} />
          ))}
        </div>
      )}
    </Container>
  );
};

export default Posts;
