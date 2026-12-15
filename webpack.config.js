const path = require('path');
const fs = require('fs');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const Dotenv = require('dotenv-webpack');

class BuildHtmlPlugin {
  apply(compiler) {
    compiler.hooks.afterEmit.tap('BuildHtmlPlugin', (compilation) => {
      const assets = compilation.getAssets().map(({ name }) => name);
      const css = assets.filter((name) => name.endsWith('.css'));
      const js = assets.filter((name) => name.endsWith('.js') && !name.endsWith('.map'));
      let html = fs.readFileSync(path.resolve(__dirname, 'public/index.html'), 'utf8');
      const styles = css.map((file) => '<link rel="stylesheet" href="/' + file + '">').join('');
      const scripts = js.map((file) => '<script defer src="/' + file + '"></script>').join('');
      html = html.replace('</head>', styles + '</head>');
      html = html.replace('</body>', scripts + '</body>');
      fs.writeFileSync(path.join(compiler.options.output.path, 'index.html'), html);
    });
  }
}

module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'js/[name].[contenthash].js',
    clean: true,
    publicPath: '/',
  },
  devtool: 'source-map',
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: { loader: 'babel-loader', options: { presets: ['@babel/preset-env'] } },
      },
      {
        test: /\.s[ac]ss$/i,
        use: [MiniCssExtractPlugin.loader, 'css-loader', 'sass-loader'],
      },
    ],
  },
  plugins: [
    new MiniCssExtractPlugin({ filename: 'css/[name].[contenthash].css' }),
    new Dotenv({ systemvars: true, safe: false, allowEmptyValues: true }),
    new BuildHtmlPlugin(),
  ],
  optimization: {
    minimize: true,
    minimizer: [new TerserPlugin(), '...'],
  },
  devServer: {
    static: { directory: path.join(__dirname, 'dist') },
    port: 8080,
    open: true,
    hot: true,
    historyApiFallback: true,
  },
};
