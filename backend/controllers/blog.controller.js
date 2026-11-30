import Post from "../models/Post.js";

export const getBlogs = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, category } = req.query;
    const blogs = await Post.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Blogs fetched successfully.",
      data: blogs,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch blogs",
    });
  }
};

export const getBlog = async (req, res) => {
  try {
    const {slug} = req.params;

    const blog = await Post.findOne({slug});

    if(!blog){
      res.status(401).json({
        success: false,
        message: "Blog not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog fetched successfully.",
      data: blog
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch blog"
    });
  }
};
