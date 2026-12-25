const endpoint = {
  posts: {
    create: '/posts',
    list: '/posts',
    details: (id) => `/posts/${encodeURIComponent(id)}`,
    update: (id) => `/posts/${encodeURIComponent(id)}`,
    delete: (id) => `/posts/${encodeURIComponent(id)}`,
  },
}

export default endpoint
