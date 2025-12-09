import React from "react";
import "./blog.css";

const Blog = () => {
    const blogPosts = [
        {
            id: 1,
            category: "Category",
            title: "Blog title heading will go there",
            desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.",
            author: "Full name",
            date: "11 Jan 2022",
            readTime: "5 min read",
            image: "/blog1.png",
            authorImage: "/images/author1.png",
        },
        {
            id: 2,
            category: "Design",
            title: "How to make website UI better",
            desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.",
            author: "Prachi",
            date: "20 Feb 2022",
            readTime: "7 min read",
            image: "/blog2.png",
            authorImage: "/images/author2.png",
        },
        {
            id: 3,
            category: "Development",
            title: "React tips & tricks you should know",
            desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.",
            author: "John Doe",
            date: "15 Mar 2022",
            readTime: "6 min read",
            image: "/blog3.png",
            authorImage: "/images/author3.png",
        },
        {
            id: 4,
            category: "Development",
            title: "React tips & tricks you should know",
            desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.",
            author: "John Doe",
            date: "15 Mar 2022",
            readTime: "6 min read",
            image: "/blog3.png",
            authorImage: "/images/author3.png",
        },
        {
            id: 5,
            category: "Development",
            title: "React tips & tricks you should know",
            desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.",
            author: "John Doe",
            date: "15 Mar 2022",
            readTime: "6 min read",
            image: "/blog3.png",
            authorImage: "/images/author3.png",
        },
        {
            id: 6,
            category: "Development",
            title: "React tips & tricks you should know",
            desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.",
            author: "John Doe",
            date: "15 Mar 2022",
            readTime: "6 min read",
            image: "/blog3.png",
            authorImage: "/images/author3.png",
        },
    ];

    return (
        <div className="blog">
            <div className="text-center blogheader">
                <p className="ptwo">Blog</p>
                <h1 className="">
                    Describe what your blog is <br /> about
                </h1>
                <p className="">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
            </div>

            <div className="row g-4">
                {blogPosts.map((post) => (
                    <div className="col-12 col-md-6 col-xxl-4" key={post.id}>
                        <div className="card h-100  border-0 blog-card">
                            <img src={post.image} className="card-img-top" alt={post.title} />
                            <div className="card-body">
                                <p className="tag">
                                    {post.category}
                                </p>
                                <h5 className="blog-title">{post.title}</h5>
                                <p className="blog-desc">{post.desc}</p>
                                <div className="d-flex align-items-center blog-bottom">
                                    <img
                                        src={post.authorImage}
                                        alt={post.author}
                                        className="rounded-circle "
                                        style={{ width: "48px", height: "48px", marginRight: "16px" }}
                                    />
                                    <div>
                                        <p className="tag">{post.author}</p>
                                        <small className="tag">
                                            {post.date} <span className="blogdot">•</span> {post.readTime}
                                        </small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Blog;
