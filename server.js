import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import webpack from "webpack";
import webpackConfig from "./webpack.config.js";
import webpackDevMiddleware from "webpack-dev-middleware";
import webpackHotMiddleware from "webpack-hot-middleware";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname));

const compiler = webpack(webpackConfig);

app.use(
  webpackDevMiddleware(compiler, {
    publicPath: webpackConfig.output.publicPath,
  })
);
app.use(webpackHotMiddleware(compiler));

app.get("/routine", (req, res) => {
  const htmlFile = compiler.outputFileSystem.readFileSync(
    path.join(webpackConfig.output.path, "routine.html")
  );
  res.setHeader("Content-Type", "text/html");
  res.send(htmlFile.toString());
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});