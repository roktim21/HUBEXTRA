import path from "path";
import HtmlWebpackPlugin from "html-webpack-plugin";
import webpack from "webpack";

export default {
  entry: ["webpack-hot-middleware/client", "./src/routine.jsx"],
  output: {
    filename: "bundle.js",
    path: path.resolve("dist", "routine"),
    publicPath: "/routine/",
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: "babel-loader",
      },
      {
        test: /\.css$/i,
        use: [
          "style-loader",
          {
            loader: "css-loader",
            options: { sourceMap: true },
          },
          {
            loader: "postcss-loader",
            options: { sourceMap: true },
          },
        ],
      },
    ],
  },
  resolve: {
    extensions: [".js", ".jsx", ".css"],
  },
  plugins: [
    new webpack.HotModuleReplacementPlugin(),
    new HtmlWebpackPlugin({
      filename: "routine.html",
      template: "./public/routine.html",
    }),
  ],
  mode: process.env.NODE_ENV || "development",
  devtool: "source-map",
};
