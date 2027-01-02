# frozen_string_literal: true

class PostsController < ApplicationController
  def index
    posts = Post.all.order(created_at: :desc)
    render status: :ok, json: { posts: }
  end

  def show
    post = Post.find_by!(slug: params[:slug])
    render status: :ok, json: { post: }
  end
end
