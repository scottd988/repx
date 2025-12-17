const express = require('express');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const db = require('./config/connection');
const { authMiddleware } = require('./utils/auth');


const PORT = process.env.PORT || 4001;
const app = express();
const server = new ApolloServer({
  typeDefs,
  resolvers,
});