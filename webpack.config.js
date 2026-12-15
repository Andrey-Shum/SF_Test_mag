const path = require('path');
const fs = require('fs');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const Dotenv = require('dotenv-webpack');

class CopyIndexHtmlPlugin {
  apply(compiler) {
    compiler.hooks.afterEmit.tap('CopyIndexHtmlPlugin', () => {
      const outputPath = compiler.options.output.path;
      fs.copyFileSync(
        path.resolve(__dirname, 'public/index.html'),
        path.join(outputPath, 'index.html')
      );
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
    new CopyIndexHtmlPlugin(),
  ],
  optimization: {
    minimize: true,
    minimizer: [new TerserPlugin(), '...'],
  },
  devServer: {
    static: { directory: path.join(__dirname, 'public') },
    port: 8080,
    open: true,
    hot: true,
    historyApiFallback: true,
  },
};
