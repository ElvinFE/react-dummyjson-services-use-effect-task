import { useEffect, useState } from "react";
import { getPosts } from "../../services";

function Posts({ active }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const data = await getPosts();
      setPosts(data);
    };
    if (active === "posts" && posts.length === 0) getData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return (
    <div
      className={`${active === "posts" ? "flex" : "hidden"} flex-wrap justify-center gap-5 bg-slate-100 rounded-3xl shadow-xl overflow-hidden border border-slate-100 `}
    >
      {posts.map((post) => (
        <div
          key={post.id}
          className="bg-white rounded-2xl p-4 shadow-sm flex flex-col gap-3 basis-62.5"
        >
          <h2 className="font-bold text-slate-900 text-lg">{post.title}</h2>
          <p className="text-slate-500 text-sm line-clamp-3">{post.body}</p>
          <div className="flex gap-2 flex-wrap mt-auto">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
          <p className="text-xs text-slate-400">❤️ {post.reactions.likes}</p>
        </div>
      ))}
    </div>
  );
}

export default Posts;
